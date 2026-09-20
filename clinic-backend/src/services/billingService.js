const db = require('../config/database');


// Create invoice for appointment

exports.createInvoice = async (appointmentId, amount) => {
    // Check if invoice already exists
    const [existing] = await db.query(
        'SELECT Invoice_ID FROM Invoices WHERE Appointments_Appointment_ID = ?',
        [appointmentId]
    );
    if (existing.length > 0) {
        throw { statusCode: 409, message: 'Invoice already exists for this appointment' };
    }

    await db.query(
        'INSERT INTO Invoices (Appointments_Appointment_ID, Total_Amount, Status) VALUES (?, ?, ?)',
        [appointmentId, amount, 'Pending']
    );
    return { message: 'Invoice created successfully' };
};

// Get invoices 

exports.getInvoices = async (role, entityId) => {
    let query = `
        SELECT i.Invoice_ID as id,
               i.Total_Amount as amount,
               i.Status as status,
               i.Appointments_Appointment_ID as appointmentId,
               a.Appointment_Date as date,
               p.First_Name as patientName,
               p.Email as patientEmail,
               CONCAT(d.First_Name, ' ', d.Last_Name) as doctorName
        FROM Invoices i
        JOIN Appointments a ON i.Appointments_Appointment_ID = a.Appointment_ID
        JOIN Patients p ON a.Patients_Patient_ID1 = p.Patient_ID
        JOIN Doctors d ON a.Doctors_Doctor_ID = d.Doctor_ID
    `;
    const params = [];

    if (role === 'Patient') {
        query += ' WHERE a.Patients_Patient_ID1 = ?';
        params.push(entityId);
    } else if (role !== 'Receptionist' && role !== 'Admin') {
        throw { statusCode: 403, message: 'Access denied' };
    }

    query += ' ORDER BY i.Invoice_ID DESC';
    const [invoices] = await db.query(query, params);
    return invoices;
};


// Update invoice status

exports.updateInvoiceStatus = async (invoiceId, status) => {
    const validStatuses = ['Pending', 'Paid', 'Cancelled'];
    if (!validStatuses.includes(status)) {
        throw { statusCode: 400, message: 'Invalid invoice status' };
    }

    await db.query(
        'UPDATE Invoices SET Status = ? WHERE Invoice_ID = ?',
        [status, invoiceId]
    );
    return { message: 'Invoice status updated' };
};

// Get unbilled appointments 

exports.getUnbilledAppointments = async () => {
    const query = `
        SELECT a.Appointment_ID as id,
               a.Appointment_Date as date,
               a.Start_Time as time,
               p.First_Name as patientName,
               p.Email as patientEmail,
               CONCAT(d.First_Name, ' ', d.Last_Name) as doctorName
        FROM Appointments a
        JOIN Patients p ON a.Patients_Patient_ID1 = p.Patient_ID
        JOIN Doctors d ON a.Doctors_Doctor_ID = d.Doctor_ID
        LEFT JOIN Invoices i ON a.Appointment_ID = i.Appointments_Appointment_ID
        WHERE a.Status = 'Completed' AND i.Invoice_ID IS NULL
        ORDER BY a.Appointment_ID DESC
    `;
    const [appointments] = await db.query(query);
    return appointments;
};

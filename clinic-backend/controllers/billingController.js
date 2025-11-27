const db = require('../config/db');

exports.createInvoice = async (req, res) => {
    const { appointmentId, amount } = req.body;

    if (!appointmentId || !amount) {
        return res.status(400).json({ message: 'Appointment ID and Amount are required' });
    }

    try {
        // Check if invoice already exists
        const [existing] = await db.query('SELECT * FROM Invoices WHERE Appointments_Appointment_ID = ?', [appointmentId]);
        if (existing.length > 0) {
            return res.status(409).json({ message: 'Invoice already exists for this appointment' });
        }

        await db.query(
            'INSERT INTO Invoices (Appointments_Appointment_ID, Total_Amount, Status) VALUES (?, ?, ?)',
            [appointmentId, amount, 'Pending']
        );

        res.status(201).json({ message: 'Invoice created successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getInvoices = async (req, res) => {
    try {
        const { role, entityId } = req.user;
        let query = `
            SELECT i.*, a.Appointment_Date, 
            p.First_Name as Patient_Name, p.Email as Patient_Email,
            d.First_Name as Doctor_First_Name, d.Last_Name as Doctor_Last_Name
            FROM Invoices i
            JOIN Appointments a ON i.Appointments_Appointment_ID = a.Appointment_ID
            JOIN Patients p ON a.Patients_Patient_ID1 = p.Patient_ID
            JOIN Doctors d ON a.Doctors_Doctor_ID = d.Doctor_ID
        `;
        const params = [];

        if (role === 'Patient') {
            query += ' WHERE a.Patients_Patient_ID1 = ?';
            params.push(entityId);
        } else if (role === 'Receptionist') {
            // Receptionist sees all
        } else {
            return res.status(403).json({ message: 'Access denied' });
        }

        query += ' ORDER BY i.Invoice_ID DESC';

        const [invoices] = await db.query(query, params);

        const formatted = invoices.map(inv => ({
            id: inv.Invoice_ID,
            amount: inv.Total_Amount,
            status: inv.Status,
            appointmentId: inv.Appointments_Appointment_ID,
            date: inv.Appointment_Date,
            patientName: inv.Patient_Name,
            patientEmail: inv.Patient_Email,
            doctorName: `${inv.Doctor_First_Name} ${inv.Doctor_Last_Name}`
        }));

        res.json(formatted);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateInvoiceStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!['Pending', 'Paid', 'Cancelled'].includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
    }

    try {
        await db.query('UPDATE Invoices SET Status = ? WHERE Invoice_ID = ?', [status, id]);
        res.json({ message: 'Invoice status updated' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Helper to get appointments eligible for billing (Completed but no invoice)
exports.getUnbilledAppointments = async (req, res) => {
    try {
        const query = `
            SELECT a.Appointment_ID, a.Appointment_Date, a.Start_Time,
            p.First_Name as Patient_Name, p.Email as Patient_Email,
            d.First_Name as Doctor_First_Name, d.Last_Name as Doctor_Last_Name
            FROM Appointments a
            JOIN Patients p ON a.Patients_Patient_ID1 = p.Patient_ID
            JOIN Doctors d ON a.Doctors_Doctor_ID = d.Doctor_ID
            LEFT JOIN Invoices i ON a.Appointment_ID = i.Appointments_Appointment_ID
            WHERE a.Status = 'Completed' AND i.Invoice_ID IS NULL
            ORDER BY a.Appointment_Date DESC
        `;
        const [appointments] = await db.query(query);

        const formatted = appointments.map(appt => ({
            id: appt.Appointment_ID,
            date: appt.Appointment_Date,
            time: appt.Start_Time,
            patientName: appt.Patient_Name,
            patientEmail: appt.Patient_Email,
            doctorName: `${appt.Doctor_First_Name} ${appt.Doctor_Last_Name}`
        }));

        res.json(formatted);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

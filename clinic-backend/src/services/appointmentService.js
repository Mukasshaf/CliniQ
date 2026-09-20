const db = require('../config/database');


// appointments for user

exports.getUserAppointments = async (role, entityId) => {
    let query = `
        SELECT 
            a.Appointment_ID as id,
            a.Status as status,
            a.Appointment_Date as date,
            a.Start_Time as time,
            CONCAT(d.First_Name, ' ', d.Last_Name) as doctorName,
            COALESCE(dep.Department_Name, 'General') as department,
            p.First_Name as patientName,
            l.Address as clinicAddress
        FROM Appointments a
        JOIN Doctors d ON a.Doctors_Doctor_ID = d.Doctor_ID
        LEFT JOIN Departments dep ON d.Department_ID = dep.Department_ID
        JOIN Patients p ON a.Patients_Patient_ID1 = p.Patient_ID
        JOIN Locations l ON a.Locations_Location_ID = l.Location_ID
    `;
    const params = [];

    if (role === 'Patient') {
        query += ' WHERE a.Patients_Patient_ID1 = ?';
        params.push(entityId);
    } else if (role === 'Doctor') {
        query += ' WHERE a.Doctors_Doctor_ID = ?';
        params.push(entityId);
    } else if (role === 'Receptionist' || role === 'Admin') {
        // Receptionists and Admins see all appointments
    } else {
        throw { statusCode: 403, message: 'Unauthorized access' };
    }

    query += ' ORDER BY a.Appointment_ID DESC';
    const [appointments] = await db.query(query, params);
    return appointments;
};


// Book new appointment

exports.bookAppointment = async (patientId, doctorId, appointmentDate, startTime, serviceIds = []) => {
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();

        const [schedules] = await connection.query(
            'SELECT Locations_Location_ID FROM Doctor_Schedules LIMIT 1'
        );
        const locationId = schedules.length > 0 ? schedules[0].Locations_Location_ID : 1;

        const [result] = await connection.query(
            'INSERT INTO Appointments (Status, Doctors_Doctor_ID, Patients_Patient_ID1, Locations_Location_ID, Appointment_Date, Start_Time) VALUES (?, ?, ?, ?, ?, ?)',
            ['Scheduled', doctorId, patientId, locationId, appointmentDate, startTime]
        );
        const appointmentId = result.insertId;

        if (serviceIds && serviceIds.length > 0) {
            const serviceValues = serviceIds.map(sid => [appointmentId, sid]);
            await connection.query(
                'INSERT INTO Appointment_Services (Appointments_Appointment_ID, Services_Service_ID) VALUES ?',
                [serviceValues]
            );
        }

        await connection.commit();
        return { appointmentId, message: 'Appointment booked successfully' };

    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};


// Update appointment status

exports.updateAppointmentStatus = async (appointmentId, newStatus) => {
    const validStatuses = ['Scheduled', 'Completed', 'Cancelled', 'No-show'];
    if (!validStatuses.includes(newStatus)) {
        throw { statusCode: 400, message: 'Invalid appointment status' };
    }

    await db.query(
        'UPDATE Appointments SET Status = ? WHERE Appointment_ID = ?',
        [newStatus, appointmentId]
    );
    return { message: 'Appointment status updated' };
};


// availableSlots slots for doctor on specific date

exports.getDoctorSlots = async (doctorId, date) => {
    if (!doctorId || !date) {
        throw { statusCode: 400, message: 'Doctor ID and Date are required' };
    }
    
    const baseSlots = [
        '09:00:00', '09:30:00', '10:00:00', '10:30:00', 
        '11:00:00', '11:30:00', '12:00:00', '12:30:00', 
        '13:00:00', '13:30:00', '14:00:00', '14:30:00', 
        '15:00:00', '15:30:00', '16:00:00', '16:30:00'
    ];

    const [appointments] = await db.query(
        "SELECT Start_Time FROM Appointments WHERE Doctors_Doctor_ID = ? AND Appointment_Date = ? AND Status IN ('Scheduled', 'Completed', 'Rescheduled')",
        [doctorId, date]
    );

    const bookedSlots = appointments.map(apt => apt.Start_Time);

    const [timeOffs] = await db.query(
        "SELECT Start_Datetime, End_Datetime FROM Time_Off WHERE Doctors_Doctor_ID = ? AND DATE(Start_Datetime) <= ? AND DATE(End_Datetime) >= ?",
        [doctorId, date, date]
    );

    let availableSlots = baseSlots.filter(slot => {
        // Exclude if already booked
        if (bookedSlots.includes(slot)) return false;

        // Check time-off
        const slotDateTime = new Date(`${date}T${slot}`);
        for (let to of timeOffs) {
            const startOff = new Date(to.Start_Datetime);
            const endOff = new Date(to.End_Datetime);
            if (slotDateTime >= startOff && slotDateTime <= endOff) {
                return false;
            }
        }
        return true;
    });

    return availableSlots.map(s => s.slice(0, 5));
};

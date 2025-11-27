const db = require('../config/db');

exports.getSlots = async (req, res) => {
    const { doctorId, date } = req.query;

    if (!doctorId || !date) {
        return res.status(400).json({ message: 'Doctor ID and Date are required' });
    }

    try {
        const dayOfWeek = new Date(date).toLocaleString('en-US', { weekday: 'long' });

        // 1. Get Doctor Schedule
        const [schedules] = await db.query(
            'SELECT * FROM Doctor_Schedules WHERE Doctors_Doctor_ID = ? AND Day_of_Week = ?',
            [doctorId, dayOfWeek]
        );

        if (schedules.length === 0) {
            return res.json([]); // No schedule for this day
        }

        const schedule = schedules[0];
        const startTime = schedule.Start_Time;
        const endTime = schedule.End_Time;

        // 2. Get Existing Appointments
        const [appointments] = await db.query(
            'SELECT Start_Time, End_Time FROM Appointments WHERE Doctors_Doctor_ID = ? AND Appointment_Date = ? AND Status != "Cancelled"',
            [doctorId, date]
        );

        // 3. Get Time Off
        const [timeOffs] = await db.query(
            'SELECT Start_Datetime, End_Datetime FROM Time_Off WHERE Doctors_Doctor_ID = ? AND DATE(Start_Datetime) <= ? AND DATE(End_Datetime) >= ?',
            [doctorId, date, date]
        );

        // Generate Slots
        const slots = [];
        let current = new Date(`${date}T${startTime}`);
        const end = new Date(`${date}T${endTime}`);
        const slotDuration = 30; // minutes

        while (current < end) {
            const slotStart = current;
            const slotEnd = new Date(current.getTime() + slotDuration * 60000);

            if (slotEnd > end) break;

            // Check availability
            let isAvailable = true;

            // Check appointments
            for (const appt of appointments) {
                const apptStart = new Date(`${date}T${appt.Start_Time}`);
                const apptEnd = new Date(`${date}T${appt.End_Time}`);

                // Overlap check
                if (slotStart < apptEnd && slotEnd > apptStart) {
                    isAvailable = false;
                    break;
                }
            }

            // Check time off
            if (isAvailable) {
                for (const off of timeOffs) {
                    const offStart = new Date(off.Start_Datetime);
                    const offEnd = new Date(off.End_Datetime);

                    if (slotStart < offEnd && slotEnd > offStart) {
                        isAvailable = false;
                        break;
                    }
                }
            }

            if (isAvailable) {
                slots.push(slotStart.toTimeString().slice(0, 5));
            }

            current = slotEnd;
        }

        res.json(slots);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.bookAppointment = async (req, res) => {
    const { doctorId, date, startTime, serviceIds } = req.body;
    let patientId = req.user.entityId;

    // Allow Receptionist to book for a patient
    if (req.user.role === 'Receptionist') {
        if (!req.body.patientId) {
            return res.status(400).json({ message: 'Patient ID is required for receptionist booking' });
        }
        patientId = req.body.patientId;
    } else if (req.user.role === 'Patient') {
        // Ensure patient is booking for themselves (already handled by entityId)
    } else {
        // Doctors? Maybe they can book too? For now restrict to Patient and Receptionist
        // But wait, the check below says "Only patients can book".
    }

    if (!patientId) {
        return res.status(403).json({ message: 'Only patients or receptionists can book appointments' });
    }

    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        const slotDuration = 30;
        const start = new Date(`${date}T${startTime}`);
        const end = new Date(start.getTime() + slotDuration * 60000);
        const endTime = end.toTimeString().slice(0, 8);

        // Check overlap
        const [existing] = await connection.query(
            'SELECT * FROM Appointments WHERE Doctors_Doctor_ID = ? AND Appointment_Date = ? AND Status != "Cancelled" AND ((Start_Time < ? AND End_Time > ?) OR (Start_Time >= ? AND Start_Time < ?))',
            [doctorId, date, endTime, startTime, startTime, endTime]
        );

        if (existing.length > 0) {
            await connection.rollback();
            return res.status(409).json({ message: 'Slot already booked' });
        }

        const dayOfWeek = new Date(date).toLocaleString('en-US', { weekday: 'long' });
        const [schedules] = await connection.query(
            'SELECT Locations_Location_ID FROM Doctor_Schedules WHERE Doctors_Doctor_ID = ? AND Day_of_Week = ?',
            [doctorId, dayOfWeek]
        );

        const locationId = schedules.length > 0 ? schedules[0].Locations_Location_ID : 1;

        const [result] = await connection.query(
            'INSERT INTO Appointments (Appointment_Date, Start_Time, End_Time, Status, Doctors_Doctor_ID, Patients_Patient_ID1, Locations_Location_ID) VALUES (?, ?, ?, "Scheduled", ?, ?, ?)',
            [date, startTime, endTime, doctorId, patientId, locationId]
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
        res.status(201).json({ message: 'Appointment booked successfully', appointmentId });

    } catch (error) {
        await connection.rollback();
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    } finally {
        connection.release();
    }
};

exports.updateStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!['Scheduled', 'Completed', 'Cancelled', 'No-show'].includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
    }

    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        await connection.query(
            'UPDATE Appointments SET Status = ? WHERE Appointment_ID = ?',
            [status, id]
        );

        if (status === 'Completed') {
            const [services] = await connection.query(
                `SELECT s.Price FROM Services s
         JOIN Appointment_Services asv ON s.Service_ID = asv.Services_Service_ID
         WHERE asv.Appointments_Appointment_ID = ?`,
                [id]
            );

            const totalAmount = services.reduce((sum, s) => sum + parseFloat(s.Price), 0);

            await connection.query(
                'INSERT INTO Invoices (Appointments_Appointment_ID, Total_Amount, Status) VALUES (?, ?, "Unpaid")',
                [id, totalAmount]
            );
        }

        await connection.commit();
        res.json({ message: 'Status updated successfully' });

    } catch (error) {
        await connection.rollback();
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    } finally {
        connection.release();
    }
};

exports.getAppointments = async (req, res) => {
    const { role, entityId } = req.user;

    try {
        let query = `
      SELECT 
        a.Appointment_ID as id,
        a.Appointment_Date as date,
        a.Start_Time as time,
        a.Status as status,
        d.First_Name as doctorFirstName,
        d.Last_Name as doctorLastName,
        dep.Department_Name as department,
        p.First_Name as patientFirstName,
        l.Address as clinicAddress
      FROM Appointments a
      JOIN Doctors d ON a.Doctors_Doctor_ID = d.Doctor_ID
      JOIN Departments dep ON d.Department_ID = dep.Department_ID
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
        } else if (role === 'Receptionist') {
            // Receptionist can see all, or filter by doctor if provided in query
            if (req.query.doctorId) {
                query += ' WHERE a.Doctors_Doctor_ID = ?';
                params.push(req.query.doctorId);
            }
        }

        query += ' ORDER BY a.Appointment_Date, a.Start_Time';

        const [appointments] = await db.query(query, params);

        const formatted = appointments.map(appt => ({
            id: appt.id,
            date: appt.date.toISOString().split('T')[0], // YYYY-MM-DD
            time: appt.time.substring(0, 5), // HH:MM
            status: appt.status,
            doctorName: `${appt.doctorFirstName} ${appt.doctorLastName}`,
            department: appt.department,
            patientName: appt.patientFirstName,
            clinicAddress: appt.clinicAddress
        }));

        res.json(formatted);

    } catch (error) {
        console.error('getAppointments Error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};


const db = require('../config/db');

exports.getSchedule = async (req, res) => {
    const doctorId = req.user.entityId; // From JWT
    console.log('getSchedule called for doctorId:', doctorId);
    try {
        const [schedule] = await db.query('SELECT * FROM Doctor_Schedules WHERE Doctors_Doctor_ID = ?', [doctorId]);

        // Also get time off
        // Also get time off
        const [timeOff] = await db.query('SELECT * FROM Time_Off WHERE Doctors_Doctor_ID = ? AND Start_Datetime >= CURDATE()', [doctorId]);

        res.json({
            weeklySchedule: schedule,
            timeOff: timeOff
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.addTimeOff = async (req, res) => {
    const doctorId = req.user.entityId;
    const { startDate, endDate, reason } = req.body;

    if (!startDate || !endDate) {
        return res.status(400).json({ message: 'Start and End dates are required' });
    }

    try {
        await db.query(
            'INSERT INTO Time_Off (Start_Datetime, End_Datetime, Reason, Doctors_Doctor_ID) VALUES (?, ?, ?, ?)',
            [startDate, endDate, reason, doctorId]
        );
        res.status(201).json({ message: 'Time off added successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getPatients = async (req, res) => {
    try {
        if (req.user.role === 'Receptionist') {
            console.log('getPatients called by Receptionist. Fetching all patients.');
            const query = `
                SELECT p.Patient_ID, p.First_Name, p.Date_of_Birth, p.Phone_Number, p.Email,
                MAX(a.Appointment_Date) as lastVisit
                FROM Patients p
                LEFT JOIN Appointments a ON p.Patient_ID = a.Patients_Patient_ID1
                GROUP BY p.Patient_ID
                ORDER BY p.First_Name
            `;
            const [patients] = await db.query(query);
            return res.json(patients);
        }

        const doctorId = req.user.entityId;
        console.log('getPatients called. Doctor ID:', doctorId);

        // Get patients who have had appointments with this doctor
        const query = `
            SELECT DISTINCT p.Patient_ID, p.First_Name, p.Date_of_Birth, p.Phone_Number, p.Email,
            MAX(a.Appointment_Date) as lastVisit
            FROM Patients p
            JOIN Appointments a ON p.Patient_ID = a.Patients_Patient_ID1
            WHERE a.Doctors_Doctor_ID = ?
            GROUP BY p.Patient_ID
            ORDER BY lastVisit DESC
        `;
        const [patients] = await db.query(query, [doctorId]);
        res.json(patients);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

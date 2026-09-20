const db = require('../config/database');

// Get doctor's weekly schedule and time off combined

exports.getDoctorScheduleWithTimeOff = async (doctorId) => {
    const weeklySchedule = await exports.getDoctorSchedule(doctorId);
    const timeOff = await exports.getDoctorTimeOff(doctorId);
    return { weeklySchedule, timeOff };
};

// Get doctor's weekly schedule

exports.getDoctorSchedule = async (doctorId) => {
    const [schedule] = doctorId
        ? await db.query(
            'SELECT * FROM Doctor_Schedules WHERE Doctors_Doctor_ID = ?',
            [doctorId]
        )
        : await db.query('SELECT * FROM Doctor_Schedules ORDER BY Doctors_Doctor_ID, Day_of_Week');
    return schedule;
};


exports.getDoctorTimeOff = async (doctorId) => {
    const [timeOff] = doctorId
        ? await db.query(
            'SELECT * FROM Time_Off WHERE Doctors_Doctor_ID = ? AND End_Datetime >= NOW() ORDER BY Start_Datetime ASC',
            [doctorId]
        )
        : await db.query('SELECT * FROM Time_Off WHERE End_Datetime >= NOW() ORDER BY Start_Datetime ASC');
    return timeOff;
};

//  Add time off for doctor

exports.addTimeOff = async (doctorId, startDate, endDate, reason) => {
    const start = new Date(startDate).toISOString().slice(0, 19).replace('T', ' ');
    const end = new Date(endDate).toISOString().slice(0, 19).replace('T', ' ');

    await db.query(
        'INSERT INTO Time_Off (Start_Datetime, End_Datetime, Reason, Doctors_Doctor_ID) VALUES (?, ?, ?, ?)',
        [start, end, reason, doctorId]
    );
    return { message: 'Time off added successfully' };
};

// Get patients for doctor or all patients for receptionist

exports.getDoctorPatients = async (doctorId, role) => {
    if (role === 'Receptionist' || role === 'Admin') {
        const query = `
            SELECT p.Patient_ID,
                   p.First_Name,
                   p.Date_of_Birth,
                   p.Phone_Number,
                   p.Email,
                   MAX(a.Appointment_Date) as lastVisit
            FROM Patients p
            LEFT JOIN Appointments a ON p.Patient_ID = a.Patients_Patient_ID1
            GROUP BY p.Patient_ID, p.First_Name, p.Date_of_Birth, p.Phone_Number, p.Email
            ORDER BY p.First_Name
        `;
        const [patients] = await db.query(query);
        return patients;
    }

    const query = `
        SELECT DISTINCT p.Patient_ID,
                        p.First_Name,
                        p.Date_of_Birth,
                        p.Phone_Number,
                        p.Email,
                        MAX(a.Appointment_Date) as lastVisit
        FROM Patients p
        JOIN Appointments a ON p.Patient_ID = a.Patients_Patient_ID1
        WHERE a.Doctors_Doctor_ID = ?
        GROUP BY p.Patient_ID, p.First_Name, p.Date_of_Birth, p.Phone_Number, p.Email
        ORDER BY p.First_Name
    `;
    const [patients] = await db.query(query, [doctorId]);
    return patients;
};

const db = require('./config/db');

async function debugSarah() {
    try {
        const doctorId = 2; // Sarah
        console.log(`Fetching appointments for Doctor ID ${doctorId}...`);

        const query = `
            SELECT 
                a.Appointment_ID as id,
                a.Appointment_Date as date,
                a.Start_Time as time,
                a.Status as status,
                d.First_Name as doctorFirstName,
                d.Last_Name as doctorLastName,
                dep.Department_Name as department,
                p.First_Name as patientFirstName
            FROM Appointments a
            JOIN Doctors d ON a.Doctors_Doctor_ID = d.Doctor_ID
            JOIN Departments dep ON d.Department_ID = dep.Department_ID
            JOIN Patients p ON a.Patients_Patient_ID1 = p.Patient_ID
            WHERE a.Doctors_Doctor_ID = ?
            ORDER BY a.Appointment_Date, a.Start_Time
        `;

        const [appointments] = await db.query(query, [doctorId]);
        console.log('Appointments:', appointments);
        process.exit(0);
    } catch (error) {
        console.error('Debug failed:', error);
        process.exit(1);
    }
}

debugSarah();

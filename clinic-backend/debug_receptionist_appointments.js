const db = require('./config/db');

async function debugReceptionist() {
    try {
        console.log('Fetching appointments for Receptionist...');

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
            ORDER BY a.Appointment_Date, a.Start_Time
        `;

        const [appointments] = await db.query(query);
        console.log(`Found ${appointments.length} appointments.`);

        const target = appointments.find(a => a.id === 26);
        if (target) {
            console.log('Target Appointment (ID 26) FOUND:', target);
        } else {
            console.log('Target Appointment (ID 26) NOT FOUND.');
        }

        process.exit(0);
    } catch (error) {
        console.error('Debug failed:', error);
        process.exit(1);
    }
}

debugReceptionist();

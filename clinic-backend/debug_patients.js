const db = require('./config/db');

async function debugPatients() {
    try {
        const doctorId = 1;
        console.log(`Debugging patients for Doctor ID ${doctorId}...`);

        // 1. Check Appointments
        const [appts] = await db.query('SELECT * FROM Appointments WHERE Doctors_Doctor_ID = ?', [doctorId]);
        console.log(`Found ${appts.length} appointments.`);

        // 2. Check Patient 1
        if (appts.length > 0) {
            const patientId = appts[0].Patients_Patient_ID1;
            const [patient] = await db.query('SELECT * FROM Patients WHERE Patient_ID = ?', [patientId]);
            console.log(`Patient ${patientId}:`, patient);
        }

        // 3. Run the actual query
        const query = `
            SELECT DISTINCT p.Patient_ID, p.First_Name, p.Date_of_Birth, p.Phone_Number, p.Email,
            MAX(a.Appointment_Date) as lastVisit
            FROM Patients p
            JOIN Appointments a ON p.Patient_ID = a.Patients_Patient_ID1
            WHERE a.Doctors_Doctor_ID = ?
            GROUP BY p.Patient_ID
            ORDER BY lastVisit DESC
        `;
        const [results] = await db.query(query, [doctorId]);
        console.log('Query Results:', results);

        process.exit(0);
    } catch (error) {
        console.error('Debug failed:', error);
        process.exit(1);
    }
}

debugPatients();

const db = require('./config/db');

async function seedCompleted() {
    try {
        // Insert a completed appointment for Patient 1 and Doctor 1
        const [res] = await db.query(
            'INSERT INTO Appointments (Patients_Patient_ID1, Doctors_Doctor_ID, Appointment_Date, Start_Time, End_Time, Status, Locations_Location_ID) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [1, 1, '2025-11-20', '10:00:00', '10:30:00', 'Completed', 1]
        );
        console.log(`Seeded completed appointment ID: ${res.insertId}`);
        process.exit(0);
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
}

seedCompleted();

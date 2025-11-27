const db = require('./config/db');

async function seedBulk() {
    try {
        const doctorId = 1; // John Smith
        const patientId = 1; // Alice
        const date = '2025-11-28';

        console.log(`Seeding 12 appointments for Doctor ${doctorId} on ${date}...`);

        // Clean up first
        await db.query('DELETE FROM Appointments WHERE Appointment_Date = ? AND Doctors_Doctor_ID = ?', [date, doctorId]);

        const appointments = [];
        for (let i = 0; i < 12; i++) {
            const hour = 8 + i; // 8:00 to 19:00
            const startTime = `${hour}:00:00`;
            const endTime = `${hour}:30:00`;

            appointments.push([date, startTime, endTime, 'Scheduled', doctorId, patientId, 1]);
        }

        await db.query(
            'INSERT INTO Appointments (Appointment_Date, Start_Time, End_Time, Status, Doctors_Doctor_ID, Patients_Patient_ID1, Locations_Location_ID) VALUES ?',
            [appointments]
        );

        console.log('Seeding complete.');
        process.exit(0);
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
}

seedBulk();

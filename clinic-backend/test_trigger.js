const db = require('./config/db');

async function testTrigger() {
    const connection = await db.getConnection();
    try {
        console.log('Testing Trigger Logic...');

        const doctorId = 1; // John Smith
        const patientId = 1; // Alice
        const date = '2025-12-01'; // Future date
        const startTime = '10:00:00';
        const endTime = '10:30:00';

        // 1. Clean up previous test data
        // Find appointments to delete first
        const [apptsToDelete] = await connection.query('SELECT Appointment_ID FROM Appointments WHERE Appointment_Date = ? AND Doctors_Doctor_ID = ?', [date, doctorId]);
        if (apptsToDelete.length > 0) {
            const ids = apptsToDelete.map(a => a.Appointment_ID);
            await connection.query('DELETE FROM Appointment_Services WHERE Appointments_Appointment_ID IN (?)', [ids]);
            await connection.query('DELETE FROM Invoices WHERE Appointments_Appointment_ID IN (?)', [ids]); // Just in case
            await connection.query('DELETE FROM Appointments WHERE Appointment_ID IN (?)', [ids]);
        }
        await connection.query('DELETE FROM Time_Off WHERE DATE(Start_Datetime) = ? AND Doctors_Doctor_ID = ?', [date, doctorId]);

        // 2. Book an Appointment
        console.log('Booking appointment...');
        const [res] = await connection.query(
            'INSERT INTO Appointments (Appointment_Date, Start_Time, End_Time, Status, Doctors_Doctor_ID, Patients_Patient_ID1, Locations_Location_ID) VALUES (?, ?, ?, "Scheduled", ?, ?, 1)',
            [date, startTime, endTime, doctorId, patientId]
        );
        const appointmentId = res.insertId;
        console.log(`Appointment booked (ID: ${appointmentId})`);

        // 3. Insert Conflicting Time Off
        console.log('Inserting conflicting Time Off...');
        const timeOffStart = `${date} 09:00:00`;
        const timeOffEnd = `${date} 12:00:00`;

        await connection.query(
            'INSERT INTO Time_Off (Start_Datetime, End_Datetime, Reason, Doctors_Doctor_ID) VALUES (?, ?, "Emergency Leave", ?)',
            [timeOffStart, timeOffEnd, doctorId]
        );
        console.log('Time Off inserted.');

        // 4. Verify Appointment Status
        console.log('Verifying appointment status...');
        const [appt] = await connection.query('SELECT * FROM Appointments WHERE Appointment_ID = ?', [appointmentId]);

        console.log('Updated Appointment:', appt[0]);

        if (appt[0].Status === 'Rescheduled' && appt[0].Reschedule_Reason.includes('Emergency Leave')) {
            console.log('✅ TEST PASSED: Appointment was auto-rescheduled!');
        } else {
            console.error('❌ TEST FAILED: Appointment status not updated correctly.');
        }

    } catch (error) {
        console.error('Test failed:', error);
    } finally {
        connection.release();
        process.exit(0);
    }
}

testTrigger();

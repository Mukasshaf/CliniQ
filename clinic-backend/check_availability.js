const db = require('./config/db');

async function checkAvailability() {
    try {
        const date = '2025-11-27'; // Thursday
        console.log(`Checking availability for ${date} (Thursday)...`);

        // 1. Get all doctors
        const [doctors] = await db.query('SELECT * FROM Doctors');

        for (const doc of doctors) {
            console.log(`\nChecking Dr. ${doc.First_Name} ${doc.Last_Name} (ID: ${doc.Doctor_ID})...`);

            // 2. Check Schedule for Thursday
            const [schedule] = await db.query(
                'SELECT * FROM Doctor_Schedules WHERE Doctors_Doctor_ID = ? AND Day_of_Week = "Thursday"',
                [doc.Doctor_ID]
            );

            if (schedule.length === 0) {
                console.log('  - Not scheduled on Thursdays.');
                continue;
            }

            // 3. Check Time Off
            const [timeOff] = await db.query(
                'SELECT * FROM Time_Off WHERE Doctors_Doctor_ID = ? AND ? BETWEEN DATE(Start_Datetime) AND DATE(End_Datetime)',
                [doc.Doctor_ID, date]
            );

            if (timeOff.length > 0) {
                console.log(`  - On Leave: ${timeOff[0].Reason}`);
                continue;
            }

            console.log(`  ✅ AVAILABLE (${schedule[0].Start_Time} - ${schedule[0].End_Time})`);
        }

        process.exit(0);
    } catch (error) {
        console.error('Check failed:', error);
        process.exit(1);
    }
}

checkAvailability();

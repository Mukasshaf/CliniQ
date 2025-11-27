const db = require('./config/db');

async function seedSchedule() {
    try {
        const doctorId = 1; // Assuming John Smith is ID 1, will verify with previous command output
        const locationId = 1; // Assuming Location ID 1 exists

        console.log(`Seeding schedule for Doctor ID ${doctorId}...`);

        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

        for (const day of days) {
            // Check if exists
            const [existing] = await db.query(
                'SELECT * FROM Doctor_Schedules WHERE Doctors_Doctor_ID = ? AND Day_of_Week = ?',
                [doctorId, day]
            );

            if (existing.length === 0) {
                await db.query(
                    'INSERT INTO Doctor_Schedules (Day_of_Week, Start_Time, End_Time, Doctors_Doctor_ID, Locations_Location_ID) VALUES (?, ?, ?, ?, ?)',
                    [day, '09:00:00', '17:00:00', doctorId, locationId]
                );
                console.log(`Added schedule for ${day}`);
            } else {
                console.log(`Schedule for ${day} already exists`);
            }
        }

        console.log('Seeding complete.');
        process.exit(0);
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
}

seedSchedule();

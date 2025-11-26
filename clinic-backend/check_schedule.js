const db = require('./config/db');

async function checkSchedule() {
    try {
        const [rows] = await db.query('SELECT * FROM Doctor_Schedules LIMIT 5');
        console.log(rows);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

checkSchedule();

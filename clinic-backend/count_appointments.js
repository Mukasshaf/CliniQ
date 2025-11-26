const db = require('./config/db');

async function count() {
    try {
        const [rows] = await db.query('SELECT COUNT(*) as count FROM Appointments');
        console.log('Count:', rows[0].count);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

count();

const db = require('./config/db');

async function getLastAppt() {
    try {
        const [rows] = await db.query('SELECT Appointment_ID FROM Appointments ORDER BY Appointment_ID DESC LIMIT 1');
        console.log('Last Appointment ID:', rows[0].Appointment_ID);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

getLastAppt();

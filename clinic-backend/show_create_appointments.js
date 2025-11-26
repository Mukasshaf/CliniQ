const db = require('./config/db');

async function inspect() {
    try {
        const [rows] = await db.query('SHOW CREATE TABLE Appointments');
        console.log(rows[0]['Create Table']);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

inspect();

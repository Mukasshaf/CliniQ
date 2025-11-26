const db = require('./config/db');

async function inspect() {
    try {
        const [cols] = await db.query('DESCRIBE Appointment_Services');
        console.log('Appointment_Services Columns:', cols.map(c => c.Field));
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

inspect();

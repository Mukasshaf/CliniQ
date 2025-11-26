const db = require('./config/db');

async function inspect() {
    try {
        const [cols] = await db.query('DESCRIBE Patients');
        console.log('Patients Columns:', cols.map(c => c.Field));
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

inspect();

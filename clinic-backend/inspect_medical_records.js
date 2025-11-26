const db = require('./config/db');

async function inspect() {
    try {
        const [cols] = await db.query('SHOW COLUMNS FROM Medical_Records');
        console.log('Medical_Records Columns:', cols.map(c => c.Field));
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

inspect();

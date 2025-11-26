const db = require('./config/db');

async function inspect() {
    try {
        const [deptCols] = await db.query('DESCRIBE Departments');
        console.log('Departments Columns:', deptCols.map(c => c.Field));

        const [docCols] = await db.query('DESCRIBE Doctors');
        console.log('Doctors Columns:', docCols.map(c => c.Field));

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

inspect();

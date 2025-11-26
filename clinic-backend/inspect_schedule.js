const db = require('./config/db');

async function inspect() {
    try {
        const [schedCols] = await db.query('DESCRIBE Doctor_Schedules');
        console.log('Doctor_Schedules Columns:', schedCols.map(c => c.Field));

        const [apptCols] = await db.query('DESCRIBE Appointments');
        console.log('Appointments Columns:', apptCols.map(c => c.Field));

        const [timeOffCols] = await db.query('DESCRIBE Time_Off');
        console.log('Time_Off Columns:', timeOffCols.map(c => c.Field));

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

inspect();

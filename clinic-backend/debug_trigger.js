const db = require('./config/db');

async function debugTrigger() {
    try {
        const [res] = await db.query(`
            SELECT 
                TIMESTAMP('2025-12-01', '10:00:00') as ApptTimestamp,
                TIMESTAMP('2025-12-01', '09:00:00') as TimeOffStart,
                TIMESTAMP('2025-12-01', '12:00:00') as TimeOffEnd
        `);
        console.log('Timestamp Check:', res[0]);
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

debugTrigger();

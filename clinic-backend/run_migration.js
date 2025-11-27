const db = require('./config/db');
const fs = require('fs');
const path = require('path');

async function runMigration() {
    try {
        const sqlPath = path.join(__dirname, 'migrations', 'add_reschedule_trigger.sql');
        const sql = fs.readFileSync(sqlPath, 'utf8');

        console.log('Running migration...');

        // Split by delimiter logic is tricky with simple split, so we'll run statements manually for this specific file
        // or use a simpler approach since we have a DELIMITER block.
        // Actually, mysql2 might not handle DELIMITER syntax directly if we send it all at once.
        // Let's try sending the ALTER statements first, then the TRIGGER.

        const connection = await db.getConnection();

        try {
            // 1. Alter Table
            console.log('Altering table...');
            await connection.query("ALTER TABLE Appointments MODIFY COLUMN Status ENUM('Scheduled', 'Completed', 'Cancelled', 'No-show', 'Rescheduled') DEFAULT 'Scheduled'");

            // Check if column exists before adding
            const [cols] = await connection.query("SHOW COLUMNS FROM Appointments LIKE 'Reschedule_Reason'");
            if (cols.length === 0) {
                await connection.query("ALTER TABLE Appointments ADD COLUMN Reschedule_Reason VARCHAR(255) DEFAULT NULL");
            }

            // 2. Create Trigger
            console.log('Creating trigger...');
            await connection.query("DROP TRIGGER IF EXISTS After_TimeOff_Insert");

            const triggerSql = `
                CREATE TRIGGER After_TimeOff_Insert
                AFTER INSERT ON Time_Off
                FOR EACH ROW
                BEGIN
                    UPDATE Appointments
                    SET 
                        Status = 'Rescheduled',
                        Reschedule_Reason = CONCAT('Auto-rescheduled due to Doctor Time Off: ', NEW.Reason)
                    WHERE 
                        Doctors_Doctor_ID = NEW.Doctors_Doctor_ID
                        AND Status = 'Scheduled'
                        AND (
                            TIMESTAMP(Appointment_Date, Start_Time) >= NEW.Start_Datetime 
                            AND TIMESTAMP(Appointment_Date, Start_Time) < NEW.End_Datetime
                        );
                END
            `;

            await connection.query(triggerSql);

            console.log('Migration completed successfully.');
        } finally {
            connection.release();
        }

        process.exit(0);
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
}

runMigration();

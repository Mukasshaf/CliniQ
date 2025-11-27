const db = require('./config/db');

async function runUpdate() {
    try {
        const connection = await db.getConnection();
        console.log('Updating trigger...');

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
        console.log('Trigger updated.');
        connection.release();
        process.exit(0);
    } catch (error) {
        console.error('Update failed:', error);
        process.exit(1);
    }
}

runUpdate();

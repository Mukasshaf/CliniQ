const db = require('./config/db');

async function alterTable() {
    try {
        await db.query(`
      ALTER TABLE Appointments 
      ADD COLUMN Appointment_Date DATE NOT NULL,
      ADD COLUMN Start_Time TIME NOT NULL,
      ADD COLUMN End_Time TIME NOT NULL
    `);
        console.log('Appointments table altered successfully');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

alterTable();

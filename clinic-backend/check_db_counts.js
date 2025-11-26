const db = require('./config/db');

async function checkCounts() {
    const tables = [
        'Users',
        'Roles',
        'User_Roles',
        'Patients',
        'Doctors',
        'Departments',
        'Locations',
        'Doctor_Schedules',
        'Time_Off',
        'Services',
        'Appointments',
        'Appointment_Services',
        'Invoices',
        'Medical_Records'
    ];

    console.log('--- Database Record Counts ---');

    for (const table of tables) {
        try {
            const [rows] = await db.query(`SELECT COUNT(*) as count FROM ${table}`);
            console.log(`${table}: ${rows[0].count}`);
        } catch (err) {
            if (err.code === 'ER_NO_SUCH_TABLE') {
                console.log(`${table}: TABLE NOT FOUND`);
            } else {
                console.error(`${table}: Error - ${err.message}`);
            }
        }
    }

    process.exit(0);
}

checkCounts();

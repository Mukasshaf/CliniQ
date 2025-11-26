const db = require('./config/db');

async function assignRole() {
    try {
        await db.query('INSERT INTO User_Roles (User_ID, Role_ID) VALUES (1, 3)');
        console.log('Assigned Role 3 to User 1');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

assignRole();

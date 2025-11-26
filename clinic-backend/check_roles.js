const db = require('./config/db');

async function checkRoles() {
    try {
        const [roles] = await db.query('SELECT * FROM User_Roles WHERE User_ID = 1');
        console.log('User_Roles for ID 1:', roles);

        const [allRoles] = await db.query('SELECT * FROM Roles');
        console.log('All Roles:', allRoles);

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

checkRoles();

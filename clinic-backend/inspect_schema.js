const db = require('./config/db');

async function inspect() {
    try {
        const [tables] = await db.query('SHOW TABLES');
        console.log('Tables:', tables.map(t => Object.values(t)[0]));

        const [usersCols] = await db.query('DESCRIBE Users');
        console.log('Users Columns:', usersCols.map(c => c.Field));

        const [rolesCols] = await db.query('DESCRIBE Roles');
        console.log('Roles Columns:', rolesCols.map(c => c.Field));

        const [userRolesCols] = await db.query('DESCRIBE User_Roles');
        console.log('User_Roles Columns:', userRolesCols.map(c => c.Field));

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

inspect();

const db = require('./config/db');

async function checkUser() {
    try {
        const [users] = await db.query('SELECT Email, Password_Hash FROM Users LIMIT 1');
        console.log(users);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

checkUser();

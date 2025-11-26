const db = require('./config/db');
const bcrypt = require('bcrypt');

async function verifyLogin() {
    const email = 'alice@clinic.com';
    const password = 'password123';

    try {
        const [users] = await db.query('SELECT * FROM Users WHERE Email = ?', [email]);
        if (users.length === 0) {
            console.log('User not found');
            process.exit(0);
        }

        const user = users[0];
        const isMatch = await bcrypt.compare(password, user.Password_Hash);

        console.log(`User: ${email}`);
        console.log(`Hash in DB: ${user.Password_Hash}`);
        console.log(`Password match: ${isMatch}`);

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

verifyLogin();

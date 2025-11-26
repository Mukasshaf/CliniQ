const db = require('./config/db');
const bcrypt = require('bcrypt');

async function updatePassword() {
    const email = 'reception@clinic.com';
    const password = 'password123';
    const hash = await bcrypt.hash(password, 10);

    try {
        await db.query('UPDATE Users SET Password_Hash = ? WHERE Email = ?', [hash, email]);
        console.log(`Updated password for ${email}`);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

updatePassword();

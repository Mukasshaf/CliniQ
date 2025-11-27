const db = require('./config/db');
const bcrypt = require('bcrypt');

async function resetPasswords() {
    try {
        const emails = ['john.smith@clinic.com', 'reception@clinic.com'];
        const password = 'password123';
        const hashedPassword = await bcrypt.hash(password, 10);

        for (const email of emails) {
            await db.query('UPDATE Users SET Password_Hash = ? WHERE Email = ?', [hashedPassword, email]);
            console.log(`Reset password for ${email}`);
        }
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

resetPasswords();

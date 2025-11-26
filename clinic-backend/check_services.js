const db = require('./config/db');

async function checkServices() {
    try {
        const [rows] = await db.query('SELECT * FROM Services LIMIT 5');
        console.log(rows);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

checkServices();

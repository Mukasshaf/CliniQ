const db = require('./config/db');

async function checkInvoices() {
    try {
        const [rows] = await db.query('SELECT * FROM Invoices');
        console.log(rows);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

checkInvoices();

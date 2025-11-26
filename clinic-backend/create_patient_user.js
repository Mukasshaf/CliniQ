const db = require('./config/db');
const bcrypt = require('bcrypt');

async function createPatient() {
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();

        // 1. Insert Patient
        const [pResult] = await connection.query(
            'INSERT INTO Patients (First_Name, Date_of_Birth, Phone_Number, Email) VALUES (?, ?, ?, ?)',
            ['Alice', '1990-01-01', '1234567890', 'alice@clinic.com']
        );
        const patientId = pResult.insertId;

        // 2. Insert User
        const hash = await bcrypt.hash('password123', 10);
        const [uResult] = await connection.query(
            'INSERT INTO Users (Email, Password_Hash, Patient_ID) VALUES (?, ?, ?)',
            ['alice@clinic.com', hash, patientId]
        );
        const userId = uResult.insertId;

        // 3. Insert Role
        await connection.query(
            'INSERT INTO User_Roles (User_ID, Role_ID) VALUES (?, ?)',
            [userId, 4] // 4 is Patient
        );

        await connection.commit();
        console.log(`Created Patient User: alice@clinic.com / password123 (ID: ${userId}, PatientID: ${patientId})`);
        process.exit(0);

    } catch (err) {
        await connection.rollback();
        console.error(err);
        process.exit(1);
    } finally {
        connection.release();
    }
}

createPatient();

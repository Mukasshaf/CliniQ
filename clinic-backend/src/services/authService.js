const db = require('../config/database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

//User registration (patient signup)
 */
exports.registerPatient = async (email, password, firstName, lastName, dob, phone) => {
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();

        const [existing] = await connection.query('SELECT User_ID FROM Users WHERE Email = ?', [email]);
        if (existing.length > 0) {
            throw { statusCode: 409, message: 'Email already registered' };
        }

        const fullName = `${firstName} ${lastName}`;
        const [patientRes] = await connection.query(
            'INSERT INTO Patients (First_Name, Date_of_Birth, Phone_Number, Email) VALUES (?, ?, ?, ?)',
            [fullName, dob, phone, email]
        );
        const patientId = patientRes.insertId;

        const hashedPassword = await bcrypt.hash(password, 10);
        const [userRes] = await connection.query(
            'INSERT INTO Users (Email, Password_Hash, Patient_ID) VALUES (?, ?, ?)',
            [email, hashedPassword, patientId]
        );
        const userId = userRes.insertId;

        const [roleRes] = await connection.query('SELECT Role_ID FROM Roles WHERE Role_Name = ?', ['Patient']);
        if (!roleRes.length) throw { message: 'Patient role not found' };
        
        await connection.query(
            'INSERT INTO User_Roles (User_ID, Role_ID) VALUES (?, ?)',
            [userId, roleRes[0].Role_ID]
        );

        await connection.commit();
        return { userId, patientId, message: 'Registration successful' };

    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};

// User login

exports.loginUser = async (email, password) => {
    const [users] = await db.query('SELECT * FROM Users WHERE Email = ?', [email]);
    if (!users.length) {
        throw { statusCode: 401, message: 'Invalid email or password' };
    }

    const user = users[0];
    const isPasswordValid = await bcrypt.compare(password, user.Password_Hash);
    if (!isPasswordValid) {
        throw { statusCode: 401, message: 'Invalid email or password' };
    }

    const [roles] = await db.query(
        `SELECT r.Role_Name FROM Roles r
        JOIN User_Roles ur ON r.Role_ID = ur.Role_ID
        WHERE ur.User_ID = ?`,
        [user.User_ID]
    );
    const role = roles.length > 0 ? roles[0].Role_Name : null;

    let entityId = null;
    let name = 'User';

    if (user.Doctor_ID) {
        entityId = user.Doctor_ID;
        const [docs] = await db.query('SELECT First_Name, Last_Name FROM Doctors WHERE Doctor_ID = ?', [entityId]);
        if (docs.length) name = `${docs[0].First_Name} ${docs[0].Last_Name}`;
    } else if (user.Patient_ID) {
        entityId = user.Patient_ID;
        const [pats] = await db.query('SELECT First_Name FROM Patients WHERE Patient_ID = ?', [entityId]);
        if (pats.length) name = pats[0].First_Name;
    }

    // Generate JWT
    const token = jwt.sign(
        { id: user.User_ID, role, entityId },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );

    return {
        token,
        user: {
            id: user.User_ID,
            email: user.Email,
            name,
            role,
            entityId
        }
    };
};

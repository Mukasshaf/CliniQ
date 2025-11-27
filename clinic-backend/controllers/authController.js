const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    const { email, password, firstName, lastName, dob, phone, address } = req.body;

    if (!email || !password || !firstName || !lastName || !dob || !phone) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        // 1. Check if user exists
        const [existing] = await connection.query('SELECT * FROM Users WHERE Email = ?', [email]);
        if (existing.length > 0) {
            await connection.rollback();
            return res.status(409).json({ message: 'Email already registered' });
        }

        // 2. Create Patient
        const fullName = `${firstName} ${lastName}`;
        const [patientRes] = await connection.query(
            'INSERT INTO Patients (First_Name, Date_of_Birth, Phone_Number, Email) VALUES (?, ?, ?, ?)',
            [fullName, dob, phone, email]
        );
        const patientId = patientRes.insertId;

        // 3. Create User
        const hashedPassword = await bcrypt.hash(password, 10);
        const [userRes] = await connection.query(
            'INSERT INTO Users (Email, Password_Hash, Patient_ID) VALUES (?, ?, ?)',
            [email, hashedPassword, patientId]
        );
        const userId = userRes.insertId;

        // 4. Assign Role
        const [roleRes] = await connection.query('SELECT Role_ID FROM Roles WHERE Role_Name = "Patient"');
        const roleId = roleRes[0].Role_ID;

        await connection.query(
            'INSERT INTO User_Roles (User_ID, Role_ID) VALUES (?, ?)',
            [userId, roleId]
        );

        await connection.commit();

        res.status(201).json({ message: 'Registration successful' });

    } catch (error) {
        await connection.rollback();
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    } finally {
        connection.release();
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    try {
        // Find user
        const [users] = await db.query('SELECT * FROM Users WHERE Email = ?', [email]);
        if (users.length === 0) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const user = users[0];

        // Check password
        const isMatch = await bcrypt.compare(password, user.Password_Hash);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // Get roles
        const [roles] = await db.query(
            `SELECT r.Role_Name FROM Roles r
       JOIN User_Roles ur ON r.Role_ID = ur.Role_ID
       WHERE ur.User_ID = ?`,
            [user.User_ID]
        );

        const role = roles.length > 0 ? roles[0].Role_Name : null;

        // Determine Entity ID and Name
        let entityId = null;
        let name = 'User';

        if (user.Doctor_ID) {
            entityId = user.Doctor_ID;
            const [docs] = await db.query('SELECT First_Name, Last_Name FROM Doctors WHERE Doctor_ID = ?', [entityId]);
            if (docs.length > 0) name = `${docs[0].First_Name} ${docs[0].Last_Name}`;
        } else if (user.Patient_ID) {
            entityId = user.Patient_ID;
            const [pats] = await db.query('SELECT First_Name FROM Patients WHERE Patient_ID = ?', [entityId]);
            if (pats.length > 0) name = pats[0].First_Name;
        }

        // Generate Token
        const token = jwt.sign(
            { id: user.User_ID, role, entityId },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
            token,
            user: {
                id: user.User_ID,
                email: user.Email,
                name,
                role,
                entityId
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

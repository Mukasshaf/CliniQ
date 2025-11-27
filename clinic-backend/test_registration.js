const axios = require('axios');
const db = require('./config/db');
require('dotenv').config();

const API_URL = 'http://localhost:3000/api';

async function testRegistration() {
    try {
        const newUser = {
            firstName: 'Test',
            lastName: 'User',
            email: `test.user.${Date.now()}@example.com`,
            password: 'password123',
            dob: '1990-01-01',
            phone: '555-0199',
            address: '123 Test St'
        };

        console.log('Registering new user:', newUser.email);
        const res = await axios.post(`${API_URL}/auth/register`, newUser);
        console.log('Registration response:', res.data);

        // Verify DB
        const [users] = await db.query('SELECT * FROM Users WHERE Email = ?', [newUser.email]);
        if (users.length === 0) throw new Error('User not found in DB');
        console.log('User found in DB:', users[0].Email);

        const [patients] = await db.query('SELECT * FROM Patients WHERE Email = ?', [newUser.email]);
        if (patients.length === 0) throw new Error('Patient not found in DB');
        console.log('Patient found in DB:', patients[0].First_Name);

        process.exit(0);
    } catch (error) {
        console.error('Test failed:', error.response ? error.response.data : error.message);
        process.exit(1);
    }
}

testRegistration();

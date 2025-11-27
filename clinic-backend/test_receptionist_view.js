const axios = require('axios');
require('dotenv').config();

const API_URL = 'http://localhost:3000/api';

async function testReceptionistView() {
    try {
        // 1. Login as Receptionist
        console.log('Logging in as Receptionist...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: 'reception@clinic.com',
            password: 'password123'
        });
        const token = loginRes.data.token;
        console.log('Login successful.');

        // 2. Get Appointments
        console.log('Fetching all appointments...');
        const apptsRes = await axios.get(`${API_URL}/appointments`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        console.log(`Successfully fetched ${apptsRes.data.length} appointments.`);
        if (apptsRes.data.length > 0) {
            console.log('Sample appointment:', apptsRes.data[0]);
        }

    } catch (error) {
        console.error('Test failed:', error.response ? error.response.data : error.message);
    }
}

testReceptionistView();

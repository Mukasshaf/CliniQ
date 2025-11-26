const axios = require('axios');

const API_URL = 'http://localhost:3000/api';

async function test() {
    console.log('--- Testing Patient (Alice) ---');
    try {
        // 1. Login Alice
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: 'alice@clinic.com',
            password: 'password123'
        });
        console.log('Alice Login: Success');
        const token = loginRes.data.token;

        // 2. Get Appointments
        try {
            const apptRes = await axios.get(`${API_URL}/appointments`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            console.log('Alice Get Appointments: Success', apptRes.data);
        } catch (err) {
            console.log('Alice Get Appointments: Failed');
            if (err.response) {
                console.log('Status:', err.response.status);
                console.log('Data:', err.response.data);
            } else {
                console.log(err.message);
            }
        }

    } catch (err) {
        console.log('Alice Login: Failed', err.message);
    }

    console.log('\n--- Testing Receptionist ---');
    try {
        // 3. Login Receptionist
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: 'reception@clinic.com',
            password: 'password123'
        });
        console.log('Receptionist Login: Success');
        console.log(loginRes.data);
    } catch (err) {
        console.log('Receptionist Login: Failed');
        if (err.response) {
            console.log('Status:', err.response.status);
            console.log('Data:', err.response.data);
        } else {
            console.log(err.message);
        }
    }
}

test();

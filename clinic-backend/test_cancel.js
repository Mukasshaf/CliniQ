const axios = require('axios');
require('dotenv').config();

const API_URL = 'http://localhost:3000/api';

async function testCancellation() {
    try {
        // 1. Login as Patient
        console.log('Logging in as Alice...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: 'alice@clinic.com',
            password: 'password123'
        });
        const token = loginRes.data.token;
        console.log('Login successful.');

        // 2. Get Appointments
        console.log('Fetching appointments...');
        const apptsRes = await axios.get(`${API_URL}/appointments`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        const scheduled = apptsRes.data.find(a => a.status === 'Scheduled');
        if (!scheduled) {
            console.log('No scheduled appointments found to cancel.');
            return;
        }
        console.log(`Found scheduled appointment ID: ${scheduled.id}`);

        // 3. Cancel Appointment
        console.log(`Cancelling appointment ${scheduled.id}...`);
        await axios.patch(`${API_URL}/appointments/${scheduled.id}/status`,
            { status: 'Cancelled' },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log('Cancellation request successful.');

        // 4. Verify Status
        console.log('Verifying status...');
        const verifyRes = await axios.get(`${API_URL}/appointments`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const cancelled = verifyRes.data.find(a => a.id === scheduled.id);

        if (cancelled.status === 'Cancelled') {
            console.log('SUCCESS: Appointment status is now Cancelled.');
        } else {
            console.error(`FAILURE: Appointment status is ${cancelled.status}`);
        }

    } catch (error) {
        console.error('Test failed:', error.response ? error.response.data : error.message);
    }
}

testCancellation();

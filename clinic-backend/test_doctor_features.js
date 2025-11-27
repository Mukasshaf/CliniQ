const axios = require('axios');
require('dotenv').config();

const API_URL = 'http://localhost:3000/api';

async function testDoctorFeatures() {
    try {
        // 1. Login as Doctor
        console.log('Logging in as Dr. Smith...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: 'john.smith@clinic.com',
            password: 'password123'
        });
        const token = loginRes.data.token;
        console.log('Login successful.');

        // 2. Get Schedule
        console.log('Fetching schedule...');
        const scheduleRes = await axios.get(`${API_URL}/doctor/schedule`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log('Schedule fetched:', scheduleRes.data.weeklySchedule.length, 'items');

        // 3. Add Time Off
        console.log('Adding time off...');
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const nextDay = new Date(tomorrow);
        nextDay.setDate(nextDay.getDate() + 1);

        await axios.post(`${API_URL}/doctor/time-off`, {
            startDate: tomorrow.toISOString().split('T')[0],
            endDate: nextDay.toISOString().split('T')[0],
            reason: 'Test Vacation'
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log('Time off added.');

        // 4. Get Patients
        console.log('Fetching patients...');
        const patientsRes = await axios.get(`${API_URL}/doctor/patients`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log('Patients fetched:', patientsRes.data.length, 'items');

    } catch (error) {
        console.error('Test failed:', error.response ? error.response.data : error.message);
    }
}

testDoctorFeatures();

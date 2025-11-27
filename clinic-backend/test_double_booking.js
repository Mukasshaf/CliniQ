const axios = require('axios');
require('dotenv').config();

const API_URL = 'http://localhost:3000/api';

async function testDoubleBooking() {
    try {
        // 1. Login as Patient 1 (Alice)
        console.log('Logging in as Alice...');
        const loginRes1 = await axios.post(`${API_URL}/auth/login`, {
            email: 'alice@clinic.com',
            password: 'password123'
        });
        const token1 = loginRes1.data.token;

        // 2. Register/Login as Patient 2 (Bob)
        // For simplicity, let's try to register a new one or use a known one.
        // I'll register a temp one to be safe.
        const tempEmail = `bob.${Date.now()}@example.com`;
        console.log(`Registering Patient 2 (${tempEmail})...`);
        await axios.post(`${API_URL}/auth/register`, {
            firstName: 'Bob',
            lastName: 'Builder',
            email: tempEmail,
            password: 'password123',
            dob: '1980-01-01',
            phone: '555-9999',
            address: 'Construction Yard'
        });

        const loginRes2 = await axios.post(`${API_URL}/auth/login`, {
            email: tempEmail,
            password: 'password123'
        });
        const token2 = loginRes2.data.token;

        // 3. Find a Doctor
        // We need a doctor ID. Let's assume John Smith (ID usually 1 or 2).
        // Better to fetch doctors.
        // Public endpoint? /api/clinic/doctors
        const docsRes = await axios.get(`${API_URL}/clinic/doctors`);
        const doctor = docsRes.data[0];
        if (!doctor) throw new Error('No doctors found');
        console.log(`Targeting Doctor: ${doctor.name} (ID: ${doctor.id})`);

        // 4. Pick a slot
        const date = new Date();
        date.setDate(date.getDate() + 5); // 5 days from now
        const dateStr = date.toISOString().split('T')[0];
        const time = '10:00:00';

        console.log(`Attempting to book slot: ${dateStr} at ${time}`);

        // 5. Patient 1 Books
        console.log('Patient 1 booking...');
        await axios.post(`${API_URL}/appointments`, {
            doctorId: doctor.id,
            date: dateStr,
            startTime: time
        }, {
            headers: { Authorization: `Bearer ${token1}` }
        });
        console.log('Patient 1 booking SUCCESS.');

        // 6. Patient 2 Attempts to Book SAME Slot
        console.log('Patient 2 attempting to book SAME slot...');
        try {
            await axios.post(`${API_URL}/appointments`, {
                doctorId: doctor.id,
                date: dateStr,
                startTime: time
            }, {
                headers: { Authorization: `Bearer ${token2}` }
            });
            console.error('FAILURE: Patient 2 was able to double book!');
        } catch (error) {
            if (error.response && error.response.status === 409) {
                console.log('SUCCESS: Double booking prevented (409 Conflict).');
            } else {
                console.error('Unexpected error during double booking:', error.message);
            }
        }

    } catch (error) {
        console.error('Test failed:', error.response ? error.response.data : error.message);
    }
}

testDoubleBooking();

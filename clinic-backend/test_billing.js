const axios = require('axios');
require('dotenv').config();

const API_URL = 'http://localhost:3000/api';

async function testBilling() {
    try {
        // 1. Login as Receptionist
        console.log('Logging in as Receptionist...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: 'reception@clinic.com',
            password: 'password123'
        });
        const token = loginRes.data.token;

        // 2. Get Unbilled Appointments
        console.log('Fetching unbilled appointments...');
        const unbilledRes = await axios.get(`${API_URL}/billing/unbilled`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log(`Found ${unbilledRes.data.length} unbilled appointments.`);

        if (unbilledRes.data.length === 0) {
            console.log('No unbilled appointments found. Cannot proceed with invoice creation test.');
            return;
        }

        const apptId = unbilledRes.data[0].id;
        console.log(`Creating invoice for Appointment ID: ${apptId}`);

        // 3. Create Invoice
        await axios.post(`${API_URL}/billing/invoices`, {
            appointmentId: apptId,
            amount: 150.00
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log('Invoice created successfully.');

        // 4. Get Invoices
        const invoicesRes = await axios.get(`${API_URL}/billing/invoices`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log(`Total Invoices: ${invoicesRes.data.length}`);
        const invoice = invoicesRes.data.find(i => i.appointmentId === apptId);

        if (invoice) {
            console.log('Invoice verification successful:', invoice);
        } else {
            console.error('Failed to find created invoice.');
        }

    } catch (error) {
        console.error('Test failed:', error.response ? error.response.data : error.message);
    }
}

testBilling();

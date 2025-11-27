const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./config/db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/clinic', require('./routes/clinicRoutes'));
app.use('/api/doctor', require('./routes/doctorRoutes'));
app.use('/api/billing', require('./routes/billingRoutes'));


// Test DB Connection
app.get('/test-db', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT 1');
        res.json({ message: 'Database connected successfully', result: rows });
    } catch (error) {
        console.error('Database connection failed:', error);
        res.status(500).json({ message: 'Database connection failed', error: error.message });
    }
});

app.get('/', (req, res) => {
    res.send('Clinic Appointment System API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

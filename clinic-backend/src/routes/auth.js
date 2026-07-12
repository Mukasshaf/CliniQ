const express = require('express');
const router = express.Router();
const authService = require('../services/authService');


// POST /api/auth/register

router.post('/register', async (req, res, next) => {
    try {
        const { email, password, firstName, lastName, dob, phone } = req.body;

        if (!email || !password || !firstName || !lastName || !dob || !phone) {
            return res.status(400).json({
                success: false,
                error: 'All fields are required',
                statusCode: 400
            });
        }

        const result = await authService.registerPatient(
            email,
            password,
            firstName,
            lastName,
            dob,
            phone
        );

        res.status(201).json({
            success: true,
            message: 'Patient registered successfully',
            user: result
        });
    } catch (error) {
        next(error);
    }
});


// POST /api/auth/login

router.post('/login', async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                error: 'Email and password required',
                statusCode: 400
            });
        }

        const result = await authService.loginUser(email, password);

        res.status(200).json({
            success: true,
            message: 'Login successful',
            token: result.token,
            user: result.user
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;

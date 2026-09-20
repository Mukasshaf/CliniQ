const express = require('express');
const router = express.Router();
const doctorService = require('../services/doctorService');
const { verifyToken, authorize } = require('../middlewares/auth');


// GET /api/doctor/schedule

router.get('/schedule', verifyToken, authorize(['Doctor', 'Receptionist', 'Admin']), async (req, res, next) => {
    try {
        let doctorId = req.user.entityId; // For doctors
        
        // For receptionists, use query param or get all
        if (req.user.role === 'Receptionist' && req.query.doctorId) {
            doctorId = req.query.doctorId;
        }
        
        const schedule = await doctorService.getDoctorScheduleWithTimeOff(doctorId);

        res.status(200).json({
            success: true,
            data: schedule
        });
    } catch (error) {
        next(error);
    }
});


// GET /api/doctor/time-off

router.get('/time-off', verifyToken, authorize(['Doctor', 'Receptionist', 'Admin']), async (req, res, next) => {
    try {
        let doctorId = req.user.entityId; // For doctors
        
        // For receptionists, use query param or get all
        if (req.user.role === 'Receptionist' && req.query.doctorId) {
            doctorId = req.query.doctorId;
        }
        
        const timeOff = await doctorService.getDoctorTimeOff(doctorId);

        res.status(200).json({
            success: true,
            data: timeOff
        });
    } catch (error) {
        next(error);
    }
});


// POST /api/doctor/time-off

router.post('/time-off', verifyToken, authorize(['Doctor']), async (req, res, next) => {
    try {
        const { startDate, endDate, reason } = req.body;

        if (!startDate) {
            return res.status(400).json({
                success: false,
                error: 'Start date required',
                statusCode: 400
            });
        }

        const timeOff = await doctorService.addTimeOff(
            req.user.entityId,
            startDate,
            endDate,
            reason
        );

        res.status(201).json({
            success: true,
            message: 'Time-off added successfully',
            data: timeOff
        });
    } catch (error) {
        next(error);
    }
});


// GET /api/doctor/patients

router.get('/patients', verifyToken, authorize(['Doctor', 'Receptionist', 'Admin']), async (req, res, next) => {
    try {
        const patients = await doctorService.getDoctorPatients(req.user.entityId, req.user.role);

        res.status(200).json({
            success: true,
            data: patients
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;

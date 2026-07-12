const express = require('express');
const router = express.Router();
const clinicService = require('../services/clinicService');
const { verifyToken } = require('../middlewares/auth');


// GET /api/clinic/departments

router.get('/departments', verifyToken, async (req, res, next) => {
    try {
        const departments = await clinicService.getDepartments();

        res.status(200).json({
            success: true,
            data: departments
        });
    } catch (error) {
        next(error);
    }
});


// GET /api/clinic/doctors

router.get('/doctors', verifyToken, async (req, res, next) => {
    try {
        const departmentId = req.query.departmentId || req.query.department;
        const doctors = await clinicService.getDoctors(departmentId);

        res.status(200).json({
            success: true,
            data: doctors
        });
    } catch (error) {
        next(error);
    }
});


// GET /api/clinic/patients

router.get('/patients', verifyToken, async (req, res, next) => {
    try {
        const patients = await clinicService.getAllPatients();

        res.status(200).json({
            success: true,
            data: patients
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;

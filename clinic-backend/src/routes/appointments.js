const express = require('express');
const router = express.Router();
const appointmentService = require('../services/appointmentService');
const { verifyToken, authorize } = require('../middlewares/auth');


// GET /api/appointments

router.get('/', verifyToken, async (req, res, next) => {
    try {
        const appointments = await appointmentService.getUserAppointments(req.user.role, req.user.entityId);

        res.status(200).json({
            success: true,
            data: appointments
        });
    } catch (error) {
        next(error);
    }
});


// POST /api/appointments
router.post('/', verifyToken, authorize(['Patient', 'Receptionist', 'Admin']), async (req, res, next) => {
    try {
        const { doctorId, date, startTime, serviceIds } = req.body;

        if (!doctorId || !date || !startTime) {
            return res.status(400).json({
                success: false,
                error: 'Doctor ID, Date, and Start Time are required',
                statusCode: 400
            });
        }

        const patientId = req.user.role === 'Patient' ? req.user.entityId : req.body.patientId;
        if (!patientId) {
            return res.status(400).json({
                success: false,
                error: 'Patient ID is required when staff book an appointment',
                statusCode: 400
            });
        }

        const appointment = await appointmentService.bookAppointment(
            patientId,
            doctorId,
            date,
            startTime,
            serviceIds
        );

        res.status(201).json({
            success: true,
            message: 'Appointment booked successfully',
            data: appointment
        });
    } catch (error) {
        next(error);
    }
});


// PATCH /api/appointments/:id/status

router.patch('/:id/status', verifyToken, authorize(['Doctor', 'Receptionist', 'Admin']), async (req, res, next) => {
    try {
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({
                success: false,
                error: 'Status required',
                statusCode: 400
            });
        }

        const appointment = await appointmentService.updateAppointmentStatus(req.params.id, status);

        res.status(200).json({
            success: true,
            message: 'Appointment status updated',
            data: appointment
        });
    } catch (error) {
        next(error);
    }
});


// GET /api/appointments/slots

router.get('/slots', verifyToken, authorize(['Patient', 'Receptionist', 'Admin']), async (req, res, next) => {
    try {
        const { doctorId, date } = req.query;

        if (!doctorId || !date) {
            return res.status(400).json({
                success: false,
                error: 'Doctor ID and date required',
                statusCode: 400
            });
        }

        const slots = await appointmentService.getDoctorSlots(doctorId, date);

        res.status(200).json({
            success: true,
            data: slots
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;

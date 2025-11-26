const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.get('/slots', appointmentController.getSlots);
router.get('/appointments', verifyToken, appointmentController.getAppointments);
router.post('/appointments', verifyToken, appointmentController.bookAppointment);
router.patch('/appointments/:id/status', verifyToken, appointmentController.updateStatus);



module.exports = router;

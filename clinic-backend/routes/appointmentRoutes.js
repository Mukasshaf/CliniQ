const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.get('/slots', appointmentController.getSlots);
router.get('/', verifyToken, appointmentController.getAppointments);
router.post('/', verifyToken, appointmentController.bookAppointment);
router.patch('/:id/status', verifyToken, appointmentController.updateStatus);



module.exports = router;

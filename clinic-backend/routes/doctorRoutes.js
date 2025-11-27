const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctorController');
const { verifyToken, authorize } = require('../middlewares/authMiddleware');

router.get('/schedule', verifyToken, authorize('Doctor', 'Receptionist'), doctorController.getSchedule);
router.post('/time-off', verifyToken, authorize('Doctor'), doctorController.addTimeOff);
router.get('/patients', verifyToken, authorize('Doctor', 'Receptionist'), doctorController.getPatients);

module.exports = router;

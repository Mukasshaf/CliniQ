const express = require('express');
const router = express.Router();
const clinicController = require('../controllers/clinicController');
const { verifyToken, authorize } = require('../middlewares/authMiddleware');

router.get('/departments', clinicController.getDepartments);
router.get('/doctors', clinicController.getDoctors);
router.get('/patients', verifyToken, authorize('Doctor', 'Receptionist'), clinicController.getAllPatients);

module.exports = router;

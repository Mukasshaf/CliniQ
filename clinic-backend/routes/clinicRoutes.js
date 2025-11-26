const express = require('express');
const router = express.Router();
const clinicController = require('../controllers/clinicController');

router.get('/departments', clinicController.getDepartments);
router.get('/doctors', clinicController.getDoctors);

module.exports = router;

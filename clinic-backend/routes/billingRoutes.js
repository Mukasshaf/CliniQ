const express = require('express');
const router = express.Router();
const billingController = require('../controllers/billingController');
const { verifyToken, authorize } = require('../middlewares/authMiddleware');

router.post('/invoices', verifyToken, authorize('Receptionist'), billingController.createInvoice);
router.get('/invoices', verifyToken, authorize('Receptionist', 'Patient'), billingController.getInvoices);
router.patch('/invoices/:id', verifyToken, authorize('Receptionist', 'Patient'), billingController.updateInvoiceStatus); // Patient can "Pay" (update to Paid)
router.get('/unbilled', verifyToken, authorize('Receptionist'), billingController.getUnbilledAppointments);

module.exports = router;

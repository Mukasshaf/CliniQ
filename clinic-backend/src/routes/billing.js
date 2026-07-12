const express = require('express');
const router = express.Router();
const billingService = require('../services/billingService');
const { verifyToken, authorize } = require('../middlewares/auth');


// POST /api/billing/invoices

router.post('/invoices', verifyToken, authorize(['Receptionist', 'Admin']), async (req, res, next) => {
    try {
        const { appointmentId, amount, description } = req.body;

        if (!appointmentId || !amount) {
            return res.status(400).json({
                success: false,
                error: 'Appointment ID and amount required',
                statusCode: 400
            });
        }

        const invoice = await billingService.createInvoice(
            appointmentId,
            amount
        );

        res.status(201).json({
            success: true,
            message: 'Invoice created successfully',
            data: invoice
        });
    } catch (error) {
        next(error);
    }
});

// GET /api/billing/invoices

router.get('/invoices', verifyToken, async (req, res, next) => {
    try {
        const invoices = await billingService.getInvoices(req.user.role, req.user.entityId);

        res.status(200).json({
            success: true,
            data: invoices
        });
    } catch (error) {
        next(error);
    }
});


// PATCH /api/billing/invoices/:id

router.patch('/invoices/:id', verifyToken, authorize(['Receptionist', 'Admin']), async (req, res, next) => {
    try {
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({
                success: false,
                error: 'Status required',
                statusCode: 400
            });
        }

        const invoice = await billingService.updateInvoiceStatus(req.params.id, status);

        res.status(200).json({
            success: true,
            message: 'Invoice status updated',
            data: invoice
        });
    } catch (error) {
        next(error);
    }
});


// GET /api/billing/unbilled

router.get('/unbilled', verifyToken, authorize(['Receptionist', 'Admin']), async (req, res, next) => {
    try {
        const appointments = await billingService.getUnbilledAppointments();

        res.status(200).json({
            success: true,
            data: appointments
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;

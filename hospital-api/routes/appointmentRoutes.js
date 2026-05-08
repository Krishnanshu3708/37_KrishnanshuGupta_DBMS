const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');

router.post('/book', appointmentController.bookAppointment);
router.get('/doctor/:id', appointmentController.getDoctorAppointments);
router.put('/:id/cancel', appointmentController.cancelAppointment);

module.exports = router;

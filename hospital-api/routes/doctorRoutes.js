const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctorController');

router.get('/', doctorController.getAllDoctors);
router.post('/login', doctorController.loginDoctor);
router.get('/:id/dashboard', doctorController.getDoctorDashboard);
router.put('/:id/appointments/:appointmentId/status', doctorController.updateAppointmentStatus);

module.exports = router;

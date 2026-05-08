const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patientController');

router.get('/', patientController.getAllPatients);
router.get('/:id/history', patientController.getPatientHistory);
router.get('/:id/prescriptions', patientController.getPatientPrescriptions);
router.get('/:id/billing', patientController.getPatientBilling);
router.post('/register', patientController.registerPatient);
router.post('/login', patientController.loginPatient);
router.post('/:id/appointments', patientController.bookAppointment);

module.exports = router;

const { Patient, Appointment, Doctor, Prescription, Billing } = require('../models');

exports.getPatientPrescriptions = async (req, res) => {
    try {
        const prescriptions = await Prescription.findAll({
            where: { patient_id: req.params.id },
            include: [{ model: Doctor, attributes: ['first_name', 'last_name', 'specialization'] }],
            order: [['prescription_date', 'DESC']]
        });
        res.json(prescriptions);
    } catch (err) {
        console.error('Prescriptions Error:', err);
        res.status(500).json({ error: err.message });
    }
};

exports.getPatientBilling = async (req, res) => {
    try {
        const bills = await Billing.findAll({
            where: { patient_id: req.params.id },
            include: [{
                model: Appointment,
                include: [{ model: Doctor, attributes: ['first_name', 'last_name', 'specialization'] }]
            }],
            order: [['billing_date', 'DESC']]
        });
        res.json(bills);
    } catch (err) {
        console.error('Billing Error:', err);
        res.status(500).json({ error: err.message });
    }
};

exports.getAllPatients = async (req, res) => {
    try {
        const patients = await Patient.findAll();
        res.json(patients);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getPatientHistory = async (req, res) => {
    try {
        const patient = await Patient.findByPk(req.params.id, {
            include: [{
                model: Appointment,
                include: [Doctor]
            }]
        });
        if (!patient) return res.status(404).json({ error: 'Patient not found' });
        res.json(patient);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const bcrypt = require('bcryptjs');

exports.registerPatient = async (req, res) => {
    try {
        const { first_name, last_name, email, password, phone, gender } = req.body;
        
        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const patient = await Patient.create({
            first_name, last_name, email, phone, gender,
            password: hashedPassword,
            date_of_birth: '2000-01-01',
            address: 'Not Provided',
            city: 'Unknown',
            state: 'Unknown',
            postal_code: '000000'
        });
        res.status(201).json({ message: 'Registration successful', patientId: patient.id });
    } catch (err) {
        if (err.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({ error: 'This email is already registered. Please log in.' });
        }
        console.error('Registration Error:', err);
        res.status(400).json({ error: 'Sorry, we encountered a technical issue while registering your account. Please try again later.' });
    }
};

exports.loginPatient = async (req, res) => {
    try {
        const { email, password } = req.body;
        const patient = await Patient.findOne({ where: { email } });
        
        if (!patient) return res.status(404).json({ error: 'We could not find an account with that email.' });
        if (!patient.password) return res.status(400).json({ error: 'Your account was created on our old system. Please contact support to reset your password.' });

        const validPassword = await bcrypt.compare(password, patient.password);
        if (!validPassword) return res.status(401).json({ error: 'The password you entered is incorrect.' });

        res.json({ message: 'Login successful', patientId: patient.id, first_name: patient.first_name });
    } catch (err) {
        console.error('Login Error:', err);
        res.status(500).json({ error: 'Sorry, our login system is currently down. We are working to fix it!' });
    }
};

exports.bookAppointment = async (req, res) => {
    try {
        const patient_id = req.params.id;
        const { doctor_id, appointment_date, appointment_time, reason_for_visit } = req.body;
        
        if (!doctor_id || !appointment_date || !appointment_time) {
            return res.status(400).json({ error: 'Please provide doctor, date, and time.' });
        }

        const appointment = await Appointment.create({
            patient_id,
            doctor_id,
            appointment_date: new Date(`${appointment_date}T${appointment_time}`),
            notes: reason_for_visit || 'General Consultation',
            status: 'Scheduled'
        });

        res.status(201).json({ message: 'Appointment booked successfully', appointment });
    } catch (err) {
        console.error('Booking Error:', err);
        res.status(500).json({ error: 'Failed to book appointment' });
    }
};

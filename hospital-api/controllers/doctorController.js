const { Doctor, Appointment, Patient } = require('../models');
const bcrypt = require('bcryptjs');

exports.getAllDoctors = async (req, res) => {
    try {
        const doctors = await Doctor.findAll();
        res.json(doctors);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.loginDoctor = async (req, res) => {
    try {
        const { email, password } = req.body;
        const doctor = await Doctor.findOne({ where: { email } });
        
        if (!doctor) return res.status(404).json({ error: 'Doctor account not found in database.' });
        if (!doctor.password) return res.status(400).json({ error: 'Your account was created on our old system without a secure password.' });

        const validPassword = await bcrypt.compare(password, doctor.password);
        if (!validPassword) return res.status(401).json({ error: 'Invalid password. Please try again.' });

        res.json({ message: 'Login successful', doctorId: doctor.id, first_name: doctor.first_name, last_name: doctor.last_name, specialization: doctor.specialization });
    } catch (err) {
        console.error('Login Error:', err);
        res.status(500).json({ error: 'System error during login.' });
    }
};

exports.getDoctorDashboard = async (req, res) => {
    try {
        const doctor = await Doctor.findByPk(req.params.id, {
            include: [{
                model: Appointment,
                include: [Patient]
            }]
        });
        
        if (!doctor) return res.status(404).json({ error: 'Doctor profile not found.' });
        res.json(doctor);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateAppointmentStatus = async (req, res) => {
    try {
        const { appointmentId } = req.params;
        const { status } = req.body;
        
        const appointment = await Appointment.findByPk(appointmentId);
        if (!appointment) {
            return res.status(404).json({ error: 'Appointment not found' });
        }
        
        appointment.status = status;
        await appointment.save();
        
        res.json({ message: 'Status updated successfully', appointment });
    } catch (err) {
        console.error("Status Update Error:", err);
        res.status(500).json({ error: 'Failed to update appointment status' });
    }
};

const sequelize = require('../config/database');
const Patient = require('./Patient');
const Doctor = require('./Doctor');
const Appointment = require('./Appointment');
const Prescription = require('./Prescription');
const Billing = require('./Billing');

// Define Relationships
Patient.hasMany(Appointment, { foreignKey: 'patient_id' });
Appointment.belongsTo(Patient, { foreignKey: 'patient_id' });

Doctor.hasMany(Appointment, { foreignKey: 'doctor_id' });
Appointment.belongsTo(Doctor, { foreignKey: 'doctor_id' });

Appointment.hasMany(Prescription, { foreignKey: 'appointment_id' });
Prescription.belongsTo(Appointment, { foreignKey: 'appointment_id' });

Patient.hasMany(Prescription, { foreignKey: 'patient_id' });
Prescription.belongsTo(Patient, { foreignKey: 'patient_id' });

Doctor.hasMany(Prescription, { foreignKey: 'doctor_id' });
Prescription.belongsTo(Doctor, { foreignKey: 'doctor_id' });

Patient.hasMany(Billing, { foreignKey: 'patient_id' });
Billing.belongsTo(Patient, { foreignKey: 'patient_id' });

Appointment.hasOne(Billing, { foreignKey: 'appointment_id' });
Billing.belongsTo(Appointment, { foreignKey: 'appointment_id' });

module.exports = {
    sequelize,
    Patient,
    Doctor,
    Appointment,
    Prescription,
    Billing
};

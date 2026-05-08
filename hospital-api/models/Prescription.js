const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Prescription = sequelize.define('Prescription', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'PrescriptionID'
    },
    appointment_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'AppointmentID'
    },
    patient_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'PatientID'
    },
    doctor_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'DoctorID'
    },
    medication_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        field: 'MedicationName'
    },
    dosage: {
        type: DataTypes.STRING(50),
        allowNull: false,
        field: 'Dosage'
    },
    frequency: {
        type: DataTypes.STRING(50),
        allowNull: false,
        field: 'Frequency'
    },
    duration: {
        type: DataTypes.STRING(50),
        allowNull: false,
        field: 'Duration'
    },
    instructions: {
        type: DataTypes.TEXT,
        field: 'Instructions'
    },
    prescription_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        field: 'PrescriptionDate'
    },
    expiry_date: {
        type: DataTypes.DATEONLY,
        field: 'ExpiryDate'
    },
    refills_remaining: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        field: 'RefillsRemaining'
    },
    status: {
        type: DataTypes.ENUM('Active', 'Expired', 'Cancelled'),
        defaultValue: 'Active',
        field: 'Status'
    }
}, {
    tableName: 'Prescriptions',
    timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt'
});

module.exports = Prescription;

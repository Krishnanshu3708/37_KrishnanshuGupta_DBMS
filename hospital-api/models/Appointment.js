const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Appointment = sequelize.define('Appointment', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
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
    appointment_date: {
        type: DataTypes.DATE, // Maps to datetime in MySQL
        allowNull: false,
        field: 'AppointmentDate'
    },
    duration: {
        type: DataTypes.INTEGER,
        defaultValue: 30,
        field: 'Duration'
    },
    status: {
        type: DataTypes.ENUM('Scheduled', 'Completed', 'Cancelled', 'No-Show'),
        defaultValue: 'Scheduled',
        field: 'Status'
    },
    notes: {
        type: DataTypes.TEXT,
        field: 'Notes'
    },
    room_number: {
        type: DataTypes.STRING(10),
        field: 'RoomNumber'
    }
}, {
    tableName: 'Appointments',
    timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt'
});

module.exports = Appointment;

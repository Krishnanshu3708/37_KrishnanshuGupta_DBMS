const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Doctor = sequelize.define('Doctor', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'DoctorID'
    },
    first_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
        field: 'FirstName'
    },
    last_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
        field: 'LastName'
    },
    email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
        field: 'Email',
        validate: { isEmail: true }
    },
    password: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: 'password'
    },
    phone: {
        type: DataTypes.STRING(15),
        field: 'PhoneNumber'
    },
    specialization: {
        type: DataTypes.STRING(100),
        allowNull: false,
        field: 'Specialization'
    },
    license_number: {
        type: DataTypes.STRING(50),
        allowNull: false,
        field: 'LicenseNumber'
    },
    experience_years: {
        type: DataTypes.INTEGER,
        field: 'YearsOfExperience'
    },

    availability_schedule: {
        type: DataTypes.STRING(100),
        field: 'Availability'
    },
    office_location: {
        type: DataTypes.STRING(255),
        field: 'OfficeLocation'
    },
    qualifications: {
        type: DataTypes.STRING(255),
        field: 'Qualifications'
    },
    status: {
        type: DataTypes.ENUM('Active', 'Inactive', 'On Leave'),
        field: 'Status',
        defaultValue: 'Active'
    }
}, {
    tableName: 'Doctors',
    timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt'
});

module.exports = Doctor;

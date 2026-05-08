const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Patient = sequelize.define('Patient', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'PatientID'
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
        allowNull: true,
        unique: true,
        field: 'Email',
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: 'password'
    },
    phone: {
        type: DataTypes.STRING(20),
        field: 'PhoneNumber'
    },
    date_of_birth: {
        type: DataTypes.DATEONLY,
        field: 'DateOfBirth'
    },
    gender: {
        type: DataTypes.ENUM('Male', 'Female', 'Other'),
        allowNull: false,
        field: 'Gender'
    },
    address: {
        type: DataTypes.TEXT,
        field: 'Address'
    },
    city: {
        type: DataTypes.STRING(50),
        field: 'City'
    },
    state: {
        type: DataTypes.STRING(50),
        field: 'State'
    },
    postal_code: {
        type: DataTypes.STRING(10),
        field: 'PostalCode'
    }
}, {
    tableName: 'Patients',
    timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt'
});

module.exports = Patient;

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Billing = sequelize.define('Billing', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'BillingID'
    },
    appointment_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        field: 'AppointmentID'
    },
    patient_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'PatientID'
    },
    consultation_fee: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        field: 'ConsultationFee'
    },
    procedure_fee: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0.00, field: 'ProcedureFee' },
    medication_cost: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0.00, field: 'MedicationCost' },
    lab_test_cost: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0.00, field: 'LabTestCost' },
    other_charges: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0.00, field: 'OtherCharges' },
    discount: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0.00, field: 'Discount' },
    total_amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false, field: 'TotalAmount' },
    amount_paid: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0.00, field: 'AmountPaid' },
    payment_status: {
        type: DataTypes.ENUM('Pending', 'Partial', 'Paid', 'Overdue'),
        defaultValue: 'Pending',
        field: 'PaymentStatus'
    },
    payment_method: {
        type: DataTypes.ENUM('Cash', 'Credit Card', 'Debit Card', 'Insurance', 'Online Transfer'),
        defaultValue: 'Cash',
        field: 'PaymentMethod'
    },
    billing_date: { type: DataTypes.DATEONLY, allowNull: false, field: 'BillingDate' },
    due_date: { type: DataTypes.DATEONLY, allowNull: false, field: 'DueDate' },
    paid_date: { type: DataTypes.DATEONLY, field: 'PaidDate' },
    notes: { type: DataTypes.TEXT, field: 'Notes' }
}, {
    tableName: 'Billing',
    timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt'
});

module.exports = Billing;

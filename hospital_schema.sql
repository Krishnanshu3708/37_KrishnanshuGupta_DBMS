-- Create Database
CREATE DATABASE IF NOT EXISTS hospital_management;
USE hospital_management;

-- 1. Patients Table
CREATE TABLE IF NOT EXISTS Patients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    date_of_birth DATE,
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    address TEXT,
    blood_group VARCHAR(5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Doctors Table
CREATE TABLE IF NOT EXISTS Doctors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    specialization VARCHAR(100) NOT NULL,
    experience_years INT,
    consultation_fee DECIMAL(10, 2) NOT NULL,
    availability_schedule JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3. Appointments Table
CREATE TABLE IF NOT EXISTS Appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status ENUM('Scheduled', 'Completed', 'Cancelled', 'No Show') DEFAULT 'Scheduled',
    reason_for_visit TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES Patients(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES Doctors(id) ON DELETE CASCADE
);

-- 4. Prescriptions Table
CREATE TABLE IF NOT EXISTS Prescriptions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    appointment_id INT NOT NULL,
    medication_name VARCHAR(100) NOT NULL,
    dosage VARCHAR(50) NOT NULL,
    frequency VARCHAR(50) NOT NULL,
    duration_days INT NOT NULL,
    instructions TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (appointment_id) REFERENCES Appointments(id) ON DELETE CASCADE
);

-- 5. Billing Table
CREATE TABLE IF NOT EXISTS Billing (
    id INT AUTO_INCREMENT PRIMARY KEY,
    appointment_id INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    amount_paid DECIMAL(10, 2) DEFAULT 0.00,
    payment_status ENUM('Pending', 'Partial', 'Paid') DEFAULT 'Pending',
    payment_method ENUM('Cash', 'Card', 'Insurance', 'Online') NULL,
    invoice_date DATE DEFAULT (CURRENT_DATE),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (appointment_id) REFERENCES Appointments(id) ON DELETE CASCADE,
    UNIQUE(appointment_id)
);

-- Insert Sample Data
INSERT INTO Patients (first_name, last_name, email, phone, date_of_birth, gender, blood_group) VALUES
('Rajesh', 'Kumar', 'rajesh.k@example.com', '9876543210', '1985-06-15', 'Male', 'O+'),
('Priya', 'Sharma', 'priya.s@example.com', '9876543211', '1992-04-20', 'Female', 'A+'),
('Anil', 'Patel', 'anil.p@example.com', '9876543212', '1978-11-05', 'Male', 'B+'),
('Meera', 'Singh', 'meera.s@example.com', '9876543213', '1988-08-12', 'Female', 'AB-'),
('Vijay', 'Desai', 'vijay.d@example.com', '9876543214', '1995-12-30', 'Male', 'O-');

INSERT INTO Doctors (first_name, last_name, email, phone, specialization, experience_years, consultation_fee) VALUES
('Ramesh', 'Gupta', 'dr.ramesh@example.com', '9988776655', 'Cardiology', 15, 1000.00),
('Anjali', 'Verma', 'dr.anjali@example.com', '9988776656', 'Internal Medicine', 10, 800.00),
('Ravi', 'Rao', 'dr.ravi@example.com', '9988776657', 'Orthopedics', 12, 900.00),
('Neha', 'Jain', 'dr.neha@example.com', '9988776658', 'Pediatrics', 8, 700.00),
('Sanjay', 'Mishra', 'dr.sanjay@example.com', '9988776659', 'Neurology', 20, 1500.00);

-- Note: In actual usage, JSON for availability needs specific formatting.
-- Ensure we have some scheduled, completed, and cancelled appointments.
INSERT INTO Appointments (patient_id, doctor_id, appointment_date, appointment_time, status, reason_for_visit) VALUES
(1, 1, CURDATE() + INTERVAL 1 DAY, '10:00:00', 'Scheduled', 'Routine heart checkup'),
(2, 2, CURDATE(), '11:30:00', 'Completed', 'Fever and cold'),
(3, 3, CURDATE() - INTERVAL 2 DAY, '09:00:00', 'Completed', 'Knee pain'),
(4, 4, CURDATE() + INTERVAL 3 DAY, '14:00:00', 'Scheduled', 'Child vaccination'),
(5, 5, CURDATE() - INTERVAL 1 DAY, '16:00:00', 'Cancelled', 'Headache consultation'),
(1, 2, CURDATE() - INTERVAL 10 DAY, '10:30:00', 'Completed', 'Annual physical'),
(2, 1, CURDATE() + INTERVAL 5 DAY, '12:00:00', 'Scheduled', 'Chest pain check');

INSERT INTO Prescriptions (appointment_id, medication_name, dosage, frequency, duration_days, instructions) VALUES
(2, 'Paracetamol', '500mg', 'Twice a day', 5, 'Take after meals'),
(2, 'Cetirizine', '10mg', 'Once a night', 5, 'May cause drowsiness'),
(3, 'Ibuprofen', '400mg', 'As needed', 7, 'Take for pain'),
(6, 'Vitamin D', '60K IU', 'Once a week', 28, 'Take after breakfast');

INSERT INTO Billing (appointment_id, total_amount, amount_paid, payment_status, payment_method) VALUES
(2, 850.00, 850.00, 'Paid', 'Card'),
(3, 1000.00, 1000.00, 'Paid', 'Online'),
(6, 800.00, 800.00, 'Paid', 'Cash');

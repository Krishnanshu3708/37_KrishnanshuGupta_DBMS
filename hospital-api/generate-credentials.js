require('dotenv').config();
const { Sequelize } = require('sequelize');
const bcrypt = require('bcryptjs');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const sequelize = new Sequelize(
    process.env.DB_NAME, 
    process.env.DB_USER, 
    process.env.DB_PASSWORD, 
    { host: process.env.DB_HOST, dialect: 'mysql', logging: false }
);

async function generatePDF() {
    try {
        await sequelize.authenticate();
        
        console.log('Syncing patient passwords...');
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash("patient123", salt);
        
        // Give everyone who lacks a password "patient123"
        await sequelize.query(`UPDATE Patients SET password = ? WHERE password IS NULL;`, {
            replacements: [hash]
        });

        // Pull Data
        const [patients] = await sequelize.query('SELECT FirstName, LastName, Email FROM Patients;');
        const [doctors] = await sequelize.query('SELECT FirstName, LastName, Specialization, Email FROM Doctors;');

        console.log('Generating PDF Document...');
        
        const doc = new PDFDocument({ margin: 50 });
        const outputPath = path.join(__dirname, '..', 'System_Testing_Credentials.pdf');
        
        // Wait for file creation stream to cleanly finish
        const writeStream = fs.createWriteStream(outputPath);
        doc.pipe(writeStream);

        // Header
        doc.fontSize(24).font('Helvetica-Bold').text('System Testing Credentials', { align: 'center' });
        doc.moveDown(0.5);
        doc.fontSize(12).font('Helvetica').fillColor('gray').text('Hospital Management System - Auto Generated Sheet', { align: 'center' });
        doc.moveDown(2);

        // General Info
        doc.fillColor('black').fontSize(14).font('Helvetica-Bold').text('Default System Passwords:');
        doc.fontSize(12).font('Helvetica').text('All User Profiles listed below have been reset to use the exact passwords specified here for easy local testing.', { align: 'justify' });
        doc.moveDown();
        
        doc.font('Helvetica-Bold').text('- Patient Default Password: ', { continued: true }).font('Helvetica').text('patient123');
        doc.font('Helvetica-Bold').text('- Doctor Default Password: ', { continued: true }).font('Helvetica').text('doc123');
        doc.font('Helvetica-Bold').text('- Admin Default Password: ', { continued: true }).font('Helvetica').text('admin123');
        doc.moveDown(2);

        // DOCTORS SECTION
        doc.fontSize(16).font('Helvetica-Bold').fillColor('#0284c7').text('Doctor Accounts');
        doc.moveTo(50, doc.y).lineTo(550, doc.y).strokeColor('#0284c7').stroke();
        doc.moveDown();
        
        doc.fillColor('black');
        if (doctors.length > 0) {
            doctors.forEach(docRow => {
                doc.fontSize(12).font('Helvetica-Bold').text(`${docRow.FirstName} ${docRow.LastName} `, { continued: true })
                   .font('Helvetica').fillColor('gray').text(`(${docRow.Specialization})`);
                doc.fillColor('black').text(`Email: ${docRow.Email}`);
                doc.moveDown(0.5);
            });
        } else {
            doc.text('No doctors found in database.');
        }

        doc.moveDown();

        // PATIENTS SECTION
        doc.fontSize(16).font('Helvetica-Bold').fillColor('#059669').text('Patient Accounts');
        doc.moveTo(50, doc.y).lineTo(550, doc.y).strokeColor('#059669').stroke();
        doc.moveDown();
        
        doc.fillColor('black');
        if (patients.length > 0) {
            patients.forEach(patRow => {
                doc.fontSize(12).font('Helvetica-Bold').text(`${patRow.FirstName} ${patRow.LastName}`);
                doc.font('Helvetica').text(`Email: ${patRow.Email}`);
                doc.moveDown(0.5);
            });
        } else {
            doc.text('No patients found in database.');
        }

        doc.end();

        writeStream.on('finish', () => {
            console.log(`\n✅ PDF successfully generated at: ${outputPath}`);
            process.exit(0);
        });

        writeStream.on('error', (err) => {
            console.error('Error writing PDF stream:', err);
            process.exit(1);
        });

    } catch (err) {
        console.error('Failed to generate PDF', err);
        process.exit(1);
    }
}

generatePDF();

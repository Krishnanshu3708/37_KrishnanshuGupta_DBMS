require('dotenv').config();
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    process.env.DB_NAME, 
    process.env.DB_USER, 
    process.env.DB_PASSWORD, 
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: false
    }
);

async function deletePatient() {
    const patientId = process.argv[2];

    if (!patientId) {
        console.log('\n❌ Usage: node delete-patient.js <PatientID>');
        console.log('Example:  node delete-patient.js 8\n');
        process.exit(1);
    }

    try {
        await sequelize.authenticate();
        
        // Execute DELETE query
        const [results] = await sequelize.query(`DELETE FROM Patients WHERE PatientID = ?`, {
            replacements: [patientId]
        });
        
        console.log(`\n✅ Database updated! Patient with ID [${patientId}] was successfully deleted.`);
        console.log('Run `node view-patients.js` to see the updated table.\n');
        
        process.exit(0);
    } catch(err) {
        console.error('\n❌ Failed to query database:', err);
        process.exit(1);
    }
}

deletePatient();

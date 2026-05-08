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

async function viewPatients() {
    try {
        await sequelize.authenticate();
        console.log('\n=======================================');
        console.log('   REGISTERED PATIENTS DATABASE DUMP    ');
        console.log('=======================================\n');
        
        const [results] = await sequelize.query('SELECT PatientID, FirstName, LastName, Email, password FROM Patients ORDER BY PatientID DESC;');
        
        if (results.length === 0) {
            console.log('No patients found in the database.');
        } else {
            console.table(results);
        }

        console.log('\nNote: Raw passwords are NOT visible because they are secured using bcrypt hashing.\n');
        process.exit(0);
    } catch(err) {
        console.error('Failed to query database:', err);
        process.exit(1);
    }
}

viewPatients();

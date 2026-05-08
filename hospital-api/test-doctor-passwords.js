require('dotenv').config();
const { Sequelize } = require('sequelize');
const bcrypt = require('bcryptjs');

const sequelize = new Sequelize(
    process.env.DB_NAME, 
    process.env.DB_USER, 
    process.env.DB_PASSWORD, 
    { host: process.env.DB_HOST, dialect: 'mysql', logging: false }
);

async function generateDoctorPasswords() {
    try {
        await sequelize.authenticate();
        
        const salt = await bcrypt.genSalt(10);
        // By default, let's give every doctor a password of "doc123"
        const hash = await bcrypt.hash("doc123", salt);
        
        await sequelize.query(`UPDATE Doctors SET password = ? WHERE password IS NULL;`, {
            replacements: [hash]
        });

        console.log('\n✅ Successfully set the default password "doc123" for all existing Doctors in your database!');
        
        // Print Dr. Sanjay Mishra and others
        const [results] = await sequelize.query('SELECT DoctorID, FirstName, LastName, Email FROM Doctors;');
        console.table(results);
        
        process.exit(0);
    } catch(err) {
        console.error('Failed to configure test accounts', err);
        process.exit(1);
    }
}

generateDoctorPasswords();

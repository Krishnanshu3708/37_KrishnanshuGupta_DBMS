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

async function fixDB() {
    try {
        await sequelize.authenticate();
        console.log('Connected to MySQL...');
        
        // Add password column safely
        try {
            await sequelize.query('ALTER TABLE Patients ADD COLUMN password VARCHAR(255);');
            console.log('Successfully added password column to Patients table.');
        } catch(e) {
            if (e.message.includes('Duplicate column name')) {
                console.log('Password column already exists!');
            } else {
                console.log('Error adding column: ', e.message);
            }
        }

        console.log('Database patching complete.');
        process.exit(0);
    } catch(err) {
        console.error('Connection failed:', err);
        process.exit(1);
    }
}

fixDB();

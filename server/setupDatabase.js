const mysql = require('mysql2/promise');
require('dotenv').config();
const fs = require('fs');
const path = require('path');

const setupDatabase = async () => {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            multipleStatements: true // Allow executing multiple SQL statements
        });

        console.log('Connected to MySQL server.');

        // Read event_booking.sql file
        const schemaPath = path.join(__dirname, 'event_booking.sql');
        const sql = fs.readFileSync(schemaPath, 'utf8');

        // Execute SQL script
        await connection.query(sql);

        console.log('Database setup completed successfully!');
        console.log('Tables created and seed data inserted.');

        await connection.end();
    } catch (error) {
        console.error('Error setting up database:', error);
    }
};

setupDatabase();

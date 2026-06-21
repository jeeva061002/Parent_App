/**
 * Server Entry Point
 * Loads environment variables and starts the Express server.
 */

require('dotenv').config();

const app = require('./src/app');
const pool = require('./src/config/db');

const PORT = process.env.PORT || 3000;

console.log("ENV PORT =", process.env.PORT);
console.log("PORT =", PORT);

/**
 * Initialize database tables and start the server.
 */
async function startServer() {
  try {
    // Test database connection
    const connection = await pool.getConnection();
    console.log('✅ MySQL connected successfully');

    // Create tables if they don't exist
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        is_verified BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS otp_codes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(150) NOT NULL,
        otp VARCHAR(10) NOT NULL,
        expires_at DATETIME NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Insert a test student if table is empty
    const [students] = await connection.query('SELECT COUNT(*) as count FROM students');
    if (students[0].count === 0) {
      await connection.query('INSERT INTO students (admission_no, name, class, section, roll_no, parent_id) VALUES (?, ?, ?, ?, ?, ?)', ['ADM12345', 'Rahul Kumar', '8', 'A', 1, 1]);
      console.log('✅ Test student inserted: ADM12345');
    }

    console.log('✅ Database tables ready');
    connection.release();

    // Start Express server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📚 API Docs available at http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
}

startServer();

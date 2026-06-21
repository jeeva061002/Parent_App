/**
 * User Model
 * Database operations for the users table.
 */

const pool = require('../config/db');

const UserModel = {
  /**
   * Find a user by email address.
   * @param {string} email - The user's email.
   * @returns {Object|null} The user record or null.
   */
  async findByEmail(email) {
    const [rows] = await pool.query(
      'SELECT id, name, email, is_verified, created_at FROM users WHERE email = ?',
      [email]
    );
    return rows.length > 0 ? rows[0] : null;
  },

  /**
   * Find a user by ID.
   * @param {number} id - The user's ID.
   * @returns {Object|null} The user record or null.
   */
  async findById(id) {
    const [rows] = await pool.query(
      'SELECT id, name, email, is_verified, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows.length > 0 ? rows[0] : null;
  },

  /**
   * Create a new user.
   * @param {string} name - The user's name.
   * @param {string} email - The user's email.
   * @returns {Object} The created user record.
   */
  async create(name, email) {
    const [result] = await pool.query(
      'INSERT INTO users (name, email, is_verified) VALUES (?, ?, TRUE)',
      [name, email]
    );
    return {
      id: result.insertId,
      name,
      email,
      is_verified: true,
    };
  },
};

module.exports = UserModel;

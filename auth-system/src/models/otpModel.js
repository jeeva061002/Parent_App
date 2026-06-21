/**
 * OTP Model
 * Database operations for the otp_codes table.
 */

const pool = require('../config/db');

const OtpModel = {
  /**
   * Save a new OTP record.
   * @param {string} email - The email to associate with the OTP.
   * @param {string} otp - The generated OTP code.
   * @param {Date} expiresAt - The expiration datetime.
   * @returns {Object} The insert result.
   */
  async create(email, otp, expiresAt) {
    const [result] = await pool.query(
      'INSERT INTO otp_codes (email, otp, expires_at) VALUES (?, ?, ?)',
      [email, otp, expiresAt]
    );
    return result;
  },

  /**
   * Find the latest OTP for an email.
   * @param {string} email - The email to look up.
   * @returns {Object|null} The latest OTP record or null.
   */
  async findLatestByEmail(email) {
    const [rows] = await pool.query(
      'SELECT * FROM otp_codes WHERE email = ? ORDER BY created_at DESC LIMIT 1',
      [email]
    );
    return rows.length > 0 ? rows[0] : null;
  },

  /**
   * Delete all OTP records for a given email.
   * @param {string} email - The email whose OTPs to delete.
   * @returns {Object} The delete result.
   */
  async deleteByEmail(email) {
    const [result] = await pool.query(
      'DELETE FROM otp_codes WHERE email = ?',
      [email]
    );
    return result;
  },

  /**
   * Delete all expired OTP records (cleanup).
   * @returns {Object} The delete result.
   */
  async deleteExpired() {
    const [result] = await pool.query(
      'DELETE FROM otp_codes WHERE expires_at < NOW()'
    );
    return result;
  },
};

module.exports = OtpModel;

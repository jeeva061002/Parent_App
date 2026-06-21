/**
 * JWT Service
 * Handles JSON Web Token generation and verification.
 */

const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key';
const JWT_EXPIRY = '1d';

const JwtService = {
  /**
   * Generate a JWT token for a user.
   * @param {{ id: number, email: string }} payload - The user data to encode.
   * @returns {string} The signed JWT token.
   */
  generateToken(payload) {
    return jwt.sign(
      { id: payload.id, email: payload.email },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRY }
    );
  },

  /**
   * Verify and decode a JWT token.
   * @param {string} token - The JWT token to verify.
   * @returns {Object} The decoded token payload.
   * @throws {Error} If the token is invalid or expired.
   */
  verifyToken(token) {
    return jwt.verify(token, JWT_SECRET);
  },
};

module.exports = JwtService;

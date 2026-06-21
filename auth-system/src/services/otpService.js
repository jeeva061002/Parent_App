/**
 * OTP Service
 * Business logic for generating, storing, and verifying OTPs.
 */

const generateOtp = require('../utils/generateOtp');
const OtpModel = require('../models/otpModel');

const OTP_EXPIRY_MINUTES = 5;

const OtpService = {
  /**
   * Generate a new OTP, store it in the database, and return it.
   * Deletes any previous OTPs for the same email first.
   * @param {string} email - The email to generate OTP for.
   * @returns {string} The generated OTP code.
   */
  async createOtp(email) {
    // Delete any existing OTPs for this email
    await OtpModel.deleteByEmail(email);

    const otp = generateOtp();
    const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

    await OtpModel.create(email, otp, expiresAt);
    return otp;
  },

  /**
   * Verify an OTP for a given email.
   * Checks existence, expiration, and code match.
   * @param {string} email - The email to verify.
   * @param {string} otp - The OTP code to verify.
   * @returns {{ valid: boolean, message: string }} Verification result.
   */
  async verifyOtp(email, otp) {
    const record = await OtpModel.findLatestByEmail(email);

    if (!record) {
      return { valid: false, message: 'No OTP found for this email. Please request a new one.' };
    }

    // Check expiration
    if (new Date(record.expires_at) < new Date()) {
      await OtpModel.deleteByEmail(email);
      return { valid: false, message: 'OTP has expired. Please request a new one.' };
    }

    // Compare OTP
    if (record.otp !== otp) {
      return { valid: false, message: 'Invalid OTP. Please try again.' };
    }

    // OTP is valid — clean up
    await OtpModel.deleteByEmail(email);
    return { valid: true, message: 'OTP verified successfully.' };
  },

  /**
   * Clean up all expired OTP records from the database.
   * @returns {number} Number of deleted records.
   */
  async cleanupExpiredOtps() {
    const result = await OtpModel.deleteExpired();
    return result.affectedRows;
  },
};

module.exports = OtpService;

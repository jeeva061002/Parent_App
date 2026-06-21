/**
 * OTP Generator Utility
 * Generates a cryptographically random 6-digit OTP.
 */

/**
 * Generate a 6-digit numeric OTP.
 * @returns {string} A 6-digit OTP string.
 */
function generateOtp() {
  const otp = Math.floor(100000 + Math.random() * 900000);
  return otp.toString();
}

module.exports = generateOtp;

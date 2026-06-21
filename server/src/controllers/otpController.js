const otpService = require('../services/otpService');
const emailService = require('../services/emailService');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * POST /api/send-otp
 * Body: { email: string }
 */
async function sendOTP(req, res, next) {
  try {
    const { email } = req.body;

    if (!email || typeof email !== 'string') {
      return res.status(400).json({ success: false, message: 'Email is required.' });
    }

    const trimmedEmail = email.trim().toLowerCase();

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      return res.status(400).json({ success: false, message: 'Invalid email format.' });
    }

    const otp = otpService.generateOTP(trimmedEmail);
    await emailService.sendOTPEmail(trimmedEmail, otp);

    return res.status(200).json({ success: true, message: 'OTP sent successfully.' });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/verify-otp
 * Body: { email: string, otp: string }
 */
async function verifyOTP(req, res, next) {
  try {
    const { email, otp } = req.body;

    if (!email || typeof email !== 'string') {
      return res.status(400).json({ success: false, message: 'Email is required.' });
    }

    if (!otp) {
      return res.status(400).json({ success: false, message: 'OTP is required.' });
    }

    const trimmedEmail = email.trim().toLowerCase();
    const result = otpService.verifyOTP(trimmedEmail, otp);

    const statusCode = result.success ? 200 : 400;
    return res.status(statusCode).json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = { sendOTP, verifyOTP };

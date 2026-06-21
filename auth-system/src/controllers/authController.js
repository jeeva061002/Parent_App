/**
 * Auth Controller
 * Handles all authentication-related request logic.
 */

const { validationResult } = require('express-validator');
const OtpService = require('../services/otpService');
const EmailService = require('../services/emailService');
const JwtService = require('../services/jwtService');
const UserModel = require('../models/userModel');

const AuthController = {
  /**
   * POST /api/auth/send-otp
   * Generate and send an OTP to the provided email.
   */
  async sendOtp(req, res) {
    try {
      // Check validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed.',
          errors: errors.array().map((e) => e.msg),
        });
      }

      const { email } = req.body;

      // Generate and store OTP
      const otp = await OtpService.createOtp(email);

      // Send OTP via email
      await EmailService.sendOtpEmail(email, otp);

      return res.status(200).json({
        success: true,
        message: 'OTP sent successfully.',
        testOtp: otp
      });
    } catch (error) {
      console.error('Send OTP Error:', error.message);
      return res.status(400).json({
        success: false,
        message: error.message || 'Failed to send OTP. Please try again later.',
      });
    }
  },

  /**
   * POST /api/auth/verify-otp
   * Verify OTP, create user if not exists, and return JWT.
   */
  async verifyOtp(req, res) {
    try {
      // Check validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed.',
          errors: errors.array().map((e) => e.msg),
        });
      }

      const { name, email, otp } = req.body;

      // Verify OTP
      const verification = await OtpService.verifyOtp(email, otp);

      if (!verification.valid) {
        return res.status(400).json({
          success: false,
          message: verification.message,
        });
      }

      // Find or create user
      let user = await UserModel.findByEmail(email);

      if (!user) {
        user = await UserModel.create(name, email);
      }

      // Generate JWT
      const token = JwtService.generateToken({ id: user.id, email: user.email });

      return res.status(200).json({
        success: true,
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      });
    } catch (error) {
      console.error('Verify OTP Error:', error.message);
      return res.status(500).json({
        success: false,
        message: 'Failed to verify OTP. Please try again later.',
      });
    }
  },

  /**
   * POST /api/auth/login
   * Login an existing user and return a JWT.
   */
  async login(req, res) {
    try {
      // Check validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed.',
          errors: errors.array().map((e) => e.msg),
        });
      }

      const { email } = req.body;

      // Check if user exists
      const user = await UserModel.findByEmail(email);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found. Please register first.',
        });
      }

      // Generate JWT
      const token = JwtService.generateToken({ id: user.id, email: user.email });

      return res.status(200).json({
        success: true,
        token,
      });
    } catch (error) {
      console.error('Login Error:', error.message);
      return res.status(500).json({
        success: false,
        message: 'Login failed. Please try again later.',
      });
    }
  },

  /**
   * GET /api/auth/profile
   * Return the authenticated user's profile.
   * Requires authMiddleware.
   */
  async getProfile(req, res) {
    try {
      return res.status(200).json({
        id: req.user.id,
        name: req.user.name,
        email: req.user.email,
      });
    } catch (error) {
      console.error('Profile Error:', error.message);
      return res.status(500).json({
        success: false,
        message: 'Failed to fetch profile.',
      });
    }
  },
};

module.exports = AuthController;

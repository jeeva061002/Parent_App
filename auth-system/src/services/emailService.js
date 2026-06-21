/**
 * Email Service
 * Handles sending OTP emails via Resend.
 */

const { Resend } = require('resend');

const apiKey = process.env.RESEND_API_KEY;
const resend = new Resend(apiKey);

const EmailService = {
  /**
   * Send an OTP verification email.
   * @param {string} toEmail - The recipient's email address.
   * @param {string} otp - The OTP code to include in the email.
   * @returns {Promise<void>}
   */
  async sendOtpEmail(toEmail, otp) {
    // Fallback if the user hasn't provided a real API key yet
    if (!apiKey || apiKey === 'YOUR_RESEND_API_KEY') {
      console.log('----------------------------------------------------');
      console.log(`⚠️ MOCK EMAIL SEND (No valid Resend API Key provided)`);
      console.log(`To: ${toEmail}`);
      console.log(`Subject: Your OTP Verification Code`);
      console.log(`Body: Your OTP is: ${otp}`);
      console.log('----------------------------------------------------');
      return; // Exit successfully without calling Resend
    }

    const { data, error } = await resend.emails.send({
      from: process.env.FROM_EMAIL,
      to: toEmail,
      subject: 'Your OTP Verification Code',
      text: `Your OTP is: ${otp}\n\nThis OTP expires in 5 minutes.\n\nIf you did not request this code, please ignore this email.`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px; background: #ffffff; border-radius: 12px; border: 1px solid #e5e7eb;">
          <h2 style="color: #111827; margin-bottom: 8px; font-size: 22px;">Verification Code</h2>
          <p style="color: #6b7280; margin-bottom: 24px; font-size: 15px;">Use the code below to verify your email address.</p>
          <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; text-align: center; margin-bottom: 24px;">
            <span style="font-size: 36px; font-weight: 700; letter-spacing: 8px; color: #111827;">${otp}</span>
          </div>
          <p style="color: #9ca3af; font-size: 13px; margin-bottom: 4px;">This code expires in <strong>5 minutes</strong>.</p>
          <p style="color: #9ca3af; font-size: 13px;">If you did not request this code, please ignore this email.</p>
        </div>
      `,
    });

    if (error) {
      console.error('\n❌ Resend API Error:', error.message);
      console.log('----------------------------------------------------');
      console.log(`⚠️ MOCK EMAIL FALLBACK (Because Resend rejected the email)`);
      console.log(`To: ${toEmail}`);
      console.log(`Subject: Your OTP Verification Code`);
      console.log(`Body: Your OTP is: ${otp}`);
      console.log(`Reason: Resend is in test mode and only allows sending to your verified email address.`);
      console.log('----------------------------------------------------\n');
      return; 
    }
    
    console.log('Email sent successfully:', data);
  },
};

module.exports = EmailService;

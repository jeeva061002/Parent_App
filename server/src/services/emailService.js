const nodemailer = require('nodemailer');
const config = require('../config/env');

const transporter = nodemailer.createTransport({
  host: config.smtp.host,
  port: config.smtp.port,
  secure: config.smtp.port === 465, // true for 465, false for other ports
  auth: {
    user: config.smtp.user,
    pass: config.smtp.pass,
  },
});

/**
 * Build a styled HTML email body for the OTP.
 *
 * @param {string} otp – 6-digit OTP string
 * @returns {string} Complete HTML document
 */
function buildOTPEmailHTML(otp) {
  const digits = otp.split('');

  const digitBoxes = digits
    .map(
      (d) =>
        `<span style="display:inline-block;width:48px;height:56px;margin:0 4px;background:#4f46e5;color:#ffffff;font-size:28px;font-weight:700;line-height:56px;text-align:center;border-radius:8px;">${d}</span>`
    )
    .join('');

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SmartParent Verification Code</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f7;font-family:'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f7;padding:40px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="480" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:12px;box-shadow:0 2px 8px rgba(0,0,0,0.08);overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#4f46e5,#7c3aed);padding:32px 40px;text-align:center;">
              <h1 style="margin:0;color:#ffffff;font-size:26px;font-weight:700;letter-spacing:0.5px;">SmartParent</h1>
              <p style="margin:8px 0 0;color:#e0e7ff;font-size:14px;">Email Verification</p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <p style="margin:0 0 16px;color:#374151;font-size:16px;line-height:1.6;">Hello,</p>
              <p style="margin:0 0 28px;color:#374151;font-size:16px;line-height:1.6;">Use the verification code below to complete your sign-up. Enter it in the app exactly as shown:</p>

              <!-- OTP Boxes -->
              <div style="text-align:center;margin:0 0 28px;">
                ${digitBoxes}
              </div>

              <!-- Expiry Notice -->
              <div style="background-color:#fef3c7;border-left:4px solid #f59e0b;padding:12px 16px;border-radius:4px;margin:0 0 28px;">
                <p style="margin:0;color:#92400e;font-size:14px;">⏳ This code expires in <strong>5 minutes</strong>.</p>
              </div>

              <p style="margin:0;color:#6b7280;font-size:14px;line-height:1.6;">If you didn't request this code, you can safely ignore this email. Someone may have entered your email address by mistake.</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#f9fafb;padding:24px 40px;text-align:center;border-top:1px solid #e5e7eb;">
              <p style="margin:0;color:#9ca3af;font-size:12px;">&copy; ${new Date().getFullYear()} SmartParent. All rights reserved.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();
}

/**
 * Send an OTP verification email.
 *
 * @param {string} email – Recipient address
 * @param {string} otp   – 6-digit OTP string
 * @returns {Promise<object>} Nodemailer send result
 */
async function sendOTPEmail(email, otp) {
  const mailOptions = {
    from: `"SmartParent" <${config.smtp.from}>`,
    to: email,
    subject: 'Your SmartParent Verification Code',
    text: `Your SmartParent verification code is: ${otp}\n\nThis code expires in 5 minutes.\n\nIf you didn't request this, please ignore this email.`,
    html: buildOTPEmailHTML(otp),
  };

  const result = await transporter.sendMail(mailOptions);
  return result;
}

module.exports = { sendOTPEmail };

const crypto = require('crypto');

const OTP_EXPIRY_MS = 5 * 60 * 1000; // 5 minutes
const MAX_ATTEMPTS = 3;

/** @type {Map<string, { otp: string, createdAt: number, attempts: number, timer: NodeJS.Timeout }>} */
const otpStore = new Map();

/**
 * Generate a 6-digit OTP for the given email address.
 * Any previously stored OTP for the same email is replaced.
 * A cleanup timer automatically removes the entry after 5 minutes.
 *
 * @param {string} email
 * @returns {string} The generated 6-digit OTP
 */
function generateOTP(email) {
  const key = email.toLowerCase().trim();

  // Clear any existing entry and its timer
  if (otpStore.has(key)) {
    clearTimeout(otpStore.get(key).timer);
    otpStore.delete(key);
  }

  const otp = crypto.randomInt(100000, 999999).toString();

  const timer = setTimeout(() => {
    otpStore.delete(key);
  }, OTP_EXPIRY_MS);

  // Prevent the timer from keeping the Node process alive
  if (timer.unref) {
    timer.unref();
  }

  otpStore.set(key, {
    otp,
    createdAt: Date.now(),
    attempts: 0,
    timer,
  });

  return otp;
}

/**
 * Verify the OTP submitted for a given email address.
 *
 * @param {string} email
 * @param {string} otp
 * @returns {{ success: boolean, message: string }}
 */
function verifyOTP(email, otp) {
  const key = email.toLowerCase().trim();
  const entry = otpStore.get(key);

  if (!entry) {
    return { success: false, message: 'OTP not found. Please request a new one.' };
  }

  // Check expiry
  if (Date.now() - entry.createdAt > OTP_EXPIRY_MS) {
    clearTimeout(entry.timer);
    otpStore.delete(key);
    return { success: false, message: 'OTP has expired. Please request a new one.' };
  }

  // Increment attempt counter
  entry.attempts += 1;

  // Check max attempts
  if (entry.attempts > MAX_ATTEMPTS) {
    clearTimeout(entry.timer);
    otpStore.delete(key);
    return { success: false, message: 'Too many failed attempts. Please request a new OTP.' };
  }

  // Compare OTP values
  if (entry.otp !== otp.toString().trim()) {
    const remaining = MAX_ATTEMPTS - entry.attempts;
    return {
      success: false,
      message: `Invalid OTP. ${remaining} attempt${remaining !== 1 ? 's' : ''} remaining.`,
    };
  }

  // Success – clean up
  clearTimeout(entry.timer);
  otpStore.delete(key);
  return { success: true, message: 'Email verified successfully.' };
}

/**
 * Remove all entries whose OTPs have expired (older than 5 minutes).
 */
function cleanupExpiredOTPs() {
  const now = Date.now();
  for (const [key, entry] of otpStore) {
    if (now - entry.createdAt > OTP_EXPIRY_MS) {
      clearTimeout(entry.timer);
      otpStore.delete(key);
    }
  }
}

module.exports = { generateOTP, verifyOTP, cleanupExpiredOTPs };

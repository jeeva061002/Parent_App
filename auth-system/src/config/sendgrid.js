/**
 * SendGrid Configuration
 * Initializes and exports the configured SendGrid mail client.
 */

const sgMail = require('@sendgrid/mail');

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

module.exports = sgMail;

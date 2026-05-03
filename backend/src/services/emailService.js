const nodemailer = require('nodemailer');
const logger = require('../utils/logger');

const sendEmail = async (options) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
      port: process.env.SMTP_PORT || 2525,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const message = {
      from: `${process.env.FROM_NAME || 'AI Deal Intel'} <${process.env.FROM_EMAIL || 'no-reply@aideal.com'}>`,
      to: options.email,
      subject: options.subject,
      text: options.message,
      html: options.html,
    };

    const info = await transporter.sendMail(message);
    logger.info(`Email sent: ${info.messageId}`);
    return info;
  } catch (error) {
    logger.error(`Email Sending Failed: ${error.message}`);
    // Don't throw, just log. In production, we might want to handle this differently.
  }
};

module.exports = { sendEmail };

// Placeholder email service using Nodemailer (configure in .env)
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

let transporter = null;
function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    });
  }
  return transporter;
}

export async function sendEmail(to, subject, text) {
  const t = getTransporter();
  const info = await t.sendMail({ from: process.env.SMTP_USER, to, subject, text });
  return { messageId: info.messageId };
}

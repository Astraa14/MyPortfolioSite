import nodemailer from 'nodemailer';

let transporter = null;

const isProduction = () => process.env.NODE_ENV === 'production';

/**
 * Initialize and verify SMTP once at server startup.
 */
export async function initMailer() {
  if (!process.env.SMTP_USER) {
    if (isProduction()) {
      throw new Error(
        'SMTP_USER is required in production. Set SMTP credentials in backend/.env or your host environment.'
      );
    }

    console.warn(
      '⚠️  SMTP_USER not set — using Ethereal test account.\n' +
        '   Set SMTP_USER and SMTP_PASS in backend/.env to send real emails.'
    );
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: { user: testAccount.user, pass: testAccount.pass },
    });
    return transporter;
  }

  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.verify();
  console.log('📧  SMTP transporter ready');
  return transporter;
}

export function getTransporter() {
  if (!transporter) {
    throw new Error('Mailer not initialized — call initMailer() at startup');
  }
  return transporter;
}

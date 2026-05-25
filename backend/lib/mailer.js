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

  // Robust parsing of the port number
  const port = parseInt(process.env.SMTP_PORT, 10) || 465;

  // Enforce secure: true automatically if using port 465 (Direct TLS/SSL)
  // Otherwise fall back to checking if SMTP_SECURE was explicitly set to string 'true'
  const isSecure = port === 465 || process.env.SMTP_SECURE === 'true';

  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: port,
    secure: isSecure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    // Production safety net: stop network hanging if the firewall drops the packets
    connectionTimeout: 10000, // 10 seconds timeout limit
    greetingTimeout: 10000,
    socketTimeout: 10000,
  });

  await transporter.verify();
  console.log(`📧  SMTP transporter ready (Port: ${port}, Secure: ${isSecure})`);
  return transporter;
}

export function getTransporter() {
  if (!transporter) {
    throw new Error('Mailer not initialized — call initMailer() at startup');
  }
  return transporter;
}
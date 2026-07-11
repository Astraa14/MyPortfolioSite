import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import nodemailer from 'nodemailer';
import { getTransporter } from '../lib/mailer.js';
import { saveMessage } from '../lib/store.js';
import { escapeHtml, sanitizeField, sanitizeHeaderValue } from '../lib/sanitize.js';

export const contactRouter = Router();

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: {
    error: 'Too many messages sent. Please wait an hour before trying again.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const SUCCESS_MESSAGE = "Message received! I'll get back to you within 24–48 hours.";

contactRouter.post('/', contactLimiter, async (req, res) => {
  try {
    // Honeypot — bots often fill hidden fields; pretend success without storing or emailing
    const honeypot = sanitizeField(req.body?.website, 200);
    if (honeypot) {
      return res.status(200).json({
        success: true,
        message: SUCCESS_MESSAGE,
      });
    }

    const name = sanitizeField(req.body?.name, 100);
    const email = sanitizeField(req.body?.email, 254);
    const message = sanitizeField(req.body?.message, 2000);

    const errors = {};
    if (!name) errors.name = 'Name is required.';
    if (!email) errors.email = 'Email is required.';
    else if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';
    if (!message) errors.message = 'Message is required.';
    else if (message.length < 10) errors.message = 'Message must be at least 10 characters.';

    if (Object.keys(errors).length > 0) {
      return res.status(422).json({ error: 'Validation failed', fields: errors });
    }

    const { id, receivedAt } = saveMessage({ name, email, message });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);
    const safeReceivedAt = escapeHtml(receivedAt);
    const safeId = escapeHtml(id);
    const subjectName = sanitizeHeaderValue(name);

    try {
      const transporter = await getTransporter();
      const recipient = process.env.CONTACT_RECIPIENT || process.env.SMTP_USER;
      const fromName = sanitizeHeaderValue(
        process.env.SMTP_FROM_NAME || 'Portfolio Contact'
      );

      const info = await transporter.sendMail({
        from: `"${fromName}" <${process.env.SMTP_USER}>`,
        to: recipient,
        replyTo: email,
        subject: `New message from ${subjectName} · Portfolio`,
        text: `New contact form submission\n\nFrom: ${name} <${email}>\nSent: ${receivedAt}\nMessage ID: ${id}\n\n---\n${message}`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:auto">
            <h2 style="color:#06b6d4">New Portfolio Message</h2>
            <table style="border-collapse:collapse;width:100%">
              <tr>
                <td style="padding:8px 0;color:#9ca3af;width:80px">From</td>
                <td style="padding:8px 0;color:#f9fafb"><strong>${safeName}</strong></td>
              </tr>
              <tr>
                <td style="padding:8px 0;color:#9ca3af">Email</td>
                <td style="padding:8px 0;color:#f9fafb">
                  <a href="mailto:${safeEmail}" style="color:#06b6d4">${safeEmail}</a>
                </td>
              </tr>
              <tr>
                <td style="padding:8px 0;color:#9ca3af">Sent</td>
                <td style="padding:8px 0;color:#9ca3af;font-size:13px">${safeReceivedAt}</td>
              </tr>
            </table>
            <hr style="border:1px solid #1f2937;margin:20px 0"/>
            <p style="color:#e5e7eb;white-space:pre-wrap">${safeMessage}</p>
            <hr style="border:1px solid #1f2937;margin:20px 0"/>
            <p style="color:#4b5563;font-size:12px">Message ID: ${safeId}</p>
          </div>
        `,
      });

      const previewUrl = nodemailer.getTestMessageUrl(info);
      if (previewUrl) {
        console.log(`📬 Email preview (Ethereal): ${previewUrl}`);
      }
    } catch (mailErr) {
      console.error('[Mailer] Failed to send notification:', mailErr.message);
    }

    return res.status(200).json({
      success: true,
      message: SUCCESS_MESSAGE,
      id,
    });
  } catch (err) {
    console.error('[Contact Route]', err);
    return res.status(500).json({ error: 'Something went wrong. Please try again later.' });
  }
});

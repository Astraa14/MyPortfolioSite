import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const resumeRouter = Router();

const RESUME_PATH = path.join(__dirname, '..', 'public', 'resume.pdf');

const resumeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { error: 'Too many download requests. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

function sendResumeMetadata(res) {
  if (!fs.existsSync(RESUME_PATH)) {
    return res.status(404).end();
  }
  const stat = fs.statSync(RESUME_PATH);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Length', stat.size);
  return res.status(200).end();
}

resumeRouter.get('/', resumeLimiter, (req, res) => {
  if (!fs.existsSync(RESUME_PATH)) {
    return res.status(404).json({
      error: 'Resume not available yet. Check back soon!',
    });
  }

  const filename = process.env.RESUME_FILENAME || 'resume.pdf';

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.sendFile(RESUME_PATH);
});

resumeRouter.head('/', resumeLimiter, (req, res) => {
  sendResumeMetadata(res);
});

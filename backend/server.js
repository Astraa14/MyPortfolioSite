import { fileURLToPath } from 'url';
import path from 'path';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { contactRouter } from './routes/contact.js';
import { resumeRouter } from './routes/resume.js';
import { initMailer } from './lib/mailer.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

const isProduction = process.env.NODE_ENV === 'production';
const app = express();
const PORT = process.env.PORT || 3001;

// ─── Trust proxy (rate limits use real client IP behind Nginx/Cloudflare) ───
const trustProxy = process.env.TRUST_PROXY;
if (trustProxy !== undefined) {
  if (trustProxy === 'true') {
    app.set('trust proxy', 1);
  } else if (trustProxy === 'false') {
    app.set('trust proxy', false);
  } else {
    const hops = Number(trustProxy);
    app.set('trust proxy', Number.isNaN(hops) ? trustProxy : hops);
  }
} else if (isProduction) {
  app.set('trust proxy', 1);
}

app.use(helmet());

// ─── CORS ──────────────────────────────────────────────────────────────────
const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow if the origin matches our configuration list
      if (origin && allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      // Allow internal cloud pings or tools without an origin header
      if (!origin) {
        return callback(null, true);
      }
      callback(new Error('CORS policy: origin not allowed'));
    },
    methods: ['GET', 'POST', 'HEAD'],
    allowedHeaders: ['Content-Type'],
  })
);

app.use(express.json({ limit: '16kb' }));

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many requests, please try again later.' },
  })
);

// ─── ROUTES ────────────────────────────────────────────────────────────────
app.use('/api/contact', contactRouter);
app.use('/api/resume', resumeRouter);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// ─── GLOBAL ERROR HANDLER ──────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('[Server Error]', err.message);
  const status = err.status || 500;
  const message = isProduction ? 'Internal server error' : err.message || 'Internal server error';
  res.status(status).json({ error: message });
});

// ─── INITIALIZATION START ──────────────────────────────────────────────────
async function start() {
  // 1. Start listening on the port IMMEDIATELY so Render marks the app as live
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Portfolio API running on port ${PORT}`);
    console.log(`   Environment : ${process.env.NODE_ENV || 'development'}`);
    console.log(`   Allowed origins: ${allowedOrigins.join(', ')}`);
  });

  // 2. Initialize and verify mailer in the background without blocking the port listener
  try {
    await initMailer();
    console.log('📬 Mailer initialized successfully');
  } catch (err) {
    console.error('❌ Mailer background initialization failed:', err.message);
  }
}

if (!process.env.VERCEL) {
  start().catch((err) => {
    console.error('Fatal initialization error:', err.message);
  });
}

// Export the app for Vercel Serverless Functions
export default app;

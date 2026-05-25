# Portfolio Backend

Express.js API server for MyPortfolioSite.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/health` | Server health check |
| `POST` | `/api/contact` | Submit contact form message |
| `GET` | `/api/resume` | Download resume PDF |
| `HEAD` | `/api/resume` | Check if resume is available |

## Quick Start

### 1. Install dependencies
```bash
cd backend
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
```
Edit `.env` and fill in your SMTP credentials (see comments in the file).

### 3. Add your resume (optional)
Drop your `resume.pdf` into `backend/public/resume.pdf`.

### 4. Run the server
```bash
# Development (auto-restarts on file changes)
npm run dev

# Production
npm start
```

The API runs on **http://localhost:3001** by default.

For production deployment and security checklist, see **[DEPLOYMENT.md](../DEPLOYMENT.md)** in the project root.

---

## Email Setup (Gmail)

1. Enable **2-Step Verification** on your Google Account.
2. Go to **Security → App passwords** and create one for "Mail".
3. Set `SMTP_USER` to your Gmail address and `SMTP_PASS` to the app password.

> **Dev mode without SMTP:** If `SMTP_USER` is not set, the server uses [Ethereal](https://ethereal.email/) — a fake SMTP service. The preview URL for each email is logged to the console.

---

## Rate Limits

| Endpoint | Limit |
|----------|-------|
| All routes | 100 req / 15 min |
| `POST /api/contact` | 5 req / hour (per IP) |
| `GET /api/resume` | 20 req / 15 min |

---

## Project Structure

```
backend/
├── server.js          # Entry point
├── routes/
│   ├── contact.js     # POST /api/contact
│   └── resume.js      # GET /api/resume
├── lib/
│   ├── mailer.js      # Nodemailer transporter
│   └── store.js       # JSON message persistence
├── public/
│   └── resume.pdf     # ← drop your PDF here
├── data/
│   └── messages.json  # auto-created contact log (gitignored)
├── .env               # secrets (gitignored)
└── .env.example       # template (safe to commit)
```

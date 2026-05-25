# Going live — checklist

Code-side security hardening is in place. Complete these steps on your end before pointing a real domain at the site.

## 1. Production environment variables

On your host (Railway, Render, VPS, etc.), set:

| Variable | Example | Notes |
|----------|---------|--------|
| `NODE_ENV` | `production` | Required for strict CORS and SMTP |
| `SMTP_USER` | your Gmail | **Required** in production |
| `SMTP_PASS` | app password | Gmail → App passwords |
| `CONTACT_RECIPIENT` | your email | Where form messages arrive |
| `ALLOWED_ORIGINS` | `https://yourdomain.com` | Exact frontend URL(s), comma-separated |
| `TRUST_PROXY` | `1` | If behind Nginx/Cloudflare/load balancer |

Never commit `backend/.env` to Git.

## 2. Recommended hosting layout (simplest)

Use **one domain** and a reverse proxy:

- `https://yourdomain.com/` → static files (`npm run build` → `dist/`)
- `https://yourdomain.com/api/*` → Node backend (`backend/server.js`)

This keeps `/api/contact` working without changing the frontend.

### Example Nginx snippet

```nginx
server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    root /var/www/portfolio/dist;
    index index.html;

    location /api/ {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Run the API with a process manager (PM2, systemd):

```bash
cd backend && npm install && NODE_ENV=production node server.js
```

## 3. Files to add before launch

- `backend/public/resume.pdf` — your resume PDF
- TLS certificate (Let’s Encrypt via Certbot or your host’s HTTPS)

## 4. After deploy — smoke test

1. Open the site over **HTTPS**
2. Submit the contact form (check your inbox)
3. Download resume from the hero button
4. Toggle dark mode on mobile and desktop
5. Confirm a wrong `Origin` cannot POST (optional: use browser devtools)

## 5. Optional but recommended

- **Cloudflare** (or similar) in front of the domain — DDoS + bot filtering
- **Cloudflare Turnstile** on the contact form if you get spam (honeypot alone may not be enough)
- Rotate Gmail app password if it was ever exposed
- Set up uptime monitoring on `GET /api/health`

## 6. Split hosting (frontend + API on different URLs)

Only if you cannot use one domain:

1. Set `ALLOWED_ORIGINS` to your frontend URL exactly
2. Add a frontend env var, e.g. `VITE_API_URL=https://api.yourdomain.com`
3. Update `fetch('/api/...')` in `Contact.tsx` and `Hero.tsx` to use that base URL

Same-origin deployment is still preferred.

## 7. What was hardened in code

- HTML escaping for all contact fields in notification emails
- Email header sanitization (CR/LF stripped from subject names)
- Honeypot field (`website`) on contact form
- Stricter CORS in production (no missing-Origin bypass)
- `helmet` security headers on API
- `trust proxy` for accurate rate limits behind a proxy
- SMTP required in production (no Ethereal fallback)
- Mailer verified once at startup
- Resume `HEAD` rate-limited
- Minimal `/api/health` response
- Generic error messages in production

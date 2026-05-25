# Repo setup — GitHub + Netlify + Render

Your project has two parts:

| Part | Folder | Host |
|------|--------|------|
| Frontend (React) | project root | **Netlify** |
| Backend (Express API) | `backend/` | **Render** (or Railway) |

---

## Step 1 — Prepare files on your PC

### Do not upload secrets

These stay **only** on your machine and in host dashboards — never in Git:

- `backend/.env`
- Any file with real passwords

### Add your resume (optional)

Put your PDF here:

```
backend/public/resume.pdf
```

### Install dependencies (once)

```powershell
cd d:\Downloads\MyPortfolioSite
npm install
cd backend
npm install
cd ..
```

---

## Step 2 — Create a GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. Name it e.g. `MyPortfolioSite`
3. **Do not** add README, .gitignore, or license (you already have them)
4. Click **Create repository**

### Push your code from PowerShell

```powershell
cd d:\Downloads\MyPortfolioSite

git init
git add .
git status
```

Check that `git status` does **not** list `backend/.env` or `node_modules/`. If `.env` appears, stop and fix `.gitignore`.

```powershell
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/MyPortfolioSite.git
git push -u origin main
```

Replace `YOUR_USERNAME` and repo name with yours.

---

## Step 3 — Netlify (frontend)

You may already have a site. Link it to GitHub for auto-deploys:

1. [Netlify](https://app.netlify.com) → your site → **Site configuration**
2. **Build & deploy** → **Link repository** → choose GitHub → your repo
3. Settings (should match `netlify.toml`):

   | Setting | Value |
   |---------|--------|
   | Build command | `npm run build` |
   | Publish directory | `dist` |
   | Branch | `main` |

4. **Do not** set `VITE_API_URL` yet — add it after Step 4 when you have the API URL.

5. Deploy. Note your site URL, e.g. `https://your-site.netlify.app`

---

## Step 4 — Render (backend API)

1. [render.com](https://render.com) → **New +** → **Web Service**
2. Connect the **same GitHub repo**
3. Configure:

   | Setting | Value |
   |---------|--------|
   | Name | `portfolio-api` (any name) |
   | Root Directory | `backend` |
   | Runtime | Node |
   | Build Command | `npm install` |
   | Start Command | `node server.js` |
   | Instance type | Free |

4. **Environment** → add variables (from your local `backend/.env`):

   ```
   NODE_ENV=production
   TRUST_PROXY=1
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your.email@gmail.com
   SMTP_PASS=your_gmail_app_password
   CONTACT_RECIPIENT=your.email@gmail.com
   SMTP_FROM_NAME=Portfolio Contact
   ALLOWED_ORIGINS=https://YOUR-SITE.netlify.app
   ```

   Replace `YOUR-SITE.netlify.app` with your real Netlify URL.  
   If you use a custom domain on Netlify, add it too (comma-separated, no spaces):

   ```
   ALLOWED_ORIGINS=https://yourname.com,https://www.yourname.com,https://YOUR-SITE.netlify.app
   ```

5. **Create Web Service** and wait until it is **Live**.

6. Copy the service URL, e.g. `https://portfolio-api-xxxx.onrender.com`

7. Test in browser: `https://portfolio-api-xxxx.onrender.com/api/health`  
   Should show: `{"status":"ok"}`

---

## Step 5 — Connect Netlify to the API

1. Netlify → **Site configuration** → **Environment variables**
2. Add:

   | Key | Value |
   |-----|--------|
   | `VITE_API_URL` | `https://portfolio-api-xxxx.onrender.com` |

   No trailing slash.

3. **Deploys** → **Trigger deploy** → **Deploy site** (rebuild so Vite picks up the variable)

---

## Step 6 — Test the live site

On your Netlify URL:

- [ ] Home page loads
- [ ] Contact form submits → email arrives
- [ ] Resume button works (if `resume.pdf` is in the repo)
- [ ] Dark mode works

If the form says “Unable to reach the server”:

- Check `VITE_API_URL` on Netlify
- Check `ALLOWED_ORIGINS` on Render matches your Netlify URL exactly (`https://...`)
- Open DevTools → Network → see if `/api/contact` fails (CORS or 404)

---

## Step 7 — Custom domain (optional)

**Netlify:** Domain management → add domain → follow DNS steps.

**Render:** Update `ALLOWED_ORIGINS` to include the new domain, then **Manual Deploy** or wait for redeploy.

---

## Project structure (what goes in Git)

```
MyPortfolioSite/
├── src/                 ← React app
├── backend/
│   ├── server.js
│   ├── routes/
│   ├── lib/
│   ├── public/
│   │   └── resume.pdf   ← add this
│   ├── .env.example     ← safe template (commit this)
│   └── package.json
├── netlify.toml         ← Netlify build settings
├── render.yaml          ← optional Render blueprint
├── package.json
├── .gitignore
└── REPO_SETUP.md        ← this file
```

**Not in Git:** `node_modules/`, `dist/`, `backend/.env`, `backend/data/messages.json`

---

## Updating the site later

```powershell
git add .
git commit -m "Describe your change"
git push
```

Netlify rebuilds automatically. Render rebuilds if `backend/` changed.

---

## Quick troubleshooting

| Problem | Fix |
|---------|-----|
| **`vite: not found` on Netlify** | `netlify.toml` sets `NPM_CONFIG_PRODUCTION = "false"` so devDependencies install. Push the latest repo and redeploy. Or in Netlify UI: **Environment variables** → `NPM_CONFIG_PRODUCTION` = `false` |
| **`vite: not found` locally** | Run `npm install` in the project root, then `npm run build` |
| Contact 404 | Set `VITE_API_URL` on Netlify and redeploy |
| CORS error | `ALLOWED_ORIGINS` must match Netlify URL exactly |
| API won’t start on Render | Set `SMTP_USER` and `SMTP_PASS` (required in production) |
| Resume missing | Add `backend/public/resume.pdf` and push |
| Render sleeps (free tier) | First request after idle may take ~30s — normal on free plan |

See also [DEPLOYMENT.md](./DEPLOYMENT.md) for security and Nginx notes.

# Netlify Deployment Guide

Your website is fully configured and ready to be deployed live to Netlify!

---

## Ready-to-Upload Deployment Bundle
The deployment package has been generated for you:
📁 **`website-deploy.zip`** (located in `/Users/sshaikh/Documents/Website/website-deploy.zip`)

Contains:
- `index.html` (Complete responsive site with SEO, OpenGraph tags & structured data)
- `css/main.css` (Glassmorphism design, themes, and animations)
- `js/main.js` (Interactive booking modal, calculator, FAQ, testimonials & Netlify Form AJAX)
- `assets/logo.svg` (Brand vector logo)
- `netlify.toml` (Security headers, cache-control & build configurations)
- `_redirects` (Clean routing & fallback)

---

## 3 Ways to Deploy & Make It Live

### Option 1: Netlify Drop (Easiest — Drag & Drop in Browser)
1. Go to **[https://app.netlify.com/drop](https://app.netlify.com/drop)** (log in or create a free account).
2. Drag and drop **`website-deploy.zip`** (or the entire `Website` folder) directly into the upload area.
3. Your website will be live immediately with a free `https://your-site-name.netlify.app` URL and automatic HTTPS!

---

### Option 2: Netlify CLI (Direct Terminal Deploy)
Run the following command directly from this folder:

```bash
npx netlify-cli deploy --prod --dir=.
```

- If you are not logged in, it will open a browser window to authorize your Netlify account.
- It will ask to link to an existing site or create a new site. Choose **"Create & configure a new site"**.
- Your site will deploy live to production instantly.

---

### Option 3: GitHub / GitLab (Continuous Deployment)
1. Initialize git and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit for Apex Tech Support"
   git branch -M main
   # Add your remote repository:
   # git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   # git push -u origin main
   ```
2. In your [Netlify Dashboard](https://app.netlify.com/), click **"Add new site"** -> **"Import an existing project"** -> **"GitHub"**.
3. Select your repository. Netlify will auto-detect `netlify.toml` and deploy every time you push changes.

---

## Included Netlify Features:
- **Netlify Forms Active**: Contact and appointment booking submissions via `#apexBookingForm` are captured in your Netlify Dashboard automatically.
- **Security Headers**: HSTS, nosniff, frame protection, and referrer policies configured via `netlify.toml`.
- **Global CDN Caching**: Static assets in `/css`, `/js`, and `/assets` have 1-year immutable caching configured for lightning-fast loading speeds.

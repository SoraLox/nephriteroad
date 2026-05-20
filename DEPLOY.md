# Deploy Nephrite Road to Cloudflare Pages

This site is a static site (HTML, CSS, JS). It does **not** require ICP Beian filing because it is hosted on Cloudflare Pages outside Mainland China.

## Prerequisites

- Domain: **nephritecn.com** (purchase at [Namecheap](https://www.namecheap.com) or [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/))
- [GitHub](https://github.com) account
- [Cloudflare](https://dash.cloudflare.com) account (free tier)

## Step 1 — Prepare the project

1. Put all site files in a Git repository (root should contain `index.html`, `styles.css`, `main.js`, etc.).
2. Commit and push to GitHub (public or private repo).

**Build settings:** none required. Cloudflare Pages serves static files as-is.

## Step 2 — Create Cloudflare Pages project

1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com).
2. Go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your GitHub repository.
4. Configure:
   - **Project name:** e.g. `nephrite-road`
   - **Production branch:** `main` (or your default branch)
   - **Build command:** leave empty
   - **Build output directory:** `/` (project root)
5. Click **Save and Deploy**.

First deploy may take 1–2 minutes. You will get a `*.pages.dev` URL for testing.

## Step 3 — Custom domain

1. In the Pages project → **Custom domains** → **Set up a custom domain**.
2. Enter: `nephritecn.com` and optionally `www.nephritecn.com`.
3. Follow Cloudflare DNS instructions (if the domain is on Cloudflare, records are added automatically).
4. Wait for SSL certificate provisioning (usually a few minutes).

## Step 4 — SSL / HTTPS

1. **SSL/TLS** → **Overview** → set encryption mode to **Full** or **Full (strict)**.
2. Enable **Always Use HTTPS** (SSL/TLS → Edge Certificates).

## Step 5 — Speed optimizations (optional)

In **Speed** → **Optimization**:

- Enable **Auto Minify** for HTML, CSS, and JavaScript.

## Step 6 — Verify

- Open `https://nephritecn.com`
- Check `https://nephritecn.com/privacy.html` and `https://nephritecn.com/terms.html`
- Test language switch (EN / 中文) and contact form modal on the homepage

## Notes

- Replace placeholder phone numbers, Business License / Tax ID, and `og-image.jpg` before going live.
- `robots.txt` and `sitemap.xml` already reference `https://nephritecn.com/`.
- No server-side code: inquiry form shows a confirmation modal only (no backend email).

## Done

The site is available globally, including visitors from China, via Cloudflare’s CDN.

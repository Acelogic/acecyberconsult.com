# Acelogic Cyber Consulting LLC website

Static GitHub Pages site for <https://acecyberconsult.com/>.

## Files

- `index.html` — landing page content and SEO metadata.
- `styles.css` — responsive visual design.
- `script.js` — mobile navigation and footer year.
- `CNAME` — GitHub Pages custom domain config.
- `.nojekyll` — disables Jekyll processing.
- `robots.txt` / `sitemap.xml` — basic search engine hints.
- `assets/` — logo mark, favicon, social sharing image, and profile photo.

## Deploy on GitHub Pages

1. Create a repo, for example `acecyberconsult.com` or `acecyberconsult.github.io`.
2. Push these files to the repo root.
3. In GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
4. Select `main` and `/root`.
5. In **Custom domain**, set `acecyberconsult.com`.
6. In DNS, point the apex domain to GitHub Pages:
   - `A 185.199.108.153`
   - `A 185.199.109.153`
   - `A 185.199.110.153`
   - `A 185.199.111.153`
7. Optional `www` record: `CNAME www Acelogic.github.io`.
8. Enable **Enforce HTTPS** once GitHub finishes certificate provisioning.

## Before launch

- Confirm `mcruz@acecyberconsult.com` is configured and receiving mail.
- Update copy if you want a narrower service focus.
- Replace `assets/social-card.svg` with a branded PNG if a richer social preview is needed.

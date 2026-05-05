# Acelogic Cyber Consulting LLC website

Static GitHub Pages site for <https://acecyberconsult.com/>.

## Files

- `index.html` — landing page content and SEO metadata.
- `styles.css` — responsive visual design.
- `script.js` — mobile navigation and footer year.
- `CNAME` — GitHub Pages custom domain config.
- `.nojekyll` — disables Jekyll processing.
- `robots.txt` / `sitemap.xml` — basic search engine hints.
- `assets/` — logo mark, favicon, PNG/SVG social sharing images, touch icon, and profile photo.

## Deploy on GitHub Pages

1. Create a repo, for example `acecyberconsult.com` or `acecyberconsult.github.io`.
2. Push these files to the repo root.
3. In GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
4. Select `main` and `/root`.
5. In **Custom domain**, set `acecyberconsult.com`.
6. In Squarespace DNS, remove the **Squarespace Defaults** website records only:
   - `A @ 198.49.23.145`
   - `CNAME www ext-sq.squarespace.com`
7. Keep the iCloud Mail, `_dmarc`, Apple verification, and `_domainconnect` records.
8. Add GitHub Pages apex records:
   - `A @ 185.199.108.153`
   - `A @ 185.199.109.153`
   - `A @ 185.199.110.153`
   - `A @ 185.199.111.153`
9. Add the `www` record: `CNAME www Acelogic.github.io`.
10. Optional IPv6 apex records:
    - `AAAA @ 2606:50c0:8000::153`
    - `AAAA @ 2606:50c0:8001::153`
    - `AAAA @ 2606:50c0:8002::153`
    - `AAAA @ 2606:50c0:8003::153`
11. Enable **Enforce HTTPS** once GitHub finishes certificate provisioning.

## Before launch

- Confirm `mcruz@acecyberconsult.com` is configured and receiving mail.
- Update copy if you want a narrower service focus.
- If the link preview changes later, regenerate `assets/social-card.png` from `assets/social-card.svg` and push the update.

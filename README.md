# Portfolio website (Muhamad Irfan Ahmad Suhkri)

Static Astro site, served by Cloudflare Workers static assets (free plan). No backend, no forms, no database, no trackers.

## Run locally
```bash
npm ci
npm run dev        # http://127.0.0.1:4321 (loopback only)
npm run lint
npm run build      # outputs dist/
npm run preview    # http://127.0.0.1:4321
```
To test headers and 404 handling like production: `npx wrangler dev --ip 127.0.0.1 --port 8787`.

## Edit content
All text lives in `src/data/content.ts`. After changing it, regenerate the downloadable CV:
```bash
node scripts/build-cv.mjs   # writes public/cv.pdf (needs Edge or Chrome)
```
The CV is built from the same data and never includes phone, address, city or referee details. Original CV files stay in `cv/`, which is git-ignored.

## Deploy
1. **One-time Cloudflare setup:** create a least-privilege API token (Account > Workers Scripts: Edit, scoped to your account only). Note your Account ID.
2. **GitHub secrets** (repo > Settings > Secrets and variables > Actions): `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
3. Do **not** connect the repo to Cloudflare's own Git integration (Workers Builds), so nothing bypasses the checks.
4. Push to `main`, wait for **CI** to pass, then Actions > **Deploy to production** > **Run workflow** (branch `main`).
5. After the first deploy: set the real `workers.dev` URL in `astro.config.mjs` and `public/robots.txt`, then set repo variable `PREVIEW_ENABLED=true` to turn on preview-version uploads in CI.

CI (every push and PR): install from lockfile, lint, build, `npm audit` (fails on high/critical), gitleaks over full history, then (if enabled) upload a preview version. Production deploy re-runs all checks and only proceeds if they pass.

## Rollback
- Quick: `npx wrangler rollback` (or Cloudflare dashboard > Workers > epan-portfolio > Deployments > roll back to a previous version).
- Or revert the commit on `main` and run the **Deploy to production** workflow again.

## Security checklist
- [ ] 2FA enabled on GitHub and Cloudflare
- [ ] Repo is private; no `.env` or secrets committed (`.env*` and `cv/` are git-ignored)
- [ ] API token is least-privilege and stored only in GitHub secrets
- [ ] Cloudflare automatic Git deploys (Workers Builds) are not connected
- [ ] No payment method added to GitHub or Cloudflare
- [ ] Headers verified on the live URL (`curl -I`): CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, `frame-ancestors 'none'`
- [ ] `public/cv.pdf` opened and checked: no phone, address or referee details
- [ ] Employer/client details published only with permission (RoboMy page is generic)
- [ ] Dependabot PRs reviewed; actions stay pinned to commit SHAs

## Notes
- Headers are defined in `public/_headers`. The CSP allows only same-origin styles, fonts and images and no scripts.
- Free plan: 20,000 static files per version and 25 MiB per file; static asset requests are free and unlimited (Cloudflare docs, checked Dec 2026).
- Known: `npm audit` reports 4 moderate build-time findings in Astro's `svgo` dependency; nothing from it is shipped to visitors. Re-check when Astro updates.

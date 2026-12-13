Goal: a portfolio site for job applications, based on an updated CV.
Build: AI-assisted coding (Claude Code), with your own review and adjustments.

You are helping me build my personal portfolio website. Plan first: inspect the folder, ask me clarifying questions, present a plan, and wait for my approval before writing any code.

GOAL
- A public portfolio for job applications, based on my CV. Ask me for the CV file if it is not in this folder.
- Audience: recruiters and hiring managers.
- Contact: email and LinkedIn links only. No contact form, no backend, no database.

STACK AND HOSTING
- Static site (propose Astro or explain a better choice).
- Cloudflare Workers static assets, free plan, free *.workers.dev address. No paid services.
- Verify current free plan limits and docs before relying on them.

PAGES AND CONTENT
- About, experience, skills, 3-4 projects, contact, CV download.
- Mobile friendly, fast, accessible (WCAG 2.1 AA), basic SEO.
- Do not invent achievements or numbers. Ask me when something is missing.

PRIVACY
- Never publish my home address, phone number, ID numbers or other people's personal details, including inside the downloadable CV.
- Employer or client work (names, screenshots, data) is published only after I confirm I have permission.

SECURITY (required)
- Security headers: strict Content-Security-Policy, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame-ancestors 'none'.
- No secrets in code or git history. Keep .env files in .gitignore.
- Minimal dependencies, lockfile committed, no unnecessary third-party scripts or trackers.
- Local dev server listens on 127.0.0.1 only. Open no other ports; the public site is served over HTTPS only.
- Remind me to enable 2FA on GitHub and Cloudflare.

CI/CD (GitHub Actions, private repo, free plan)
- On every push and pull request: install from lockfile, build, lint, secret scan (gitleaks CLI), dependency audit, then upload a preview version.
- Any failed check blocks deployment.
- Production deploys only when I start a manual "Run workflow" (workflow_dispatch) on main. Required-reviewer approvals are not available for private repos on GitHub Free.
- Do not enable Cloudflare's own automatic Git deploys, so nothing bypasses the checks.
- Use a least-privilege Cloudflare API token stored in GitHub repository secrets.
- Pin third-party actions to commit SHAs, set minimal workflow permissions, enable Dependabot.
- Do not add a payment method; stay within free minutes.

PHASES (pause after each for my review)
1. Content and project selection
2. Layout and visual design
3. Build
4. Security checks and CI/CD
5. Deploy and test on phone and desktop

Finish with a README covering run, deploy, rollback and the security checklist.
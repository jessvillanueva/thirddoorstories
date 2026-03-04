
***

## `LAUNCH.md`

```md
# LAUNCH.md – Third Door Stories

Final launch checklist for thirddoorstories.com.

---

## 1. Final Lighthouse Audits

Run Lighthouse (Incognito, mobile profile) on:

- [ ] `/`
- [ ] `/episodes`
- [ ] `/episodes/[slug]` (at least the pilot)
- [ ] `/map`
- [ ] `/about`
- [ ] `/support`

Record scores and screenshots in a `launch-notes/` folder.

Targets:

- Performance ≥ 85
- Accessibility ≥ 95
- Best Practices ≥ 90
- SEO ≥ 95[web:311][web:314]

---

## 2. Cross‑Browser Testing

On production or staging domain:

Browsers (latest 2 versions):

- [ ] Chrome
- [ ] Safari
- [ ] Firefox
- [ ] Edge[web:311][web:314]

For each browser:

- [ ] All pages load without layout issues.
- [ ] Navigation works (desktop + mobile widths).
- [ ] Episodes play (video).
- [ ] Forms submit and show success/error states.
- [ ] Sticky header behaves correctly.

Document any browser‑specific issues in `TESTING.md` under “Notes / Issues”.

---

## 3. Security Audit

- [ ] All external links opened in a new tab use `rel="noopener noreferrer"`.
- [ ] No API keys or secrets appear in client bundles (search build output for `CONVERTKIT_API_KEY`, etc.).
- [ ] API routes (if any) have basic rate limiting or are low‑risk.
- [ ] Production site always serves over HTTPS; HTTP redirects to HTTPS.[web:310][web:313][web:314]

---

## 4. Real Content Replacements

Replace all mock data:

- [ ] Real episode data (titles, descriptions).
- [ ] Real YouTube video IDs/URLs.
- [ ] Real thumbnails and OG images.
- [ ] Real Third Door Map entries (program names, descriptions, links).
- [ ] Real creator photo on About page.
- [ ] Real 1517 Fund and Delta logos.
- [ ] Real About copy.
- [ ] Real Support tiers and explanations.[file:219]

Double‑check for any placeholder text like “Lorem ipsum” or “coming soon” where it shouldn’t ship.

---

## 5. Execute TESTING.md Checklist

- [ ] Run through entire `TESTING.md`.
- [ ] Fix all critical issues (broken flows, crashes, major layout bugs).
- [ ] Log non‑critical issues and ideas as V1.1 tasks in your backlog or notes.[web:311][web:314]

---

## 6. Production Deployment

Pre‑Deployment:

- [ ] Custom domain `thirddoorstories.com` connected to Vercel.
- [ ] DNS records pointing correctly to Vercel.
- [ ] SSL certificate active.
- [ ] Env vars set in Vercel:
  - [ ] `CONVERTKIT_API_KEY`
  - [ ] `CONVERTKIT_FORM_ID`
  - [ ] `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`
- [ ] Staging deployment fully tested.[web:305][web:306][web:307][web:310][web:313]

Production:

- [ ] Deploy `main` to production.
- [ ] Verify DNS resolved to new deployment.
- [ ] Confirm SSL lock icon.
- [ ] Test:
  - [ ] Email signup end‑to‑end (see ConvertKit dashboard).
  - [ ] Analytics events appear in Plausible.
  - [ ] Sitemap reachable and submitted in Google Search Console.
  - [ ] Domain verified in Search Console.[web:305][web:307][web:310][web:311][web:314]

---

## 7. Post‑Launch Monitoring

First 24–72 hours:

- [ ] Monitor Plausible:
  - [ ] Pageviews.
  - [ ] Conversion events (email signup, Support clicks).
- [ ] Set up UptimeRobot or similar:
  - [ ] 5‑minute pings to production URL.[web:310][web:314]
- [ ] Check Vercel error logs for runtime errors.
- [ ] Validate social sharing:
  - [ ] OG image and title on X / Twitter.
  - [ ] OG preview on LinkedIn and others.

---

## 8. First Week Tasks

- [ ] Respond to any user‑reported issues (DMs, email, comments).
- [ ] Check analytics daily:
  - [ ] Email signup conversion rate.
  - [ ] Episode view counts.
  - [ ] Map engagement (clicks on entries).
- [ ] Fix any 
 bugs quickly and redeploy.
- [ ] Collect feedback and ideas, document them as V1.1 goals.[web:311][web:314]

Use this file as a living document: check items off during launch, and annotate with dates/notes as you go.

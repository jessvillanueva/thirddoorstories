# DEPLOYMENT.md – Third Door Stories

How to deploy the Next.js app to Vercel and configure domains, env vars, and post‑deploy checks.[web:305][web:306][web:310][web:313]

---

## 1. Prerequisites

- Next.js app in a Git repo (GitHub, GitLab, or Bitbucket).
- Vercel account connected to the Git provider.
- Domain: `thirddoorstories.com` purchased and accessible in your registrar.

---

## 2. Environment Variables

Local (`.env.local`, not committed):

```env
CONVERTKIT_API_KEY=...
CONVERTKIT_FORM_ID=...
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=thirddoorstories.com

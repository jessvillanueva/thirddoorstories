# TESTING.md – Third Door Stories

Final testing and launch prep checklist for thirddoorstories.com.

---

## 1. Pre‑Launch Checklist

- [ ] All main routes implemented:
  - [ ] `/`
  - [ ] `/episodes`
  - [ ] `/episodes/[slug]`
  - [ ] `/map`
  - [ ] `/about`
  - [ ] `/support`
- [ ] No TypeScript errors in `npm run lint` and `npm run build`.
- [ ] No console errors in dev tools on key pages.
- [ ] All internal links work (no 404s).
- [ ] All CTAs lead to expected pages (Watch, Support, Join list, Explore map).
- [ ] Error pages:
  - [ ] 404 (`/nonexistent-page`) shows custom not‑found.
  - [ ] Global error (`app/error.tsx`) shows when a test error is thrown.

---

## 2. Browser Compatibility Matrix

Test the following browsers (latest 2 versions each) on desktop:

| Browser  | Version tested | Notes / Issues |
|---------|----------------|----------------|
| Chrome  |                |                |
| Safari  |                |                |
| Firefox |                |                |
| Edge    |                |                |

Checks for each:

- [ ] Layout renders correctly (no broken grids or overlaps).
- [ ] Navigation works with mouse and keyboard.
- [ ] Video embeds play and can go fullscreen.
- [ ] Forms work (email capture, any contact forms).
- [ ] No browser‑specific console errors.[web:311][web:314]

---

## 3. Device Testing Instructions

Test with Chrome DevTools emulation **and** at least one real iOS + one real Android device.[web:308][web:311][web:314]

Screen sizes to emulate:

- [ ] 320×568 (iPhone SE)
- [ ] 375×812 (iPhone 13)
- [ ] 414×896 (large iPhone)
- [ ] 768×1024 (iPad)
- [ ] 1024×1366 (iPad Pro)

For each:

- [ ] No horizontal scroll.
- [ ] Header stays usable and sticky.
- [ ] Mobile nav opens/closes; backdrop works; scroll is locked while open.
- [ ] Episode cards stack in a single column on small screens.
- [ ] Map page remains usable (filters, scrolling).
- [ ] Tap targets are large enough (≈44×44px).[web:286][web:288][web:290]

---

## 4. Performance Benchmarks

Use Lighthouse in Chrome (Incognito, no dev tools open, throttling “Slow 4G”).

Run audits for:

- [ ] `/`
- [ ] `/episodes`
- [ ] `/episodes/[slug]`
- [ ] `/map`
- [ ] `/about`
- [ ] `/support`

Target minimum scores (mobile):

- [ ] Performance ≥ 85
- [ ] Accessibility ≥ 95
- [ ] Best Practices ≥ 90
- [ ] SEO ≥ 95[web:311][web:314]

If below target:

- [ ] Check image sizes (hero ≤ 500KB, thumbs ≤ 200KB).
- [ ] Ensure images use modern formats (WebP/AVIF where possible).
- [ ] Confirm no unnecessary blocking scripts.
- [ ] Verify route‑level `loading.tsx` exists for slow pages.

---

## 5. Accessibility Checklist

- Structure:
  - [ ] Each page has a single `<h1>`.
  - [ ] Semantic landmarks: `header`, `nav`, `main`, `footer`, `section`, `article` used appropriately.
- Keyboard:
  - [ ] All interactive elements reachable via Tab.
  - [ ] Visible focus outline on links, buttons, inputs.
  - [ ] Skip link works and is visible on focus.
- Screen readers:
  - [ ] Icon‑only buttons have `aria-label` (e.g. mobile menu).
  - [ ] Iframes have descriptive `title`.
  - [ ] ARIA is not misused (no fake roles where native semantics exist).
- Images:
  - [ ] Informational images have descriptive `alt`.
  - [ ] Decorative images use `alt=""`.
- Color & contrast:
  - [ ] Text contrast meets WCAG AA (4.5:1 for normal text).[web:286][web:296][web:311][web:314]

---

## 6. Video & Media

On `/episodes/[slug]`:

- [ ] YouTube player loads and plays.
- [ ] Fullscreen works on desktop and mobile.
- [ ] Orientation changes (portrait/landscape) keep video visible.
- [ ] If embed fails, user sees a fallback message or link.

---

## 7. Forms & Flows

- [ ] Email capture:
  - [ ] Valid email passes, invalid email shows inline error.
  - [ ] Network/API error shows a helpful message and retry option.
- [ ] Any story‑submission or contact forms:
  - [ ] Required fields enforced.
  - [ ] Errors are announced visually and clearly.[web:311][web:314]

Use this doc as a live checklist and update notes per run.

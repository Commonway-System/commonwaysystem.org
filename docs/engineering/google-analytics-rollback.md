# Switching back to Google Analytics (rollback notes)

On 2026.12.06 Kevin replaced Google Analytics 4 with self-hosted, cookieless Umami and removed the cookie banner (decision in `docs/decisions.md`). This file is everything a session needs to reverse that, if Kevin ever asks. Don't do it unasked.

**The last commit with the full Google Analytics setup is `7369139`** (2026.11.11, on `origin/main`). Every removed file and every old line below can be pulled back from it with `git show 7369139:<path>`.

## What the old setup was

- GA4 property **`G-VCDS38HY87`**, set as `googleAnalyticsId` in `vite.config.ts`'s `commonwayTheme({...})` options (typed in `src/lib/theme/config.ts`).
- **Opt-in only.** GA loaded in production builds only, and only after the reader chose Accept in the cookie banner. A Global Privacy Control signal counted as Decline. Decline after Accept deleted the `_ga` / `_ga_<id>` cookies. The choice was stored in localStorage key `commonway-cookie-consent`.
- The footer's legal row had a **"Cookie settings"** button that reopened the banner.
- No custom GA events were ever sent; page views only.

## Restore, step by step

1. **Bring back the three deleted files:**
   ```sh
   git checkout 7369139 -- src/lib/theme/consent.ts src/lib/theme/components/CookieBanner.svelte src/lib/theme/components/GoogleAnalytics.svelte
   ```
2. **`src/lib/theme/config.ts`:** add back to the options interface:
   ```ts
   /** GA4 Measurement ID, e.g. "G-VCDS38HY87". Omit to skip Google Analytics entirely. */
   googleAnalyticsId?: string
   ```
3. **`vite.config.ts`:** add `googleAnalyticsId: 'G-VCDS38HY87',` after `footerNote` in `commonwayTheme({...})` (or a new id if the old property was deleted).
4. **`src/lib/theme/components/GlobalLayout.svelte`:** re-import `CookieBanner` and `GoogleAnalytics`, and mount `<CookieBanner />` and `<GoogleAnalytics />` right after the skip link.
5. **`src/lib/theme/components/PageLayout.svelte`:** re-import `reopenConsent` from `'../consent.js'`, add the button as the last item of the footer `<nav aria-label="Footer">`, and restore its `.page__legal-btn` styles (copy them from `git show 7369139:src/lib/theme/components/PageLayout.svelte`):
   ```svelte
   {#if options.googleAnalyticsId}
     <button type="button" class="page__legal-btn" onclick={reopenConsent}>Cookie settings</button>
   {/if}
   ```
6. **`src/lib/theme/styles/base.css`:** in `html {}` add `scroll-padding-bottom: var(--cw-consent-height, 0px);` (comment: set by CookieBanner.svelte while it covers the bottom of the viewport); in `body {}` add `padding-bottom: var(--cw-consent-height, 0px);`; add `.consent,` back to the forced-colors outline selector list.
7. **QA scripts:** put back the line that pre-sets `commonway-cookie-consent` to `denied` (so the banner doesn't cover screenshots or clicks): in `scripts/qa/clicks.mjs` after `const p = await b.newPage()`, and in `scripts/qa/viewer-shots.mjs` inside the `evaluateOnNewDocument` callback.
8. **CSP in `static/_headers`:** add Google's hosts back. The old values were:
   - `script-src ... https://www.googletagmanager.com https://static.cloudflareinsights.com`
   - `img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com`
   - `connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://cloudflareinsights.com`
   Update the comment above the headers block to match (old text: "Outside hosts: Google Analytics (loaded only after cookie consent) and the Cloudflare beacon.").
9. **Umami:** decide with Kevin whether to keep it alongside GA or remove it. To remove: delete the Umami `<script>` (and its comment) from `src/app.html`, and take `https://analytics.better-the-world.net` out of `script-src` and `connect-src`. If Umami stays, the Privacy Policy has to describe both.
10. **Reader-facing text (Kevin approves every line):**
    - **Privacy Policy** (`src/routes/about/privacy-policy/+page.md`): the old text is in `git show 7369139:src/routes/about/privacy-policy/+page.md` (the "Google Analytics, only if you accept" paragraph, the Cookies section with Accept/Decline, GPC and Cookie settings, the Your choices section with Google's opt-out add-on, and the `llms:` line). Update "Last revised".
    - **Website audit** (`src/lib/audit.ts`): the old rows are in `git show 7369139:src/lib/audit.ts`: Focus not obscured, Content Security Policy, Cross-origin isolation, Subresource Integrity (was `na`), Cookie attributes, `/.well-known/gpc.json`, Cookie consent, Global Privacy Control, Third-party scripts and privacy (was `partial`), Privacy-respecting analytics, Data minimisation. Bump `AUDIT_DATE`. Expect the score to drop: those two rows were the ones the switch raised.
11. **Docs:** reverse the 2026.12.06 edits in `docs/engineering/architecture.md` (Analytics section, GlobalLayout and footer lists), `website-audit.md` (outside hosts, the "No cookies, no consent banner" bullet) and `components.md` (the `JsonLd` line listed `GoogleAnalytics` and `CookieBanner` too); the old wording is in `git show 7369139:<path>`. Update the decision line in `docs/decisions.md` and add a changelog entry in `src/lib/data/releases.ts`.
12. **Check:** `pnpm run check`, a build, then on the built site (`netlify-like.mjs`): the banner shows on first visit, Decline loads nothing from Google, Accept loads `gtag/js` with no CSP errors, "Cookie settings" reopens the banner, and focus is never hidden under the banner. Run the accessibility check (`qa.mjs`) on Home and the Privacy Policy, light and dark, 1280 and 375; the banner is a fixed region, so also check 400% zoom and high contrast.

## Things outside the repo

- **The GA4 property** (`G-VCDS38HY87`) lives in Kevin's Google Analytics account. If he deleted it, a new property means a new id, and none of the old data comes back. GA data never moved into Umami, and Umami data can't be moved into GA.
- **Search Console:** check how the property is verified before and after any switch (the repo has no verification tag or file).
- **Umami:** the Commonway website entry (id `70d3cc92-36b3-4826-b168-88114e3cff2b`) is on `analytics.better-the-world.net`; Kevin can keep or delete it from the dashboard.

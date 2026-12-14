# Verification — 15 December 2026

- `npm install --no-audit --no-fund`: completed; lockfile included.
- `npm run typecheck`: passed.
- `npm run lint`: passed with no errors or warnings.
- `npm run build`: passed. All locale pages and social preview images are statically generated.
- `npm run test:e2e`: **4 passed (45.4 seconds)** against the production server.
- Responsive checks: 320, 375, 768, 1024, 1440, and 1920 pixels in English, Polish, and Ukrainian; no horizontal overflow.
- English default redirect, all language switches, mobile navigation, Escape focus restoration, skip link keyboard entry, expandable notes, and reduced motion passed.
- Axe WCAG 2 A/AA and WCAG 2.1 AA scans: no detected violations in any locale. The initial scan found insufficient contrast in the stack index labels; this was corrected and the scans passed on the final build.
- No uncaught browser errors or console errors during the final accessibility/navigation check.
- Favicon, robots.txt, sitemap.xml, and all localized social images return HTTP 200. Distinct image hashes confirm separate localized social previews.
- Desktop and mobile full-page screenshots were visually inspected. The RAG flow was refined to show sequential arrows; self-hosted fonts include Latin, extended Latin, and Cyrillic coverage.

Screenshots are generated at `test-results/desktop.png` and `test-results/mobile.png`. Test output is intentionally excluded from Git.

## Environment and remaining limits

Browser checks used the installed Chromium executable through the optional `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` test setting. Downloading the newest Playwright Chromium encountered insufficient space on C:. The download was stopped and its incomplete files removed. This does not affect the application or npm build. Fresh environments can install the matching browser with `npx playwright install chromium`.

Lighthouse was not installed, so no Lighthouse scores are claimed. Automated accessibility scans do not replace a full manual accessibility audit.

The build reports Next.js's expected metadata-base warning while `site.url` is blank. Configure the final origin in `src/config/site.ts` before publishing to resolve absolute social URLs and enable canonicals, language alternates, and sitemap entries. No placeholder production domain has been invented.

Project feature verification is bounded by the available public GitHub content; see README.md for sources and distinctions between authored scope, verified repository descriptions, and planned features. No public deployment or remote Git changes were made.

# AGENTS.md

Static Astro site for YGO Tracker: a bilingual landing page (pt-BR at `/`, English at `/en`), the app's legal pages, its password-reset landing page and the page deck share links fall back to, plus app-link association files, served by Cloudflare as a static-assets Worker (`wrangler.jsonc`) at https://ygotracker.app. See `README.md` for the route map and deploy setup.

## Commands

```bash
npm run dev            # dev server
npm run build          # must pass before declaring a change done
npm run check          # astro check, 0 errors expected
npm run format:check   # prettier (tabs, single quotes, printWidth 140)
npx wrangler dev               # Cloudflare routing, _headers, redirects (after build)
npm run deploy                # build + wrangler deploy to ygotracker.app
```

## Rules

- **Almost no client JavaScript.** Five inline scripts exist: reveal-on-scroll plus the card spotlight in `src/layouts/Base.astro` (under 1 KB), the store redirect on `/download`, the reset page's handoff in `src/components/ResetPasswordPage.astro` (it copies the query string into the `ygotracker://` button; only script can), the deck link page's handoff in `src/components/DeckLinkPage.astro` (same, into the `ygotracker://decks/import-ydke` button), and the email verification page's tap-to-confirm in `src/components/VerifyEmailPage.astro` (it applies the link's code with one Identity Toolkit request). Prefer CSS (`@property`, `<details>`, scroll timelines) before adding JS.
- **Motion is decoration, never content.** Anything hidden for a reveal (`data-reveal`) is hidden only under `.js` and `prefers-reduced-motion: no-preference`, so the page reads fully without JS or with reduced motion. Do not put `data-reveal` on the hero H1 (it is the LCP element). Infinite animations must end on a sensible frame or be switched off under reduced motion.
- **Sections** live in `src/components/sections/`; `Landing.astro` only composes them and builds the JSON-LD. Illustrations in the feature bento are built from the app's UI patterns in HTML/CSS and are `aria-hidden`; the text next to them carries the meaning.
- **All copy lives in `src/i18n/copy.ts`**, typed by `Copy`; both locales must stay complete. Never hardcode user-facing strings in components.
- **Copy must match the app.** No card scanning by camera, no live market prices, no trading, no light mode. Do not invent ratings, testimonials or download counts.
- **Write like a person:** avoid em dashes and stock AI phrasing in copy.
- **Theme:** only tokens from `src/styles/tokens.css` (they mirror the app's `theme.ts`). Gold on warm black; no purple, cyan or blue accents. Body text that has to pass WCAG AA uses `--color-text-secondary`, never `--color-text-tertiary`.
- **URLs:** `trailingSlash: 'never'` with `build.format: 'file'`. Cloudflare (`html_handling: auto-trailing-slash`) serves `/privacy` and 307-redirects `/privacy.html` and `/privacy/`. Canonicals are computed in `src/layouts/Base.astro`.
- **SEO:** each page sets a unique title and description through `Base.astro`. Only pages listed in `TRANSLATIONS` (`src/config/translations.mjs`: landing, guides index, every guide) carry hreflang alternates; the sitemap `serialize` hook in `astro.config.mjs` keeps them off the English-only legal pages. Pages that should not be indexed pass `noindex` (no canonical is emitted then).
- **Guides:** one Markdown file per locale in `src/content/guides/<locale>/<slug>.md`, rendered by the `[slug].astro` routes under `/guia` and `/en/guide`. A new guide needs both languages and a `[pt-BR slug, English slug]` pair in `GUIDE_SLUGS`, or it gets no hreflang. Same claims rules as the landing copy.
- **Yu-Gi-Oh! in copy:** name the game to say what the app is for (nominative use), never to suggest it is official. No Konami logo, fonts or card back; keep the fan-made disclaimer in the footer.
- **IndexNow:** the deploy workflow runs `npm run seo:indexnow` after `wrangler deploy`; the key is the 32-hex `.txt` file in `public/`. Do not rename or delete it.
- **Store badges** in `public/badges/` are the official artwork; do not restyle or recolor them.
- **Legal documents** in `src/content/legal/` are the source of truth (moved from the app repo). Update the `Last updated` line when the substance changes.
- **Domain:** `SITE` in `astro.config.mjs` and `routes` in `wrangler.jsonc`. Change them together.
- **App links and password reset:** `public/.well-known/` binds `/reset-password*` and the exact path `/d` (never a `/d*` prefix, which would capture `/download` and `/dev/…`) to the production app (`G4P44BRVAX.com.ygotracker`, `com.ygotracker` with its signing fingerprints); the Apple file has no extension and gets `application/json` from `public/_headers`. A change of Apple team, bundle id, package or signing certificate in the app ships here first. `/reset-password`, `/dev/reset-password` and their English twins `/en/reset-password` and `/en/dev/reset-password` (`ResetPasswordPage.astro`, one page per language) carry a one-hour reset code in the query string: keep all four `noindex`, out of the sitemap, with `no-referrer` and the CSP in `public/_headers` (one block per path) that blocks every third-party script and connection (the analytics beacon included), and never send the code anywhere but the app button and the header's language switch, which a script points at the same page in the other language with the same query. The email links to the Portuguese page only (the reset Worker sends one link to everyone), so the English page has no app link in the association files and is reached through the switch.
- **security.txt:** `public/.well-known/security.txt` (RFC 9116) names the contact people use to report a vulnerability. `Expires` must stay under a year ahead: renew it, keeping the same contact the legal pages and the app publish (`adrielfabricio.dev@gmail.com`), before the date passes, or scanners flag it as expired.
- **Deck share links:** `/d` and `/dev/d` (`DeckLinkPage.astro`) carry a whole deck in the query string (`?v=1&name=…&url=ydke://…`), so they follow the reset pages' rules: `noindex`, out of the sitemap (the filter in `astro.config.mjs`), `no-referrer`, the CSP in `public/_headers`, and the query goes only into the app button (`ygotracker://decks/import-ydke`, dev `ygotracker-dev://`), a route every app build reads. The title, description and image are generic: never put deck data in them. Same two-language single URL. The deck and its link format live in the app; keep the path, the scheme and the `url` parameter in step with it.
- **Email verification:** `/verify-email`, `/en/verify-email` and the dev twins (`VerifyEmailPage.astro`, prop `env` picks the Firebase project) carry a verification code in the query string. Keep them `noindex`, out of the sitemap (the filter in `astro.config.mjs`), with their own `public/_headers` blocks: a CSP whose only connection is `https://identitytoolkit.googleapis.com`, and `Referrer-Policy: strict-origin` (not `no-referrer`: the browser key's HTTP-referrer restriction needs the origin; the path and query are never sent). Nothing is applied on load: a mail scanner opening the link must confirm nothing, so the code is applied only when the button is tapped, and it goes nowhere else (the query is removed from the address bar, the language switch does not carry it). The browser keys live in `src/config/firebase-web.ts`, one per project, restricted in Google Cloud to `https://ygotracker.app/*` and Identity Toolkit. No path in `public/.well-known/` may claim these pages.

## Cloudflare

Cloudflare is folding Pages into Workers; this site is a Workers static-assets project, not Pages. Your knowledge of both may be outdated; check https://developers.cloudflare.com/workers/static-assets/ before changing `wrangler.jsonc`, `_headers`, `_redirects` or the deploy workflow.

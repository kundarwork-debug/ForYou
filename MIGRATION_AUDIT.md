# For You — repository audit and React migration plan

Audit date: 24 December 2026
Repository: https://github.com/kundarwork-debug/ForYou
Current live site: https://foryou-kohl.vercel.app
Audited ref: main (fc50414231487778679534ed9cf962a025c7649f)

## 1. Current structure

- `index.html`: home/landing page; large inline page stylesheet and card collection/marketing sections.
- `wishes.html`: card library with category navigation, card previews, and links to individual designs.
- `custom-letter.html`: custom keepsake-letter editor and recipient/share view.
- `about-developer.html`: developer/about page.
- `cards/`: standalone greeting experiences (birthday, multiple Diwali designs, Holi, Rakhi, Raksha Bandhan); some have paired CSS/JS files.
- `common.css`: shared design tokens, typography, header/footer, mascot, responsive helpers and shared card experience styles.
- `common.js`: dynamically injects shared header/footer; mobile navigation; card creation choice; recipient-story injection; shared UI behaviours.
- `notify.js`: best-effort visit notification to a Cloudflare Worker, throttled in localStorage to one per 30 minutes.
- `firebase-setup.md`, `firestore.rules`, `storage.rules`: Firebase configuration and security rules for custom letters and images.
- `assets/`: two image assets used by the experience.
- `logo.svg`: site identity.
- `vercel.json`: currently disables Git-triggered deployments via `git.deploymentEnabled: false`.

## 2. Existing user-facing features to preserve

1. Home page editorial hero, promises, occasion shortcuts, card collection, explanatory/how-it-works content and calls to action.
2. Card library categories, anchors, ready-made design cards and coming-soon states.
3. Individual greeting-card editors with recipient, message and sender inputs; live preview; URL-based sharing; QR generation; copy-link action; recipient-only display mode.
4. Custom letter builder, including multi-section content, photo uploads, Firestore persistence, share-by-ID links, and recipient rendering.
5. Shared responsive header/footer, mobile menu, navigation active states and mascot behaviour.
6. Developer/about content and links.
7. Visit notification throttling and failure isolation.
8. Firebase security rules and setup documentation.

## 3. Architecture observations / risks

- The project is currently a multi-page static HTML site, not a single-page application.
- Page-specific CSS is embedded in HTML, while shared styles live in `common.css`. Some greeting pages have deliberately distinct art direction; a single global stylesheet would risk flattening these designs.
- `common.js` performs DOM mutation after page load and contains cross-page behaviours. These should become React components/hooks rather than being run against a React-managed DOM.
- Greeting pages duplicate form, preview, share URL and QR logic. This is a strong candidate for a reusable React greeting editor with data-driven themes, while preserving each card's visual design and defaults.
- URL query parameters are part of the sharing contract. The custom-letter page uses a Firestore document ID; ready-made cards use `to`, `message`, and `from`. These behaviours must remain backward compatible.
- Firebase rules intentionally allow direct reads of an individual shared letter, deny listing, and restrict writes to the anonymous owner. Do not loosen these rules during UI migration.
- Firebase Storage download URLs are bearer links; shared images are viewable by anyone who obtains the link. This is documented existing behaviour, not changed here.
- `notify.js` sends page path/title/referrer/visit timestamp to an external Worker. Preserve its cooldown and non-blocking behaviour; review consent/privacy wording before expanding analytics.
- `vercel.json` disables Git-triggered deployments. Do not assume a push will update production; deployment configuration needs a separate deliberate decision.
- The existing root `index.html` is the live entry point. Replacing it before the React build and route compatibility are validated could break production.

## 4. Migration approach

### Phase 1 — safe foundation (this branch)
- Keep all existing HTML pages, assets, Firebase rules and live entry point intact.
- Add an isolated Vite + React application under `react-app/`.
- Establish the React entry point, global layout and route registry.
- Keep old URLs reachable while pages are migrated in controlled slices.
- Do not change Vercel production settings in this phase.

### Phase 2 — shared foundation
- Extract design tokens and typography into React app styles.
- Build shared Header, Footer, MobileNavigation, PageContainer and SEO metadata patterns.
- Add route-level page components and a legacy URL compatibility map.

### Phase 3 — page conversion
Recommended order:
1. Home page.
2. Card library.
3. Reusable greeting-card editor + individual themes.
4. Custom letter editor and recipient route (Firebase integration).
5. Developer/about page.
6. Visit notification integration and final shared behaviours.

### Phase 4 — verification and cutover
- Test all legacy share URLs and query parameters.
- Test Firebase anonymous auth, Firestore create/read/update/delete ownership and Storage uploads.
- Test mobile menu, keyboard accessibility, responsive layouts, QR generation and clipboard fallback.
- Verify every card theme and all navigation links.
- Run production build and preview deployment.
- Only after approval, switch Vercel to the React app and retain legacy redirects/compatibility.

## 5. Findings requiring focused follow-up

- Inspect every card page's exact design and defaults before consolidating duplicated logic.
- Inspect the full custom-letter implementation and test Firebase flows before porting.
- Validate all library links against the actual files; keep duplicate/alternate festival designs distinct unless approved.
- Verify the external visit-notification endpoint and privacy expectations before changing its payload.
- Confirm Vercel project root/build settings before production cutover.

## 6. Scope of this initial migration commit

This commit adds only the isolated React/Vite foundation. It does not replace the existing home page, alter Firebase configuration/rules, remove legacy pages, change the live deployment, or modify any production URL.

## 7. Homepage migration progress (24 December 2026)

Completed in `react-app/src/HomePage.jsx`:
- Rebuilt the original homepage sections in React: hero, promise strip, occasions, featured collection, custom-letter spotlight, how-it-works steps and closing CTA.
- Preserved all six featured card designs and their original destinations.
- Replaced imperative DOM filtering/carousel handlers with React state, refs, effects and responsive scroll controls.
- Reused the original homepage page stylesheet and shared design tokens instead of redesigning the visual system.
- Rebuilt the shared responsive navigation, footer, live Firestore share counter and floating note helper in React.
- Preserved the visit notification endpoint and 30-minute localStorage cooldown.
- Kept existing card library, custom-letter, developer and individual greeting-card pages available on the current live site while those pages await migration.

Build verification:
- Added GitHub Actions workflow `.github/workflows/react-build.yml`.
- CI completed `npm install` and `npm run build` successfully for the React app (run 51518309423).

Known migration boundary:
- The two homepage editorial photographs are temporarily loaded from the existing live site. They should be copied into the React app's public assets before production cutover.
- The new React homepage is not deployed to production. The original root `index.html` remains unchanged.
- Existing HTML page URLs remain on the current live deployment until their React equivalents are implemented and validated.

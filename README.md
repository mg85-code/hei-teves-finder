# Hei Teves Finder

Compare Hei Teves sefarim sale prices across stores, schools and vendors. Static site, no build step.

- Live: https://heiteves.web.app/ (Firebase Hosting site `heiteves` in project `my-apps-33331`, Spark free plan)
- Deploy: from the repo root run `npx firebase-tools deploy --only hosting:heiteves --project my-apps-33331` (config in `firebase.json`). Never a bare `firebase deploy`.
- The old GitHub Pages URL (https://mg85-code.github.io/hei-teves-finder/) serves only `docs/index.html`, which redirects to the new address. Do not put the app in `docs/`.

## Files
- `index.html`, `app.js`, `style.css`: the site.
- `data/prices.json`: all sefarim, stores and prices. Every price should carry its source and the date it was seen.
- `integrations.js`: page-view counter and the "Add a sale price" form backend. Loaded by `index.html`. Keep it separate from `app.js`.
- `feedback.js`: the floating feedback chat (text + voice note), same as the other apps. Self-contained, injects its own button and styles. Writes to the Firestore `feedback` collection with the `[Hei Teves] ` prefix; the owner's My Apps shows it with its own badge.
- `integrate.py`: re-adds the `integrations.js` and `feedback.js` script tags if `index.html` is replaced. Run `python3 integrate.py`.

## Integrations (free Firebase Spark project `my-apps-33331`)
- Page views: one anonymous write per page per browser session to the Firestore collection `pageViews` (fields: `site`="hei-teves", `path`, `t`). Shown on the owner's My Apps Visits page.
- Sale submissions: `heiTevesSubmissions` collection. The public can only create (fields `vendor`, `sefer`, `price`, `regular`, `url`, `note`, `contact`, `t`). Only the owner can read or delete. Nothing a visitor sends appears on the site. The owner reviews them at https://my-apps-33331.web.app/heiteves-review.html and adds approved prices to `data/prices.json` by hand.
- The Firestore rules live in the `ai-finds` repo (`firestore.rules`). Do not deploy rules from this repo. If you change the form fields, the rule for `heiTevesSubmissions` must change too.
- The Firebase web API key in `integrations.js` is a public client identifier, not a secret.

## Rules for editing
- Accuracy first: never show a price without its source and date.
- No personal names, emails or phone numbers in the site.
- Keep it free: no paid services.

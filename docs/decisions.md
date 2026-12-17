# RiC Website — Decisions

Decisions made after `docs/spec.md` was written, excluding field changes (those are in `docs/content-model.md`). If an entry says it replaces part of the spec, the entry wins. Newest entries go at the bottom. To change a decision, add a new entry that replaces the old one; do not rewrite history.

## D1. Detecting a missing `:end` (2026-11-18)

**Decision:** After parsing, compare the flattened Doc text with the parsed values. Any non-empty text line inside the content that does not appear in a parsed value is reported as a problem ("text was dropped, check for a missing `:end`"), and Publish fails.

**Why:** Without `:end`, archieml silently drops every paragraph after the first (`tests/cms/archieml.test.js`). The first paragraph is still non-empty, so zod alone cannot see the loss.

**Replaces:** `docs/spec.md` → Error handling, the row "missing `:end` that drops text … detected by zod".

## D2. Use the real content Doc from the start (2026-11-18)

**Decision:** No test copy. The real content Doc is created now and contains only `home_page`. The schema stays strict. Claude never edits the Doc; the project owner does all Doc edits.

**Why:** The real Doc does not exist yet and nobody else edits it, so a copy adds nothing.

**Replaces:** "using a COPY of the content Doc" in the original goal.

## D3. Snapshots are separated by environment (2026-11-18)

**Decision:** The snapshot path includes the environment (`production`, `preview`, `development`). Local runs (no `VERCEL_ENV`) write to `development`, so local Publish tests never touch preview or production data. `BLOB_READ_WRITE_TOKEN` may therefore live in `.env.local` as well as in Vercel. Exact path format is finalised in the snapshot step.

**Why:** Local Publish testing is wanted, and preview and production must not share data.

**Replaces:** `docs/spec.md` → Security and secrets, "`BLOB_READ_WRITE_TOKEN` … Vercel env only".

## D4. Apps Script source lives in git and is pasted into the Doc (2026-11-18)

**Decision:** `apps-script/Code.gs` in this repo is the source. It is installed by pasting it into the Doc's Extensions → Apps Script editor. `PUBLISH_URL` and `PUBLISH_SECRET` go in Script Properties, never in the code. No clasp.

**Why:** One small file that rarely changes; clasp adds a login, a tool and config for little gain. The script only sends the request and shows popups, so an outdated copy cannot publish bad content. Re-paste whenever the request format changes.

## D5. Subscribe form is out of scope (2026-11-18)

**Decision:** The "Subscribe to get the latest news" form in the Home design is not built now.

**Why:** Not in the spec, and it needs an email service (a new backend dependency).

## D6. Use `@googleapis/docs` instead of `googleapis` (2026-11-18)

**Decision:** The Docs API client is `@googleapis/docs` (official, Docs API only). Its `auth.JWT` is used for the service account, so `google-auth-library` is not a direct dependency. `flatten()` uses the official `docs_v1.Schema$Document` type from this package.

**Why:** `googleapis` bundles every Google API; the Docs-only package has the same client API and keeps the install and the Vercel function small.

**Replaces:** `docs/spec.md` → Tech stack, "Google Docs API v1 via `googleapis`".

## D7. Show Shift+Enter line breaks on the page (2026-11-18)

**Decision:** A single line break inside a rich text field (Shift+Enter in the Doc) is rendered as `<br>`. A blank line (Enter twice) still starts a new paragraph. The rich text renderer allows `br` in addition to `p`, `strong`, `em`, `a`. Implemented in `components/RichText.tsx` without new dependencies.

**Why:** Checked against the real Doc (tests/fixtures/real-doc.json): an editor's Shift+Enter arrives as a newline, but Markdown treats a single newline as a space, so the break the editor typed disappeared on the page.

**Replaces:** `docs/spec.md` → Tech stack, "Rich text rendering … only `p`, `strong`, `em`, `a` allowed" (now also `br`).

## D8. Vercel: `production` branch for Production, everything else is Preview (2026-11-18)

**Decision:**
- The Vercel project tracks the `production` branch for Production. Pushes to `main` (and any other branch) create Preview deployments only.
- Launch, later, means updating `production` from `main`; no Vercel setting changes.
- Google env vars (`GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `DOC_ID`) are set for **Preview only** (all non-production branches), not Production or Development. Local development uses `.env.local`.
- Deployment Protection stays at the default (Vercel Authentication on previews) until the Apps Script step.

**Why:** Day-to-day work is pushed to `main`, and production must not be touched before launch (CLAUDE.md → Environment safety). A real `production` branch was used instead of a non-existent branch name because Vercel only accepts a branch it has already deployed, and it makes launch a plain merge.

**Notes:**
- Vercel always deploys a new project's first import to Production. That one deployment (`2a60692`, the create-next-app template) is what the production URL shows until launch.
- Verified after pushing `009ba74` to `main`: the production URL still served the template, so the push went to Preview.

## D9. Site map: one route per menu item; Program Info on the Apply page (2026-11-18)

**Decision:** The site has one App Router route per item in the design's navigation:

| Route | Content | Source |
| --- | --- | --- |
| `/` | Home: hero title, mission | Doc `home_page` |
| `/about` | Story and team | Doc `about_us`; team photos in code |
| `/itinerary` | Day-by-day itinerary | Doc `itinerary` |
| `/community` | Cohorts and partners (was `/photo-archive`, D16) | Code (`lib/site.ts`), not in the Doc |
| `/faq` | Questions and answers | Doc `faq_list` |
| `/contact` | Contact details | Code (D10) |
| `/donate` | Donate flow: choose amount, details, thank you (prototype, D18) | Code (`lib/site.ts`); no Doc fields |
| `/apply` | Program Info (eligibility, important dates), then the Google Form | Doc `program_info` + embed |

Program Info has no menu item in the design, so it is shown at the top of `/apply`, where applicants need it. Donate and Apply each get their own page with the embed; if an embed fails to load, the page shows a plain link to the Givebutter / Google Forms page (`docs/spec.md` → Error handling).

**Why:** Matches the Home page design's navigation. Photo archive is not in the spec; it is added as a code-managed gallery so it needs no Doc fields and no new services.

**Scope:** Only `/` is built now. The other routes exist as stubs (D12) until their sections are added to `docs/content-model.md`.

## D10. Contact page is static (2026-11-18)

**Decision:** `/contact` shows an email address (`mailto:` link) and social links, defined in code (`lib/site.ts`). No contact form.

**Why:** A form would need an email-sending service and an API route: a new backend dependency for little gain. The text can move into a Doc section later if editors need to change it.

## D11. Styling: Tailwind CSS v4 with design tokens from Figma (2026-11-18)

**Decision:** The Figma design will be implemented with Tailwind CSS v4, which the project already has (CSS-first config, no `tailwind.config` file). Figma colours, fonts and spacing become `@theme` tokens in `app/globals.css`; components use Tailwind classes. Layout uses Flexbox and containers that grow with the text (`docs/spec.md` → Tech stack).

**Why:** Already installed and configured with Turbopack, so no new dependency. Tokens in one file keep the Figma values in one place.

**Scope:** Styling starts when the Figma work starts. Until then, pages stay unstyled (CLAUDE.md → Current goal).

## D12. Images live in the repo; planned modules exist as documented stubs (2026-11-18)

**Decision:**
- Images (hero, team photos, photo archive) are files in `public/`, shown with `next/image`. They are not edited from the Doc (`docs/spec.md` → Out of scope).
- Every planned module that is not built yet exists as a stub: the file, its exported names, a doc comment saying what it will do, and `TODO` notes. Stubs contain no working logic. Stub pages render a short "not built yet" placeholder; the stub Publish route answers `501 Not Implemented`.

**Why:** The course's architecture assignment asks for the planned structure to exist in the repository. Stubs make the architecture visible and reviewable while keeping the build passing.

**Rule:** A stub is not permission to implement it. Implementation follows the step order in `docs/progress.md` and needs the user's OK (CLAUDE.md → Workflow).

## D13. Rendering: server-rendered pages, client code only where needed (2026-11-19)

**Decision:** Pages are React Server Components, pre-rendered and cached (Cache Components). The site is a set of separate pages linked with Next.js `<Link>`, not a single-page app with its own client-side state. Only these pieces run code in the browser (`'use client'`; `AmountPicker` was added by D18):

- `EmbedFrame`: the load timeout that swaps a failed Givebutter / Google Forms embed for a plain link.
- `NavLinks`: the current-page highlight and the mobile menu toggle.

**Why:** The site is mostly reading. Pre-rendered HTML loads fast on phones and works without JavaScript for the main content. Little client state means little that can break. `<Link>` still gives fast page changes through prefetching.

## D14. Component structure: folders by role, one component per Figma section (2026-11-19)

**Decision:** `components/` is split by role:

| Folder | Holds | Examples |
| --- | --- | --- |
| `layout/` | Parts shared by every page, rendered by `app/layout.tsx` | `SiteHeader`, `NavLinks`, `SiteFooter`, `SocialLinks` |
| `pages/` | One component per route; composes sections | `HomePage`, `ApplyPage` |
| `home/` (later `about/`, `faq/`, …) | Sections of one page, one per Figma section | `Hero`, `MissionSection`, `CtaRow` |
| `ui/` | Small reusable pieces | `RichText`, `ButtonLink`, `EmbedFrame`, `StubNotice` |

Only the Home page is split into sections now, because it is the only page with a Figma frame. Other pages get their section components when their designs exist; until then they are listed as "planned" in `docs/architecture.md`.

**Why:** A Figma frame maps to one file, so design and code can be compared side by side. Shared pieces live in one place. The import boundary (CLAUDE.md, lint rule) applies to all of `components/`.

## D15. Itinerary: edited from the Doc, with a different shape from the draft (2026-12-16)

**Decision:**
- The `itinerary` section replaces the draft `day` / `title` / `details` list. Fields are in `docs/content-model.md` → `itinerary`: `intro`, `intro_note`, `stops[]` (`city`, `days`, `description`) and `activities[]` (`title`, `description`, `past_examples`).
- `past_examples` is one item per line of plain text. The page adds the bullets. The Docs bullet button is not supported, so `flatten()` is unchanged.
- The map, the activity photos and the "Ready to apply?" band are fixed in code (`lib/site.ts`, `components/itinerary/`). Activity photos match the Doc items by position.
- Learn More opens a side panel (photo, description, every past item with its description and sub-items; X, a click outside or Escape closes it). It is a native HTML popover (`popover` and `popovertarget` attributes), not client JavaScript (D13). While it is open, page scrolling is locked with one CSS rule in `app/globals.css`. In `past_examples`, `Name - description` sets the description and a `+ ` line is a sub-item; a colon cannot be used because ArchieML would read it as a field.
- This answers the spec's open question "Itinerary shape". `docs/spec.md` is not edited.

**Why:** The hifi frame shows numbered stops with a map and three activity cards. What changes between years is the stops, days and activity lists, so those are Doc fields. Plain lines avoid changing tested `flatten()` code.

**Consequence:** `itinerary` is required. Publishing from the real Doc fails with "The itinerary section is missing" until a person adds it (template in `docs/content-model.md`). The saved Doc fixture needs re-fetching after that.

## D16. Community page replaces the photo archive (2026-12-16)

**Decision:**
- `/community` replaces `/photo-archive`, and the nav item is "Community". The photo archive page, its components and its trip-photo list (`PHOTO_ARCHIVE`) are removed. The old trip photos stay in `public/photos/itinerary/` and are not used.
- The page shows an intro, "Meet our cohorts" (one grid per year; each card has a photo, name and state), "Our partners" (photo, organisation, location, bio) and the "Be part of the next cohort" band.
- The data is in `lib/site.ts` → `COMMUNITY`, not in the Doc. No schema change, so Publish is not affected. Names, states and partner bios are real. Participants have no quotes. Photos are in `public/photos/community/participants/` and `partners/`.

**Why:** Names, photos and bios change once a year and need a person to supply photos anyway (D12). Keeping them in code avoids another required Doc section. If editors should change them from the Doc, add a `community` section later (needs a new decision).

**Consequence:** The old `/photo-archive` URL no longer exists (no redirect).

## D17. Itinerary page shows photos of what past cohorts did (2026-12-16)

**Decision:** Under the activity cards, the Itinerary page has a "Moments from past trips" grid: the ten trip photos in `public/photos/itinerary/` (2026 first, then 2025), each with a short caption (Royal Palace, Tuk tuk, Market meal, …). The list is `ITINERARY_ASSETS.gallery` in `lib/site.ts`, not a Doc field, so there is no schema change.

**Why:** These photos were the old photo archive (D16). They show real examples of what participants did, which supports the "What you'll do" cards. Photos are managed in code (D12).

**How to change:** Add a file to `public/photos/itinerary/` and a line to `gallery` in `lib/site.ts`.

## D18. Donate is a three-step prototype, not a working payment (2026-12-16)

**Decision:** `/donate` is built from the hifi Donate frames as three routes, with CSS-styled forms and one small client component (`AmountPicker`, below):
- `/donate`: photo, raised total and progress bar, "Where your donation goes", and a "Make a donation" form (One time / Monthly, six amount buttons, other amount, Continue to payment).
- `/donate/details`: "Your information", "Payment method" and a Summary with a Donate button. The amount and frequency come from the URL (`lib/donate.ts`; invalid values are ignored).
- `/donate/thank-you`: the thank-you message in English and Khmer, and Back to home.

The steps are plain GET forms and CSS-styled radio buttons. `AmountPicker` (a client component, a third one added to the two in D13) lets the amount buttons and the "Other amount" field switch each other off: typing an amount outlines the field in green and unselects the presets, and clicking a preset clears the field. Without JavaScript the $50 preset stays selected. The name, email and card fields have no `name` attribute, so nothing typed is sent anywhere, and the payment buttons do nothing. The Summary shows a dash for Name and Email because updating them live needs browser code.

**This is a prototype. It takes no payment and sends no receipt, yet the pages say "powered by Givebutter" and "A receipt has been sent".** It must not go to the production site as it is. Before launch, replace it with the real Givebutter flow (the `EMBEDS.givebutter` link in `lib/site.ts`), or link the Donate button straight to it.

**Placeholders:** the raised total ($23,495), the goal ($100,000) and the payment methods are examples in `lib/site.ts` → `DONATE` and `app/donate/details/page.tsx`. The real totals need a decision (typed by hand, or read from Givebutter).

**Why:** The design is being worked out before the Givebutter set-up exists. A prototype lets the design be reviewed and the pieces split into components now.

**Replaces:** the plan in D9/D12 to embed the Givebutter widget with `EmbedFrame`. `EmbedFrame` stays for `/apply`.

**Header:** the thank-you frame shows a header with only the logo. The page uses the site's normal header, because the header is in the root layout and changing that means moving every route into a route group.


## D19. Apply: custom three-step form that submits to the Google Form (2026-12-16)

**Decision:** The embedded Google Form on `/apply` is replaced by our own form at `/apply/form`, styled from the hifi Apply frames (Contact, Eligibility, Questions, Thank you). `/apply` keeps Program Info, and its "Apply Today" button links to `/apply/form`. A server action sends the answers to the Form's `formResponse` URL, so the Google Form and its response Sheet stay the place where applications arrive.

**Steps (every Form question must appear, because Google rejects a submission missing a required field):**
1. Contact: first name, last name, email, phone, address.
2. Eligibility: date of birth, "Have you ever been to Cambodia?", social handles (optional), and the design's three checks (Cambodian American, 21–26 for the whole program, can attend the full program dates). **The three checks are not in the Google Form: they are checked on the page and never sent to Google.**
3. Questions: the 10 long-answer questions, "How did you hear about us?" and optional feedback, as collapsible rows.

**Copy of responses:** the Form's setting "Send responders a copy" stays on *Always*; the page has no checkbox. The email field and the Thank-you screen say the copy comes from Google, can take a few minutes, and to check spam or promotions, or email rootedincambodia@gmail.com.

**Code:** field list and `entry.` ids in `lib/site.ts` (no secrets: the ids are public in the Form's page). One new client component for the step wizard (a fourth client component beyond D13; the collapsible rows use `<details>`). The server action validates required fields and length, ignores a hidden honeypot field, and shows an error with a link to the original Google Form (`EMBEDS.applicationForm.pageUrl`) if the submit fails. The error message is a plain link to the Google Form.

**Known limits:** Google returns no readable success or failure to a custom POST, so a redirect to the Form's confirmation page counts as success and a silently rejected answer cannot be detected. Changing a question in the Google Form can change its id, and the list in `lib/site.ts` must be updated by hand. The Form must not require Google sign-in (email collection "Responder input", no "Limit to 1 response"). A test submission is needed before launch.

**Replaces:** the Google Form embed on `/apply` in D9.

**Note (2026-12-17):** the original embedded Google Form was tested first and works, including the copy email. `/apply` then went back to the custom form.

**Form change (2026-12-17):** the code now uses the new Form "Rooted in Cambodia Application 2027" (`1FAIpQLSdqkMIRry…`, same 18 questions and entry ids) in `EMBEDS.applicationForm` and `APPLICATION.formResponseUrl` (`lib/site.ts`). The old Form (`1FAIpQLSc9O4hyk…`) is no longer used. The new Form has no `forms.gle` short link, so the fallback link is its full address.

**Status (2026-12-17): the custom form is built but not used.** `/apply` shows the embedded Google Form again. A complete submission from `/apply/form` is rejected by Google with HTTP 400 and `captcha-challenge-failed`: the Form's reCAPTCHA cannot be passed by a server-side request, so this way of sending answers is not reliable. The 3-step page, validation and tests stay in the code at `/apply/form`, unlinked. Likely next step if the custom design is wanted: send the answers to an Apps Script web app that writes a Sheet and emails the applicant, replacing the Google Form POST (not yet decided or built; needs a new D-entry and account steps from a person).

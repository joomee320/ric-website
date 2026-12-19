# Testing

This file describes the automated tests for someone who did not write them.

## How to run the tests

From the repository folder, after `npm install`:

```bash
npm test
```

The same command is in `Instructions.md`. A passing run prints `Tests` followed by the number passed. The suite currently passes, with 2 tests marked `todo`. Those two are known limits in overlapping bold and link formatting. They are not failures.

## What is tested

Tests are named after the behavior they check. Requirement IDs below refer to the Requirements Specification.

### Functional

| ID | Requirement | Automated coverage |
| --- | --- | --- |
| F1 | Header navigation and current page | `tests/requirements.test.tsx`: header links, Donate, Apply Now, and `aria-current` |
| F2 | Apply page shows the program overview and eligibility | `tests/components/ApplyPage.test.tsx` checks eligibility, dates, and the Apply Today link. The Google Form is not embedded; see `Changelog.md` |
| F3 | Application steps | `tests/components/ApplyPage.test.tsx` checks that the form starts on step 1 and later steps are hidden. Moving between steps in the browser is a manual check |
| F4 | Application validation | `tests/lib/apply.test.ts` rejects a missing required answer, a bad email, an impossible date, and an over-long answer |
| F6 | Application confirmation and a way home | `tests/components/ApplyPage.test.tsx` checks the thank-you text and contact address. The thank-you screen’s Back to home link is in `components/apply/ApplicationThankYou.tsx` |
| F8 | Donate page content | `tests/components/DonatePages.test.tsx` checks the campaign, amounts, and the path to the details step. This is the prototype, not a Givebutter embed |
| F9 | Donation amount and frequency | The same donate test checks the amount choices and that the details step shows the chosen amount |
| F11 | Donation review | The details-step test checks that the summary shows the chosen amount |
| F12 | Donation confirmation | The thank-you test checks the English and Khmer thank-you and the link home. No real payment is made |
| F15 | FAQ expand and collapse | `tests/requirements.test.tsx` checks that each question is a `<details>` control with a `<summary>`. Opening and closing it in a browser is a manual check |
| F16 | Contact email and Instagram | `tests/components/ContactPage.test.tsx` checks the `mailto:` link and the Instagram address |

### Data

| ID | Requirement | Automated coverage |
| --- | --- | --- |
| D1 | Program information on Apply | `tests/components/ApplyPage.test.tsx` and the schema tests in `tests/cms/schema.test.ts` |
| D2 | About story, director names, itinerary stops and map | `tests/components/AboutPage.test.tsx` and `tests/components/ItineraryPage.test.tsx` |
| D3 | Donation context | `tests/components/DonatePages.test.tsx` checks the campaign section. Comparing the wording with client-approved text is manual |
| D4 | Publish updates the site; editing the Doc alone does not | `tests/api/publish.test.ts`, `tests/cms/loadContent.test.ts`, `tests/cms/snapshot.test.ts`, and `tests/apps-script/code.test.ts` cover the publish path, a wrong secret, and invalid content. A live Doc edit on a Preview deployment is manual |

### Interaction

| ID | Requirement | Automated coverage |
| --- | --- | --- |
| I3 | Donate and Apply Now at the end of Home, About, and FAQ | `tests/requirements.test.tsx` |
| I7 | Embed failure fallback | `components/ui/EmbedFrame.tsx` still contains the timeout fallback, but the Apply page no longer uses an embed. There is no automated test of a live embed failure |
| I8 | English and Khmer thank-you | `tests/components/DonatePages.test.tsx` checks that the thank-you page includes both |

### Constraint

| ID | Requirement | Automated coverage |
| --- | --- | --- |
| C3 | Next.js, React, TypeScript, Tailwind, no UI library | Checked by reading `package.json`. `npm run lint` also enforces that UI components do not import the content pipeline, except types |
| C4 | Visitors do not call the Docs API | `tests/cms/getContent.test.ts` checks that pages can render from the fallback. Confirming no Docs request in the browser network panel is manual |
| C5 | Secrets stay on the server | `tests/api/publish.test.ts` checks that a wrong secret cannot publish. Scanning the repo for secret files is manual |

Content-pipeline tests in `tests/cms/` cover Doc parsing, dropped text, and editor errors. Those support D4. They are not separate product requirements.

## What is not tested automatically

These must-have requirements are checked by hand, or they are not built. `Changelog.md` explains the gaps.

| ID | Why it is manual or missing | How to check |
| --- | --- | --- |
| F3, F4 | Step changes and on-screen errors happen in the browser | Open `/apply/form`, leave a required field empty, and confirm the form does not advance. Fill it, use Next and Back, and confirm the answers remain |
| F5 | Age-range message is a should-have, and age is confirmed by a checkbox rather than a calculated range | On the eligibility step, leave the age check unanswered and confirm the form asks for it |
| F7 | Applications-closed is not built | There is no closed state to open |
| F8–F14, D6, D7 | Donate does not call Zeffy or Givebutter | Do not enter a real card. The prototype can be clicked through, but it does not prove payment, failure, retry, or a receipt |
| F17 | Newsletter signup is not built | There is no signup form |
| I1, I2, I5, I6, I9, I11 | Layout, target size, keyboard use, contrast, Khmer text, and long text need a browser | Open each page at about 375, 768, and 1440 pixels wide. Tab through the header, FAQ, and forms. Look for clipped text |
| I4, I10, C1, C2 | Labels, fund names, and provider redirects need a person | Read the Apply and Donate buttons. Confirm browsing needs no RiC account |
| D5 | Google Forms stores the response | Submit one test application only if the team has approved a test, then check the linked sheet |

## Test organization

Tests use Vitest. Component tests render React to HTML with `react-dom/server`. `next/link` and `next/image` are replaced with plain elements so the tests do not need a Next.js server.

| Location | What it covers |
| --- | --- |
| `tests/requirements.test.tsx` | Navigation, FAQ controls, and page-end actions, named with requirement IDs |
| `tests/components/` | Each page’s visible content |
| `tests/lib/` | Application validation and donation amount formatting |
| `tests/cms/` | Doc flattening, schema, fallback content, snapshot reads |
| `tests/api/publish.test.ts` | Publish API status codes |
| `tests/apps-script/code.test.ts` | Publish menu requests and popups |
| `tests/fixtures/real-doc.json` | A saved copy of a real Doc response, used by the pipeline tests |

Tests do not share state. Each one builds its own props or sample answers.

# Rooted in Cambodia — Website

The website for Rooted in Cambodia (RiC), a cultural heritage trip for Cambodian Americans ages 21–26. Visitors learn about the program, read the itinerary and past cohorts, apply, and start a donation. The program directors edit the site’s text in a Google Doc and publish it with one click.

## Team

| Name | Role |
| --- | --- |
| Joomee Choi | Software co-lead: CMS, tech stack, development guidelines |
| Josh Len | Software co-lead: implementation, repository workflow, code review |
| Jeffrey Pan | Prototyping and concept direction |
| Sandra Tang | Team manager and client communication |
| Skyden Tang | Software co-lead: project code, repository, prototype checks |

## Problem and solution

RiC’s previous site was static and split across outside pages. Itinerary details, eligibility, and cohort photos were hard to find, applying and donating left the site, and the directors could not update text without technical help.

The new site keeps those tasks in one Next.js app. Applicants see eligibility and dates on the Apply page, then complete a three-step form that submits to the program’s Google Form. Donors use a three-step Donate prototype styled from the design; it does not take a real payment yet. Directors change Home, About, Program Info, FAQ, and Itinerary in a Google Doc. The site changes only when they choose Publish and the content passes validation. Visitors never call Google.

## Architecture

The system has two interfaces. The public website is for applicants and donors. The editing interface is a Google Doc with a **Website → Publish to website** menu.

It is organized as Model, View, and Controller:

| Role | What it is | Where |
| --- | --- | --- |
| Model | Validated site content: the zod schema, the published snapshot, and the fallback copy | `lib/cms/schema.ts`, Vercel Blob, `content.fallback.json` |
| View | Presentational React components. They receive data as props and do not fetch content | `components/` |
| Controller | Page files that load content and pass props; the Publish API that updates the model | `app/**/page.tsx`, `app/api/publish/route.ts` |

**Visit flow.** A browser request hits a page file. The page calls `getContent()`, which returns the cached snapshot, or `content.fallback.json` if no snapshot can be read. The page passes that content, plus settings from `lib/site.ts`, into a page component. Visitors never trigger a Google Docs request.

**Publish flow.** The Apps Script menu posts to `POST /api/publish` with a secret. The route reads the Doc, flattens it to text, parses ArchieML, and checks the result against the schema. Valid content is saved as a snapshot for that environment and the page cache is cleared. Invalid content returns the problems and leaves the site unchanged.

**Pages.**

| Route | What it shows | Content from |
| --- | --- | --- |
| `/` | Hero, mission, Donate and Apply | Doc `home_page` |
| `/about` | Story and the two directors | Doc `about_us`; photos in code |
| `/itinerary` | Map, stops, activities, past-trip photos | Doc `itinerary`; map and photos in code |
| `/community` | Cohorts and partner organizations | `lib/site.ts` |
| `/faq` | Questions that expand and collapse | Doc `faq_list` |
| `/contact` | Email and Instagram | `lib/site.ts` |
| `/apply` | Eligibility and important dates | Doc `program_info` |
| `/apply/form` | Three-step application | `lib/site.ts`; answers posted to Google Forms |
| `/donate`, `/donate/details`, `/donate/thank-you` | Donation prototype | `lib/site.ts` |

**What changed from the requirements architecture.** The requirements described an embedded Google Form, an embedded Givebutter widget, a Photo Archive page, and Program Info in the header. The built site keeps Program Info on `/apply` and leaves it out of the menu. Photo Archive became Community. The application is our own form that submits to Google Forms. Donations are a local prototype; the directors later chose Zeffy, and the Zeffy page is not linked yet. The newsletter signup was not built. `Changelog.md` records each change and the reason.

Server Components are the default. Browser code is limited to the mobile menu, the donation amount picker, and the application wizard. Styling is Tailwind CSS v4 with tokens from the Figma file. There is no UI component library, no separate backend, and no database.

## Repository structure

| Path | Contents |
| --- | --- |
| `app/` | Routes, the root layout, and `app/api/publish/route.ts` |
| `components/layout/` | Header, navigation, footer |
| `components/pages/` | One component per route |
| `components/home/`, `about/`, `apply/`, `faq/`, `itinerary/`, `community/`, `donate/`, `contact/` | Sections of each page |
| `components/ui/` | Shared pieces: rich text, buttons, embed frame |
| `lib/cms/` | Doc fetch, flatten, schema, snapshot, and `getContent()` |
| `lib/site.ts` | Navigation, contact details, photos, application fields, donation copy |
| `lib/apply.ts`, `lib/donate.ts` | Application validation and donation amount parsing |
| `content.fallback.json` | Sample content used when no snapshot is available |
| `public/photos/` | Photographs shown on the site |
| `apps-script/Code.gs` | Publish menu pasted into the Google Doc |
| `tests/` | Vitest tests |
| `docs/` | Spec, content model, decisions, and progress notes |
| `Instructions.md` | How to run the site and the tests |
| `Testing.md` | What the tests cover |
| `Changelog.md` | Changes from the requirements specification |

## Running the site

See `Instructions.md`. In short: Node.js 22.12 or newer, then `npm install`, `npm run dev`, and open http://localhost:3000. Run the tests with `npm test`.

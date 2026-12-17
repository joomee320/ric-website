# RiC Website — Content Model

The only source of truth for the fields edited in the content Doc. For fields, this document takes precedence over `docs/spec.md`. The zod schema in `lib/cms/schema.ts` must match this file. Change the schema only together with this file, and record each change in the changelog below.

Format rules (ArchieML, `:end`, strict schema) are in `docs/spec.md` → Content model and Editor rules.

## Current Doc (in scope)

`home_page`, `about_us`, `program_info`, `faq_list` and `itinerary` are in the schema. `itinerary` is new (D15); a person must add it to the real Doc (see the changelog). The schema is strict, so any other top-level section in the Doc is an "unknown key" error until it is added here.

### `home_page`

| Path | Type | Required | Shown on the page as |
| --- | --- | --- | --- |
| `home_page.hero_title` | text, one line | Yes | Large title over the hero image |
| `home_page.hero_subtitle` | text, one line | Yes | Short line under the hero title |
| `home_page.mission_headline` | text, one line | Yes | Large heading in the mission section |
| `home_page.mission_statement` | rich text, multi-paragraph, must end with `:end`; bold, italic and links allowed. A blank line starts a new paragraph; Shift+Enter is a line break inside a paragraph (`docs/decisions.md` D7) | Yes | Body text beside the mission headline |

### `about_us`

| Path | Type | Required | Shown on the page as |
| --- | --- | --- | --- |
| `about_us.story_text` | rich text, multi-paragraph, must end with `:end` | Yes | Body text under "Our story" |
| `about_us.team[]` | `name` (one line), `role` (one line), `bio` (rich text) | At least 1 | One card per person. Photos are files in the repo, not Doc fields |

### `program_info`

Shown at the top of `/apply` (docs/decisions.md D9), not on its own route.

| Path | Type | Required | Shown on the page as |
| --- | --- | --- | --- |
| `program_info.eligibility` | rich text, multi-paragraph, must end with `:end` | Yes | Body of the Eligibility card |
| `program_info.important_dates[]` | `label` and `date`, both one line of plain text | At least 1 | One row per date: label on the left, date on the right |

### `faq_list`

A top-level list, not a `{section}`. Each new `question:` line starts the next item.

| Path | Type | Required | Shown on the page as |
| --- | --- | --- | --- |
| `faq_list[].question` | text, one line | Yes | The question |
| `faq_list[].answer` | rich text. Use `:end` when the answer has more than one paragraph | Yes | The answer under that question |

### `itinerary`

Shown on `/itinerary` (`docs/decisions.md` D15). Headings ("Sample itinerary", "What you'll do", "Past visits have included:"), the map, the photos, the Learn More buttons and the "Ready to apply?" band are fixed in code.

| Path | Type | Required | Shown on the page as |
| --- | --- | --- | --- |
| `itinerary.intro` | rich text, must end with `:end` | Yes | Paragraph under the page heading |
| `itinerary.intro_note` | text, one line | Yes | Italic line under the paragraph |
| `itinerary.stops[]` | `city` (one line), `days` (one line, e.g. `Days 1 - 4`), `description` (rich text) | At least 1 | One card per stop, numbered in order; the first two also get a pin on the map |
| `itinerary.activities[]` | `title` (one line), `description` (rich text), `past_examples` (plain text, one item per line, must end with `:end`) | At least 1 | One card per activity group. Photos are matched by position (first item = first photo), not by title |

`past_examples`: type one item per line (press Enter between items). Do not use the Docs bullet button; the page adds the bullets itself.
- `Name - description`: the card lists the name; Learn More expands it to the name and description. Use a space, a hyphen and a space. Do not use a colon, because ArchieML reads `Name: text` as a new field.
- `+ sub-item`: a line starting with `+ ` and a space is a sub-item of the line above it, shown only when expanded.
- A line with no ` - ` is just a name. A card where no item has a description or sub-item has no Learn More button.

### Content Doc setup

The content Doc must meet these requirements for Publish to read it:

- **One Doc tab only.** `fetchDoc()` reads the Doc's first tab (`body`); text in other Docs tabs is ignored.
- **Shared with the service account as Viewer.** No other access is needed; general access stays "Restricted".
- `DOC_ID` (from the Doc URL) is set in `.env.local` and in Vercel (Preview only for now, `docs/decisions.md` D8).
- Images, tables, fonts and colours in the Doc are ignored (Editor rule 4 in `docs/spec.md`).

### Doc template

Paste this into the content Doc as the starting point:

```
{home_page}
hero_title: Rooted In Cambodia
hero_subtitle: An experiential journey of healing, learning and reconnection
mission_headline: Mission
mission_statement: First paragraph.

Second paragraph.
:end
{}

{about_us}
story_text: Rooted in Cambodia began with two friends.
:end
[.team]
name: Sophy Yem
role: Program Director
bio: A short bio.
[]
{}

{program_info}
eligibility: Cambodian Americans ages 21-26.
:end
[.important_dates]
label: Application deadline
date: March 1, 2027
[]
{}

{itinerary}
intro: A 10-day journey from Siem Reap to Phnom Penh.
:end
intro_note: Exact schedules vary each year.
[.stops]
city: Siem Reap
days: Days 1 - 4
description: What happens in this stop.
:end
[]
[.activities]
title: Possible NGO visits
description: What this kind of activity is.
:end
past_examples: Harpswell Foundation - Leadership development for young women.
Cambodian Living Arts (CLA) - Revitalizing Khmer performing arts.
:end
[]
{}

[faq_list]
question: Do I need a visa?
answer: Yes. Apply before the trip.
question: When is the program?
answer: June 11 to June 20, 2026.
[]
```

## Page text that does not come from the Doc

These are managed in code, not in the Doc:

- Home: the hero image, the "Be part of the next cohort" band, the navigation bar, Donate / Apply buttons. The mission heading is `mission_headline` (the current site uses "Mission").
- About: the "The team" label, the "Our Story" and "Our Program Directors" headings, team photos, and the same call-to-action band.
- Apply: the "Apply to Join Us", "Eligibility", "Important Dates", and "Interested?" headings, and the support sentence under "Interested?". The Google Form, Givebutter, email, and Instagram URLs are in `lib/site.ts`.
- FAQ: the "Frequently Asked Questions" heading and the Apply Today button.
- Contact: the "Still have Questions?" heading. The email address and Instagram link are in `lib/site.ts`.
- The Subscribe form is out of scope (see `docs/decisions.md`).

## Changelog

| Date | Change | Reason |
| --- | --- | --- |
| 2026-11-18 | Field list moved here from `docs/spec.md`. Scope narrowed to `home_page`. | Keep field decisions out of the spec |
| 2026-11-18 | Removed `home_page.hero_subtitle` (was required). | Not in the Home page design; an editable field that never shows on the page confuses editors |
| 2026-11-18 | Real content Doc created from the template above (`home_page` only). Added "Content Doc setup". | First real Doc; requirements found while connecting the Docs API |
| 2026-11-18 | `mission_statement`: Shift+Enter now shows as a line break (D7). No schema change. | The real Doc showed the break was lost on the page |
| 2026-12-02 | Added required one-line fields `home_page.hero_subtitle` and `home_page.mission_headline`. | They are on the hifi Home frame. Editors change them in the Doc. The real Doc still needs these two lines added by hand. |
| 2026-12-02 | Moved `about_us` and `program_info` into the current Doc, using the draft field shapes. | The About page and the Program Info block on `/apply` are being built from the hifi frames. |
| 2026-12-02 | No field changes. Fallback copy and fixed headings for home, about, and apply now follow the public site (rootedincambodia.weebly.com). | The pages were showing shortened or Figma-only sentences. |
| 2026-12-03 | Moved `faq_list` into the current Doc: `question` (one line) and `answer` (rich text), at least one item. | The FAQ page is being built. Contact stays in `lib/site.ts` (D10) and is not a Doc section. |
| 2026-12-16 | Added the `itinerary` section (`intro`, `intro_note`, `stops[]`, `activities[]`). Replaced the draft `day` / `title` / `details` shape. | The hifi Itinerary frame has an intro, numbered stops with a map, and three activity cards. D15. The real Doc still needs the section added by hand. |
| 2026-12-16 | No schema change. `past_examples` lines may be `Name - description`, with `+ sub-item` lines. | The Itinerary frame expands Learn More into names, descriptions and sub-items. D15. |

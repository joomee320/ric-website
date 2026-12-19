# Changelog

Changes from the Requirements Specification. The specification is the contract. Each entry says what changed and why. Decisions recorded during the build are in `docs/decisions.md`.

## Program Info in the header — 2026-11-18

**Change:** Revised requirement F1 and the navigation list.

**Original:** The header navigation includes Home, About Us, Program Info, Itinerary, FAQ, Photo Archive, and Contact.

**Revised:** The header navigation is Home, About Us, Itinerary, Community, FAQ, and Contact. Program Info is shown at the top of `/apply`, above the application.

**Reason:** The high-fidelity design has no Program Info menu item. Applicants need eligibility and dates immediately before they apply, so that content stays on the Apply page (decision D9).

## Photo Archive — 2026-12-16

**Change:** Revised requirement F1 and task 4. Removed the Photo Archive page.

**Original:** `/photo-archive` shows cohort photos, and the header includes Photo Archive.

**Revised:** `/community` shows cohort members by year and partner organizations. Past-trip photographs appear on the Itinerary page. The old `/photo-archive` address is gone.

**Reason:** The design’s community page is about people and partners, not only a photo grid. Names, states, and bios change once a year and need photographs supplied by a person, so they are kept in code rather than in the Doc (decisions D16 and D17).

## Embedded Google Form — 2026-12-16

**Change:** Revised requirements F2, F3, F4, and F6, and constraint C1 for applications.

**Original:** Apply Now opens `/apply`, which shows the Google Form in an iframe inside the site header and layout, with the program overview above it. Google Forms handles Next, Back, validation, and the confirmation.

**Revised:** `/apply` shows the program overview, eligibility, and important dates, plus an Apply Today button. The application itself is a three-step form at `/apply/form` (Contact, Eligibility, Questions). The site checks required answers, then submits them to the Google Form. A thank-you screen offers Back to home.

**Reason:** The design’s application frames use distinct step labels and keep the applicant inside the RiC layout. Google Forms remains the place responses are stored (decision D19). A closed Google Form or a changed question id can break submission, which is recorded as a known limit.

## Applications closed — 2026-12-16

**Change:** Removed requirement F7 from the current implementation.

**Original:** When applications are closed, the Apply page shows “Applications are currently closed,” offers a contact or updates option, and does not show an active form.

**Reason:** The open 2027 application is the current cycle, and the form is always shown. There is no closed-status setting in the content or in code. This is unfinished work, not a replacement behavior.

## Givebutter donation embed — 2026-12-16

**Change:** Revised requirements F8 through F14, D3, D6, D7, I8, I10, and constraint C1 for donations.

**Original:** Donate embeds the Givebutter form and Goal Bar. Givebutter handles amount, frequency, fund choice, review, payment, success, failure, retry, and the receipt. The goal bar shows live Givebutter totals.

**Revised:** Donate is a three-step prototype: choose a frequency and amount, review a summary, then a thank-you page in English and Khmer. The raised total and goal are sample numbers in `lib/site.ts`. The pages do not charge a card, do not show a payment failure, and do not send a receipt.

**Reason:** The donation design needed to be reviewable before a payment provider was configured. A prototype let the team build the pages from the design without collecting card details (decision D18). It must not be treated as a working payment flow.

## Givebutter replaced by Zeffy — 2026-12-17

**Change:** Revised the donation provider named in the requirements.

**Original:** Donations use Givebutter, embedded on the Donate page.

**Revised:** The Donate pages say the donation is powered by Zeffy. Zeffy is not embedded. The Zeffy page URL does not exist in the project yet, and the old Givebutter link is still stored for the Apply page’s support link.

**Reason:** The program directors chose Zeffy (decision D20). The URL has to come from them before the site can send donors there.

## Newsletter signup — 2026-11-18

**Change:** Removed requirement F17.

**Original:** A newsletter form rejects an empty or invalid email and confirms a successful signup.

**Reason:** The signup needs a mailing-list service, which would add a backend the architecture otherwise avoids. The team left it out of scope (decision D5). Contact is email and Instagram only.

## Extra client-side behavior — 2026-12-16

**Change:** Revised constraint C3’s companion architecture rule about client code.

**Original:** Client code is only for embeds and the mobile menu.

**Revised:** Client code is also used for the donation amount picker and the application step wizard.

**Reason:** Choosing “Other amount” has to clear the preset buttons, and the application has to move between steps without losing answers. Those two interactions need browser state (decisions D18 and D19).

## Itinerary content shape — 2026-12-16

**Change:** Revised requirement D2 for the itinerary fields.

**Original:** The itinerary shows a day-by-day plan.

**Revised:** The Doc supplies an introduction, stops (city, days, description), and activities. The map, activity photographs, and past-trip gallery are fixed in code.

**Reason:** The design shows a map, numbered stops, and activity cards rather than a simple day list. Photographs are not edited from the Doc (decisions D12 and D15).

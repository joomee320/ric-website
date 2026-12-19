# Instructions

This guide takes a fresh clone to a running Rooted in Cambodia website. You need a terminal, a browser, and Node.js. You do not need Google or Vercel accounts to view the site.

## Access and hosting

There is no public URL for the finished site yet. The Vercel project’s production branch still serves the original starter page, and preview deployments can require a Vercel login. Use the local setup below.

The source repository is https://github.com/joomee320/ric-website. The finished site is on the `main` branch.

## Local setup

### Prerequisites

- Node.js 22.12 or newer. Check with `node -v`.
- npm, which comes with Node.js. Check with `npm -v`.
- Git.

### Commands

```bash
git clone https://github.com/joomee320/ric-website.git
cd ric-website
npm install
npm run dev
```

### What success looks like

The terminal prints a line like `Local: http://localhost:3000`. Open that address in a browser.

You should see the Rooted in Cambodia home page: a logo, navigation (Home, About Us, Itinerary, Community, FAQ, Contact), Donate and Apply Now buttons, a photograph, and the mission text. No sign-in is required.

The pages use the sample content in `content.fallback.json`. That is expected when the published snapshot is not available.

To stop the server, press Ctrl+C in the terminal.

## Running the tests

From the repository folder, with dependencies already installed:

```bash
npm test
```

A successful run ends with a line like `Tests  … passed`. Two tests are marked `todo`; those are known limits in text formatting, not failures. `Testing.md` explains what the suite covers.

## Known issues

- **Node version.** Node 20 can fail to run the tests. Use Node 22.12 or newer, and make sure `node -v` shows that version in the same terminal.
- **No `.env` file is required to view the site.** A missing Blob token prints `snapshot read failed` and `No blob credentials found`. The pages still load from `content.fallback.json`.
- **Publishing from the Google Doc** needs secrets (`GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `DOC_ID`, `BLOB_READ_WRITE_TOKEN`, `PUBLISH_SECRET`) in `.env.local` or in Vercel. Those values are not in the repository. Viewing the site does not need them.
- **Donate is a prototype.** The Donate pages show a three-step flow and say the payment is handled by Zeffy, but they do not charge a card or send a receipt. The Zeffy page URL is not in the project yet.
- **The application is our own form** at `/apply/form`. It sends answers to the linked Google Form. A real submission needs that Google Form to stay open and to match the field list in `lib/site.ts`.
- **Applications-closed** and the **newsletter signup** are not built. See `Changelog.md`.
- **Port 3000.** If that port is already in use, stop the other program or start this one on another port with `npx next dev -p 3001`.

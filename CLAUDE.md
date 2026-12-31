@AGENTS.md

# Regal Interio website

Next.js App Router, plain JavaScript, Tailwind 4 and CSS modules. A home interior studio; kitchens and wardrobes are its two highlighted specialities.

Before any design or copy work, read `BRIEF.md` (local, not in git). Its "Current rules" section overrides the original brief below it. When the client changes a decision, update "Current rules".

## Rules that must not be lost
- Light first: the site must not read as red. Oxblood is for the door, buttons, a few key headings and small accents.
- Use only the colour, font and type tokens in `app/globals.css`. Gold is flat; small gold text on cream uses `gold-ink`.
- The scale is compact because the client found it too big. Do not enlarge type, padding or controls.
- Never invent facts, reviews, prices, projects or services. Unknown facts stay `TODO` in `content/site.js`, which hides them, and are listed in `CONTENT-NEEDED.md`.
- The main action is always labelled "Book a consultation". The gold side tab says "Enquire now".
- The door opens on every load and reload. On wide screens the home page has the form in its banner and no pop-up. Everywhere else the pop-up form opens once on load, never when moving between pages or after a request is sent.
- Follow the banned list of layouts and words in `BRIEF.md` section 5.

## Where things are
- Text and data: `content/`. Components: `components/`. Form sending: `lib/send-enquiry.js` (Web3Forms, from the browser).

## Checking work
1. `npm run build`, then `npm start`
2. `node scripts/check.mjs` for behaviour
3. `npm run shots` for phone and desktop pictures in `screenshots/`; look at them before calling visual work done

## When compacting
Keep: the client's latest decisions, files changed, checks run and their results, and remaining tasks.

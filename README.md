# Ailearn

A library for learning AI: lessons, quizzes, projects, certificates of completion and a chatbot studio. Plain HTML, CSS and JavaScript with no build step.

## Run it

```powershell
python -m http.server 5173 --bind 127.0.0.1
```

Then open http://localhost:5173.

## Editing content

Nine in-depth courses are in `js/deep/`. The rest are in `js/catalog/`, one file per category, using the short format described in `js/catalog/make.js`.

## Game rules

XP, levels, streaks, hearts, gems, daily quests, chests, the shop and badges are in `js/game.js`. The mascot and sounds are in `js/fx.js`, and the speed round is in `js/arcade.js`. They are stored in the browser, so a learner can edit them. A shared leaderboard would need accounts and a server.

## Limits of this version

- No accounts. Progress lives in one browser.
- Certificates are made in the browser. A determined person can fake them, and nobody can verify them. Real verification needs a server that records and checks completions.
- Quiz answers ship with the page, and project checks only confirm the work is filled in.
- The certificates are not accredited.

## Before publishing

- The live chat loads `@anthropic-ai/sdk` from esm.sh. Bundle it yourself, since that page handles API keys.
- Model prices in `js/bot.js` are hard-coded. Check them against Anthropic's pricing page.
- "Ailearn" availability as a name has not been checked.

## Deploying on Vercel

The site is plain static files, so there is nothing to build.

1. In Vercel choose **Add New → Project** and import `Bamdalas6/ailearn`.
2. Leave Framework Preset as **Other**, and leave the build command and output directory empty (`vercel.json` already sets them).
3. Click **Deploy**. Every push to `main` then redeploys automatically.

Or from a terminal: `npx vercel` for a preview, `npx vercel --prod` for production.

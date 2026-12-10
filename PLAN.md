# AI Shelf: plan for accounts and a leaderboard

Status: proposal. Nothing here is built yet.

## The main rule

Today the browser decides everything: quiz answers ship with the page and XP is saved in local storage. A leaderboard on top of that would be won by whoever edits their storage. So the **server must decide** what is correct, how much XP is earned and who gets a certificate. The browser only shows it.

## Recommended stack

Keep the current site as static files and add **Supabase** (hosted sign-in, Postgres database, access rules and server functions). It avoids running our own server.

| Option | Good | Cost to us |
|---|---|---|
| Supabase (recommended) | SQL suits leaderboards; sign-in included | Access rules must be written carefully |
| Firebase | Mature sign-in and hosting | Ranking queries need more design |
| Own Node server + Postgres | Full control | We handle sign-in, email, security and upkeep |

Check current pricing and limits before choosing.

## Accounts

- Sign in by email link, with Google as an option. No passwords for us to store.
- Guests can still read lessons and practise. An account is needed to save across devices, rank and get a verifiable certificate.
- Profile: private email, a chosen display name, time zone. The leaderboard shows only the display name.
- Learners can export and delete their account.
- Existing browser progress: offer to import completed lessons, with **no leaderboard XP**, because it can't be trusted.
- The chatbot studio stays local. API keys are never sent to our server.

## Data

| Table | Holds |
|---|---|
| `profiles` | user, display name, time zone, leaderboard opt-in |
| `answer_keys` | correct answers; unreadable from the browser |
| `attempts` | lesson run: questions left, mistakes, finished |
| `xp_events` | one row per award: user, amount, reason, time |
| `hearts` | count and last refill time |
| `submissions` | project answers |
| `certificates` | public code, name, course, date, revoked flag |

XP totals, streaks and badges are calculated from `xp_events`. Learners can read their own rows and write none of these tables directly, apart from editing their profile.

## Server functions

| Function | Does |
|---|---|
| `start_lesson` | checks the lesson is unlocked and hearts remain |
| `answer` | grades one question, updates hearts, awards XP when the run completes |
| `submit_project` | checks completeness and pays project XP once |
| `issue_certificate` | confirms every requirement, creates the code |
| `leaderboard` | returns ranked display names and XP |
| `verify` | public lookup of a certificate code |

## Leaderboard

- **Weekly XP**, resetting Monday 00:00 UTC, so newcomers have a chance. An all-time board can follow.
- Opt-in. Show the top 50 and the learner's own position.
- Ties go to whoever reached the score first.
- Leagues (promotion between groups) only once there are enough active learners.
- Never filled with made-up players.

## Cheating and abuse

- Lesson XP is paid once; practice XP gets a daily cap.
- Limit request rates and ignore impossibly fast runs.
- Answers can still be shared or looked up with AI. Server grading stops score editing, not that.
- Filter display names and add a report button.
- An admin can remove entries and revoke certificates.

## Certificates

Each gets a page such as `/verify/CODE` showing name, course, date and whether it is still valid. This proves the site issued it. It does not prove identity or make it accredited, and project quality is still ungraded.

## Privacy and legal

- Publish a privacy policy and terms before collecting accounts.
- Decide the minimum age. Allowing children brings consent and data rules that vary by country, so get advice.
- Collect only what is listed above.

## Phases

| Phase | Work | Done when |
|---|---|---|
| 1. Accounts | sign-in, profile, delete account | a learner signs in on two devices |
| 2. Server grading | move answer keys, attempts, XP, hearts | editing browser storage changes no score |
| 3. Leaderboard | weekly board, opt-in, name rules | two test users rank correctly across a reset |
| 4. Certificates | issue, verify page, revoke | an outsider can check a code |
| 5. Launch | policies, rate limits, backups, monitoring | a restore and an abuse test pass |

Phase 2 is the largest: the lesson player changes from grading itself to asking the server, and answer keys must be removed from everything the site publishes, including a public code repository.

## Needed from you

1. Supabase, or another option?
2. Minimum age for accounts?
3. Where will most learners be?
4. When we connect to a real service, you create the account and enter any keys yourself. The code can be written before that.

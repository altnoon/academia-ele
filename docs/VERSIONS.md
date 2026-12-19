# Versions: staging and production

| Name | Branch | Address | What it is |
|---|---|---|---|
| **Production** | `main` | https://academiaele.eu | The live site. Only changes when Des says "publish" (or for an urgent hotfix). |
| **Staging** | `staging` | https://staging.academiaele.eu | Private pre-production copy. Vercel-protected: only people signed in to the Vercel team (Des) can open it. All new work goes here first. |
| **Snapshots** | `release-YYYY-MM-DD` | (none; promote in Vercel or reset `main` to it) | A saved copy of production at each publish. Do not commit to these. |

Snapshots so far:

| Snapshot | Commit | What it is |
|---|---|---|
| `release-2026-12-19` | `f2d696d` | The site as it was live on the morning of 2026-12-19 (PRs #1–#9). Formerly called "v1". |
| `release-2026-12-19-b` | `56c6dad` | First publish of staging (PR #35): За нас, Програми, Локации, Контакти, Испански pages; home shortened to teasers. |
| `release-2026-12-19-g` | `cc019f4` | Publish PR #50: Cambridge parent tools (#48: exam finder, exam format tabs, 2027 Sofia dates with countdown and .ics, printable checklist, 3 FAQ) and new Cambridge hero photo (#49). Snapshots -c to -f came from other publishes the same day. |

The old `v1` and `v2` branch names are retired: `v1` became `release-2026-12-19`, `v2` became `staging`.
Tag pushes are refused from the build environment, so snapshots are branches, not tags.

## New work

1. Branch from `staging`, open the PR with base `staging` (never `main`).
2. Each PR gets its own Vercel preview; merged work shows up on staging.academiaele.eu within a minute or two.
3. Des reviews on staging.

## Publish (staging → production)

Only when Des says "publish".

1. Make sure `staging` has everything from `main` (merge `main` into `staging` first if a hotfix went live since the last publish).
2. Merge `staging` into `main` (PR with base `main`, merge commit, no squash). Vercel deploys production to academiaele.eu.
3. Check academiaele.eu once it's live.
4. Save the snapshot: push a branch `release-YYYY-MM-DD` at the new `main` commit
   (`git push origin origin/main:refs/heads/release-YYYY-MM-DD`; add `-b`, `-c`… if there is more than one publish that day).
5. Add the snapshot to the table above and a line under "Release notes".

## Rollback

- Fast (seconds): Vercel → project academia-ele → Deployments → pick the production deployment of the snapshot you want → "Instant Rollback" / "Promote". Nothing changes in Git, so fix forward on `staging` afterwards.
- Permanent: open a PR into `main` that reverts the bad merge (`git revert -m 1 <merge commit>`), or, with Des's OK, reset `main` to the snapshot branch.

## Hotfix (urgent fix straight to production)

1. Branch from `main`, PR with base `main`, merge. It goes live right away.
2. Then sync it back: merge `main` into `staging` so the next publish doesn't undo it.

## Release notes

### release-2026-12-19 (was v1): what it contains

One Bulgarian home page (`index.html`), dark navy look with gold dividers.
Sections: hero (T2 cover), "Ние не сме обикновен езиков център" cards, programmes,
Cambridge "path" with the Cambridge logo, free tests band (6 tests in the chat assistant,
floating "Безплатен тест" button, auto-opening test chooser), two locations (Sofia, Elin Pelin),
reviews, FAQ, four steps, consultation form. Hidden: Elite Camps, news/events.

Behind the page:
- `api/contact.js`: form → email via Resend (needs `RESEND_API_KEY`) + row in the "ELE заявки от сайта" Google Sheet (`SHEET_URL`, `SHEET_TOKEN`). Falls back to a prefilled email.
- `assets/consent.js`: cookie banner, Consent Mode v2. GA4 `G-ZR5FE5YLG3`, Clarity and Vercel Web Analytics; GA events for chat, tests, calls and the form.
- Structured data, `robots.txt`, `sitemap.xml`. Search Console and Bing verified.

### Open at that point

- PRs #6 (logo in test chooser), #7 (brass consent checkbox), #10 (SEO markup) were open against `main`; merged into `v2` instead on 2026-12-19 (they will close when v2 goes to main).
- `RESEND_API_KEY` not set yet, so the form uses the email fallback.
- Real stats (students, pass rate) not provided.
- Likely v2 work: dedicated Cambridge page, Elin Pelin page, Spanish for kids, self-hosted fonts, share image.

### On staging since release-2026-12-19 (was v2)

- New pages `cambridge.html` (/cambridge: levels, ages, prep, FAQ) and `elin-pelin.html` (/elin-pelin). Linked from the nav (Cambridge), the home Cambridge and Elin Pelin blocks, and the footer. In the sitemap.
- Placeholders (`.ph`) on /cambridge for the pass rate and the number of certified students.
- Speed: page CSS moved from `index.html` to `assets/ele.css` (shared by all pages); fonts self-hosted in `assets/fonts` (Cyrillic + Latin, no Google Fonts); smaller image variants (`*-400.webp`, `globe-s.webp`, logo `.webp`).
- Chat assistant "Попитайте ни нещо": every question typed into the chat is saved as a row in the "ELE заявки от сайта" sheet (`api/question.js`, Име = "Въпрос в чата", the question in "От чат асистента", last column says whether the assistant had a ready answer). Questions it can't answer get a thank-you plus "Оставям телефон" (form prefilled with the question) or a call. GA event `chat_question` (topic only, never the text). Shared sheet code in `api/_sheet.js`.
- New page `ispanski.html` (/ispanski, Spanish for kids). Linked from home programmes, the Elin Pelin page and the footer. In the sitemap.
- Share image `assets/og-share.jpg` (1200×630) used as og:image on every page.
- The live site (`main`) got the Cambridge and Elin Pelin pages and the speed work on 2026-12-19 (PR #18), with confirmed facts in place of the Cambridge placeholders.

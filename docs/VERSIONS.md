# Versions

| Version | Branch | Where it runs | Status |
|---|---|---|---|
| v1.0 | `v1` (frozen at `f2d696d`, PRs #1–#9) | Was live on academiaele.eu on 2026-12-19 | Frozen. Do not commit here. |
| v2 | `v2` | Vercel preview of the `v2` branch (protected, sign in to Vercel) | Working copy. All new work goes here. |
| live | `main` | https://academiaele.eu (production) | Still serves v1 until v2 is merged into `main`. |

## How to work on v2

1. Branch from `v2`, open the PR with base `v2` (not `main`).
2. Each push gets a Vercel preview. The `v2` branch itself has a stable preview alias.
3. When Des approves v2, merge `v2` into `main`. That publishes it.
4. To roll back to v1: Vercel → Deployments → promote the v1 deployment, or reset `main` to the `v1` branch.

Hotfixes for the live site go to `main`, then merge `main` into `v2` so v2 keeps them.

## What v1.0 contains

One Bulgarian home page (`index.html`), dark navy look with gold dividers.
Sections: hero (T2 cover), "Ние не сме обикновен езиков център" cards, programmes,
Cambridge "path" with the Cambridge logo, free tests band (6 tests in the chat assistant,
floating "Безплатен тест" button, auto-opening test chooser), two locations (Sofia, Elin Pelin),
reviews, FAQ, four steps, consultation form. Hidden: Elite Camps, news/events.

Behind the page:
- `api/contact.js`: form → email via Resend (needs `RESEND_API_KEY`) + row in the "ELE заявки от сайта" Google Sheet (`SHEET_URL`, `SHEET_TOKEN`). Falls back to a prefilled email.
- `assets/consent.js`: cookie banner, Consent Mode v2. GA4 `G-ZR5FE5YLG3`, Clarity and Vercel Web Analytics; GA events for chat, tests, calls and the form.
- Structured data, `robots.txt`, `sitemap.xml`. Search Console and Bing verified.

## Open at the v1 freeze

- PRs #6 (logo in test chooser), #7 (brass consent checkbox), #10 (SEO markup) were open against `main`; merged into `v2` instead on 2026-12-19 (they will close when v2 goes to main).
- `RESEND_API_KEY` not set yet, so the form uses the email fallback.
- Real stats (students, pass rate) not provided.
- Likely v2 work: dedicated Cambridge page, Elin Pelin page, Spanish for kids, self-hosted fonts, share image.

## v2 changes

- New pages `cambridge.html` (/cambridge: levels, ages, prep, FAQ) and `elin-pelin.html` (/elin-pelin). Linked from the nav (Cambridge), the home Cambridge and Elin Pelin blocks, and the footer. In the sitemap.
- Placeholders (`.ph`) on /cambridge for the pass rate and the number of certified students.
- Speed: page CSS moved from `index.html` to `assets/ele.css` (shared by all pages); fonts self-hosted in `assets/fonts` (Cyrillic + Latin, no Google Fonts); smaller image variants (`*-400.webp`, `globe-s.webp`, logo `.webp`).
- Chat assistant "Попитайте ни нещо": every question typed into the chat is saved as a row in the "ELE заявки от сайта" sheet (`api/question.js`, Име = "Въпрос в чата", the question in "От чат асистента", last column says whether the assistant had a ready answer). Questions it can't answer get a thank-you plus "Оставям телефон" (form prefilled with the question) or a call. GA event `chat_question` (topic only, never the text). Shared sheet code in `api/_sheet.js`.
- New page `ispanski.html` (/ispanski, Spanish for kids). Linked from home programmes, the Elin Pelin page and the footer. In the sitemap.
- Share image `assets/og-share.jpg` (1200×630) used as og:image on every page.
- The live site (`main`) got the Cambridge and Elin Pelin pages and the speed work on 2026-12-19 (PR #18), with confirmed facts in place of the Cambridge placeholders.

# Academia ELE · website

Static Bulgarian home page for Academia ELE (academiaele.eu), deployed on Vercel (project `academia-ele`).

- `index.html` is the home page, with page-specific styles and scripts inline.
- `assets/site.css` and `assets/site.js` hold the shared header, footer and design system.
- `assets/*.webp|png` are the images.

No build step. Every push to `main` deploys to production.

Live: https://academia-ele.vercel.app

## Contact form

The consultation form posts to `api/contact.js` (a Vercel function) which emails the request through Resend.
Set these in Vercel → Settings → Environment Variables, then redeploy:

- `RESEND_API_KEY` (required). Until it is set, the form opens a prefilled email to academia_ele@abv.bg instead.
- `CONTACT_TO` who receives requests, comma-separated (default `academia_ele@abv.bg`).
- `CONTACT_FROM` sender on a domain verified in Resend (default `Academia ELE <forma@academiaele.eu>`).

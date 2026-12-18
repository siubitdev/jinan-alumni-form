# JNU HK Alumni Association — Membership Application Form

Static, trilingual (繁 / 简 / EN) 5-step membership form. No build step, no dependencies.
Styled to match the new jnuhkaa.org site (`../site/src/css/site.css`: colours, system font stacks incl. the SC stack for 简, 18px text, header, buttons, language switch).

- `index.html` — the form
- `css/style.css`, `js/form.js` — styling and logic
- `js/config.js` — **the only file you normally edit** (endpoint, fee, contact, payment details, logo path)
- `assets/logo.png`, `assets/favicon.png` — the association mark, copied from `../site/src/assets/brand/`

Language: `?lang=hant|hans|en` in the URL wins (the website adds it to every form link, since the two origins can't share localStorage), then the stored choice (`jnu_lang`), then the browser language. Switching language rewrites `?lang=` so a reload keeps it.

Preview locally: `python3 -m http.server 8011 --bind 127.0.0.1` → http://127.0.0.1:8011/ (workspace preview config "jnuhkaa-form"). On localhost / 127.0.0.1 the form sends to the local Worker (`http://127.0.0.1:8787`, `npx wrangler dev` in `../worker`, local D1/R2, admin at `/admin`) with Turnstile's always-pass test key; it never sends to the live Worker from there.

Embed on the live site: upload the folder (e.g. to `/join/`) or link to it from the "Join" page.
Backend setup and decisions: see `~/Claude/jinan/README.md`.

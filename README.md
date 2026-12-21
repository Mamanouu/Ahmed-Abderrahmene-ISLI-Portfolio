# Portfolio — Aerospace × Motorsport (launch-site / race-team style)

Static one-page site: `index.html` + `content.js` + `style.css` + `script.js` (vanilla JS, no build). Fonts load from Google Fonts.
Look: black full-bleed hero with speed streaks and a live "telemetry" strip, huge uppercase Barlow Condensed type, racing red accent, projects as full-width "missions", a showroom wall (photos, renders, videos, links), skills as F1 rev lights, an Air × Track split, a "season calendar" cursus, certifications with proof files, languages on the CEFR scale, and a contact section that opens with five start lights.

## Where everything lives
```
index.html        page structure + fixed texts (hero, quotes, profile, contact)
content.js        ALL your entries: missions, showroom, certifications, languages, cursus
script.js         rendering logic (no need to edit)
style.css         look
assets/
  cv.pdf          your CV
  hero-placeholder.svg
  projects/       renders, photos, GIFs, short MP4s, calc notes / reports (PDF)
  certs/          certificate PDFs or scans
  cursus/         diplomas, transcripts
```

## How to add a proof (PDF, photo, video, link), step by step
1. **Name the file simply**: lowercase, no spaces, no accents. Example: `toeic-2027.pdf`, `p1-rib-render.jpg`.
2. **Drop it in the right folder**: certificates in `assets/certs/`, project photos/renders/videos/reports in `assets/projects/`, diplomas in `assets/cursus/`.
   On GitHub: open the folder → *Add file* → *Upload files* → *Commit changes*.
3. **Open `content.js`** and fill the matching entry (copy an existing one if you need more):
   ```js
   // certification
   { title: 'TOEIC Listening & Reading', issuer: 'ETS', date: '03/2027', score: '885 / 990',
     status: 'obtained', file: 'assets/certs/toeic-2027.pdf', verify: '' },

   // showroom photo linked to mission 1
   { type: 'image', src: 'assets/projects/p1-rib-render.jpg', mission: 1,
     title: { en: 'Wing rib, CATIA render', fr: 'Nervure, rendu CATIA' },
     caption: { en: '7075-T6, 212 g', fr: '7075-T6, 212 g' } },

   // external link (YouTube, GrabCAD, Drive folder…)
   { type: 'link', src: 'https://youtu.be/xxxx', mission: 2,
     title: { en: 'Mechanism test video', fr: 'Vidéo d\'essai du mécanisme' }, caption: '' },
   ```
4. **Commit**. The site updates on GitHub Pages in about a minute.

Good to know
- `file: ''` (empty) shows a red "proof to add" button instead of a broken link. Fill it when you have the file.
- `verify:` is for official verification pages (Coursera, Credly, ETS score report…). It shows a second "Verify" button.
- Anything in `[brackets]` shows in red: it's a placeholder, replace it.
- Text with `{ en: '…', fr: '…' }` follows the EN/FR switch.
- Keep images under ~500 KB (export JPG at 1600 px wide) and videos under ~10 MB. Bigger videos: upload to YouTube and use `type: 'link'`.
- **Everything in the repo is public.** Don't upload ID documents or transcripts with your student number / address. For those, write "available on request".
- The stats at the top count automatically: missions with `status: 'done'`, certifications with `status: 'obtained'`, and filled-in languages.

## Other things to fill in
- **Placeholders** in `index.html` (red dashed): surname, university, email, LinkedIn/GitHub links, availability.
- **Rev lights (skills)**: `index.html`, set `data-level="0..10"` on each `.rev`. Empty = dashed "not set".
- **CAD parts stat**: set `data-count="N"` on that `.stat__n`.
- **Hero image**: replace `assets/hero-placeholder.svg`, or set `--hero-img` in `style.css` (e.g. `url("assets/hero.jpg")`).
- **Mission images**: replace `assets/projects/mission-0X.svg` with your renders and update `image:` in `content.js`.
- The telemetry strip in the hero is decorative (looping illustrative values).

## Quotes used
- Hero: "Designed to fly. Built to race." (kept)
- "On paper, the bumblebee couldn't fly. The paper was wrong." The 1934 calculation (Magnan / Sainte-Laguë) assumed a fixed wing; flapping wings make extra lift (leading-edge vortex). Used as a point about checking assumptions, not as a myth.
- "Test like you fly. Fly like you test." A real NASA / aerospace test principle.
- Profile: "Hand calc first. Then simulation. Then metal."

## Deploy on GitHub Pages (free)
1. Create a repo named `<your-username>.github.io`.
2. Upload these files at the root (keep `assets/`).
3. Settings → Pages → Source: `main` branch, `/ (root)`.
4. Live at `https://<your-username>.github.io` after about a minute.

Respects `prefers-reduced-motion` (animations off), works on mobile (burger menu).

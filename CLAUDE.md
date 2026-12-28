# Isabel Pérez — portfolio (isabelperez.net)

## Project
Static site, no build, no dependencies.
- index.html — page, Spanish copy, panels (About, Bali, Guatemala, The Table Club)
- assets/js/main.js — gate/intro, rain sound, scroll gallery, index, viewer, ES/EN
  - CH: projects · PH: photos (order matters) · CAPS: Spanish captions · EN: English strings (keyed by data-i18n)
- assets/css/main.css — styles; mobile breakpoint 760px
- assets/img/ — each photo as -480, -960, -1600 .jpg · assets/video/ — lluvia, js-zapatos, nat-cama
- LEEME.md is older notes (mentions a removed contact panel); this file is current.

## Run locally
`python3 -m http.server 8000` in this folder → http://localhost:8000

## Deploy
GitHub Isabluma/isabelperez → Vercel project "isabelperez" (team isabel-perez).
- Push to a branch → private Vercel preview; open it for Isabel to review.
- Merge to `main` → production (isabelperez.net). Then open the live site for her.
- Isabel approves each change before it goes live.

## Creative direction
"Mirar hasta sentir." Intimate, poetic, sensory, minimal, editorial; photography and
writing connected throughout. Generous space, distinctive type (Syne + Courier Prime),
subtle interactions. Must still make Isabel's skills clear to clients/employers.

## Approved decisions — do not change without asking
- Rain video cover with rain audio; gate "Esta página se escucha / This page is meant to be heard."
- Spanish + English everywhere; switch remembered (localStorage `ip-lang`). All visible text must follow the language.
- About Me wording is final unless Isabel asks for a revision
- Menu and index label: "Obra" / "Work", nothing longer. She dropped "Selected Work" (2026-12-27)
- Guatemala cover subtitle matches its essay: "Poesía geográfica" / "Poetry of Places" ("Orilla de fuego" is out). Cover buttons: "Leer el
  ensayo" (Bali, Guatemala), "Ver el proyecto" (The Table Club) (2026-12-27)
- Bali: the surfer photo should hold balanced visual weight with the others
- The Table Club is a REAL brand Isabel founded and built from the ground up (strategy, creative direction, visual
  identity, storytelling, digital presence, business development). Both logos are correct. Images: photography and
  digital compositing, no AI (confirmed by her). Opening line stays as is for now. The man-dining photo and the travel-publication exercise are out; 4 photos (2026-12-27).
  Brand lines are translated in ES ("Siempre hay sitio para uno más", "Días lentos, compartidos", "Elige seis");
  product names stay ("The Olive Hour", "The Table Club"). Description paragraph is Isabel's own text in ES,
  with a matching poetic EN version (2026-12-03).
- Spanish never says "Branding": use "Concepto e identidad de marca" (incl. SEO metadata).
  English keeps "Branding" (2026-12-03).
- Spanish job title is "Redactora creativa" (never "Copywriter"), incl. cover line, page title,
  SEO metadata. English keeps "Copywriter". On phones the cover line wraps if it would hit
  the sound button (2026-12-03).
- Positioning: Isabel doesn't box herself into one photography niche; the site sells a way of
  seeing, not a subject. First slide after the cover (before Bali) is a text-only intro:
  "Mirar hasta sentir." + "Fotografía y textos para marcas, editoriales y proyectos que quieren
  contar lo cotidiano con profundidad." (EN: same Spanish phrase + small translation + "Photography and writing for
  brands, publications and projects that want to tell everyday life in depth.") (2026-12-08).

- Project covers: fixed interface text turns white over the dark photo (`on-scene`) (2026-12-27).
- The water drop IS the cursor on the whole page (mouse only), not a "Ver" circle. Over photos: canvas lens (`#gota`,
  `gota*` in main.js) that magnifies and refracts exactly what is under it, also mid-transition. Elsewhere: slightly
  smaller, magnifies through `#gota-lupa` + SVG filter `#lupa` (browsers without it show clear water). Over links: small
  and clear, so they stay readable. Isabel loves the design, the magnifying effect and its fluidity at any scroll
  speed: keep all three (2026-12-27).
- The thin circle ripples (on click, mouse move, by themselves on the cover, on reaching a photo, and when idle on one) are gone for good on phone and
  desktop: the water drop replaced them. Do not bring them back (2026-12-28).
- Natalia: the vertical near-duplicate (nat-02-sentada) is out; 4 photos. File kept in assets/img (2026-12-27).
- Phones: the menu stays visible while scrolling; project name and photo count show bottom left (2026-12-27).
- Closing screen shows her email only, no invitation line: Isabel's choice (2026-12-27).
- Spanish uses Spanish words: "Redacción creativa", "Boletines y correos", "Lema", "Asunto de correo". Page title, photo descriptions and labels follow the language: add every new photo to `ALT_EN` in main.js.
- Bali motorbike photo: it is a girl ("una niña") (2026-12-27).
- Entrance: the two enter buttons are what stands out; "Mejor con auriculares" is white but small and quiet (2026-12-27).
- "Mirar hasta sentir." stays in Spanish in BOTH languages on the intro and closing screens; English adds a small
  "Look until you feel." under it (`motto-tr`). The English About text keeps its translated line (2026-12-27).
- Cover line stays "Redactora creativa & fotógrafa" / "Copywriter & photographer": Isabel chose it over
  "Fotografía y escritura" (2026-12-27).
- Testigo, Natalia, Carmen stay without words: text belongs to deeper documentary/poetic projects (2026-12-27).
- Order: Bali, Guatemala, The Table Club, Hilda, Testigo, Natalia, Carmen. Hilda stays, but never as the ending
  (Isabel, 2026-12-27). A portraits page can come later, once there are two or three studio series.
- Bali: 6 photos (temple out; the light between the rocks is only the cover, not in the walk); 42 photos in total. The
  dusk rock stays as a normal photo (2026-12-27).
- Photo selection for the rest (2026-12-27): Guatemala 9 (volcano only on the cover), The Table Club 4, Hilda 4 (hil-01 only
  on the cover, hil-06 out), Testigo 9, Natalia 4, Carmen 6 (car-02 out; car-07 is both cover and last photo on purpose:
  the cycle ends where it began). Removed files stay in assets/img.
- No place/year line on projects, and the blank pauses between projects stay empty: Isabel's choice (2026-12-27).
- Bali and Guatemala essays on screen (approved, live): the last photo of each project grows
  to fill the screen and the WHOLE essay appears over it as ONE page (`ESSAY`, `ESS`, `essay*` in main.js): columns on wide screens
  (`essayFit`), one continuous scrolling page on phones. Text is read from the panels (one source). They are the only two projects
  with a narrative essay. She rejected fragments beside the photos, and stanza by stanza (too slow, felt long).
  No voice-over: Isabel tried her recorded voice on Guatemala and rejected it. Do not propose it again (2026-12-27).
- Step 25: photo sizes in Bali stay as they are; Isabel saw the small dusk rock and preferred it normal (2026-12-27).
- Two typefaces only: Syne for her name and big titles, Courier Prime (`--f`) for everything else, essays included. Chosen by her
  over an all-Courier page (2026-12-27). Archivo is gone.
- No captions under the photos in Bali and Guatemala (they repeated the essay). The Table Club keeps its brand lines (2026-12-27).
- Step 30 (approved, live): no case-study text (Isabel finds the current info enough). Instead the project closes with a
  screen of thetableclub.io (`web()` in main.js), which she designed and built from scratch; it does not count as a photo. Desktop = homepage (car, her
  favorite), phone = Market. Link only, no sentence: she rejected every line proposed. The car photo
  also stays as the second photo: her choice (2026-12-27).
- Step 32: one single paper white (`--bg`) behind every project; no tint per project (2026-12-27).
- Step 34: services cut from 15 to 6, two per block, each with proof on the site; weddings only as "Retrato y bodas íntimas". No separate
  commissions page and no example links next to the services: she declined both (2026-12-27).
- Step 35: "Miami. Worldwide." in BOTH languages (her choice, an exception to the Spanish-only rule) above the email in About. She travels for work. City only, no "working on now"
  line (2026-12-27).
- Loading: every photo downloads ahead, nearest first, 4 at a time (`adelantar` in main.js), over an instant blurred preview
  (`assets/js/previas.js`; run `python3 tools/previas.py` after adding or changing photos). Photos stay as the original JPGs: WebP lost
  shadow detail. Isabel wants no empty photo at any scroll speed (2026-12-27).
- One single link for the site: no separate address per project (Isabel's choice, 2026-12-27).
- Isabel closed this round on 2026-12-27: 33 of 39 steps done. Left open, only if she asks: 20 (full-size nat-04-sombra file), 28 (five
  strangers), 36 (manifesto, private), 37 (editors and brands), 38 ("Tarde por una sombra"), 39 ("Lavanderías").
- The 39-step checklist is the guide: name the step number each time, and tick it off when it closes (2026-12-27).
- No dashes (—, –, -) as punctuation in her essays or visible texts: they read as AI to her. Use her own punctuation: period, comma,
  semicolon or line break (2026-12-27).
- The girls in Bali (motorbike) and Guatemala stay as documentary work without family permission: never use them in ads,
  products or as the sharing image (2026-12-27).
- `cap-N` keys in EN follow the photo position in PH: renumber them when photos are added or removed.
- One step at a time: private preview with a numbered list of changes, Isabel approves, then publish (2026-12-27).

## Every edit
- Focused change; preserve unrelated content
- Check ES and EN, desktop (~1440px) and mobile (~390px)
- Say what changed and what wasn't verified
- Never change hosting/deployment settings without asking

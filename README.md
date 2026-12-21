# Five Gen Z hotel website themes

## Live demo

**Gallery of all five themes: https://nevaashahan.github.io/hotel_themes/**

| Theme | Sample hotel | Live site |
|---|---|---|
| Pop Brutal | Hotel IRL, Lisbon | https://nevaashahan.github.io/hotel_themes/pop/ |
| Liquid Aurora | Nordlys Glass Resort, Tromsø | https://nevaashahan.github.io/hotel_themes/aura/ |
| Terra Editorial | Casa Terra, Deià, Mallorca | https://nevaashahan.github.io/hotel_themes/terra/ |
| Retro Sunset | Sunny Side Motel, Palm Springs | https://nevaashahan.github.io/hotel_themes/motel/ |
| Holo Bento | Orbit Pods, Tokyo | https://nevaashahan.github.io/hotel_themes/orbit/ |

Five complete hotel websites, each with the same five pages:

| Page | What it does |
|---|---|
| `index.html` | Home. The hero is the live seasonal offer with a countdown and season tabs, then a booking bar, every seasonal offer, rooms, reviews and an offer sign-up. |
| `rooms.html` | All rooms with filters, photos, sizes and this season's deal price. |
| `book.html` | Booking form with add-ons, payment choices and a live price summary that applies the seasonal offer. Demo checkout, nothing is charged. |
| `verify.html` | Hotel licence and safety checks, a booking reference checker, official contact channels and online check-in. |
| `experiences.html` | Spa, food, bar and events, amenities, gallery, how to get there, contact form and FAQ. |

| Folder | Theme | Sample hotel |
|---|---|---|
| `docs/pop` | Pop Brutal | Hotel IRL, Lisbon |
| `docs/aura` | Liquid Aurora | Nordlys Glass Resort, Tromsø |
| `docs/terra` | Terra Editorial | Casa Terra, Deià, Mallorca |
| `docs/motel` | Retro Sunset | Sunny Side Motel, Palm Springs |
| `docs/orbit` | Holo Bento | Orbit Pods, Tokyo |

`docs/index.html` is a gallery page that links to all of them.

## Change the seasonal offers (no coding)

Open `docs/<theme>/config.js` in any text editor. Each offer in `offers` has a title, text, perks, code, discount, minimum nights, start and end dates and a photo name. The home page always features the offer that is live today, so you can load next season's offer ahead of time and it switches on by itself. Room names and nightly prices are in `rooms` in the same file.

## Make a site for a real hotel

1. Copy the theme folder you want, plus `docs/assets`.
2. Replace the photos in `assets/img` with the hotel's own photos, keeping the file names, or add new files and point to them in `config.js`.
3. Change the name, address, phone, licence number, rooms and offers. For bigger text changes, edit `src/themes/<theme>.mjs` and run `node build.mjs` (Node 18 or newer) to regenerate the pages.
4. Before going live, connect a real booking engine or payment provider, and replace the sample reviews and licence details with real ones.

## Publish

The `docs` folder is a plain static site. Drag it onto Netlify Drop, or deploy it to Vercel, Cloudflare Pages or GitHub Pages, then point the hotel's domain at it.

This repository serves the live demo with GitHub Pages straight from the `docs` folder of the `main` branch (Settings → Pages → Deploy from a branch → `main` / `docs`). Every commit to `main` updates the live demo a minute or two later, so you can edit `docs/<theme>/config.js` right on GitHub and the new offers go live. The empty `docs/.nojekyll` file tells GitHub to serve the files exactly as they are.

## Credits

Fonts are from Google Fonts (SIL Open Font License) and are bundled in `docs/assets/fonts`. Icons are from Lucide (ISC license). The photos are AI-generated samples, and every hotel, review and licence number is made up.

// Builds every theme into docs/ (the folder GitHub Pages serves): five pages per theme, plus a gallery index.
// Usage: node build.mjs            -> docs/ with self-hosted fonts (for download and hosting)
//        FONTS=google OUT=pub node build.mjs -> pub/ that loads fonts from Google Fonts (for the online preview)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as P from './src/parts.mjs';
import { ic } from './src/icons.mjs';
import { baseOffers, baseRooms, addonsBase, experiences, seasons } from './src/data.mjs';
import gallery from './src/gallery.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, process.env.OUT || 'docs');
const GOOGLE = process.env.FONTS === 'google';
const GALLERY_FONTS = 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;800&display=swap';
const googleLinks = url => `<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="${url.replace(/&/g, '&amp;')}">`;
const only = process.argv.slice(2);
const KEYS = ['pop', 'aura', 'terra', 'motel', 'orbit'];
const themes = [];
for (const k of KEYS) {
  const f = path.join(ROOT, 'src/themes', k + '.mjs');
  if (fs.existsSync(f)) themes.push((await import(f)).default);
}

const TAGS = { king: 'couple', twin: 'group', suite: 'suite couple', studio: 'couple pet' };
const DEFAULT_COPY = {
  includesTitle: 'In every room', ctaTitle: 'Not sure which room?', credsTitle: 'What we have had checked',
  checkinTitle: 'Check in before you arrive', vReviewsTitle: 'Reviews from real stays', galleryTitle: 'Around the hotel',
  contactTitle: 'Send us a message', faqTitle: 'Good to know',
};

const X = { ...P, ic, galleryFonts: GOOGLE ? googleLinks(GALLERY_FONTS) : '<link rel="stylesheet" href="assets/fonts/gallery.css">' };

const prepare = def => {
  const T = { ...def, copy: { ...DEFAULT_COPY, ...def.copy } };
  T.offers = baseOffers.map(o => ({ ...o, season: seasons[o.id].label, ...def.offers[o.id] }));
  T.rooms = baseRooms.map(r => ({ ...r, ...def.rooms[r.id], tags: def.rooms[r.id].tags || TAGS[r.id] }));
  T.addons = addonsBase.map(a => ({ ...a, price: def.addons[a.id] }));
  T.exp = experiences.map(e => ({ ...e, ...def.exp[e.id] }));
  T.gallery = def.gallery || [
    [def.heroImg, T.name], ['room-suite', 'Suite with a stone bathtub'], ['exp-bar', 'Cocktails at sunset'],
    ['room-twin', 'Twin room'], ['exp-spa', 'Spa plunge pool'], ['room-king', 'King room'],
    ['exp-dining', 'Sharing plates'], ['offer-summer', 'Pool in summer'],
  ];
  T.promo = def.promo ? t => def.promo(t, X) : null;
  T.fontLinks = GOOGLE ? googleLinks(def.fonts) : `<link rel="stylesheet" href="../assets/fonts/${def.key}.css">`;
  return T;
};

const configJs = T => {
  const total = (() => {
    const r = T.rooms[0], f = P.featured(T), n = 3, base = r.rate * n;
    const disc = P.r2(T, base * f.discount / 100);
    const sub = base - disc;
    return P.fmt(T, P.r2(T, sub + sub * T.tax));
  })();
  const cfg = {
    key: T.key, name: T.name, prefix: T.prefix, currency: T.currency, locale: T.locale, tax: T.tax,
    img: '../assets/img/',
    rooms: T.rooms.map(r => ({ id: r.id, name: r.name, rate: r.rate, image: r.image })),
    offers: T.offers.map(o => ({ id: o.id, season: o.season, title: o.title, text: o.text, perks: o.perks, code: o.code, discount: o.discount, minNights: o.minNights, earlyDays: o.earlyDays, start: o.start, end: o.end, image: o.image, priority: o.priority, alt: o.alt })),
    demo: { id: T.prefix + '-DEMO', last: 'Rivera', room: 'king', in: '2027-01-08', out: '2027-01-11', guests: 2, total },
  };
  return `/* ${T.name} \u2014 site settings (${T.style} theme).

   SEASONAL OFFERS (shown on the home page)
   - Edit, add or remove entries in "offers". Dates are inclusive, written YYYY-MM-DD.
   - The home page features whichever offer is live today. If two overlap, the higher "priority" wins.
     When nothing is live, it shows the next offer that is coming up.
   - "discount" is a percentage. The code applies at checkout when the stay is at least "minNights"
     long and, if "earlyDays" is set, booked that many days ahead. Matching offers also apply automatically.
   - "image" is a file name in assets/img without .jpg.

   ROOMS: change names, nightly rates and photos in "rooms". Prices are in ${T.currency}. */
window.HOTEL = ${JSON.stringify(cfg, null, 2)};
`;
};

const write = (rel, s) => { const f = path.join(DIST, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };

fs.mkdirSync(path.join(DIST, 'assets'), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'src/base.css'), path.join(DIST, 'assets/base.css'));
fs.copyFileSync(path.join(ROOT, 'src/hotel.js'), path.join(DIST, 'assets/hotel.js'));
if (process.env.OUT && process.env.OUT !== 'docs') fs.cpSync(path.join(ROOT, 'docs/assets/img'), path.join(DIST, 'assets/img'), { recursive: true });

const prepared = themes.map(prepare);
for (const T of prepared) {
  if (only.length && !only.includes(T.key)) continue;
  const home = {
    title: T.name + ' home',
    forms: true,
    search: `Home page of ${T.name}, a hotel website theme in the ${T.style} style. The hero is the live seasonal offer with a countdown and season tabs, followed by a booking bar, all seasonal offers, rooms, amenities, guest reviews and an offer sign-up. ${T.vibe}`,
    body: T.home(T, X),
  };
  const pages = { index: home, rooms: P.roomsPage(T), book: P.bookPage(T), verify: P.verifyPage(T), experiences: P.expPage(T) };
  for (const [k, pg] of Object.entries(pages)) write(`${T.key}/${k}.html`, P.page(T, k, pg));
  write(`${T.key}/theme.css`, T.css);
  write(`${T.key}/config.js`, configJs(T));
  console.log('built', T.key);
}
write('index.html', gallery(prepared, X));
console.log('built gallery');

// Theme 5 · Holo Bento — Y2K-meets-Tokyo bento grid: rounded tiles, lime and cobalt, one holographic foil tile.
export default {
  key: 'orbit', style: 'Holo Bento', name: 'Orbit Pods',
  logo: '<span class="lg-orbit" aria-hidden="true"><i></i></span><span>orbit pods</span>',
  city: 'Shibuya, Tokyo', country: 'Japan', address: '2-14-7 Dogenzaka, Shibuya-ku, Tokyo 150-0043',
  phone: '+81 3-555-0198', whatsapp: '+81 80-555-0199', email: 'hello@orbitpods.example', insta: '@orbit.pods', web: 'orbitpods.example',
  license: 'SHB 2026-0713', prefix: 'ORB', currency: 'JPY', locale: 'en-JP', tax: 0.10,
  themeColor: '#2D5BFF', heroImg: 'orbit-hero',
  fonts: 'https://fonts.googleapis.com/css2?family=Syne:wght@500..800&family=Geist:wght@400..700&display=swap',
  swatches: ['#F2F3F5', '#0B0B0F', '#2D5BFF', '#D4FF3A', '#FFE1EF'],
  typeLabel: 'Syne + Geist',
  vibe: 'Y2K meets Tokyo: a bento grid of rounded tiles, lime and cobalt pops, sparkles and one holographic foil tile.',
  rooms: {
    king: { name: 'Galaxy King', rate: 18900, size: 18, blurb: 'A king bed under a round window over Shibuya, with mood lighting and a rain shower.', feats: ['Round window', 'Rain shower', 'Small dogs welcome'], tags: 'couple pet' },
    twin: { name: 'Crew Room', rate: 16800, size: 20, blurb: 'Two queen beds for up to four friends, lockers for everyone and blackout blinds.', tags: 'group' },
    suite: { name: 'Skyline Suite', rate: 32800, size: 36, blurb: 'A soaking tub by the window, a lounge and the best night view in the building.' },
    studio: { name: 'Solo Pod', rate: 9800, size: 6, bed: 'Single bed', guests: 1, image: 'orbit-hero', blurb: 'A smart sleeping pod with a round window, a reading light and a big locker. Showers and lounge are shared.', feats: ['Smart lighting', 'Big locker', 'Sauna floor access'], tags: 'solo' },
  },
  addons: { breakfast: 2200, late: 3000, pickup: 8800, spa: 3500 },
  offers: {
    winter: { title: 'Winter mode: 35% off', text: 'Stay 3 nights or more before Feb 28. Heated floors, a sauna pass and a bowl of ramen at midnight, on us.', perks: ['35% off stays of 3+ nights', 'Sauna pass every day', 'Late-night ramen voucher'], image: 'exp-spa', alt: 'The sauna and bath floor' },
    nye: { title: 'Countdown in Shibuya', text: 'Two nights or more, a rooftop countdown party and a New Year brunch, with 20% off your room.', perks: ['20% off stays of 2+ nights', 'Rooftop countdown party', 'New Year brunch on Jan 1'], alt: 'Champagne toast with fireworks over the city' },
    spring: { title: 'Sakura early bird: 20% off', text: 'Book 30 days ahead for March to May. A cherry blossom picnic kit, breakfast for two and bikes to borrow.', perks: ['20% off when you book 30+ days ahead', 'Cherry blossom picnic kit', 'Breakfast for two every day'], alt: 'Breakfast under cherry blossoms' },
    summer: { title: 'Summer: stay 4, pay 3', text: 'Rooftop pool season. Stay four nights and the fourth is on us, plus a yukata to borrow for fireworks night.', perks: ['Every 4th night free (25% off 4+ nights)', 'Rooftop pool pass', 'Yukata to borrow for fireworks night'], alt: 'Rooftop pool with floats' },
  },
  exp: {
    spa: { title: 'Sauna and bath floor', text: 'A Finnish sauna, a cold plunge and a big hot bath on the 12th floor.', meta: 'Daily 6 am to 1 am' },
    dining: { title: 'Late-night kitchen', text: 'Ramen, onigiri and small plates until 3 am, and a coffee bar from 7 in the morning.', meta: 'Coffee from 7 am, kitchen until 3 am' },
    bar: { title: 'Sky bar', text: 'Highballs, sake flights and zero-proof drinks with a view over the city.', meta: '5 pm to 2 am' },
    social: { title: 'Lounge nights', text: 'Game nights, DJ sets and pop-up markets in the lounge. Guests get in free.', meta: 'Every Friday and Saturday' },
  },
  amenities: [['wifi', 'Fast Wi-Fi everywhere'], ['smartphone', 'Your phone is the key'], ['coffee', 'Coffee bar from 7 am'], ['leaf', 'Sauna and bath floor'], ['martini', 'Sky bar'], ['dumbbell', 'Gym, open 24/7'], ['qr-code', 'Self check-in kiosks'], ['clock', 'Staff on site 24/7']],
  reviews: [
    { name: 'Ana R.', when: 'Stayed Nov 2026', stars: 5, text: 'We booked winter mode for a girls\u2019 trip. The pod is way bigger than it looks, and check-in took two minutes on my phone.' },
    { name: 'Marcus T.', when: 'Stayed Oct 2026', stars: 5, text: 'The sky bar view is unreal. Staff remembered our coffee order by day two.' },
    { name: 'Priya K.', when: 'Stayed Sep 2026', stars: 4, text: 'Spotless, quiet at night, and the total at checkout had zero surprises. Breakfast could start earlier.' },
    { name: 'Leo and Sam', when: 'Stayed Aug 2026', stars: 5, text: 'The digital key worked first time, and the late checkout add-on saved our flight day.' },
  ],
  faq: [
    ['What time are check-in and check-out?', 'Check-in is from 3 pm at the self check-in kiosks and check-out is by 11 am. Late checkout until 2 pm is available as an add-on when you book.'],
    ['How do the seasonal offers work?', 'Each offer has dates and a minimum stay. When your dates qualify, the best offer is applied automatically at checkout, or you can type its code.'],
    ['Can I cancel for free?', 'Yes. Flexible rates can be cancelled for free up to 48 hours before arrival.'],
    ['How do I know this hotel is verified?', 'Our Verified page lists every permit and certificate with its issue date, and lets you check any booking reference.'],
    ['Do you allow pets?', 'Small dogs are welcome in our Galaxy King rooms. Add a note when you book.'],
  ],
  gallery: [['orbit-hero', 'A sleeping pod with a round window'], ['exp-bar', 'The sky bar at sunset'], ['room-king', 'Galaxy King room'], ['exp-spa', 'Sauna and bath floor'], ['room-twin', 'Crew Room'], ['exp-dining', 'Late-night kitchen'], ['room-suite', 'Skyline Suite'], ['offer-spring', 'Cherry blossom season']],
  travel: [['train', 'Shibuya Station', '4 min walk'], ['plane', 'Haneda airport', '35 min by train'], ['walk', 'Shibuya Crossing', '5 min walk']],
  copy: {
    offersTitle: 'This season\u2019s drops', offersSub: 'A new offer every season. Whatever is live right now is pinned first.',
    roomsHomeTitle: 'From solo pods to skyline suites', roomsHomeSub: 'Every room has smart lighting, blackout blinds and a phone key. Pods share a spa floor.',
    amenTitle: 'Everything in one building', amenSub: 'Sauna, sky bar, gym and a kitchen open until 3 am.',
    reviewsTitle: 'Rated by real guests', reviewsSub: 'Only guests with a completed stay can leave a review.',
    newsTitle: 'Get the next drop first', newsSub: 'One email a season with the new offer, a day before it goes live.',
    roomsTitle: 'Rooms and pods', roomsSub: 'Four ways to stay, real photos, and this season\u2019s price shown up front.',
    bookTitle: 'Book your stay', bookSub: 'Two minutes, no account needed. Your seasonal discount is already in the total.',
    verifyTitle: 'Checked and verified', verifySub: 'Our permit and safety records, a booking checker and online check-in, all in one place.',
    expTitle: 'What\u2019s in the building', expSub: 'A sauna floor, a late-night kitchen, a sky bar and something on in the lounge every weekend.',
    footLine: 'A design pod hotel in Shibuya with a sauna floor, a sky bar and a kitchen open until 3 am.',
  },
  home: (T, X) => {
    const f = X.featured(T);
    return `<section class="hero-orbit" data-season="${f.id}"><div class="wrap">
<div class="bento-hero">
<div class="bx bx-offer">
${X.offerTabs(T)}
<p class="bx-k">${X.ic('sparkle')}<span><span data-o="season">${X.esc(f.season)}</span> drop \u00b7 <span data-o="status">${X.statusOf(T, f)}</span></span></p>
<h1 data-o="title">${X.esc(f.title)}</h1>
<p class="lead" data-o="text">${X.esc(f.text)}</p>
<div class="row">${X.offerCta(T, 'Claim the offer')}<a class="btn alt" href="rooms.html">See rooms</a></div>
</div>
<figure class="bx bx-img"><img src="${X.IMG}orbit-hero.jpg" alt="A sleeping pod at Orbit Pods with a round window over the city" fetchpriority="high"><figcaption>${X.ic('map-pin')}Shibuya, Tokyo</figcaption></figure>
<div class="bx bx-pct"><span class="bx-l">This season</span><b data-o="discount">-${f.discount}%</b><span class="bx-l">code <b class="code" data-o="code">${f.code}</b></span></div>
<div class="bx bx-holo">${X.ic('sparkle', 'spark s1')}${X.ic('sparkle', 'spark s2')}${X.ic('sparkle', 'spark s3')}${X.countdown(T)}<p class="bx-dates">${X.ic('calendar')}<span data-o="dates">${X.offerDates(T, f)}</span></p></div>
<div class="bx bx-perks"><b class="bx-t">What you get</b>${X.perks(T)}<p class="small">Minimum stay <span data-o="min">${f.minNights}+ nights</span> \u00b7 applies automatically</p></div>
<a class="bx bx-loc" href="experiences.html#contact">${X.ic('train')}<b>4 min from Shibuya Station</b><span>Dogenzaka, Shibuya</span>${X.ic('arrow-up-right')}</a>
</div>
${X.bookbar(T)}
</div></section>
${X.offersSection(T)}
<section class="band floors"><div class="wrap fl-grid">
<div class="fl-head"><div class="sh"><h2>Floor by floor</h2><p>Everything is in the building, so a rainy day in Tokyo is still a good day.</p></div>
<figure class="fl-img">${X.img('exp-bar', 'Drinks at the sky bar with a view over the city')}</figure></div>
<ol class="fl-list">
<li><span class="fl-n">RF</span><div><b>Sky bar</b><span>Highballs and a view over the city, 5 pm to 2 am</span></div>${X.ic('martini')}</li>
<li><span class="fl-n">12F</span><div><b>Sauna and bath floor</b><span>Finnish sauna, cold plunge and a big hot bath</span></div>${X.ic('leaf')}</li>
<li><span class="fl-n">4\u201311F</span><div><b>Rooms and pods</b><span>Quiet floors, smart lighting and phone keys</span></div>${X.ic('bed')}</li>
<li><span class="fl-n">3F</span><div><b>Gym</b><span>Open 24/7, with bikes, weights and a stretch room</span></div>${X.ic('dumbbell')}</li>
<li><span class="fl-n">2F</span><div><b>Lounge and kitchen</b><span>Ramen and small plates until 3 am</span></div>${X.ic('utensils')}</li>
<li><span class="fl-n">1F</span><div><b>Lobby and coffee bar</b><span>Self check-in kiosks and coffee from 7 am</span></div>${X.ic('coffee')}</li>
</ol>
</div></section>
${X.roomsSection(T)}
${X.reviewsSection(T)}
${X.newsletter(T)}`;
  },
  css: `:root {
  color-scheme: light;
  --bg: #F2F3F5; --bg2: #FFFFFF; --ink: #0B0B0F; --muted: #555A66; --line: #E1E3E8;
  --card: #FFFFFF; --card-ink: #0B0B0F; --field: #F6F7F9; --field-bc: #D6D9E0;
  --accent: #2D5BFF; --accent-ink: #FFFFFF; --accent2: #E8EEFF; --accent3: #D4FF3A;
  --deal: #D4FF3A; --deal-ink: #0B0B0F; --live: #1C7C3A; --icon: #2D5BFF; --star: #0B0B0F;
  --r: 28px; --r-sm: 16px; --r-btn: 999px; --bw: 1px; --bc: #E1E3E8;
  --shadow: 0 1px 2px rgba(11,11,15,.04), 0 18px 40px -26px rgba(11,11,15,.25);
  --font-d: 'Syne', Arial, sans-serif; --font-b: 'Geist', system-ui, sans-serif; --font-mono: 'Geist', ui-monospace, monospace;
  --d-w: 700; --d-ls: -0.035em; --d-lh: .98;
  --h1: clamp(40px, 5vw, 76px); --h2: clamp(32px, 3.8vw, 54px); --h3: clamp(19px, 1.6vw, 22px);
  --promo-bg: #0B0B0F; --promo-ink: #D4FF3A; --nav-bg: rgba(242,243,245,.82); --nav-bb: 1px solid #E1E3E8;
  --foot-bg: #0B0B0F; --foot-ink: #F2F3F5;
  --holo: conic-gradient(from 200deg at 35% 40%, #D9EEFF, #E3FFE8, #FFF6CF, #FFE1EF, #E2E6FF, #D9EEFF);
}
.nav { -webkit-backdrop-filter: blur(14px) saturate(160%); backdrop-filter: blur(14px) saturate(160%); }
.logo { font-size: 22px; font-weight: 800; gap: 10px; letter-spacing: -0.04em; }
.lg-orbit { position: relative; width: 24px; height: 24px; border-radius: 50%; background: var(--ink); }
.lg-orbit i { position: absolute; left: -7px; right: -7px; top: 8px; bottom: 8px; border: 2.5px solid var(--accent); border-radius: 50%; transform: rotate(-22deg); }
.links a[aria-current="page"] { background: var(--ink); color: #fff; }
.links a:hover { background: #fff; }
.btn { font-weight: 600; }
.btn.alt { background: #fff; }
.chip { background: var(--accent2); }
.card, .room-card, .offer-card, .exp-card { border-color: transparent; }
.state[data-state="live"] { background: var(--accent3); color: var(--ink); padding: 3px 10px; border-radius: 99px; }
.code { letter-spacing: .03em; }

/* Bento hero */
.hero-orbit { padding-block: clamp(20px, 3vw, 36px) clamp(40px, 5vw, 64px); }
.bento-hero { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-template-areas: "offer offer img pct" "offer offer img holo" "perks perks img loc"; gap: 14px; margin-bottom: 14px; }
.bx { position: relative; overflow: hidden; margin: 0; padding: clamp(20px, 2.2vw, 28px); border-radius: 30px; background: #fff; color: var(--ink); }
.bx-offer { grid-area: offer; display: grid; gap: 20px; align-content: start; justify-items: start; padding: clamp(24px, 3.2vw, 44px); background: var(--ink); color: #fff; }
.bx-offer h1 { font-size: clamp(42px, 4.9vw, 76px); max-width: 11ch; }
.bx-offer .lead { color: #C9CCD6; font-size: 18px; max-width: 42ch; }
.bx-offer .tabs button { padding: 8px 12px; font-size: 14px; background: rgba(255,255,255,.08); color: #fff; border-color: rgba(255,255,255,.16); }
.bx-offer .tabs button[aria-selected="true"] { background: var(--accent3); color: var(--ink); border-color: var(--accent3); }
.bx-offer .btn.alt { background: transparent; color: #fff; --btn-bc: rgba(255,255,255,.4); }
.bx-k { display: inline-flex; gap: 8px; align-items: center; font-weight: 600; color: var(--accent3); }
.bx-img { grid-area: img; padding: 0; min-height: 320px; }
.bx-img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.bx-img figcaption { position: absolute; left: 14px; bottom: 14px; display: inline-flex; gap: 6px; align-items: center; padding: 8px 14px; border-radius: 99px; background: rgba(255,255,255,.88); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); font-weight: 600; font-size: 14px; }
.bx-pct { grid-area: pct; display: grid; align-content: space-between; gap: 10px; background: var(--accent3); }
.bx-l { font-weight: 600; font-size: 15px; }
.bx-pct b[data-o="discount"] { font: 800 clamp(44px, 4vw, 64px)/.9 var(--font-d); letter-spacing: -0.06em; }
.bx-holo { grid-area: holo; display: grid; gap: 14px; align-content: center; background: var(--holo); }
.bx-holo .count { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.bx-holo .count-l { grid-column: 1 / -1; }
.bx-holo .cbox { min-width: 0; background: rgba(255,255,255,.72); border-color: rgba(11,11,15,.08); }
.bx-holo .count-l { font-weight: 600; }
.bx-dates { display: flex; gap: 8px; align-items: center; font-size: 14px; font-weight: 600; }
.spark { position: absolute; color: #fff; filter: drop-shadow(0 0 6px rgba(255,255,255,.95)); }
.spark.s1 { width: 26px; height: 26px; top: 16px; right: 18px; }
.spark.s2 { width: 14px; height: 14px; top: 48px; right: 52px; }
.spark.s3 { width: 18px; height: 18px; bottom: 18px; right: 26px; }
.bx-perks { grid-area: perks; display: grid; gap: 14px; align-content: start; }
.bx-t { font: 700 24px/1.1 var(--font-d); letter-spacing: -0.03em; }
.perks .ic { color: var(--accent); }
.bx-offer .perks .ic { color: var(--accent3); }
.bx-loc { grid-area: loc; display: grid; gap: 4px; align-content: end; background: var(--accent); color: #fff; text-decoration: none; min-height: 170px; }
.bx-loc > .ic:first-child { width: 30px; height: 30px; position: absolute; top: 22px; left: 22px; }
.bx-loc > .ic:last-child { position: absolute; top: 22px; right: 22px; width: 24px; height: 24px; transition: transform .2s; }
.bx-loc:hover > .ic:last-child { transform: translate(3px, -3px); }
.bx-loc b { font: 700 21px/1.15 var(--font-d); letter-spacing: -0.02em; }
.bx-loc span { opacity: .85; font-size: 15px; }
@media (max-width: 1060px) { .bento-hero { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-areas: "offer offer" "img pct" "img holo" "perks loc"; } }
@media (max-width: 640px) { .bento-hero { grid-template-columns: 1fr; grid-template-areas: "offer" "pct" "holo" "img" "perks" "loc"; } .bx-img { min-height: 0; aspect-ratio: 1; } }
.bookbar { border-color: transparent; border-radius: 30px; padding: 18px; }

/* Offers */
.offer-card { transition: transform .2s, box-shadow .2s; }
.offer-card:hover { transform: translateY(-4px); box-shadow: 0 30px 50px -30px rgba(11,11,15,.35); }
.oc-img { margin: 8px 8px 0; border-radius: 22px; overflow: hidden; }
.oc-pct { font-weight: 800; }

/* Floor guide */
.floors { background: #fff; }
.fl-grid { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: clamp(24px, 4vw, 64px); align-items: start; }
.fl-img { margin: 0; border-radius: 28px; overflow: hidden; aspect-ratio: 4 / 3; }
.fl-img img { width: 100%; height: 100%; object-fit: cover; }
.fl-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.fl-list li { display: grid; grid-template-columns: 112px minmax(0, 1fr) auto; gap: 16px; align-items: center; padding: 18px 22px; border-radius: 22px; background: var(--bg); transition: background .2s; }
.fl-list li:hover { background: var(--accent3); }
.fl-n { font: 800 24px/1 var(--font-d); letter-spacing: -0.04em; white-space: nowrap; }
.fl-list div b { display: block; font-weight: 600; font-size: 17px; }
.fl-list div span { color: var(--muted); font-size: 15px; }
.fl-list li > .ic { width: 24px; height: 24px; color: var(--accent); }
@media (max-width: 900px) { .fl-grid { grid-template-columns: 1fr; } }
@media (max-width: 480px) { .fl-list li { grid-template-columns: 92px minmax(0, 1fr); padding: 16px; } .fl-n { font-size: 20px; } .fl-list li > .ic { display: none; } }

/* Rooms, reviews, sign-up */
.rc-img { margin: 8px 8px 0; border-radius: 22px; overflow: hidden; }
.rc-badge { color: var(--ink); }
.reviews { background: var(--bg); }
.score { background: var(--ink); color: #fff; }
.score .small { color: #B9BDC8; }
.score .stars { color: var(--accent3); }
.bars i { background: rgba(255,255,255,.16); }
.bars i b { background: var(--accent3); }
.news-band { background: var(--holo); }
.news-band .sh p { color: #3E4350; }
.news-band input { background: #fff; }

/* Inner pages */
.phead { padding-block: clamp(20px, 3vw, 36px) 0; }
.phead-in { background: #fff; border-radius: 32px; padding: clamp(24px, 4vw, 56px); }
.onote { background: var(--accent3); }
.onote .cbox { background: rgba(255,255,255,.6); border-color: transparent; }
.includes { background: #fff; }
.amen { border-color: transparent; }
.cta-band .cta-in { padding: clamp(24px, 4vw, 48px); border-radius: 32px; background: var(--ink); color: #fff; }
.cta-band .sh p { color: #B9BDC8; }
.cta-band .btn { background: var(--accent3); color: var(--ink); }
.cta-band .btn.alt { background: transparent; color: #fff; --btn-bc: rgba(255,255,255,.4); }
.steps li { border-color: transparent; }
.steps li.on { background: var(--ink); color: #fff; border-color: var(--ink); }
.line.deal { background: var(--accent3); color: var(--ink); padding: 6px 8px; border-radius: 10px; }
.save { color: var(--live); }
.addon:has(input:checked), .pay-opts label:has(input:checked) { background: var(--accent2); }
.vscore { background: var(--holo); }
.vbadge > .ic { color: var(--accent); }
.ring .fill { stroke: var(--accent); }
.ring .track { stroke: rgba(255,255,255,.75); }
.checklist .ic { color: var(--ink); }
.creds { background: #fff; }
.cred { background: var(--bg); box-shadow: none; }
.vcheck { background: var(--ink); }
.keycard { background: var(--accent3); color: var(--ink); }
.amen-exp { background: #fff; }
.exp-card img { width: calc(100% - 16px); margin: 8px 8px 0; border-radius: 22px; }
.gallery-track img { border-radius: 24px; }
.faq { background: #fff; }
.faq-list details { background: var(--bg); border-color: transparent; }
.faq-list details[open] { background: var(--accent3); }
.foot .lg-orbit { background: #fff; }
.foot .lg-orbit i { border-color: var(--accent3); }
`,
};

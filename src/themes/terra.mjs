// Theme 3 · Terra Editorial — Mediterranean magazine: plaster white, olive bands, cobalt tile accents, arches and thin rules.
export default {
  key: 'terra', style: 'Terra Editorial', name: 'Casa Terra',
  logo: '<svg class="lg-arch" viewBox="0 0 22 26" aria-hidden="true"><path d="M3 25V11a8 8 0 0 1 16 0v14" fill="none" stroke="currentColor" stroke-width="2.2"/></svg><span>Casa <i>Terra</i></span>',
  city: 'Dei\u00e0, Mallorca', country: 'Spain', address: 'Carrer de sa Vinya Vella 7, 07179 Dei\u00e0',
  phone: '+34 555 018 220', whatsapp: '+34 555 018 221', email: 'hola@casaterra.example', insta: '@casa.terra.deia', web: 'casaterra.example',
  license: 'TIB 2026/0457', prefix: 'CTR', currency: 'EUR', locale: 'en-GB', tax: 0.10,
  themeColor: '#F7F6F1', heroImg: 'terra-hero',
  fonts: 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,400..700&display=swap',
  swatches: ['#F7F6F1', '#4B5320', '#2440C8', '#F2D64B', '#1D2013'],
  typeLabel: 'Instrument Serif + DM Sans',
  vibe: 'Calm and editorial, like a travel magazine: arched photos, thin rules, olive bands and cobalt tile details.',
  rooms: {
    king: { name: 'Olive King', rate: 260, blurb: 'A king bed, linen everything and shutters that open onto the olive terraces.' },
    twin: { name: 'Two Queens', rate: 220, blurb: 'Two queen beds and a glimpse of the sea, for friends or family.' },
    suite: { name: 'Arch Suite', rate: 420, blurb: 'A stone bathtub under the old arch, a lounge and the sunset over the sea.' },
    studio: { name: 'Garden Studio', rate: 190, image: 'offer-spring', blurb: 'A small room with its own terrace in the garden, a kitchenette and space for a dog.', feats: ['Private terrace', 'Kitchenette', 'Pet-friendly'] },
  },
  addons: { breakfast: 22, late: 30, pickup: 65, spa: 45 },
  offers: {
    winter: { title: 'The winter edit: 35% off', text: 'Stay 3 nights or more before Feb 28. Quiet trails, a fire in your room and the almond trees in bloom.', perks: ['35% off stays of 3+ nights', 'A fire lit in your room each evening', 'Late checkout until 2 pm'], image: 'exp-spa', alt: 'Candlelit plunge pool in the old stone cistern' },
    nye: { title: 'New Year at the long table', text: 'Two nights or more, a candlelit New Year\u2019s Eve dinner and a slow brunch on Jan 1, with 20% off your room.', perks: ['20% off stays of 2+ nights', 'New Year\u2019s Eve dinner for two', 'Brunch on Jan 1'], image: 'exp-dining', alt: 'Sharing plates at the New Year dinner' },
    spring: { title: 'Book early for spring: 20% off', text: 'Book 30 days ahead for March to May. Wildflowers on the trails, breakfast on the terrace and bikes to borrow.', perks: ['20% off when you book 30+ days ahead', 'Breakfast for two every day', 'Bikes to borrow'], alt: 'Breakfast on a terrace under blossom' },
    summer: { title: 'Summer: stay 4, pay 3', text: 'Long days by the salt-water pool. Stay four nights and the fourth is on us, plus a boat trip to the cove.', perks: ['Every 4th night free (25% off 4+ nights)', 'Boat trip to Cala Dei\u00e0', 'Lemonade by the pool every afternoon'], alt: 'The pool on a summer afternoon' },
  },
  exp: {
    spa: { title: 'The cistern', text: 'Olive oil massages and a candlelit plunge in the old stone water cistern.', meta: 'Daily 9 am to 8 pm' },
    dining: { title: 'The long table', text: 'Dinner from the garden and the morning\u2019s catch, served to everyone at one table under the vines.', meta: 'Breakfast till 11, dinner at 8 pm' },
    bar: { title: 'The pool', text: 'Salt water, striped loungers, lemonade and a proper shade tree. Nobody checks the time.', image: 'offer-summer', icon: 'waves', meta: 'April to October, 9 am to 8 pm' },
    social: { title: 'Courtyard evenings', text: 'Supper clubs, small concerts and painting mornings with artists from the village.', image: 'terra-hero', meta: 'Thursdays and Saturdays' },
  },
  amenities: [['wifi', 'Fast Wi-Fi everywhere'], ['waves', 'Salt-water pool'], ['coffee', 'Breakfast in the garden'], ['leaf', 'Massage room'], ['martini', 'Honesty bar'], ['mountain', 'Trails from the door'], ['paw', 'Dogs welcome'], ['clock', 'Someone on call 24/7']],
  reviews: [
    { name: 'Ana R.', when: 'Stayed Nov 2026', stars: 5, text: 'We booked the winter edit for a quiet week. Lemons from the garden at breakfast, and the room was exactly like the photos.' },
    { name: 'Marcus T.', when: 'Stayed Oct 2026', stars: 5, text: 'The walk down to the cove is worth every step back up. Staff remembered our coffee order by day two.' },
    { name: 'Priya K.', when: 'Stayed Sep 2026', stars: 4, text: 'Calm, spotless, and the total at checkout had zero surprises. Breakfast could start earlier.' },
    { name: 'Leo and Sam', when: 'Stayed Aug 2026', stars: 5, text: 'Online check-in meant we walked straight to our room, and late checkout saved our flight day.' },
  ],
  gallery: [['terra-hero', 'The courtyard'], ['room-suite', 'Arch Suite with a stone bathtub'], ['exp-dining', 'Dinner at the long table'], ['room-twin', 'Two Queens room'], ['exp-spa', 'The old cistern plunge pool'], ['room-king', 'Olive King room'], ['offer-spring', 'Breakfast on the terrace'], ['offer-summer', 'The pool in summer']],
  travel: [['plane', 'Palma airport', '40 min by car'], ['car', 'S\u00f3ller', '15 min by car'], ['walk', 'Cala Dei\u00e0 cove', '15 min walk']],
  copy: {
    offersTitle: 'Offers for every season', offersSub: 'The house changes with the year, and so do our offers. Whatever is on now comes first.',
    roomsHomeTitle: 'Thick walls, open shutters', roomsHomeSub: 'Linen, stone floors and a view of the olive terraces or the sea from every room.',
    amenTitle: 'Slow days, all included', amenSub: 'A pool, a massage room and trails from the door.',
    reviewsTitle: 'What guests wrote in the book', reviewsSub: 'Only guests with a completed stay can leave a review.',
    newsTitle: 'One letter a season', newsSub: 'The next offer, a day before everyone else. Nothing more.',
    roomsTitle: 'The rooms', roomsSub: 'Four kinds of room, real photos, and this season\u2019s price shown up front.',
    bookTitle: 'Book your stay', bookSub: 'Two minutes, no account needed. Your seasonal discount is already in the total.',
    verifyTitle: 'Verified, on paper', verifySub: 'Our licence and safety records, a way to check that any booking is genuine, and online check-in before you arrive.',
    expTitle: 'Days at Casa Terra', expSub: 'A cistern plunge, dinner at one long table, a salt-water pool and evenings in the courtyard.',
    footLine: 'A twelve-room stone house in the hills above Dei\u00e0, with a lemon grove and a view of the sea.',
  },
  home: (T, X) => {
    const f = X.featured(T);
    return `<section class="hero-terra" data-season="${f.id}"><div class="wrap">
<div class="ht-grid">
<div class="ht-copy">
<p class="ht-kicker"><span>Casa Terra, Dei\u00e0 \u00b7 <span data-o="season">${X.esc(f.season)}</span> offer \u00b7 <span data-o="status">${X.statusOf(T, f)}</span></span></p>
<h1 data-o="title">${X.esc(f.title)}</h1>
<p class="lead" data-o="text">${X.esc(f.text)}</p>
${X.perks(T)}
<div class="row">${X.offerCta(T, 'Claim the offer')}<a class="btn alt" href="rooms.html">See the rooms</a></div>
</div>
<figure class="ht-arch">
<div class="arch"><img src="${X.IMG}terra-hero.jpg" alt="The courtyard at Casa Terra with stone arches and an old olive tree" fetchpriority="high"></div>
<div class="ht-tile" aria-hidden="true"><b data-o="discount">-${f.discount}%</b><span>code <span data-o="code">${f.code}</span></span></div>
</figure>
</div>
<div class="ht-strip">
<div class="hs-cell hs-tabs"><span class="hs-l">Season</span>${X.offerTabs(T)}</div>
<div class="hs-cell"><span class="hs-l">Dates</span><b data-o="dates">${X.offerDates(T, f)}</b></div>
<div class="hs-cell"><span class="hs-l">Minimum stay</span><b data-o="min">${f.minNights}+ nights</b></div>
<div class="hs-cell"><span class="hs-l">Code</span><b class="code" data-o="code">${f.code}</b></div>
<div class="hs-cell hs-count">${X.countdown(T)}</div>
</div>
${X.bookbar(T)}
</div></section>
${X.offersSection(T)}
<section class="band story"><div class="wrap st-grid">
<div class="st-copy">
<h2>Twelve rooms in an old stone house above the sea</h2>
<p>Casa Terra was a farmhouse for two hundred years. Now it has twelve rooms, a lemon grove, a pool where the old water tank stood and a long table where everyone eats together.</p>
<dl class="st-facts"><div><dt>Rooms</dt><dd>12</dd></div><div><dt>To the sea</dt><dd>15 min walk</dd></div><div><dt>Breakfast</dt><dd>In the garden</dd></div><div><dt>Pool</dt><dd>Salt water</dd></div></dl>
</div>
<div class="st-imgs"><figure class="a1">${X.img('exp-dining', 'Dinner plates shared at the long table')}</figure><figure class="a2">${X.img('exp-spa', 'Candlelit plunge pool in the old cistern')}</figure></div>
</div></section>
${X.roomsSection(T)}
${X.reviewsSection(T)}
${X.newsletter(T)}`;
  },
  css: `:root {
  color-scheme: light;
  --bg: #F7F6F1; --bg2: #EEECE3; --ink: #1D2013; --muted: #555848; --line: rgba(29,32,19,.16);
  --card: #FFFFFF; --card-ink: #1D2013; --field: #FFFFFF; --field-bc: rgba(29,32,19,.28);
  --accent: #2440C8; --accent-ink: #FFFFFF; --accent2: #E4E8F8; --accent3: #F2D64B; --olive: #4B5320;
  --deal: #F2D64B; --deal-ink: #1D2013; --live: #3E6A1C; --icon: #2440C8; --star: #2440C8;
  --r: 6px; --r-sm: 4px; --r-btn: 999px; --bw: 1px; --bc: rgba(29,32,19,.2);
  --shadow: none; --shadow-btn: none;
  --font-d: 'Instrument Serif', Georgia, serif; --font-b: 'DM Sans', system-ui, sans-serif; --font-mono: 'DM Sans', ui-monospace, monospace;
  --d-w: 400; --d-ls: -0.015em; --d-lh: .95;
  --h1: clamp(54px, 7.6vw, 120px); --h2: clamp(40px, 4.8vw, 70px); --h3: clamp(25px, 2.2vw, 30px);
  --promo-bg: #4B5320; --promo-ink: #F7F6F1; --nav-bb: 1px solid #1D2013;
  --foot-bg: #3D4419; --foot-ink: #F1F0E6;
}
.logo { font-size: 30px; font-weight: 400; letter-spacing: -0.01em; gap: 10px; }
.logo i { font-style: italic; }
.lg-arch { width: 20px; height: 24px; color: var(--accent); }
.links a { border-radius: 0; padding: 10px 12px; }
.links a:hover { text-decoration: underline; text-underline-offset: 6px; }
.links a[aria-current="page"] { background: none; text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 6px; }
.btn { font-weight: 600; }
.btn.alt { background: transparent; color: var(--ink); --btn-bc: var(--ink); }
.btn.alt:hover { background: var(--ink); color: var(--bg); }
.chip { background: transparent; box-shadow: inset 0 0 0 1px var(--bc); }
.sh h2 { max-width: 16ch; }
.code { letter-spacing: .05em; }
.state[data-state="live"] { display: inline-flex; align-items: center; gap: 6px; }
.state[data-state="live"]::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: var(--accent3); box-shadow: 0 0 0 1px var(--ink); }

/* Home hero: the live offer as a magazine cover */
.hero-terra { padding-block: clamp(32px, 5vw, 72px) clamp(44px, 5vw, 80px); }
.ht-grid { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr); gap: clamp(28px, 5vw, 88px); align-items: end; }
.ht-copy { display: grid; gap: 22px; justify-items: start; padding-bottom: 8px; }
.ht-kicker { display: flex; flex-wrap: wrap; gap: 4px 8px; align-items: center; font-size: 15px; color: var(--muted); }
.ht-kicker::before { content: ''; width: 44px; height: 1px; background: var(--ink); margin-right: 6px; }
.hero-terra h1 { font-size: clamp(58px, 8.2vw, 132px); line-height: .9; max-width: 9.5ch; text-wrap: balance; }
.lead { font-size: 19px; max-width: 42ch; color: var(--muted); }
.perks .ic { color: var(--accent); }
.ht-arch { margin: 0; position: relative; }
.ht-arch .arch { aspect-ratio: 3 / 4; border-radius: 999px 999px 0 0; overflow: hidden; }
.ht-arch img { width: 100%; height: 100%; object-fit: cover; }
.ht-tile { position: absolute; left: -40px; bottom: 40px; width: clamp(128px, 12vw, 168px); aspect-ratio: 1; display: grid; place-content: center; justify-items: center; gap: 4px; text-align: center; color: #fff; box-shadow: 0 0 0 8px var(--bg);
  background: radial-gradient(circle at 0 0, rgba(255,255,255,.22) 0 17%, transparent 17.5%), radial-gradient(circle at 100% 0, rgba(255,255,255,.22) 0 17%, transparent 17.5%), radial-gradient(circle at 0 100%, rgba(255,255,255,.22) 0 17%, transparent 17.5%), radial-gradient(circle at 100% 100%, rgba(255,255,255,.22) 0 17%, transparent 17.5%), radial-gradient(circle, transparent 0 40%, rgba(255,255,255,.2) 40.5% 42%, transparent 42.5%), var(--accent); }
.ht-tile b { font: italic 400 clamp(44px, 4.4vw, 60px)/1 var(--font-d); letter-spacing: -0.03em; }
.ht-tile span { font-size: 13px; font-weight: 600; }
.ht-strip { display: grid; grid-template-columns: max-content repeat(3, minmax(0, 1fr)) max-content; margin-block: clamp(36px, 5vw, 64px) 24px; border-block: 1px solid var(--ink); }
.hs-cell { display: grid; gap: 6px; align-content: start; padding: 16px 18px; }
.hs-cell:first-child { padding-left: 0; }
.hs-cell + .hs-cell { border-left: 1px solid var(--line); }
.hs-l { font-size: 13px; color: var(--muted); }
.hs-cell b { font-weight: 600; }
.tabs { gap: 2px 14px; flex-wrap: nowrap; }
@media (max-width: 1100px) { .tabs { flex-wrap: wrap; } }
.tabs button { min-height: 40px; padding: 4px 0; border: 0; border-bottom: 1.5px solid transparent; border-radius: 0; background: none; color: var(--muted); }
.tabs button:hover { color: var(--ink); }
.tabs button[aria-selected="true"] { background: none; color: var(--accent); border-color: var(--accent); }
.hs-count .count { gap: 6px; }
.cbox { min-width: 50px; padding: 6px 8px; border-radius: 4px; background: transparent; }
.cbox b { font-size: 26px; }
@media (max-width: 1100px) { .ht-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); } .hs-tabs, .hs-count { grid-column: 1 / -1; padding-left: 0; } .hs-cell + .hs-cell { border-left: 0; } .hs-cell:nth-child(3), .hs-cell:nth-child(4) { border-left: 1px solid var(--line); } .hs-cell:nth-child(2) { padding-left: 0; } .hs-count { border-top: 1px solid var(--line); } }
@media (max-width: 900px) { .ht-grid { grid-template-columns: 1fr; } .ht-arch { max-width: 460px; margin-left: 40px; } }
@media (max-width: 560px) { .ht-strip { grid-template-columns: 1fr 1fr; } .hs-cell:nth-child(4) { grid-column: 1 / -1; border-left: 0; padding-left: 0; border-top: 1px solid var(--line); } .ht-arch { margin-left: 24px; } .ht-tile { left: -24px; } }
.bookbar { border-color: var(--ink); border-radius: 6px; }

/* Offers as arched magazine cards */
.offers { border-top: 1px solid var(--ink); }
.offer-card { background: none; border: 0; border-radius: 0; overflow: visible; }
.oc-img { aspect-ratio: 4 / 5; border-radius: 999px 999px 0 0; overflow: hidden; }
.oc-pct { top: auto; bottom: 14px; left: 14px; font-style: italic; font-size: 24px; padding: 8px 14px; }
.oc-body { padding: 18px 0 0; border-top: 0; }
.oc-body h3 { font-size: 30px; }
.oc-meta { border-top: 1px solid var(--line); padding-top: 12px; }

/* Story band */
.story { background: var(--olive); color: #F1F0E6; }
.st-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(28px, 5vw, 88px); align-items: center; }
.story h2 { max-width: 13ch; margin-bottom: 20px; }
.story p { color: #DCDDC8; font-size: 18px; max-width: 48ch; }
.st-facts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin: 32px 0 0; border-top: 1px solid rgba(241,240,230,.35); }
.st-facts div { padding: 16px 16px 16px 0; border-bottom: 1px solid rgba(241,240,230,.35); }
.st-facts dt { font-size: 14px; color: #C9CBB2; }
.st-facts dd { margin: 4px 0 0; font: 400 32px/1.05 var(--font-d); }
.st-imgs { position: relative; }
.st-imgs figure { margin: 0; overflow: hidden; }
.st-imgs img { width: 100%; height: 100%; object-fit: cover; }
.st-imgs .a1 { width: 74%; margin-left: auto; aspect-ratio: 3 / 4; border-radius: 999px 999px 0 0; }
.st-imgs .a2 { position: absolute; left: 0; bottom: 6%; width: 44%; aspect-ratio: 1; border-radius: 50%; box-shadow: 0 0 0 10px var(--olive); }
@media (max-width: 900px) { .st-grid { grid-template-columns: 1fr; } }

/* Rooms */
.rooms-teaser { border-top: 1px solid var(--ink); }
.room-card { background: none; border: 0; border-radius: 0; overflow: visible; }
.rc-img { border-radius: 4px; overflow: hidden; }
.rc-body { padding: 18px 0 0; }
.rc-head h3 { font-size: 32px; }
.rc-price b { font-size: 34px; }
.rc-badge { color: var(--ink); box-shadow: 0 0 0 1px var(--ink); }

/* Reviews */
.reviews { background: var(--bg2); border-top: 1px solid var(--ink); }
.score { background: var(--accent); color: #fff; border: 0; }
.score .small { color: rgba(255,255,255,.85); }
.score .stars { color: var(--accent3); }
.bars i { background: rgba(255,255,255,.25); }
.bars i b { background: #fff; }
.review { background: none; border: 0; border-top: 1px solid var(--ink); border-radius: 0; padding: 18px 0 0; }
.review p { font: 400 25px/1.2 var(--font-d); letter-spacing: -0.01em; }

/* Sign-up */
.news-band { background: var(--accent); color: #fff; }
.news-band .sh p { color: rgba(255,255,255,.86); }
.news-band .f span { color: #fff; }
.news-band input { border-color: #fff; }
.news-band .btn { background: var(--accent3); color: var(--ink); }
.news-band .form-note { background: #fff; color: var(--ink); }

/* Inner pages */
.phead { border-bottom: 1px solid var(--ink); }
.phead h1 { font-size: clamp(60px, 8vw, 124px); }
.onote { background: var(--accent); color: #fff; border: 0; border-radius: 0 0 6px 6px; position: relative; padding-top: 26px; }
.onote .chip { color: #fff; box-shadow: inset 0 0 0 1px rgba(255,255,255,.45); }
.onote .small, .onote .state { color: rgba(255,255,255,.88); }
.onote .state[data-state="live"] { color: #fff; }
.onote .cbox { color: #fff; border-color: rgba(255,255,255,.45); }
.onote .count-l { color: #fff; }
.onote b.code { color: var(--accent3); }
.filters button { border-radius: 999px; }
.filters button[aria-pressed="true"] { background: var(--ink); border-color: var(--ink); color: var(--bg); }
.includes { background: var(--bg2); border-block: 1px solid var(--ink); }
.amen { background: transparent; }
.cta-band { background: var(--olive); color: #F1F0E6; }
.cta-band .sh p { color: #DCDDC8; }
.cta-band .btn { background: #F1F0E6; color: var(--ink); }
.cta-band .btn.alt { background: transparent; color: #F1F0E6; --btn-bc: rgba(241,240,230,.6); }
.book-head h1 { font-size: clamp(56px, 7vw, 108px); }
.steps li.on { background: var(--ink); color: var(--bg); border-color: var(--ink); }
.fs legend, .s-top b { font-size: 30px; }
.summary { border-color: var(--ink); }
.s-total b { font-size: 40px; }
.line.deal { color: var(--ink); background: var(--deal); padding: 6px 8px; border-radius: 4px; }
.addon:has(input:checked), .pay-opts label:has(input:checked) { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); background: var(--accent2); }
.vhero { border-bottom: 1px solid var(--ink); }
.vbadge > .ic { color: var(--accent); }
.ring .fill { stroke: var(--accent); }
.ring b { font-size: 48px; }
.checklist .ic { color: var(--accent); }
.creds { background: var(--bg2); border-bottom: 1px solid var(--ink); }
.cred h3 { font-size: 28px; }
.vcheck { background: var(--olive); }
.vcheck .card { border: 0; }
.checkin { border-top: 1px solid var(--ink); }
.ci-step h3 { font-size: 28px; }
.keycard { background: var(--accent); color: #fff; }
.exp-card { background: none; border: 0; border-radius: 0; overflow: visible; }
.exp-card img { border-radius: 999px 999px 0 0; aspect-ratio: 5 / 4; }
.exp-body { padding: 20px 0 0; }
.exp-body h3 { font-size: 34px; }
.amen-exp { background: var(--bg2); border-block: 1px solid var(--ink); }
.gallery-track img { border-radius: 4px; }
.contact { border-top: 1px solid var(--ink); }
.ct-where img { border-radius: 999px 999px 0 0; aspect-ratio: 4 / 3; }
.faq { background: var(--bg2); border-top: 1px solid var(--ink); }
.faq-list details { background: transparent; border: 0; border-top: 1px solid var(--ink); border-radius: 0; }
.faq-list details:last-child { border-bottom: 1px solid var(--ink); }
.faq-list summary { padding-inline: 0; font: 400 26px/1.2 var(--font-d); }
.faq-list details p { padding-inline: 0; }
.foot .logo { font-size: 34px; }
.foot .lg-arch { color: var(--accent3); }
.foot-v { border-color: rgba(241,240,230,.5); }
`,
};

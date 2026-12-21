// Theme 2 · Liquid Aurora — polar night, frosted glass panels, soft aurora glows, wide display type.
export default {
  key: 'aura', style: 'Liquid Aurora', name: 'Nordlys Glass Resort',
  logo: '<span class="lg-orb" aria-hidden="true"></span><span>nordlys</span>',
  city: 'Troms\u00f8', country: 'Norway', address: 'Kval\u00f8yvegen 210, 9100 Kval\u00f8ysletta',
  phone: '+47 555 01 420', whatsapp: '+47 555 01 421', email: 'stay@nordlysglass.example', insta: '@nordlys.glass', web: 'nordlysglass.example',
  license: 'NRT 2026/1187', prefix: 'NRD', currency: 'NOK', locale: 'en-NO', tax: 0.12,
  themeColor: '#0A1214', heroImg: 'aura-hero',
  fonts: 'https://fonts.googleapis.com/css2?family=Unbounded:wght@400..700&family=Manrope:wght@400..800&display=swap',
  swatches: ['#0A1214', '#B4F1D5', '#F7C3D0', '#9FD8F5', '#EAF3F0'],
  typeLabel: 'Unbounded + Manrope',
  vibe: 'Dark and dreamy: frosted glass panels over polar-night photos, soft aurora glows and wide, calm type.',
  rooms: {
    king: { name: 'Aurora King', rate: 3290, blurb: 'A king bed facing a floor-to-ceiling window, so the lights find you without leaving the duvet.' },
    twin: { name: 'Fjord Twin', rate: 2790, blurb: 'Two queen beds and a wide fjord view for friends or a small family.' },
    suite: { name: 'Glass Roof Suite', rate: 5490, blurb: 'Heated glass overhead, a stone bathtub and a lounge that faces the mountains.' },
    studio: { name: 'Cabin Studio', rate: 2290, blurb: 'Small and warm, with a fireplace, a kitchenette and room for your dog.' },
  },
  addons: { breakfast: 320, late: 450, pickup: 690, spa: 790 },
  offers: {
    winter: { title: 'Aurora season: 35% off', text: 'Stay 3 nights or more before Feb 28. We call your room when the northern lights appear, and the cocoa is on us.', perks: ['35% off stays of 3+ nights', 'Aurora wake-up call, any hour', 'Hot cocoa by the fire every evening'], alt: 'Cabin room with a fireplace and a snowy forest outside' },
    nye: { title: 'New Year under the lights', text: 'Two nights or more, a fjord-side fireworks dinner and a champagne sauna on Jan 1, with 20% off your room.', perks: ['20% off stays of 2+ nights', 'Fireworks dinner on Dec 31', 'Champagne sauna on Jan 1'], alt: 'Champagne toast with fireworks' },
    spring: { title: 'Spring light: 20% off', text: 'Book 30 days ahead for March to May. Long bright days, snowshoe trails and breakfast for two every morning.', perks: ['20% off when you book 30+ days ahead', 'Breakfast for two every day', 'Free snowshoe hire'], image: 'room-suite', alt: 'Suite with a stone bathtub and a sunset over the water' },
    summer: { title: 'Midnight sun: stay 4, pay 3', text: 'From June to August the sun never sets. Stay four nights and the fourth is free, plus a midnight kayak trip.', perks: ['Every 4th night free (25% off 4+ nights)', 'Midnight kayak trip for two', 'Pool open until 1 am'], image: 'exp-spa', alt: 'The heated indoor pool and spa' },
  },
  exp: {
    spa: { title: 'Sauna by the fjord', text: 'A wood-fired sauna, a pool kept at 34 \u00b0C and a cold dip in the fjord if you dare.', meta: 'Daily 7 am to midnight' },
    dining: { title: 'The long table', text: 'King crab, reindeer and cloudberries from nearby farms and fishermen, served family style.', meta: 'Breakfast till 11, dinner from 6 pm' },
    bar: { title: 'The glass bar', text: 'Aquavit flights, hot toddies and zero-proof drinks, under a ceiling made of sky.', meta: '4 pm to 1 am' },
    social: { title: 'Aurora hunts', text: 'Guided drives out of town on clear nights, with thermal suits, a campfire and cocoa.', image: 'aura-hero', icon: 'sparkles', meta: 'Clear nights, September to March' },
  },
  amenities: [['wifi', 'Fast Wi-Fi everywhere'], ['waves', 'Heated infinity pool'], ['coffee', 'Breakfast till 11'], ['leaf', 'Fjord-side sauna'], ['martini', 'The glass bar'], ['snowflake', 'Thermal gear to borrow'], ['paw', 'Pet-friendly cabins'], ['clock', 'Front desk 24/7']],
  reviews: [
    { name: 'Ana R.', when: 'Stayed Nov 2026', stars: 5, text: 'We booked the aurora deal for a girls\u2019 trip. They rang our room at 1 am and the whole sky was green.' },
    { name: 'Marcus T.', when: 'Stayed Oct 2026', stars: 5, text: 'Floating in a warm pool while it snows is unreal. Staff remembered our coffee order by day two.' },
    { name: 'Priya K.', when: 'Stayed Sep 2026', stars: 4, text: 'Spotless and very quiet, and the total at checkout matched the website exactly. Breakfast could start earlier.' },
    { name: 'Leo and Sam', when: 'Stayed Jul 2026', stars: 5, text: 'Came for the midnight sun. The digital key worked first time and late checkout saved our flight day.' },
  ],
  gallery: [['aura-hero', 'Northern lights over the infinity pool'], ['room-suite', 'Glass Roof Suite with a stone bathtub'], ['offer-winter', 'Cabin Studio with a fireplace'], ['exp-spa', 'Indoor pool and spa'], ['room-king', 'Aurora King room'], ['exp-dining', 'Dinner at the long table'], ['room-twin', 'Fjord Twin room'], ['offer-nye', 'New Year toast']],
  travel: [['plane', 'Troms\u00f8 airport', '15 min by taxi'], ['car', 'Troms\u00f8 city centre', '12 min by car'], ['walk', 'Fjord shore', '2 min walk']],
  copy: {
    offersTitle: 'Every season has its own light', offersSub: 'Our offers follow the sky. Whatever is live tonight is pinned first.',
    roomsHomeTitle: 'Rooms that face the sky', roomsHomeSub: 'Every room has a window big enough for the aurora, blackout blinds for the midnight sun and heated floors.',
    amenTitle: 'Warm inside, wild outside', amenSub: 'Pool, sauna, a glass bar and thermal gear by the door.',
    reviewsTitle: 'From guests who saw the lights', reviewsSub: 'Only guests with a completed stay can leave a review.',
    newsTitle: 'Hear about the next offer first', newsSub: 'One email a season with the new offer, a day before it goes public.',
    roomsTitle: 'Rooms with a view of the sky', roomsSub: 'Four room types, real photos, and this season\u2019s price shown up front.',
    bookTitle: 'Book your nights', bookSub: 'Two minutes, no account needed. Your seasonal discount is already in the total.',
    verifyTitle: 'Verified, in writing', verifySub: 'See our licence and safety records, check that a booking is genuine, and check in online before you land.',
    expTitle: 'Fjord days, aurora nights', expSub: 'A sauna by the water, Arctic food at one long table, a glass bar and guided aurora hunts.',
    footLine: 'A small glass resort on the fjord outside Troms\u00f8, built for watching the northern lights.',
    ctaTitle: 'Not sure which room?',
  },
  home: (T, X) => {
    const f = X.featured(T);
    return `<section class="hero-aura" data-season="${f.id}">
<div class="ha-bg"><img src="${X.IMG}aura-hero.jpg" alt="Northern lights over the heated infinity pool at Nordlys Glass Resort" fetchpriority="high"></div>
<div class="wrap">
<div class="ha-in">
<div class="ha-copy">
${X.offerTabs(T)}
<p class="ha-kicker"><span class="dot" aria-hidden="true"></span><span><span data-o="season">${X.esc(f.season)}</span> offer \u00b7 <span data-o="status">${X.statusOf(T, f)}</span></span></p>
<h1 data-o="title">${X.esc(f.title)}</h1>
<p class="lead" data-o="text">${X.esc(f.text)}</p>
<div class="row">${X.offerCta(T, 'Claim the offer')}<a class="btn alt" href="rooms.html">See the rooms</a></div>
</div>
<aside class="ha-pass" aria-label="Offer details">
<div class="hp-row"><span class="chip">${X.ic('tag')}Code <b class="code" data-o="code">${f.code}</b></span><span class="hp-min" data-o="min">${f.minNights}+ nights</span></div>
<p class="ha-pct"><b data-o="discount">-${f.discount}%</b><span>off your whole stay</span></p>
${X.perks(T)}
<p class="ha-dates">${X.ic('calendar')}<span data-o="dates">${X.offerDates(T, f)}</span></p>
${X.countdown(T)}
</aside>
</div>
${X.bookbar(T, { title: 'Find your dates' })}
</div></section>
<section class="trust-aura"><div class="wrap">${X.trustStrip(T)}</div></section>
${X.offersSection(T)}
<section class="band nights"><div class="wrap nights-grid">
<figure class="nights-img">${X.img('offer-winter', 'A cabin room with a fireplace and a snowy forest outside')}<figcaption>${X.ic('snowflake')}Cabin Studio, January</figcaption></figure>
<div class="nights-copy">
<div class="sh"><h2>Made for the northern lights</h2><p>From September to March the aurora shows up on most clear nights. We make sure you don\u2019t sleep through it.</p></div>
<ul class="nl-list">
<li>${X.ic('sparkles')}<div><b>Aurora wake-up call</b><span>Tick the box at check-in and we ring your room the moment the lights appear, whatever the hour.</span></div></li>
<li>${X.ic('eye')}<div><b>Glass-roof suites</b><span>Heated glass that never fogs or frosts, so you can watch the sky from bed.</span></div></li>
<li>${X.ic('waves')}<div><b>Infinity pool at 34 \u00b0C</b><span>Open until midnight, with the fjord just past the edge.</span></div></li>
<li>${X.ic('snowflake')}<div><b>Kitted out for the cold</b><span>Thermal suits, boots and mittens are free to borrow at the door.</span></div></li>
</ul>
</div>
</div></section>
${X.roomsSection(T)}
${X.reviewsSection(T)}
${X.newsletter(T)}`;
  },
  css: `:root {
  color-scheme: dark;
  --bg: #0A1214; --bg2: #0D181A; --ink: #EAF3F0; --muted: #A6B8B3; --line: rgba(234,243,240,.12);
  --card: rgba(255,255,255,.055); --card-ink: #EAF3F0; --field: rgba(255,255,255,.05); --field-bc: rgba(255,255,255,.17);
  --accent: #B4F1D5; --accent-ink: #062019; --accent2: rgba(180,241,213,.14); --accent3: #9FD8F5;
  --deal: #F7C3D0; --deal-ink: #2B0C16; --live: #9BEFC8; --icon: #B4F1D5; --star: #B4F1D5;
  --r: 26px; --r-sm: 16px; --r-btn: 999px; --bw: 1px; --bc: rgba(255,255,255,.14);
  --shadow: 0 30px 70px -34px rgba(0,0,0,.8);
  --font-d: 'Unbounded', 'Arial', sans-serif; --font-b: 'Manrope', system-ui, sans-serif; --font-mono: 'Manrope', ui-monospace, monospace;
  --d-w: 500; --d-ls: -0.03em; --d-lh: 1.06;
  --h1: clamp(38px, 5.2vw, 76px); --h2: clamp(27px, 3.2vw, 44px); --h3: clamp(18px, 1.5vw, 21px);
  --promo-bg: #B4F1D5; --promo-ink: #062019; --nav-bg: rgba(10,18,20,.6); --nav-bb: 1px solid rgba(255,255,255,.09);
  --foot-bg: #060C0D; --foot-ink: #DCE8E4;
  --blur: blur(22px) saturate(150%);
  --glow: radial-gradient(52% 60% at 6% 0%, rgba(126,234,190,.11), transparent 70%), radial-gradient(44% 56% at 100% 100%, rgba(120,200,255,.08), transparent 70%);
}
.code { letter-spacing: .06em; }
.nav { -webkit-backdrop-filter: var(--blur); backdrop-filter: var(--blur); }
.logo { font-size: 21px; font-weight: 600; letter-spacing: -0.02em; gap: 10px; }
.lg-orb { width: 22px; height: 22px; border-radius: 50%; background: radial-gradient(circle at 32% 30%, #fff 0 12%, #B4F1D5 45%, #2C7A63 100%); box-shadow: 0 0 18px rgba(180,241,213,.55); }
.links a { color: #D6E4E0; }
.links a:hover { background: rgba(255,255,255,.06); }
.links a[aria-current="page"] { background: rgba(180,241,213,.14); color: #fff; box-shadow: inset 0 0 0 1px rgba(180,241,213,.3); }
.menu { background: rgba(255,255,255,.06); }
@media (max-width: 920px) { .links { background: #0C1517; } }
.card, .offer-card, .room-card, .exp-card, .bookbar, .amen, .faq-list details, .tabs button, .filters button, .steps li, .cbox, .btn.alt, .trust li, .nl-list li {
  -webkit-backdrop-filter: var(--blur); backdrop-filter: var(--blur);
}
.card, .offer-card, .room-card, .exp-card { box-shadow: var(--shadow), inset 0 1px 0 rgba(255,255,255,.07); }
.btn { font-weight: 700; }
.btn:hover { box-shadow: 0 0 0 4px rgba(180,241,213,.16), 0 10px 30px -8px rgba(180,241,213,.45); }
.btn.alt { background: rgba(255,255,255,.07); color: #fff; --btn-bc: rgba(255,255,255,.22); }
.btn.alt:hover { box-shadow: none; background: rgba(255,255,255,.12); }
.chip { background: rgba(180,241,213,.12); box-shadow: inset 0 0 0 1px rgba(180,241,213,.22); }
.state[data-state="live"] { background: rgba(155,239,200,.13); padding: 3px 10px; border-radius: 99px; }
.small, .sample { color: var(--muted); }

/* Home hero: the live offer over the aurora photo */
.pg-index main { margin-top: -73px; }
.hero-aura { position: relative; isolation: isolate; overflow: hidden; padding: calc(73px + clamp(44px, 8vw, 128px)) 0 clamp(36px, 5vw, 64px); }
.ha-bg { position: absolute; inset: 0; z-index: -1; }
.ha-bg img { width: 100%; height: 100%; object-fit: cover; object-position: 62% 30%; }
.ha-bg::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(10,18,20,.86) 0%, rgba(10,18,20,.5) 48%, rgba(10,18,20,.12) 78%), linear-gradient(180deg, rgba(10,18,20,.35) 0%, transparent 26%, rgba(10,18,20,.5) 66%, #0A1214 100%); }
.ha-in { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(300px, .78fr); gap: clamp(24px, 4vw, 64px); align-items: end; margin-bottom: clamp(28px, 4vw, 44px); }
.ha-copy { display: grid; gap: 22px; justify-items: start; }
.hero-aura h1 { font-size: clamp(40px, 5.3vw, 80px); max-width: 12ch; text-wrap: balance; }
.ha-kicker { display: inline-flex; align-items: center; gap: 10px; font-weight: 700; color: #DCEFE8; }
.ha-kicker .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 4px rgba(180,241,213,.18), 0 0 16px var(--accent); }
.lead { font-size: 19px; max-width: 44ch; color: #D3E2DE; }
.tabs button { background: rgba(255,255,255,.07); border-color: rgba(255,255,255,.2); color: #EAF3F0; }
.tabs button[aria-selected="true"] { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
.ha-pass { display: grid; gap: 16px; padding: 24px; border-radius: 30px; background: rgba(14,26,28,.42); border: 1px solid rgba(255,255,255,.18); -webkit-backdrop-filter: blur(26px) saturate(160%); backdrop-filter: blur(26px) saturate(160%); box-shadow: 0 40px 90px -40px rgba(0,0,0,.85), inset 0 1px 0 rgba(255,255,255,.14); }
.hp-row { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
.hp-min { font-size: 14px; font-weight: 700; color: var(--muted); }
.ha-pct { display: grid; gap: 6px; }
.ha-pct b { font: 500 clamp(64px, 7vw, 100px)/.9 var(--font-d); letter-spacing: -0.06em; color: var(--accent); text-shadow: 0 0 40px rgba(180,241,213,.35); }
.ha-pct span { color: #CFDDD9; font-weight: 600; }
.ha-dates { display: flex; gap: 8px; align-items: center; font-size: 15px; color: #D3E2DE; }
.perks .ic { color: var(--accent); }
.cbox { background: rgba(255,255,255,.06); border-color: rgba(255,255,255,.15); }
.count-l { color: #CFDDD9; }
@media (max-width: 980px) { .ha-in { grid-template-columns: 1fr; } .ha-pass { max-width: 520px; } }
.bookbar { background: rgba(14,26,28,.55); border-color: rgba(255,255,255,.16); padding: 16px; }
.bb-title { font: 500 18px/1.2 var(--font-d); }
.trust-aura { padding-block: 8px 0; }
.trust li { padding: 16px; border-radius: 20px; background: var(--card); border: 1px solid var(--bc); }

/* Offers */
.offers { background: var(--glow); }
.offer-card { transition: border-color .2s, transform .2s; }
.offer-card:hover { border-color: rgba(180,241,213,.4); transform: translateY(-3px); }
.offer-grid .offer-card:first-child { border-color: rgba(180,241,213,.5); box-shadow: 0 0 0 1px rgba(180,241,213,.22), 0 34px 70px -34px rgba(126,234,190,.45); }
.oc-pct { box-shadow: 0 6px 20px rgba(0,0,0,.25); }

/* Made for the northern lights */
.nights { background: var(--bg2); border-block: 1px solid var(--line); }
.nights-grid { display: grid; grid-template-columns: minmax(0, .95fr) minmax(0, 1.05fr); gap: clamp(24px, 4vw, 64px); align-items: center; }
.nights-img { margin: 0; position: relative; border-radius: 32px; overflow: hidden; aspect-ratio: 4 / 5; border: 1px solid var(--bc); }
.nights-img img { width: 100%; height: 100%; object-fit: cover; }
.nights-img figcaption { position: absolute; left: 16px; bottom: 16px; display: inline-flex; gap: 8px; align-items: center; padding: 10px 16px; border-radius: 999px; background: rgba(10,18,20,.5); border: 1px solid rgba(255,255,255,.2); -webkit-backdrop-filter: var(--blur); backdrop-filter: var(--blur); font-weight: 700; font-size: 14px; }
.nl-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
.nl-list li { display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 16px; align-items: start; padding: 18px; border-radius: 22px; background: var(--card); border: 1px solid var(--bc); }
.nl-list .ic { width: 48px; height: 48px; padding: 12px; border-radius: 15px; background: rgba(180,241,213,.12); color: var(--accent); }
.nl-list b { display: block; font: 500 18px/1.25 var(--font-d); letter-spacing: -0.02em; margin-bottom: 4px; }
.nl-list span { color: var(--muted); }
@media (max-width: 900px) { .nights-grid { grid-template-columns: 1fr; } .nights-img { aspect-ratio: 16 / 10; } }

/* Rooms, reviews, sign-up */
.rooms-teaser, .rooms-all { background: var(--glow); }
.rc-price b { color: #fff; }
.reviews { background: var(--bg2); border-top: 1px solid var(--line); }
.score .big { color: var(--accent); }
.bars i { background: rgba(255,255,255,.1); }
.news-band { background: radial-gradient(50% 80% at 85% 50%, rgba(126,234,190,.14), transparent 70%), var(--bg); border-top: 1px solid var(--line); }

/* Inner page heads use the aurora photo */
.phead, .vhero { background: linear-gradient(180deg, rgba(10,18,20,.62) 0%, rgba(10,18,20,.86) 62%, #0A1214 100%), url("../assets/img/aura-hero.jpg") 50% 34% / cover; padding-block: clamp(64px, 9vw, 128px) clamp(44px, 5vw, 72px); }
.ph-text p, .vh-text > p { color: #CFDDD9; }
.onote { border-color: rgba(180,241,213,.35); background: rgba(14,26,28,.5); }
.includes { background: var(--bg2); border-block: 1px solid var(--line); }
.cta-band .cta-in { padding: clamp(24px, 4vw, 48px); border-radius: 32px; background: radial-gradient(60% 120% at 100% 0%, rgba(126,234,190,.16), transparent 70%), rgba(255,255,255,.04); border: 1px solid var(--bc); }

/* Booking */
.book { background: var(--glow); }
.steps li.on { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
.summary { background: rgba(14,26,28,.6); }
.addon:has(input:checked), .pay-opts label:has(input:checked) { background: rgba(180,241,213,.1); }
.s-total b { color: var(--accent); }

/* Verified */
.vbadge { border-color: rgba(180,241,213,.35); background: rgba(14,26,28,.5); }
.vbadge > .ic { color: var(--accent); }
.vscore { background: rgba(14,26,28,.5); }
.ring .fill { stroke: var(--accent); filter: drop-shadow(0 0 8px rgba(180,241,213,.6)); }
.ring .track { stroke: rgba(255,255,255,.1); }
.checklist .ic { color: var(--accent); }
.creds { background: var(--bg2); border-block: 1px solid var(--line); }
.vcheck { background: var(--glow); }
.official li { background: rgba(255,255,255,.04); border-color: var(--bc); }
.warn { background: rgba(247,195,208,.1); color: #F6D9E0; border: 1px solid rgba(247,195,208,.3); }
.warn .ic { color: var(--deal); }
.vr.ok { border-color: rgba(155,239,200,.6); }
.vr.no { border-color: rgba(247,140,160,.7); }
.ok-pill { background: rgba(155,239,200,.16); color: #BDF5DA; }
.no-pill { background: rgba(247,140,160,.16); color: #FFC9D3; }
.drop { border-color: rgba(255,255,255,.2); }
.ci-step.done { border-color: rgba(155,239,200,.6); }
.ci-step .tick { color: var(--live); }
.keycard { background: var(--accent); color: var(--accent-ink); }
dialog { background: #12201F; border: 1px solid var(--bc); }
.cert-doc { border-color: rgba(180,241,213,.35); }

/* Experiences */
.exp { background: var(--glow); }
.amen-exp { background: var(--bg2); border-block: 1px solid var(--line); }
.gallery-track img { border: 1px solid var(--bc); }
.contact { background: var(--glow); }
.faq { background: var(--bg2); border-top: 1px solid var(--line); }
.faq-list details[open] { border-color: rgba(180,241,213,.35); }
.topics label { background: rgba(255,255,255,.04); }

.foot { border-top: 1px solid var(--line); }
.foot .logo { font-size: 24px; }
`,
};

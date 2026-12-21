// Theme 1 · Pop Brutal — neo-brutalist, dopamine colours, hard shadows, sticker energy.
const burst = (n = 16) => Array.from({ length: n * 2 }, (_, i) => {
  const a = (i * Math.PI) / n, r = i % 2 ? 39 : 48;
  return (50 + r * Math.cos(a)).toFixed(1) + ',' + (50 + r * Math.sin(a)).toFixed(1);
}).join(' ');

export default {
  key: 'pop', style: 'Pop Brutal', name: 'Hotel IRL',
  logo: '<span class="la">HOTEL</span><span class="lb">IRL</span>',
  city: 'Lisbon', country: 'Portugal', address: 'Rua da Rosa 142, Bairro Alto',
  phone: '+351 555 014 290', whatsapp: '+351 555 014 291', email: 'hello@hotelirl.example', insta: '@hotel.irl', web: 'hotelirl.example',
  license: 'RNET 2026/04811', prefix: 'IRL', currency: 'EUR', locale: 'en-IE', tax: 0.06,
  themeColor: '#FF4FA3', heroImg: 'pop-hero',
  fonts: 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500..900&family=Space+Grotesk:wght@400;500;600;700&display=swap',
  swatches: ['#FF4FA3', '#C6FF3D', '#FFD23F', '#3D5AFE', '#111111'],
  typeLabel: 'Archivo Expanded Black + Space Grotesk',
  vibe: 'Neo-brutalist and loud: thick outlines, hard shadows, sticker badges and a scrolling offer ticker.',
  rooms: {
    king: { name: 'Main Character King', rate: 139, blurb: 'Our most-booked room: a king bed, city views and a rain shower for two.' },
    twin: { name: 'Squad Room', rate: 119, blurb: 'Two queen beds for four friends, plus blackout blinds for the morning after.' },
    suite: { name: 'Big Mood Suite', rate: 229, blurb: 'A stone bathtub by the window, a lounge corner and the best sunset in the building.' },
    studio: { name: 'Cozy Studio', rate: 99, blurb: 'Small, warm and pet-friendly, with a fireplace and a kitchenette.' },
  },
  addons: { breakfast: 16, late: 25, pickup: 35, spa: 39 },
  offers: {
    winter: { title: 'Cozy season: 35% off', text: 'Stay 3 nights or more before Feb 28. Cocoa bar, late checkout and the comfiest beds in Lisbon included.', perks: ['35% off stays of 3+ nights', 'Free hot cocoa bar every evening', 'Late checkout until 2 pm'], alt: 'Cozy hotel room with a fireplace and snow outside' },
    nye: { title: 'New Year\u2019s on the roof', text: 'Two nights or more, rooftop party tickets and a champagne brunch on Jan 1, with 20% off your room.', perks: ['Rooftop party tickets for two', 'Champagne brunch on Jan 1', '20% off stays of 2+ nights'], alt: 'Champagne toast with fireworks over the city' },
    spring: { title: 'Spring early bird: 20% off', text: 'Book at least 30 days ahead for March to May. Breakfast for two and city bikes are on us.', perks: ['20% off when you book 30+ days ahead', 'Breakfast for two every day', 'Free city bikes'], alt: 'Breakfast on a balcony with cherry blossoms' },
    summer: { title: 'Summer: stay 4, pay 3', text: 'Rooftop pool season. Stay four nights and the fourth is on us, plus a cabana for a day.', perks: ['Every 4th night free (25% off 4+ nights)', 'Pool cabana for a day', 'Welcome spritz at the bar'], alt: 'Rooftop pool with colourful floats' },
  },
  exp: {
    spa: { title: 'Sauna and plunge', text: 'Hot sauna, cold plunge, repeat. Free for guests, robes included.' },
    dining: { title: 'Small plates, big table', text: 'Sharing plates from young Lisbon chefs, with a natural wine list to match.' },
    bar: { title: 'The roof bar', text: 'Sunset cocktails and proper zero-proof drinks with a view over the river.' },
    social: { title: 'Something on every weekend', text: 'DJ sets, film nights and pop-up markets in the lobby. Guests get in free.' },
  },
  travel: [['plane', 'Lisbon airport', '20 min by taxi'], ['train', 'Baixa-Chiado metro', '6 min walk'], ['walk', 'Miradouro de S\u00e3o Pedro', '3 min walk']],
  copy: {
    offersTitle: 'A new deal every season', offersSub: 'Offers change with the calendar. Whatever is live today is pinned first.',
    roomsHomeTitle: 'Rooms for every kind of trip', roomsHomeSub: 'Solo city break or a four-person squad: every room has a rain shower and blackout blinds.',
    amenTitle: 'Everything is in the building', amenSub: 'Pool, bar, gym and breakfast till noon, no taxi needed.',
    reviewsTitle: 'Guests said it, not us', reviewsSub: 'Only guests with a completed stay can leave a review.',
    newsTitle: 'Hear about the next offer first', newsSub: 'One email per season with the new deal, 24 hours before everyone else.',
    roomsTitle: 'Pick your room', roomsSub: 'Four room types, real photos, and this season\u2019s price shown up front.',
    bookTitle: 'Lock in your stay', bookSub: 'Two minutes, no account needed. Your seasonal discount is already in the total.',
    verifyTitle: 'Verified, not just vibes', verifySub: 'See our licence and safety records, check that a booking is real, and check in online before you land.',
    expTitle: 'More than a bed', expSub: 'Rooftop pool, a bar that takes mocktails seriously, and something happening every weekend.',
    footLine: 'A social hotel in Bairro Alto with a rooftop pool, a loud lobby and quiet rooms.',
  },
  promo: (T, X) => {
    const f = X.featured(T);
    const item = hidden => `<span class="mq-item"${hidden ? ' aria-hidden="true"' : ''}>${X.ic('sparkle')}<b data-o="season">${f.season}</b> drop \u00b7 <span data-o="title">${f.title}</span> \u00b7 code <b class="code" data-o="code">${f.code}</b></span>`;
    return `<div class="promo marquee"><a class="mq-track" href="index.html#offers">${item(false)}${[1, 2, 3, 4, 5, 6, 7].map(() => item(true)).join('')}</a></div>`;
  },
  home: (T, X) => {
    const f = X.featured(T);
    return `<section class="hero-pop" data-season="${f.id}"><div class="wrap">
<div class="hp-grid">
<div class="hp-copy">
${X.offerTabs(T)}
<p class="sticker">${X.ic('sparkle')}<span><span data-o="season">${f.season}</span> offer \u00b7 <span data-o="status">${X.statusOf(T, f)}</span></span></p>
<h1 data-o="title">${f.title}</h1>
<p class="lead" data-o="text">${f.text}</p>
${X.perks(T)}
<div class="row">${X.offerCta(T, 'Claim the offer')}<a class="btn alt" href="rooms.html">See rooms</a></div>
${X.countdown(T)}
</div>
<div class="hp-art">
<div class="hp-back">${X.img('pop-hero', 'The colourful lobby at Hotel IRL')}</div>
<div class="hp-front">${X.offerImg(T)}</div>
<div class="burst"><svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="${burst()}"/></svg><div><b data-o="discount">-${f.discount}%</b><span>code <span class="code" data-o="code">${f.code}</span></span></div></div>
<span class="hp-chip c1">${X.ic('shield-check')}Verified hotel</span>
<span class="hp-chip c2">${X.ic('map-pin')}Bairro Alto, Lisbon</span>
</div>
</div>
${X.bookbar(T)}
</div></section>
<section class="trust-band"><div class="wrap">${X.trustStrip(T)}</div></section>
${X.offersSection(T, { cls: 'lime' })}
${X.roomsSection(T)}
<section class="band vibe"><div class="wrap">
<div class="sh"><h2>${T.copy.amenTitle}</h2><p>${T.copy.amenSub}</p></div>
<div class="bento">
<figure class="b1">${X.img('pop-hero', 'Lobby with a disco ball and lime sofas')}<figcaption>The lobby, open 24/7</figcaption></figure>
<div class="b2 tile pink">${X.ic('waves')}<b>Rooftop pool</b><span>Heated all winter</span></div>
<figure class="b3">${X.img('exp-bar', 'Cocktails on the roof bar at sunset')}<figcaption>Roof bar from 5 pm</figcaption></figure>
<div class="b4 tile yellow">${X.ic('coffee')}<b>Breakfast till noon</b><span>Because nobody is up at 8</span></div>
<div class="b5 tile blue">${X.ic('paw')}<b>Pets welcome</b><span>Dogs under 15 kg</span></div>
<figure class="b6">${X.img('people', 'Friends taking a selfie on the rooftop')}<figcaption>Weekend rooftop sessions</figcaption></figure>
<div class="b7 tile lime">${X.ic('wifi')}<b>Fast Wi-Fi</b><span>Fine for video calls, everywhere</span></div>
</div>
</div></section>
${X.reviewsSection(T, { cls: 'pink' })}
${X.newsletter(T, 'blue')}`;
  },
  css: `:root {
  color-scheme: light;
  --bg: #FFFDF5; --bg2: #FFF1DE; --ink: #111; --muted: #3a3a3a; --line: #111;
  --card: #fff; --card-ink: #111; --field: #fff; --field-bw: 2.5px; --field-bc: #111;
  --accent: #FF4FA3; --accent-ink: #111; --accent2: #C6FF3D; --accent3: #FFD23F; --blue: #3D5AFE;
  --deal: #C6FF3D; --deal-ink: #111; --live: #0B7A3E; --icon: #111; --star: #111;
  --r: 18px; --r-sm: 12px; --r-btn: 999px; --bw: 2.5px; --bc: #111;
  --shadow: 6px 6px 0 #111; --shadow-btn: 4px 4px 0 #111;
  --font-d: 'Archivo', 'Arial Black', sans-serif; --font-b: 'Space Grotesk', system-ui, sans-serif; --font-mono: 'Space Grotesk', monospace;
  --d-w: 900; --d-ls: -0.03em; --d-lh: 0.95;
  --promo-bg: #111; --promo-ink: #C6FF3D; --foot-bg: #111; --foot-ink: #FFFDF5;
}
h1, h2, h3, .logo, .cbox b, .rc-price b, .s-total b, .oc-pct, .fs legend, .s-top b, .ring b, .score .big, .keycard b, .burst b { font-stretch: 125%; }
.btn { --btn-bc: #111; font-weight: 700; }
.btn:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 #111; }
.btn:active { transform: translate(2px, 2px); box-shadow: 1px 1px 0 #111; }
.btn.alt { background: #fff; }
.chip { border: 2px solid #111; background: #fff; }
.marquee { overflow: hidden; border-bottom: 2.5px solid #111; }
.mq-track { display: flex; width: max-content; gap: 56px; padding: 11px 0; text-decoration: none; animation: mq 38s linear infinite; font-weight: 600; }
.mq-item { display: inline-flex; gap: 10px; align-items: center; white-space: nowrap; }
@keyframes mq { to { transform: translateX(-50%); } }
.nav { border-bottom: 2.5px solid #111; }
.logo { gap: 0; font-size: 19px; letter-spacing: 0; }
.logo .la { background: #111; color: var(--accent2); padding: 8px 10px; border: 2.5px solid #111; border-radius: 10px 0 0 10px; }
.logo .lb { background: var(--accent); color: #111; padding: 8px 10px; border: 2.5px solid #111; border-left: 0; border-radius: 0 10px 10px 0; }
.links a { border: 2.5px solid transparent; }
.links a:hover { border-color: #111; }
.links a[aria-current="page"] { background: var(--accent2); border-color: #111; }
.menu { border: 2.5px solid #111; }
.hero-pop { padding-block: clamp(28px, 4vw, 56px) clamp(44px, 5vw, 72px); background: radial-gradient(rgba(17,17,17,.13) 1.3px, transparent 1.6px) 0 0 / 22px 22px, var(--bg); }
.hp-grid { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 64px); align-items: center; margin-bottom: clamp(32px, 4vw, 56px); }
.hp-copy { display: grid; gap: 20px; justify-items: start; }
.hero-pop h1 { font-size: clamp(46px, 6.6vw, 98px); }
.lead { font-size: 19px; max-width: 46ch; }
.sticker { display: inline-flex; gap: 8px; align-items: center; padding: 8px 14px; border: 2.5px solid #111; border-radius: 999px; background: var(--accent2); font-weight: 700; transform: rotate(-2.5deg); box-shadow: 3px 3px 0 #111; }
.tabs button { border-width: 2.5px; }
.tabs button[aria-selected="true"] { background: #111; color: var(--accent2); border-color: #111; }
.cbox { border-width: 2.5px; box-shadow: 3px 3px 0 #111; }
.perks li { font-weight: 600; }
.perks .ic { background: var(--accent2); border: 2px solid #111; border-radius: 99px; padding: 2px; width: 22px; height: 22px; }
.hp-art { position: relative; min-height: clamp(380px, 44vw, 600px); }
.hp-back, .hp-front { position: absolute; border: 2.5px solid #111; border-radius: 24px; overflow: hidden; box-shadow: 8px 8px 0 #111; background: #fff; }
.hp-back { right: 2%; top: 0; width: 56%; aspect-ratio: 4 / 5; transform: rotate(5deg); }
.hp-front { left: 0; bottom: 6%; width: 74%; aspect-ratio: 3 / 2; transform: rotate(-3deg); }
.hp-back img, .hp-front img { width: 100%; height: 100%; object-fit: cover; }
.burst { position: absolute; right: -4px; bottom: -14px; width: clamp(130px, 13vw, 176px); aspect-ratio: 1; transform: rotate(12deg); display: grid; place-items: center; }
.burst svg { position: absolute; inset: 0; width: 100%; height: 100%; fill: var(--accent3); stroke: #111; stroke-width: 1.6; stroke-linejoin: round; }
.burst div { position: relative; display: grid; justify-items: center; text-align: center; line-height: 1.05; }
.burst b { font: 900 clamp(30px, 3.4vw, 42px)/1 var(--font-d); letter-spacing: -0.04em; }
.burst span { font-size: 13px; font-weight: 700; }
.hp-chip { position: absolute; display: inline-flex; gap: 8px; align-items: center; padding: 8px 14px; border: 2.5px solid #111; border-radius: 999px; background: #fff; font-weight: 700; font-size: 15px; box-shadow: 3px 3px 0 #111; }
.hp-chip.c1 { left: 6%; top: 6%; transform: rotate(-4deg); background: var(--accent2); }
.hp-chip.c2 { right: 26%; bottom: -2%; transform: rotate(3deg); }
@media (max-width: 900px) { .hp-grid { grid-template-columns: 1fr; } .hp-art { min-height: 0; aspect-ratio: 5 / 4; margin-top: 8px; } }
.bookbar { border-width: 2.5px; box-shadow: 8px 8px 0 #111; padding: 18px; }
.bookbar .bb-f span { font-weight: 700; }
.trust-band { border-block: 2.5px solid #111; background: #fff; padding-block: 26px; }
.trust .ic { background: var(--accent3); border: 2px solid #111; border-radius: 12px; padding: 4px; width: 34px; height: 34px; }
.offers.lime { background: var(--accent2); border-bottom: 2.5px solid #111; }
.offers.lime .sh p, .offers.lime .sample { color: #111; }
.oc-pct { border: 2.5px solid #111; background: var(--accent); color: #111; }
.oc-img { border-bottom: 2.5px solid #111; }
.rc-img { border-bottom: 2.5px solid #111; }
.rc-badge { border: 2px solid #111; }
.state[data-state="live"] { background: #111; color: var(--accent2); padding: 3px 10px; border-radius: 99px; }
.vibe { background: var(--bg2); border-block: 2.5px solid #111; }
.bento { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: clamp(150px, 15vw, 200px); gap: 18px; }
.bento > * { margin: 0; border: 2.5px solid #111; border-radius: 22px; overflow: hidden; box-shadow: 6px 6px 0 #111; position: relative; }
.bento img { width: 100%; height: 100%; object-fit: cover; }
.bento figcaption { position: absolute; left: 12px; bottom: 12px; background: #fff; border: 2px solid #111; border-radius: 99px; padding: 6px 12px; font-weight: 700; font-size: 14px; }
.b1 { grid-column: 1 / 3; grid-row: 1 / 3; }
.b3 { grid-column: 4; grid-row: 1 / 3; }
.b6 { grid-column: 2 / 4; }
.tile { display: flex; flex-direction: column; justify-content: flex-end; gap: 4px; padding: 20px; }
.tile .ic { width: 36px; height: 36px; margin-bottom: auto; }
.tile b { font: 900 22px/1.05 var(--font-d); font-stretch: 125%; letter-spacing: -0.02em; }
.tile span { font-weight: 500; }
.tile.pink { background: var(--accent); } .tile.yellow { background: var(--accent3); } .tile.lime { background: var(--accent2); }
.tile.blue { background: var(--blue); color: #fff; }
@media (max-width: 860px) { .bento { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: 170px; } .b1, .b3, .b6 { grid-column: auto; grid-row: auto; } .b1 { grid-column: 1 / -1; grid-row: span 2; } }
.reviews.pink { background: var(--accent); border-block: 2.5px solid #111; }
.reviews.pink .sh p, .reviews.pink .sample { color: #111; }
.bars i { border: 1.5px solid #111; background: #fff; height: 12px; }
.bars i b { background: #111; }
.news-band.blue { background: var(--blue); color: #fff; border-top: 2.5px solid #111; }
.news-band.blue .sh p { color: #fff; opacity: .9; }
.news-band.blue .btn { background: var(--accent2); }
.news-band .f span { color: #fff; }
.form-note { border: 2px solid #111; background: var(--accent2); }
.phead { background: radial-gradient(rgba(17,17,17,.13) 1.3px, transparent 1.6px) 0 0 / 22px 22px, var(--bg); border-bottom: 2.5px solid #111; }
.onote { box-shadow: 8px 8px 0 #111; background: var(--accent3); }
.includes { background: var(--accent2); border-block: 2.5px solid #111; }
.cta-band { background: var(--accent); }
.cta-band .sh p { color: #111; }
.cta-band .btn:not(.alt) { background: #111; color: var(--accent2); }
.steps li { border-width: 2.5px; }
.steps li.on { background: #111; color: var(--accent2); border-color: #111; }
.summary { box-shadow: 8px 8px 0 #111; }
.line.deal { background: var(--accent2); color: #111; padding: 6px 8px; border-radius: 8px; border: 2px solid #111; }
.save { color: #111; background: var(--accent3); border: 2px solid #111; border-radius: 10px; padding: 8px 10px; }
.addon:has(input:checked), .pay-opts label:has(input:checked) { background: var(--accent2); box-shadow: none; border-color: #111; }
.vhero { background: radial-gradient(rgba(17,17,17,.13) 1.3px, transparent 1.6px) 0 0 / 22px 22px, var(--bg); border-bottom: 2.5px solid #111; }
.vbadge { background: var(--accent2); }
.vbadge > .ic { color: #111; }
.ring .fill { stroke: var(--accent); } .ring .track { stroke: #eee; }
.checklist .ic { color: #111; background: var(--accent2); border-radius: 99px; }
.creds { background: var(--bg2); border-bottom: 2.5px solid #111; }
.cred > .ic { background: var(--accent3); border: 2px solid #111; border-radius: 12px; padding: 5px; width: 40px; height: 40px; }
.vcheck { background: var(--blue); border-bottom: 2.5px solid #111; }
.official li, .vr, .warn { border: 2px solid #111; }
.checkin { background: var(--bg); }
.drop { border-color: #111; }
.exp-card img { border-bottom: 2.5px solid #111; }
.amen-exp { background: var(--accent2); border-block: 2.5px solid #111; }
.amen { box-shadow: 4px 4px 0 #111; }
.gallery-track img { border: 2.5px solid #111; }
.gal-btns button { box-shadow: 3px 3px 0 #111; }
.contact { background: var(--bg2); border-top: 2.5px solid #111; }
.faq-list details[open] { background: var(--accent3); }
.foot .logo .lb { color: #111; }
.foot-v { border-width: 2px; }
dialog { border: 2.5px solid #111; box-shadow: 10px 10px 0 #111; }
`,
};

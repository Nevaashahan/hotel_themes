// Theme 4 · Retro Sunset — 1970s desert motel: striped suns, ticket-stub offers, a round stamp and postcards.
export default {
  key: 'motel', style: 'Retro Sunset', name: 'Sunny Side Motel',
  logo: '<span class="lg-sun" aria-hidden="true"></span><span class="lg-t">Sunny Side<small>motel</small></span>',
  city: 'Palm Springs', country: 'California, USA', address: '1820 N Palm Canyon Dr, Palm Springs, CA 92262',
  phone: '(760) 555-0144', whatsapp: '(760) 555-0145', email: 'hi@sunnysidemotel.example', insta: '@sunnyside.motel', web: 'sunnysidemotel.example',
  license: 'PS-TOT 2026-0388', prefix: 'SSM', currency: 'USD', locale: 'en-US', tax: 0.115,
  themeColor: '#FF5A36', heroImg: 'motel-hero',
  fonts: 'https://fonts.googleapis.com/css2?family=Shrikhand&family=Outfit:wght@400..800&display=swap',
  swatches: ['#FFE9EF', '#FF5A36', '#FFC63D', '#12A3A0', '#3A1D12'],
  typeLabel: 'Shrikhand + Outfit',
  vibe: 'Warm 1970s motel energy: striped sunsets, ticket-stub offers, a round verified stamp and tilted postcards.',
  rooms: {
    king: { name: 'The Palm King', rate: 189, blurb: 'A king bed, a record player and a door that opens straight onto the pool.', feats: ['Record player', 'Rain shower', 'Pool door'] },
    twin: { name: 'Road Trip Twin', rate: 169, blurb: 'Two queen beds for the whole crew, and a mini fridge stocked with sodas.' },
    suite: { name: 'Sunset Suite', rate: 289, blurb: 'A soaking tub, a lounge and a private patio facing the mountains at golden hour.' },
    studio: { name: 'Poolside Studio', rate: 149, image: 'motel-hero', blurb: 'A compact studio right on the pool deck, with a kitchenette and room for your dog.', feats: ['Pool deck', 'Kitchenette', 'Pet-friendly'] },
  },
  addons: { breakfast: 24, late: 30, pickup: 25, spa: 45 },
  offers: {
    winter: { title: 'Desert winter, 35% off', text: 'Stay 3 nights or more before Feb 28. Sunny 75\u00b0F days, a heated pool and s\u2019mores by the fire pit every night.', perks: ['35% off stays of 3+ nights', 'S\u2019mores kit every evening', 'Late checkout until 2 pm'], image: 'motel-hero', alt: 'The heated pool at sunset in January' },
    nye: { title: 'New Year\u2019s by the pool', text: 'Two nights or more, a poolside countdown party and a pancake brunch on Jan 1, with 20% off your room.', perks: ['20% off stays of 2+ nights', 'Poolside countdown party', 'Pancake brunch on Jan 1'], alt: 'Champagne toast with fireworks' },
    spring: { title: 'Spring early bird: 20% off', text: 'Book 30 days ahead for March to May. Wildflower hikes, breakfast burritos and cruiser bikes for downtown.', perks: ['20% off when you book 30+ days ahead', 'Breakfast burritos for two', 'Free cruiser bikes'], alt: 'Breakfast on a balcony in spring' },
    summer: { title: 'Summer: stay 4, pay 3', text: 'Pool floats, popsicles and movie nights on the lawn. Stay four nights and the fourth is on us.', perks: ['Every 4th night free (25% off 4+ nights)', 'Pool floats and popsicles on us', 'Movie nights on the lawn'], alt: 'Pool with flamingo floats' },
  },
  exp: {
    spa: { title: 'The pool', text: 'Heated all year, with a hot tub under the stars and a stack of striped towels.', image: 'offer-summer', icon: 'waves', meta: 'Daily 7 am to midnight' },
    dining: { title: 'Patio kitchen', text: 'Breakfast burritos till noon, tacos at night and cold brew on tap.', meta: 'Breakfast till noon, tacos from 5 pm' },
    bar: { title: 'The tiki bar', text: 'Frozen drinks, zero-proof spritzes and a jukebox that only plays vinyl.', meta: '3 pm to midnight' },
    social: { title: 'Pool parties', text: 'Movie nights on the lawn, vinyl Sundays and a pool party once a month. Guests get in free.', meta: 'Fridays and Sundays' },
  },
  amenities: [['waves', 'Heated pool and hot tub'], ['wifi', 'Fast Wi-Fi everywhere'], ['coffee', 'Cold brew on tap'], ['car', 'Free parking'], ['martini', 'Tiki bar'], ['flame', 'Fire pits'], ['paw', 'Dogs welcome'], ['clock', 'Front desk 24/7']],
  reviews: [
    { name: 'Ana R.', when: 'Stayed Nov 2026', stars: 5, text: 'We booked the desert winter deal for a girls\u2019 trip. Warm pool, s\u2019mores at night, and the room looked exactly like the photos.' },
    { name: 'Marcus T.', when: 'Stayed Oct 2026', stars: 5, text: 'A record player in every room is such a vibe. Staff remembered our coffee order by day two.' },
    { name: 'Priya K.', when: 'Stayed Sep 2026', stars: 4, text: 'Spotless, quiet at night, and the total at checkout had zero surprises. Breakfast could start earlier.' },
    { name: 'Leo and Sam', when: 'Stayed Aug 2026', stars: 5, text: 'The digital key worked first time, and the late checkout add-on saved our flight day.' },
  ],
  gallery: [['motel-hero', 'The pool at sunset'], ['room-twin', 'Road Trip Twin room'], ['offer-summer', 'Pool floats in summer'], ['room-king', 'The Palm King room'], ['exp-bar', 'Drinks at the tiki bar'], ['room-suite', 'Sunset Suite'], ['exp-dining', 'Tacos on the patio'], ['people', 'Friends at the pool party']],
  travel: [['plane', 'Palm Springs airport', '8 min by car'], ['walk', 'Downtown Palm Canyon Drive', '10 min walk'], ['mountain', 'Aerial Tramway', '12 min by car']],
  copy: {
    offersTitle: 'Deals for every season', offersSub: 'The sun is out all year, and the deal changes with the season. Whatever is on now comes first.',
    roomsHomeTitle: 'Rooms with a record player', roomsHomeSub: 'Every room has a vinyl player, a rain shower and a door that opens onto the pool or the garden.',
    amenTitle: 'Everything a road trip needs', amenSub: 'Free parking, a heated pool, fire pits and cold brew on tap.',
    reviewsTitle: 'Postcards from guests', reviewsSub: 'Only guests with a completed stay can leave a review.',
    newsTitle: 'Get the next deal first', newsSub: 'One email a season with the new deal, a day before everyone else.',
    roomsTitle: 'Pick your room', roomsSub: 'Four room types, real photos, and this season\u2019s price shown up front.',
    bookTitle: 'Book your stay', bookSub: 'Two minutes, no account needed. Your seasonal discount is already in the total.',
    verifyTitle: 'Legit, and we can prove it', verifySub: 'Our licence and safety checks, a way to check that any booking is real, and online check-in before you pull up.',
    expTitle: 'Pool days, movie nights', expSub: 'A heated pool, a patio kitchen, a tiki bar and something on every weekend.',
    footLine: 'A 1960s motel in Palm Springs with a heated pool, twenty rooms and a lot of vinyl.',
    ctaTitle: 'Can\u2019t pick a room?',
  },
  home: (T, X) => {
    const f = X.featured(T);
    return `<section class="hero-motel" data-season="${f.id}"><div class="wrap">
<div class="hm-grid">
<div class="hm-copy">
${X.offerTabs(T)}
<p class="hm-kicker">${X.ic('sun')}<span><span data-o="season">${X.esc(f.season)}</span> deal \u00b7 <span data-o="status">${X.statusOf(T, f)}</span></span></p>
<h1 data-o="title">${X.esc(f.title)}</h1>
<p class="lead" data-o="text">${X.esc(f.text)}</p>
${X.perks(T)}
<div class="row">${X.offerCta(T, 'Claim the deal')}<a class="btn alt" href="rooms.html">See the rooms</a></div>
${X.countdown(T)}
</div>
<div class="hm-art">
<div class="hm-sunset" aria-hidden="true"></div>
<div class="hm-window"><img src="${X.IMG}motel-hero.jpg" alt="The pool at Sunny Side Motel with palm trees and mountains at sunset" fetchpriority="high"></div>
<div class="ticket"><div class="tk-main"><span class="tk-l">Your deal</span><b data-o="discount">-${f.discount}%</b><span>code <b class="code" data-o="code">${f.code}</b></span></div><div class="tk-stub"><span>${X.ic('calendar')}<span data-o="dates">${X.offerDates(T, f)}</span></span><span>${X.ic('bed')}<span data-o="min">${f.minNights}+ nights</span></span></div></div>
<svg class="stamp" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="stamp-path" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs><circle cx="60" cy="60" r="57" class="s-bg"/><circle cx="60" cy="60" r="31" class="s-in"/><text class="s-text"><textPath href="#stamp-path" textLength="272">Verified motel \u00b7 Palm Springs \u00b7 Est. 1962 \u00b7</textPath></text><path d="M47 61l9 9 18-19" class="s-tick"/></svg>
</div>
</div>
${X.bookbar(T)}
</div></section>
<div class="stripes" aria-hidden="true"></div>
${X.offersSection(T, { cls: 'teal' })}
<section class="band postcards"><div class="wrap">
<div class="sh"><h2>Wish you were here</h2><p>Pool till midnight, tacos on the patio and a movie on the lawn every Friday.</p></div>
<div class="pc-row">
<figure class="pc p1">${X.img('offer-summer', 'Flamingo floats in the pool')}<figcaption>Pool open till midnight</figcaption></figure>
<figure class="pc p2">${X.img('exp-bar', 'Cocktails at the tiki bar at sunset')}<figcaption>Tiki bar at sunset</figcaption></figure>
<figure class="pc p3">${X.img('people', 'Friends taking a selfie at the pool party')}<figcaption>Monthly pool parties</figcaption></figure>
</div>
${X.amenitiesGrid(T)}
</div></section>
${X.roomsSection(T)}
${X.reviewsSection(T, { cls: 'pinkish' })}
${X.newsletter(T)}`;
  },
  css: `:root {
  color-scheme: light;
  --bg: #FFE9EF; --bg2: #FFF1D2; --ink: #3A1D12; --muted: #6A4638; --line: rgba(58,29,18,.2);
  --card: #FFFBF7; --card-ink: #3A1D12; --field: #FFFFFF; --field-bw: 2px; --field-bc: #3A1D12;
  --accent: #FF5A36; --accent-ink: #3A1D12; --accent2: #FFD6C7; --accent3: #FFC63D; --orange: #FF8A3D; --teal: #12A3A0;
  --deal: #FFC63D; --deal-ink: #3A1D12; --live: #0A6B68; --icon: #E8431F; --star: #FF5A36;
  --r: 22px; --r-sm: 14px; --r-btn: 999px; --bw: 2px; --bc: #3A1D12;
  --shadow: none; --shadow-btn: none;
  --font-d: 'Shrikhand', Georgia, serif; --font-b: 'Outfit', system-ui, sans-serif; --font-mono: 'Outfit', ui-monospace, monospace;
  --d-w: 400; --d-ls: 0; --d-lh: 1.04;
  --h1: clamp(46px, 6.2vw, 94px); --h2: clamp(34px, 4.2vw, 58px); --h3: clamp(21px, 1.8vw, 25px);
  --promo-bg: #3A1D12; --promo-ink: #FFC63D; --nav-bg: #FFE9EF; --nav-bb: 2px solid #3A1D12;
  --foot-bg: #3A1D12; --foot-ink: #FFE9EF;
}
body { font-size: 17px; }
.logo { gap: 10px; font-size: 24px; }
.lg-sun { width: 34px; height: 17px; border-radius: 34px 34px 0 0; background: linear-gradient(180deg, #FFC63D 0 38%, #FF8A3D 38% 68%, #FF5A36 68%); box-shadow: 0 0 0 2px #3A1D12; margin-top: 4px; }
.lg-t { display: grid; line-height: .9; }
.lg-t small { font: 700 12px/1 var(--font-b); letter-spacing: .02em; margin-top: 3px; }
.links a { font-weight: 600; }
.links a[aria-current="page"] { background: var(--ink); color: var(--accent3); }
.menu { border-color: var(--ink); }
.btn { font-weight: 700; border: 2px solid var(--ink); }
.btn:hover { transform: translateY(-2px) rotate(-1deg); }
.btn.alt { background: #fff; }
.chip { background: #fff; box-shadow: inset 0 0 0 2px var(--ink); }
.state[data-state="live"] { background: var(--teal); color: var(--ink); padding: 3px 10px; border-radius: 99px; }
h1, h2 { color: var(--ink); }
.sh h2, .phead h1, .book-head h1, .vh-grid h1 { text-shadow: 3px 3px 0 var(--accent3); }

/* Home hero */
.hero-motel { padding-block: clamp(28px, 4vw, 56px) clamp(40px, 5vw, 64px); background: radial-gradient(90% 70% at 100% 0%, #FFD3C4 0%, transparent 60%), var(--bg); }
.hm-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 64px); align-items: center; margin-bottom: clamp(36px, 5vw, 64px); }
.hm-copy { display: grid; gap: 20px; justify-items: start; }
.hm-kicker { display: inline-flex; gap: 8px; align-items: center; font-weight: 700; }
.hm-kicker .ic { color: var(--accent); width: 22px; height: 22px; }
.hero-motel h1 { font-size: clamp(50px, 6.4vw, 100px); line-height: .98; text-shadow: 3px 3px 0 #FFC63D, 6px 6px 0 #FF8A3D, 9px 9px 0 #FF5A36; max-width: 11ch; }
.lead { font-size: 19px; max-width: 44ch; }
.perks li { font-weight: 600; }
.perks .ic { color: #fff; background: var(--accent); border-radius: 99px; padding: 3px; width: 22px; height: 22px; box-shadow: 0 0 0 2px var(--ink); }
.tabs button { border-color: var(--ink); background: #fff; font-weight: 700; }
.tabs button[aria-selected="true"] { background: var(--ink); color: var(--accent3); border-color: var(--ink); }
.cbox { background: var(--ink); color: var(--accent3); border-color: var(--ink); }
.count-l { font-weight: 700; }
.hm-art { position: relative; padding: 19% 0 12% 6%; }
.hm-sunset { position: absolute; right: 3%; top: 0; width: 68%; aspect-ratio: 2 / 1; border-radius: 999px 999px 0 0; background: linear-gradient(180deg, #FFC63D 0 30%, transparent 30% 37%, #FF8A3D 37% 58%, transparent 58% 66%, #FF5A36 66% 83%, transparent 83% 92%, #E2412A 92%); }
.hm-window { position: relative; aspect-ratio: 5 / 4; border-radius: 32px; overflow: hidden; border: 3px solid var(--ink); box-shadow: 0 0 0 8px #fff, 0 0 0 11px var(--ink); }
.hm-window img { width: 100%; height: 100%; object-fit: cover; }
.ticket { position: absolute; left: 0; bottom: 0; display: flex; background: var(--accent3); border: 3px solid var(--ink); border-radius: 18px; transform: rotate(-4deg); box-shadow: 6px 8px 0 rgba(58,29,18,.25); }
.tk-main { display: grid; justify-items: start; gap: 2px; padding: 14px 20px; border-right: 3px dashed var(--ink); }
.tk-l { font-weight: 700; font-size: 14px; }
.tk-main b[data-o="discount"] { font: 400 clamp(46px, 4.6vw, 64px)/1 var(--font-d); color: var(--accent); text-shadow: 2px 2px 0 var(--ink); }
.tk-main > span:last-child { font-size: 14px; font-weight: 600; }
.tk-stub { display: grid; align-content: center; gap: 8px; padding: 14px 18px; font-size: 14px; font-weight: 700; }
.tk-stub > span { display: inline-flex; gap: 6px; align-items: center; }
.stamp { position: absolute; left: -1%; top: 13%; width: clamp(110px, 10vw, 140px); transform: rotate(-12deg); }
.stamp .s-bg { fill: var(--teal); stroke: var(--ink); stroke-width: 3; }
.stamp .s-in { fill: #fff; stroke: var(--ink); stroke-width: 2.5; }
.stamp .s-text { font: 700 11.5px var(--font-b); fill: #fff; }
.stamp .s-tick { fill: none; stroke: var(--ink); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
@media (max-width: 900px) { .hm-grid { grid-template-columns: 1fr; } .hm-art { max-width: 620px; } }
@media (max-width: 520px) { .ticket { position: relative; transform: rotate(-2deg); margin-top: 18px; } .hm-art { padding: 19% 0 0 0; } .stamp { top: 2%; left: auto; right: 0; width: 92px; } .tk-main, .tk-stub { padding: 12px 14px; } }
.bookbar { border-color: var(--ink); border-radius: 26px; padding: 18px; box-shadow: 8px 8px 0 var(--accent); }
.stripes { height: 36px; background: linear-gradient(180deg, #FFC63D 0 33.3%, #FF8A3D 33.3% 66.6%, #FF5A36 66.6%); border-block: 2px solid var(--ink); }

/* Offers as ticket stubs on teal */
.offers.teal { background: var(--teal); }
.offers.teal .sh h2 { text-shadow: 3px 3px 0 #fff; }
.offers.teal .sh p, .offers.teal .sample { color: var(--ink); }
.offer-card { border-color: var(--ink); }
.oc-body { position: relative; border-top: 2.5px dashed var(--ink); }
.oc-body::before, .oc-body::after { content: ''; position: absolute; top: -15px; width: 28px; height: 28px; border-radius: 50%; background: var(--teal); border: 2px solid var(--ink); }
.oc-body::before { left: -16px; } .oc-body::after { right: -16px; }
.oc-pct { border: 2px solid var(--ink); font-size: 24px; }
.oc-body h3 { font-size: 24px; }
.oc-body .btn { border-width: 2px; }

/* Postcards */
.postcards { background: var(--bg2); }
.pc-row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(20px, 3vw, 40px); margin-bottom: clamp(36px, 5vw, 56px); padding-inline: 8px; }
.pc { margin: 0; background: #fff; padding: 12px 12px 0; border-radius: 6px; box-shadow: 0 20px 40px -22px rgba(58,29,18,.6); border: 1px solid rgba(58,29,18,.15); }
.pc img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 3px; }
.pc figcaption { font: 400 22px/1.2 var(--font-d); padding: 14px 4px 18px; }
.p1 { transform: rotate(-3deg); } .p2 { transform: rotate(2deg) translateY(14px); } .p3 { transform: rotate(-1.5deg); }
@media (max-width: 760px) { .pc-row { grid-template-columns: 1fr; max-width: 420px; margin-inline: auto; } }
.amen { background: #fff; }
.amen .ic { color: var(--accent); }

/* Rooms, reviews, sign-up */
.rc-badge { border: 2px solid var(--ink); }
.rc-price b { color: var(--accent); text-shadow: 1.5px 1.5px 0 var(--ink); }
.reviews.pinkish { background: var(--bg); border-top: 2px solid var(--ink); }
.score { background: var(--accent3); }
.score .big { color: var(--accent); text-shadow: 3px 3px 0 var(--ink); }
.bars i { background: #fff; border: 1.5px solid var(--ink); height: 12px; }
.bars i b { background: var(--accent); }
.news-band { background: var(--accent); border-top: 2px solid var(--ink); }
.news-band .sh h2 { text-shadow: 3px 3px 0 #fff; }
.news-band .sh p { color: var(--ink); }
.news-band .btn { background: var(--accent3); }
.form-note { background: var(--accent3); border: 2px solid var(--ink); }

/* Inner pages */
.phead, .vhero { background: repeating-conic-gradient(from -90deg at 50% 130%, rgba(255,90,54,.12) 0 6deg, transparent 6deg 12deg), var(--bg); border-bottom: 2px solid var(--ink); }
.onote { background: var(--accent3); border-color: var(--ink); transform: rotate(-1.5deg); }
.includes { background: var(--bg2); border-block: 2px solid var(--ink); }
.cta-band { background: var(--teal); border-top: 2px solid var(--ink); }
.cta-band .sh h2 { text-shadow: 3px 3px 0 #fff; }
.cta-band .sh p { color: var(--ink); }
.steps li.on { background: var(--ink); color: var(--accent3); border-color: var(--ink); }
.summary { box-shadow: 8px 8px 0 var(--accent); }
.line.deal { background: var(--accent3); color: var(--ink); padding: 6px 8px; border-radius: 8px; border: 2px solid var(--ink); }
.save { color: var(--live); }
.addon:has(input:checked), .pay-opts label:has(input:checked) { background: var(--accent2); border-color: var(--ink); box-shadow: none; }
.vbadge > .ic { color: var(--teal); }
.ring .fill { stroke: var(--accent); }
.ring .track { stroke: #FFD6C7; }
.checklist .ic { color: var(--teal); }
.creds { background: var(--bg2); border-bottom: 2px solid var(--ink); }
.cred > .ic { color: var(--accent); }
.vcheck { background: var(--teal); border-bottom: 2px solid var(--ink); }
.official li, .vr { border: 2px solid var(--ink); }
.warn { border: 2px solid var(--ink); background: var(--accent3); color: var(--ink); }
.warn .ic { color: var(--ink); }
.keycard { background: var(--ink); color: var(--accent3); }
.exp-card img { border-bottom: 2px solid var(--ink); }
.amen-exp { background: var(--bg2); border-block: 2px solid var(--ink); }
.gallery-track img { border: 2px solid var(--ink); }
.contact { background: var(--bg2); border-top: 2px solid var(--ink); }
.faq-list details[open] { background: var(--accent3); }
.foot { box-shadow: inset 0 10px 0 #FFC63D, inset 0 20px 0 #FF8A3D, inset 0 30px 0 #FF5A36; padding-top: calc(30px + clamp(40px, 5vw, 64px)); }
.foot .lg-sun { box-shadow: 0 0 0 2px #FFE9EF; }
.foot-v { border-width: 2px; }
dialog { border: 2px solid var(--ink); }
`,
};

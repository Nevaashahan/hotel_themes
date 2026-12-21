// Shared page templates. Themes restyle them in theme.css and write their own home page.
import { ic } from './icons.mjs';
import { seasons, amenities, reviews, ratingBars, faq, credentials, checkinSteps } from './data.mjs';

export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const fmt = (T, v) => new Intl.NumberFormat(T.locale, { style: 'currency', currency: T.currency, minimumFractionDigits: T.currency === 'JPY' || Number.isInteger(v) ? 0 : 2, maximumFractionDigits: T.currency === 'JPY' ? 0 : 2 }).format(v);
export const r2 = (T, v) => (T.currency === 'JPY' ? Math.round(v) : Math.round(v * 100) / 100);
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const nice = (T, d) => d.toLocaleDateString(T.locale, { month: 'short', day: 'numeric' });
const niceY = (T, d) => d.toLocaleDateString(T.locale, { month: 'short', day: 'numeric', year: 'numeric' });
export const IMG = '../assets/img/';
export const img = (name, alt, cls = '', extra = '') => `<img src="${IMG}${name}.jpg" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''} loading="lazy" decoding="async"${extra}>`;

// Same rule as hotel.js: the live offer with the highest priority, else the next one to start.
export const featured = (T, now = new Date()) => {
  const t = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const st = o => (t < pd(o.start) ? 'soon' : t > pd(o.end) ? 'ended' : 'live');
  const live = T.offers.filter(o => st(o) === 'live').sort((a, b) => (b.priority || 0) - (a.priority || 0) || pd(a.end) - pd(b.end));
  if (live.length) return live[0];
  return T.offers.filter(o => st(o) === 'soon').sort((a, b) => pd(a.start) - pd(b.start))[0] || T.offers[0];
};
export const offerDates = (T, o) => `${nice(T, pd(o.start))} to ${niceY(T, pd(o.end))}`;
export const statusOf = (T, o, now = new Date()) => {
  const t = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return t < pd(o.start) ? 'Starts ' + nice(T, pd(o.start)) : t > pd(o.end) ? 'Ended' : 'Live now';
};
const left = o => {
  const ms = Math.max(0, pd(o.end).getTime() + 864e5 - Date.now());
  const d = Math.floor(ms / 864e5), h = Math.floor((ms % 864e5) / 36e5), m = Math.floor((ms % 36e5) / 6e4);
  return [d, h, m].map(v => String(v).padStart(2, '0'));
};

const HOT = `<script type="module">const h=self.claude?.hot,$=i=>document.getElementById(i),v=e=>/checkbox|radio/.test(e.type)?e.checked:e.value,was={},t={},L=new Promise(r=>addEventListener('DOMContentLoaded',r)).then(()=>document.querySelectorAll('input,textarea,select').forEach(e=>{if(/^[cr]|-o/.test(e.type)||!/[^a-z](file|select-m.*|pass(wd|words?|code|phrase|port)?|pwd|[a-z]*(secret|token)|(api|private)[\\W_]*keys?|cc(n.*)?|(credit|debit)?card(n.*)?|cv[vc]|security[\\W_]*(code|num.*)|ssn|iban|pin(code)?|t?otp|(account|routing)[\\W_]*n(um(ber)?|o)|one-time)[^a-z]/i.test(['',e.type,e.id,e.name,e.autocomplete,e.ariaLabel,e.placeholder,e.labels?.[0]?.textContent,''].join().replace(/[A-Z]+/g,c=>' '+c)))was[e.id]=v(e)}));let n=0;for(const x of['keydown','pointerdown'])addEventListener(x,e=>e.isTrusted&&(n=0),true);addEventListener('input',e=>{t[e.target.id]=1;h?.snapshot(()=>({_:Object.keys(t).filter(i=>i in was&&$(i)).map(i=>[i,was[i],v($(i))]),n:n+1}))},true);h?.ready(async d=>{await L;if((n=d.n|0)<9)d._?.forEach(([i,a,b])=>{const e=$(i),c=e&&v(e);if(e&&was[i]===a&&c!==b)if(b===!!b)e.click();else if(e.value=b,e.value!==b)e.value=c;else for(const x of['input','change'])e.dispatchEvent(new Event(x,{bubbles:true}))})})</script>`;

export const PAGES = [
  ['index', 'Home'], ['rooms', 'Rooms'], ['book', 'Book'], ['verify', 'Verified'], ['experiences', 'Experiences'],
];

export const page = (T, key, { title, search, body, forms = false }) => `<!DOCTYPE html>
<html lang="en" data-skin="${T.key}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="claude:search" content="${esc(search)}">
<meta name="theme-color" content="${T.themeColor}">
${T.fontLinks}
<link rel="stylesheet" href="../assets/base.css">
<link rel="stylesheet" href="theme.css">
</head>
<body class="pg-${key}">
<a class="skip" href="#main">Skip to content</a>
${(T.promo || promo)(T)}
${nav(T, key)}
<main id="main">
${body}
</main>
${footer(T)}
<script src="config.js"></script>
<script src="../assets/hotel.js"></script>
${forms ? HOT : ''}
</body>
</html>
`;

export const promo = T => {
  const o = featured(T);
  return `<div class="promo"><div class="wrap promo-in">${ic(seasons[o.id].icon)}<p><b data-o="season">${esc(o.season)}</b> \u00b7 <span data-o="title">${esc(o.title)}</span> \u00b7 code <b class="code" data-o="code">${esc(o.code)}</b></p><a href="index.html#offers">See offers</a></div></div>`;
};

export const nav = (T, active) => `<header class="nav"><div class="wrap nav-in">
<a class="logo" href="index.html" aria-label="${esc(T.name)} home">${T.logo}</a>
<nav class="links" id="links" aria-label="Main">${PAGES.map(([k, l]) => `<a href="${k}.html"${k === active ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
<a class="btn btn-sm" href="book.html">Book now</a>
<button class="menu" type="button" aria-expanded="false" aria-controls="links">${ic('menu')}Menu</button>
</div></header>`;

export const footer = T => `<footer class="foot"><div class="wrap">
<div class="foot-grid">
<div class="foot-brand"><a class="logo" href="index.html">${T.logo}</a><p>${esc(T.copy.footLine)}</p><a class="foot-v" href="verify.html">${ic('shield-check')}Verified hotel \u00b7 licence ${esc(T.license)}</a></div>
<div><h4>Explore</h4><ul>${PAGES.map(([k, l]) => `<li><a href="${k}.html">${l}</a></li>`).join('')}<li><a href="experiences.html#contact">Contact</a></li></ul></div>
<div><h4>Visit</h4><ul><li>${esc(T.address)}</li><li>${esc(T.city)}, ${esc(T.country)}</li></ul></div>
<div><h4>Say hi</h4><ul><li>${esc(T.phone)}</li><li>${esc(T.email)}</li><li>${esc(T.insta)} on Instagram</li></ul></div>
</div>
<div class="foot-bottom"><span>\u00a9 2026 ${esc(T.name)}</span><span>${esc(T.style)} theme \u00b7 sample content and photos</span></div>
</div></footer>`;

/* ---------- Seasonal offer building blocks ---------- */
export const offerTabs = (T, label = 'Seasonal offers') => {
  const f = featured(T);
  return `<div class="tabs" role="group" aria-label="${esc(label)}">${T.offers.map(o => `<button type="button" data-offer-tab="${o.id}" aria-selected="${o.id === f.id}">${ic(seasons[o.id].icon)}${esc(o.season)}</button>`).join('')}</div>`;
};
export const countdown = T => {
  const [d, h, m] = left(featured(T));
  return `<div class="count" data-o="count"><span class="count-l" data-c="label">Ends in</span><span class="cbox"><b data-c="d">${d}</b><small>days</small></span><span class="cbox"><b data-c="h">${h}</b><small>hrs</small></span><span class="cbox"><b data-c="m">${m}</b><small>min</small></span></div>`;
};
export const perks = T => `<ul class="perks" data-o="perks">${featured(T).perks.map(p => `<li>${ic('check')}<span>${esc(p)}</span></li>`).join('')}</ul>`;
export const o = (T, k) => {
  const f = featured(T);
  const v = { season: f.season, title: f.title, text: f.text, discount: '-' + f.discount + '%', pct: f.discount, code: f.code, dates: offerDates(T, f), min: f.minNights + '+ nights', status: statusOf(T, f) }[k];
  return `<span data-o="${k}">${esc(v)}</span>`;
};
export const offerImg = (T, cls = '', alt) => { const f = featured(T); return `<img data-o="img" src="${IMG}${f.image}.jpg" alt="${esc(alt || f.title)}"${cls ? ` class="${cls}"` : ''}>`; };
export const offerCta = (T, label = 'Claim this offer', cls = 'btn') => `<a class="${cls}" data-o="cta" href="book.html?offer=${featured(T).id}">${esc(label)}${ic('arrow-right')}</a>`;

export const bookbar = (T, { title = '' } = {}) => `<form class="bookbar" id="bookbar" aria-label="Check availability">
${title ? `<p class="bb-title">${esc(title)}</p>` : ''}
<label class="bb-f"><span>Check-in</span><input type="date" id="bb-in" name="in" value="2027-01-08" required></label>
<label class="bb-f"><span>Check-out</span><input type="date" id="bb-out" name="out" value="2027-01-11" required></label>
<label class="bb-f"><span>Guests</span><select id="bb-guests" name="guests"><option value="1">1 guest</option><option value="2" selected>2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option></select></label>
<label class="bb-f"><span>Offer code</span><input id="bb-code" name="code" placeholder="Optional" autocomplete="off" spellcheck="false"></label>
<button class="btn" type="submit">Check availability${ic('arrow-right')}</button>
<p class="bb-note">Live seasonal offers apply automatically at checkout.</p>
</form>`;

export const offersSection = (T, { title = T.copy.offersTitle, sub = T.copy.offersSub, cls = '' } = {}) => `<section class="band offers ${cls}" id="offers"><div class="wrap">
<div class="sh"><h2>${esc(title)}</h2><p>${esc(sub)}</p></div>
<div class="offer-grid" data-offer-list>
${T.offers.map(of => `<article class="offer-card" data-offer-id="${of.id}" data-season="${of.id}">
<div class="oc-img">${img(of.image, of.alt)}<span class="oc-pct">-${of.discount}%</span></div>
<div class="oc-body">
<div class="oc-top"><span class="chip">${ic(seasons[of.id].icon)}${esc(of.season)}</span><span class="state" data-status-of="${of.id}">${statusOf(T, of)}</span></div>
<h3>${esc(of.title)}</h3>
<p>${esc(of.text)}</p>
<div class="oc-meta"><span>${ic('calendar')}${offerDates(T, of)}</span><span>${ic('tag')}Code <b class="code">${of.code}</b> \u00b7 ${of.minNights}+ nights</span></div>
<a class="btn btn-sm" href="book.html?offer=${of.id}">Book this offer${ic('arrow-right')}</a>
</div></article>`).join('\n')}
</div>
<p class="sample">Sample offers. Each one has its own dates, discount, code and photo in config.js, and the home page shows whichever is live today.</p>
</div></section>`;

export const roomCard = (T, r, detailed = false) => {
  const f = featured(T);
  const deal = Math.round(r.rate * (1 - f.discount / 100));
  return `<article class="room-card" data-tags="${r.tags}">
<div class="rc-img">${img(r.image, r.name + ' at ' + T.name)}<span class="rc-badge">${ic('sparkle')}<span data-o="season">${esc(f.season)}</span> deal</span></div>
<div class="rc-body">
<div class="rc-head"><h3>${esc(r.name)}</h3><div class="rc-price"><s>${fmt(T, r.rate)}</s><b data-rate="${r.rate}">${fmt(T, deal)}</b><small>per night</small></div></div>
<p>${esc(r.blurb)}</p>
<ul class="specs"><li>${ic('maximize')}${r.size} m\u00b2</li><li>${ic('bed')}${esc(r.bed)}</li><li>${ic('users')}Sleeps ${r.guests}</li></ul>
${detailed ? `<ul class="feats">${r.feats.map(x => `<li>${ic('check')}${esc(x)}</li>`).join('')}</ul>` : ''}
<p class="small" data-deal-note>with ${f.code}, ${f.minNights}+ nights</p>
<div class="rc-cta"><a class="btn btn-sm" href="book.html?room=${r.id}">Book this room</a>${detailed ? '<span class="small">Free cancellation to 48 h before</span>' : '<a class="link" href="rooms.html">See details</a>'}</div>
</div></article>`;
};

export const roomsSection = (T, { title = T.copy.roomsHomeTitle, sub = T.copy.roomsHomeSub, n = 3, cls = '' } = {}) => `<section class="band rooms-teaser ${cls}"><div class="wrap">
<div class="sh"><h2>${esc(title)}</h2><p>${esc(sub)}</p></div>
<div class="room-grid">${T.rooms.slice(0, n).map(r => roomCard(T, r)).join('\n')}</div>
</div></section>`;

export const amenitiesGrid = T => `<div class="amen-grid">${((T && T.amenities) || amenities).map(([i, l]) => `<div class="amen">${ic(i)}<span>${esc(l)}</span></div>`).join('')}</div>`;
export const amenitiesSection = (T, { title = T.copy.amenTitle, sub = T.copy.amenSub, cls = '' } = {}) => `<section class="band amenities ${cls}"><div class="wrap">
<div class="sh"><h2>${esc(title)}</h2><p>${esc(sub)}</p></div>${amenitiesGrid(T)}</div></section>`;

export const trustItems = [
  ['shield-check', 'Verified hotel', 'Licence, safety and hygiene papers on show'],
  ['lock', 'Secure checkout', 'Card payments with 3-D Secure'],
  ['calendar-check', 'Free cancellation', 'Up to 48 hours before arrival'],
  ['tag', 'Best rate here', 'Seasonal offers apply automatically'],
];
export const trustStrip = (T, cls = '') => `<ul class="trust ${cls}">${trustItems.map(([i, b, s]) => `<li>${ic(i)}<div><b>${b}</b><span>${s}</span></div></li>`).join('')}</ul>`;

const stars = n => `<span class="stars" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5].map(i => ic('star', i > n ? 'off' : '')).join('')}</span>`;
export const reviewCards = (T, n = 4) => (T.reviews || reviews).slice(0, n).map(r => `<article class="review card">${stars(r.stars)}<p>${esc(r.text)}</p><div class="who"><b>${esc(r.name)}</b><span class="vstay">${ic('badge-check')}Verified stay \u00b7 ${esc(r.when.replace('Stayed ', ''))}</span></div></article>`).join('\n');
export const scoreCard = T => `<div class="score card"><span class="small">Guest rating</span><span class="big">4.8</span>${stars(5)}<div class="bars">${ratingBars.map(([s, p]) => `<div><span>${s}</span><i><b style="width:${p}%"></b></i><span>${p}%</span></div>`).join('')}</div><span class="small">Only guests with a completed stay can review.</span></div>`;
export const reviewsSection = (T, { title = T.copy.reviewsTitle, sub = T.copy.reviewsSub, cls = '' } = {}) => `<section class="band reviews ${cls}"><div class="wrap">
<div class="sh"><h2>${esc(title)}</h2><p>${esc(sub)}</p></div>
<div class="rev-wrap">${scoreCard(T)}<div class="rev-grid">${reviewCards(T)}</div></div>
<p class="sample">Sample reviews and rating. Connect your review platform to show real ones.</p>
</div></section>`;

export const newsletter = (T, cls = '') => `<section class="band news-band ${cls}"><div class="wrap news">
<div class="sh" style="margin:0"><h2>${esc(T.copy.newsTitle)}</h2><p>${esc(T.copy.newsSub)}</p></div>
<form data-demo="signup" aria-label="Offer alerts"><label class="f" style="grid-column:1/-1"><span>Email</span><input type="email" id="news-email" name="email" placeholder="you@example.com" required autocomplete="email"></label><button class="btn" type="submit">Get offer alerts</button><p class="form-note" hidden role="status"></p></form>
</div></section>`;

/* ---------- Inner pages ---------- */
export const pageHead = (T, title, sub, aside = '') => `<section class="band phead"><div class="wrap phead-in"><div class="ph-text"><h1>${esc(title)}</h1><p>${esc(sub)}</p></div>${aside}</div></section>`;

export const offerNote = T => `<div class="onote card"><div class="row"><span class="chip">${ic('sparkle')}<span data-o="season">${esc(featured(T).season)}</span> offer</span><span class="state" data-o="status">${statusOf(T, featured(T))}</span></div><b>${o(T, 'title')}</b><span class="small">Code <b class="code" data-o="code">${featured(T).code}</b> \u00b7 ${o(T, 'min')} \u00b7 applied automatically</span>${countdown(T)}</div>`;

export const roomsPage = T => ({
  title: T.name + ' rooms',
  search: `Rooms page of the ${T.name} hotel website theme. Guests filter rooms by type and see photos, sizes, beds and seasonal deal prices, then book a room. ${T.style} visual style.`,
  body: `${pageHead(T, T.copy.roomsTitle, T.copy.roomsSub, offerNote(T))}
<section class="band rooms-all"><div class="wrap">
<div class="filters" role="group" aria-label="Filter rooms">
<button type="button" data-filter="all" aria-pressed="true">All rooms</button><button type="button" data-filter="couple" aria-pressed="false">For two</button><button type="button" data-filter="group" aria-pressed="false">Friends and family</button><button type="button" data-filter="suite" aria-pressed="false">Suites</button><button type="button" data-filter="pet" aria-pressed="false">Pet-friendly</button>
<span id="room-count" aria-live="polite">${T.rooms.length} rooms</span></div>
<div class="room-list">${T.rooms.map(r => roomCard(T, r, true)).join('\n')}</div>
</div></section>
<section class="band includes"><div class="wrap"><div class="sh"><h2>${esc(T.copy.includesTitle)}</h2><p>No hidden extras: every room comes with these.</p></div>
<div class="amen-grid">${[['wifi', 'Fast Wi-Fi'], ['tv', 'Smart TV with casting'], ['wind', 'Air conditioning'], ['coffee', 'Coffee machine'], ['bath', 'Rain shower'], ['lock', 'In-room safe'], ['leaf', 'Refill toiletries'], ['smartphone', 'Digital key']].map(([i, l]) => `<div class="amen">${ic(i)}<span>${l}</span></div>`).join('')}</div></div></section>
<section class="band cta-band"><div class="wrap cta-in"><div class="sh" style="margin:0"><h2>${esc(T.copy.ctaTitle)}</h2><p>Message us and a real person will help you pick, usually within 10 minutes.</p></div><div class="row"><a class="btn" href="book.html">Book now${ic('arrow-right')}</a><a class="btn alt" href="experiences.html#contact">${ic('message')}Ask us</a></div></div></section>`,
});

export const bookPage = T => {
  const f = featured(T);
  const r = T.rooms[0];
  const n = 3;
  const base = r.rate * n;
  const disc = r2(T, base * f.discount / 100);
  const bf = T.addons.find(a => a.id === 'breakfast');
  const add = bf.price * n;
  const tax = r2(T, (base - disc + add) * T.tax);
  const total = r2(T, base - disc + add + tax);
  return {
    title: 'Book ' + T.name,
    forms: true,
    search: `Booking page of the ${T.name} hotel website theme. Guests choose a room and dates, add extras, enter their details and pick a payment method while a live summary applies the seasonal offer. Demo checkout with a confirmation screen.`,
    body: `<section class="band book"><div class="wrap">
<div class="book-head"><h1>${esc(T.copy.bookTitle)}</h1><p class="small" style="font-size:17px">${esc(T.copy.bookSub)}</p>
<ol class="steps" aria-label="Booking steps"><li class="done">${ic('check')}Room and dates</li><li class="on" aria-current="step">Your details</li><li>Payment</li><li>Confirmed</li></ol></div>
<div class="book-grid">
<form id="book-form" class="book-form" aria-label="Booking form">
<fieldset class="card fs"><legend>Your stay</legend>
<div class="f-grid">
<label class="f wide"><span>Room</span><select id="room" name="room">${T.rooms.map(x => `<option value="${x.id}">${esc(x.name)} \u00b7 ${fmt(T, x.rate)} per night</option>`).join('')}</select></label>
<label class="f"><span>Check-in</span><input type="date" id="in" name="in" value="2027-01-08" required></label>
<label class="f"><span>Check-out</span><input type="date" id="out" name="out" value="2027-01-11" required></label>
<label class="f"><span>Guests</span><select id="guests" name="guests"><option value="1">1 guest</option><option value="2" selected>2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option></select></label>
<div class="f"><span>Offer code</span><div class="code-row"><input id="code" name="code" placeholder="Leave empty for auto-apply" autocomplete="off" spellcheck="false"><button class="btn alt btn-sm" type="button" id="apply">Apply</button></div></div>
<p id="code-msg" class="wide" role="status" data-ok="true">${esc(f.title)} applied automatically.</p>
</div></fieldset>
<fieldset class="card fs"><legend>Guest details</legend>
<div class="f-grid">
<label class="f"><span>First name</span><input id="first" name="first" autocomplete="given-name" required></label>
<label class="f"><span>Last name</span><input id="last" name="last" autocomplete="family-name" required></label>
<label class="f"><span>Email</span><input type="email" id="email" name="email" autocomplete="email" required></label>
<label class="f"><span>Phone</span><input type="tel" id="phone" name="phone" autocomplete="tel" required></label>
<label class="f"><span>Arrival time</span><select id="arrival" name="arrival"><option>Not sure yet</option><option>Before 3 pm (early check-in request)</option><option selected>3 pm to 6 pm</option><option>6 pm to 10 pm</option><option>After 10 pm</option></select></label>
<label class="f"><span>Travelling for</span><select id="purpose" name="purpose"><option>Fun</option><option>Work</option><option>A celebration</option></select></label>
<label class="f wide"><span>Special requests</span><textarea id="notes" name="notes" placeholder="Allergies, a birthday surprise, a quiet room..."></textarea></label>
</div></fieldset>
<fieldset class="card fs"><legend>Add-ons</legend>
${T.addons.map(a => `<label class="addon"><input type="checkbox" name="addon" id="ad-${a.id}" value="${a.id}" data-name="${esc(a.name)}" data-price="${a.price}" data-per="${a.per}"${a.id === 'breakfast' ? ' checked' : ''}>${ic(a.icon)}<span>${esc(a.name)}</span><small>${fmt(T, a.price)} per ${a.per}</small></label>`).join('\n')}
</fieldset>
<fieldset class="card fs"><legend>Payment</legend>
<div class="pay-opts">
<label><input type="radio" name="pay" id="pay-card" value="card" checked>${ic('credit-card')}Card</label>
<label><input type="radio" name="pay" id="pay-apple" value="apple">${ic('smartphone')}Apple Pay</label>
<label><input type="radio" name="pay" id="pay-google" value="google">${ic('smartphone')}Google Pay</label>
<label><input type="radio" name="pay" id="pay-paypal" value="paypal">${ic('globe')}PayPal</label>
<label><input type="radio" name="pay" id="pay-klarna" value="klarna">${ic('calendar')}Pay in 3</label>
<label><input type="radio" name="pay" id="pay-hotel" value="hotel">${ic('bed')}Pay at hotel</label>
</div>
<div class="f-grid" id="card-fields">
<label class="f wide"><span>Card number</span><input id="card-number" name="cardnumber" inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456"></label>
<label class="f"><span>Expiry</span><input id="card-exp" name="cardexp" autocomplete="cc-exp" placeholder="MM / YY"></label>
<label class="f"><span>Security code</span><input id="card-cvc" name="cvc" inputmode="numeric" autocomplete="cc-csc" placeholder="123"></label>
</div>
</fieldset>
<label class="terms"><input type="checkbox" id="terms" name="terms" required><span>I agree to the booking terms and the free cancellation policy (up to 48 hours before arrival).</span></label>
<button class="btn btn-lg" id="pay-btn" type="submit">Confirm and pay ${fmt(T, total)}</button>
<p class="small">${ic('lock')} Demo checkout: no payment is taken and nothing is sent to the hotel.</p>
</form>
<aside class="summary card" aria-live="polite" aria-label="Price summary">
<img id="s-img" src="${IMG}${r.image}.jpg" alt="${esc(r.name)}">
<div class="s-top"><b id="s-room">${esc(r.name)}</b><span id="s-dates">Jan 8, 2027 to Jan 11, 2027 \u00b7 3 nights</span><span id="s-guests">2 guests</span></div>
<div id="s-lines">
<div class="line"><span>${fmt(T, r.rate)} \u00d7 3 nights</span><b>${fmt(T, base)}</b></div>
<div class="line deal"><span>${esc(f.season)} offer, ${f.code} (\u2212${f.discount}%)</span><b>\u2212${fmt(T, disc)}</b></div>
<div class="line"><span>${esc(bf.name)}</span><b>+${fmt(T, add)}</b></div>
<div class="line"><span>Taxes and fees (${Math.round(T.tax * 1000) / 10}%)</span><b>${fmt(T, tax)}</b></div>
</div>
<div class="s-total"><span>Total</span><b id="s-total">${fmt(T, total)}</b></div>
<p id="s-save" class="save">You save ${fmt(T, disc)} with ${f.season.toLowerCase()} pricing</p>
<ul class="s-trust"><li>${ic('shield-check')}Verified hotel, licence ${esc(T.license)}</li><li>${ic('calendar-check')}Free cancellation to 48 h before</li><li>${ic('lock')}Secure checkout with 3-D Secure</li></ul>
</aside>
</div>
<section id="confirm" class="confirm card" hidden tabindex="-1" aria-label="Booking confirmed">
<span class="chip">${ic('party')}Booking confirmed</span>
<h2>You\u2019re booked, <span id="c-name">friend</span>.</h2>
<p>Your reference is <b class="code" id="c-id"></b>. A confirmation would go to <b id="c-email"></b> (this demo sends nothing).</p>
<dl><div><dt>Room</dt><dd id="c-room"></dd></div><div><dt>Dates</dt><dd id="c-dates"></dd></div><div><dt>Total</dt><dd id="c-total"></dd></div></dl>
<div class="row"><a class="btn" href="verify.html#check">${ic('shield-check')}Verify this booking</a><a class="btn alt" href="index.html">Back to home</a></div>
</section>
</div></section>`,
  };
};

export const verifyPage = T => ({
  title: T.name + ' verified',
  forms: true,
  search: `Trust and verification page of the ${T.name} hotel website theme. It shows the hotel's licence and safety checks, lets guests verify a booking reference, lists the official contact channels against scams and offers a demo online check-in with ID upload.`,
  body: `<section class="band vhero"><div class="wrap vh-grid">
<div class="vh-text"><h1>${esc(T.copy.verifyTitle)}</h1><p>${esc(T.copy.verifySub)}</p>
<div class="vbadge card">${ic('badge-check')}<div><b>Verified hotel</b><span>Licence ${esc(T.license)} \u00b7 last checked Dec 2026</span></div><button class="btn alt btn-sm" type="button" data-cert data-title="Tourism licence" data-detail="${esc(T.name)} \u00b7 registry no. ${esc(T.license)}" data-date="Renewed Jan 2026, valid to Jan 2028">View licence</button></div>
</div>
<div class="vscore card"><div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="track" cx="60" cy="60" r="52" fill="none" stroke-width="12"/><circle class="fill" cx="60" cy="60" r="52" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="326.7" stroke-dashoffset="0"/></svg><div><b>6/6</b><span>checks passed</span></div></div>
<ul class="checklist">${credentials.map(c => `<li>${ic('circle-check')}${esc(c.title)}</li>`).join('')}</ul></div>
</div></section>
<section class="band creds"><div class="wrap"><div class="sh"><h2>${esc(T.copy.credsTitle)}</h2><p>Each check shows when it was last done. Tap one to see the document.</p></div>
<div class="cred-grid">${credentials.map(c => { const d = c.detail.replace('{LIC}', T.license); return `<article class="cred card">${ic(c.icon)}<h3>${esc(c.title)}</h3><p>${esc(d)}</p><div class="cred-foot"><span class="pill ok-pill">${ic('check')}Verified</span><button type="button" data-cert data-title="${esc(c.title)}" data-detail="${esc(d)}" data-date="${esc(c.date)}">View \u00b7 ${esc(c.date)}</button></div></article>`; }).join('\n')}</div>
<p class="sample">Sample credentials. Replace them with your hotel\u2019s own documents and registry numbers.</p>
</div></section>
<section class="band vcheck" id="check"><div class="wrap v2">
<div class="card"><h2>Verify a booking</h2><p class="small" style="font-size:16px">Got a booking from us, or from someone claiming to be us? Check it here.</p>
<form id="verify-form" class="vform" aria-label="Verify a booking"><label class="f"><span>Booking reference</span><input id="v-id" name="ref" placeholder="${T.prefix}-XXXX" required autocomplete="off" spellcheck="false"></label><label class="f"><span>Last name</span><input id="v-last" name="lastname" required autocomplete="family-name"></label><button class="btn" type="submit">${ic('search')}Check booking</button></form>
<div id="verify-result" aria-live="polite"></div>
<p class="small">Try the demo booking: <b class="code">${T.prefix}-DEMO</b>, last name <b>Rivera</b>.</p></div>
<div class="card"><h2>Is it really us?</h2><p class="small" style="font-size:16px">These are our only official channels.</p>
<ul class="official"><li>${ic('globe')}<div><b>${esc(T.web)}</b><small>Website</small></div></li><li>${ic('phone')}<div><b>${esc(T.phone)}</b><small>Front desk, 24/7</small></div></li><li>${ic('message')}<div><b>${esc(T.whatsapp)}</b><small>WhatsApp</small></div></li><li>${ic('mail')}<div><b>${esc(T.email)}</b><small>Email</small></div></li><li>${ic('instagram')}<div><b>${esc(T.insta)}</b><small>Instagram</small></div></li></ul>
<div class="warn">${ic('alert')}<span>We never ask for payment by DM, gift cards or crypto. If anyone does, don\u2019t pay: tell us on the numbers above.</span></div></div>
</div></section>
<section class="band checkin"><div class="wrap"><div class="sh"><h2>${esc(T.copy.checkinTitle)}</h2><p>Verify your ID online, skip the desk and open your door with your phone.</p></div>
<div class="ci-grid">
<div class="ci-step card" data-step="id">${ic('id-card')}<h3>${checkinSteps[0].title}</h3><p class="small">${checkinSteps[0].text}</p><label class="drop" id="ci-id-prev">${ic('upload')}<span>Choose a photo of your ID</span><input type="file" id="ci-id" accept="image/*"></label><span class="tick">${ic('check')}Added</span></div>
<div class="ci-step card" data-step="selfie">${ic('scan-face')}<h3>${checkinSteps[1].title}</h3><p class="small">${checkinSteps[1].text}</p><label class="drop" id="ci-selfie-prev">${ic('camera')}<span>Choose a selfie</span><input type="file" id="ci-selfie" accept="image/*"></label><span class="tick">${ic('check')}Added</span></div>
<div class="ci-step card" data-step="key">${ic('key')}<h3>${checkinSteps[2].title}</h3><p class="small">${checkinSteps[2].text}</p><button class="btn" type="button" id="ci-key" disabled>Get my digital key</button><div id="ci-done" hidden aria-live="polite"></div><span class="tick">${ic('check')}Key ready</span></div>
</div>
<p class="small" style="margin-top:16px">Demo only: your photos stay in this browser and are never uploaded.</p>
</div></section>
${reviewsSection(T, { title: T.copy.vReviewsTitle, sub: 'Every review comes from a guest whose stay we can match to a booking.' })}
<dialog id="cert" aria-labelledby="cert-title"><div class="dlg"><span class="chip">${ic('badge-check')}Verified document</span><div class="cert-doc"><b id="cert-title">Licence</b><span id="cert-detail"></span><span class="small" id="cert-date"></span></div><p class="small">Sample document view. Link your real certificate PDFs here.</p><button class="btn" type="button" data-close>Close</button></div></dialog>`,
});

export const expPage = T => ({
  title: T.name + ' experiences',
  forms: true,
  search: `Experiences and contact page of the ${T.name} hotel website theme. It shows the spa, food, bar and social events, amenities and a photo gallery, then how to get there, a contact form, every contact channel and an FAQ.`,
  body: `${pageHead(T, T.copy.expTitle, T.copy.expSub)}
<section class="band exp"><div class="wrap"><div class="exp-grid">${T.exp.map(e => `<article class="exp-card">${img(e.image, e.title)}<div class="exp-body"><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p><span class="exp-meta">${ic(e.icon)}${esc(e.meta)}</span></div></article>`).join('\n')}</div></div></section>
${amenitiesSection(T, { cls: 'amen-exp' })}
<section class="band gallery-band"><div class="wrap"><div class="sh"><h2>${esc(T.copy.galleryTitle)}</h2><p>Swipe through the hotel.</p></div>
<div class="gallery"><div class="gallery-track" tabindex="0" aria-label="Photo gallery">${T.gallery.map(([n, a], i) => img(n, a, i % 3 === 1 ? 'tall' : '')).join('')}</div>
<div class="gal-btns"><button type="button" data-gal="prev" aria-label="Previous photos">${ic('chevron-left')}</button><button type="button" data-gal="next" aria-label="Next photos">${ic('chevron-right')}</button></div></div>
</div></section>
<section class="band contact" id="contact"><div class="wrap">
<div class="ct-grid">
<div class="card ct-where"><h2>Find us</h2>${img(T.heroImg, T.name + ' building')}<p><b>${esc(T.address)}</b><br>${esc(T.city)}, ${esc(T.country)}</p>
<ul class="travel">${T.travel.map(([i, a, b]) => `<li>${ic(i)}<b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ul>
<a class="btn alt btn-sm" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(T.address + ', ' + T.city)}">${ic('map-pin')}Open in Google Maps</a></div>
<form class="card ct-form" data-demo="contact" aria-label="Contact form"><h2>${esc(T.copy.contactTitle)}</h2>
<div class="f-grid"><label class="f"><span>Name</span><input id="ct-name" name="name" autocomplete="name" required></label><label class="f"><span>Email</span><input type="email" id="ct-email" name="email" autocomplete="email" required></label></div>
<fieldset class="topics"><legend>What\u2019s it about?</legend>${['Booking', 'Seasonal offer', 'Group stay', 'Events', 'Something else'].map((t, i) => `<label><input type="radio" name="topic" id="ct-topic-${i}" value="${t}"${i === 0 ? ' checked' : ''}>${t}</label>`).join('')}</fieldset>
<label class="f"><span>Message</span><textarea id="ct-msg" name="message" required placeholder="Tell us your dates and what you need"></textarea></label>
<button class="btn" type="submit">Send message${ic('arrow-right')}</button><p class="form-note" hidden role="status"></p></form>
</div>
<div class="methods">
<div class="method card">${ic('phone')}<b>Call</b><span>${esc(T.phone)}</span></div>
<div class="method card">${ic('message')}<b>WhatsApp</b><span>${esc(T.whatsapp)}</span></div>
<div class="method card">${ic('mail')}<b>Email</b><span>${esc(T.email)}</span></div>
<div class="method card">${ic('instagram')}<b>Instagram</b><span>${esc(T.insta)}</span></div>
</div>
</div></section>
<section class="band faq"><div class="wrap faq-grid"><div class="sh"><h2>${esc(T.copy.faqTitle)}</h2><p>Still stuck? Message us any time.</p></div>
<div class="faq-list">${(T.faq || faq).map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}${ic('chevron-down')}</summary><p>${esc(a)}</p></details>`).join('\n')}</div></div></section>`,
});

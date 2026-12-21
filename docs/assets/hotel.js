/* Shared behaviour for every hotel theme.
   Reads window.HOTEL from the theme's config.js. Edit config.js to change rooms, prices and seasonal offers. */
{
  const H = window.HOTEL;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked: the demo still works for this visit */ } },
  };
  const K = s => 'ht-' + H.key + '-' + s;
  const DAY = 864e5;
  const r2 = v => (H.currency === 'JPY' ? Math.round(v) : Math.round(v * 100) / 100);
  const fmt = v => new Intl.NumberFormat(H.locale, { style: 'currency', currency: H.currency, minimumFractionDigits: H.currency === 'JPY' ? 0 : (Number.isInteger(v) ? 0 : 2), maximumFractionDigits: H.currency === 'JPY' ? 0 : 2 }).format(v);
  const pd = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
  const today = () => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); };
  const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const nice = d => d.toLocaleDateString(H.locale, { month: 'short', day: 'numeric' });
  const niceY = d => d.toLocaleDateString(H.locale, { month: 'short', day: 'numeric', year: 'numeric' });
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tick = '<svg class="ic" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  /* ---------- Seasonal offers ---------- */
  const status = o => { const t = today(); return t < pd(o.start) ? 'soon' : t > pd(o.end) ? 'ended' : 'live'; };
  const featured = () => {
    const live = H.offers.filter(o => status(o) === 'live').sort((a, b) => (b.priority || 0) - (a.priority || 0) || pd(a.end) - pd(b.end));
    if (live.length) return live[0];
    const soon = H.offers.filter(o => status(o) === 'soon').sort((a, b) => pd(a.start) - pd(b.start));
    return soon[0] || H.offers[0];
  };
  const statusText = o => { const s = status(o); return s === 'live' ? 'Live now' : s === 'soon' ? 'Starts ' + nice(pd(o.start)) : 'Ended'; };
  let shown = null;
  const showOffer = o => {
    shown = o;
    $$('[data-o]').forEach(el => {
      const k = el.dataset.o;
      if (k === 'season') el.textContent = o.season;
      else if (k === 'title') el.textContent = o.title;
      else if (k === 'text') el.textContent = o.text;
      else if (k === 'discount') el.textContent = o.badge || ('-' + o.discount + '%');
      else if (k === 'pct') el.textContent = o.discount;
      else if (k === 'code') el.textContent = o.code;
      else if (k === 'dates') el.textContent = nice(pd(o.start)) + ' to ' + niceY(pd(o.end));
      else if (k === 'min') el.textContent = o.minNights + '+ nights';
      else if (k === 'status') { el.textContent = statusText(o); el.dataset.state = status(o); }
      else if (k === 'perks') el.innerHTML = o.perks.map(p => '<li>' + tick + '<span>' + esc(p) + '</span></li>').join('');
      else if (k === 'img') { el.src = H.img + o.image + '.jpg'; el.alt = o.alt || o.title; }
      else if (k === 'bg') el.style.backgroundImage = 'url("' + H.img + o.image + '.jpg")';
      else if (k === 'cta') el.href = 'book.html?offer=' + encodeURIComponent(o.id);
    });
    $$('[data-rate]').forEach(el => { el.textContent = fmt(Math.round(+el.dataset.rate * (1 - o.discount / 100))); });
    $$('[data-deal-note]').forEach(el => { el.textContent = 'with ' + o.code + ', ' + o.minNights + '+ nights'; });
    $$('[data-offer-tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.offerTab === o.id)));
    $$('[data-season]').forEach(el => { el.dataset.season = o.id; });
    countdown();
  };
  const countdown = () => {
    if (!shown) return;
    const s = status(shown);
    const target = s === 'soon' ? pd(shown.start) : add(pd(shown.end), 1);
    let ms = Math.max(0, target - new Date());
    const d = Math.floor(ms / DAY); ms -= d * DAY;
    const h = Math.floor(ms / 36e5); ms -= h * 36e5;
    const m = Math.floor(ms / 6e4);
    $$('[data-o="count"]').forEach(el => {
      const set = (c, v) => { const x = $('[data-c="' + c + '"]', el); if (x) x.textContent = String(v).padStart(2, '0'); };
      set('d', d); set('h', h); set('m', m);
      const lab = $('[data-c="label"]', el);
      if (lab) lab.textContent = s === 'soon' ? 'Starts in' : s === 'live' ? 'Ends in' : 'Ended';
    });
  };
  if (H.offers && H.offers.length) {
    showOffer(featured());
    setInterval(countdown, 30000);
    $$('[data-offer-tab]').forEach(b => b.addEventListener('click', () => {
      const o = H.offers.find(x => x.id === b.dataset.offerTab);
      if (o) showOffer(o);
    }));
    $$('[data-status-of]').forEach(el => {
      const o = H.offers.find(x => x.id === el.dataset.statusOf);
      if (o) { el.textContent = statusText(o); el.dataset.state = status(o); }
    });
    // Pin the live offer first in any offer list.
    $$('[data-offer-list]').forEach(list => {
      const f = featured();
      const card = $('[data-offer-id="' + f.id + '"]', list);
      if (card && list.firstElementChild !== card) list.prepend(card);
    });
  }

  /* ---------- Navigation ---------- */
  const menu = $('.menu');
  if (menu) menu.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    menu.setAttribute('aria-expanded', String(open));
  });

  /* ---------- Shared date defaults ---------- */
  const fixDates = (inEl, outEl) => {
    if (!inEl || !outEl) return;
    const t = today();
    inEl.min = ymd(t);
    if (!inEl.value || pd(inEl.value) < t) inEl.value = ymd(add(t, 14));
    if (!outEl.value || pd(outEl.value) <= pd(inEl.value)) outEl.value = ymd(add(pd(inEl.value), 3));
    outEl.min = ymd(add(pd(inEl.value), 1));
    inEl.addEventListener('change', () => {
      outEl.min = ymd(add(pd(inEl.value), 1));
      if (pd(outEl.value) <= pd(inEl.value)) outEl.value = ymd(add(pd(inEl.value), 3));
      outEl.dispatchEvent(new Event('change', { bubbles: true }));
    });
  };

  /* ---------- Home booking bar ---------- */
  const bar = $('#bookbar');
  if (bar) {
    fixDates($('#bb-in'), $('#bb-out'));
    bar.addEventListener('submit', e => {
      e.preventDefault();
      const stay = { in: $('#bb-in').value, out: $('#bb-out').value, guests: $('#bb-guests').value, code: ($('#bb-code') || {}).value || '' };
      store.set(K('stay'), stay);
      const q = new URLSearchParams(stay);
      location.href = 'book.html?' + q.toString();
    });
  }

  /* ---------- Rooms filter ---------- */
  const chips = $$('[data-filter]');
  if (chips.length) chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => x.setAttribute('aria-pressed', String(x === c)));
    const f = c.dataset.filter;
    let shownCount = 0;
    $$('.room-card[data-tags]').forEach(card => {
      const ok = f === 'all' || card.dataset.tags.split(' ').includes(f);
      card.hidden = !ok; if (ok) shownCount++;
    });
    const n = $('#room-count'); if (n) n.textContent = shownCount + (shownCount === 1 ? ' room' : ' rooms');
  }));

  /* ---------- Booking ---------- */
  const form = $('#book-form');
  if (form) {
    const q = new URLSearchParams(location.search);
    const saved = store.get(K('stay'), {});
    const pick = k => q.get(k) || saved[k] || '';
    if (pick('room')) $('#room').value = pick('room');
    if (pick('in')) $('#in').value = pick('in');
    if (pick('out')) $('#out').value = pick('out');
    if (pick('guests')) $('#guests').value = pick('guests');
    const viaOffer = H.offers.find(o => o.id === q.get('offer'));
    if (viaOffer) $('#code').value = viaOffer.code; else if (pick('code')) $('#code').value = pick('code');
    fixDates($('#in'), $('#out'));
    $('#in').max = ymd(add(today(), 500));

    const check = (o, din, n) => {
      if (!o) return 'That code is not valid here.';
      if (status(o) === 'ended') return 'This offer has ended.';
      if (din < pd(o.start) || din > pd(o.end)) return o.code + ' is for check-ins ' + nice(pd(o.start)) + ' to ' + nice(pd(o.end)) + '.';
      if (n < o.minNights) return o.code + ' needs ' + o.minNights + '+ nights.';
      if (o.earlyDays && (din - today()) / DAY < o.earlyDays) return o.code + ' needs booking ' + o.earlyDays + ' days ahead.';
      return '';
    };
    const compute = () => {
      const r = H.rooms.find(x => x.id === $('#room').value) || H.rooms[0];
      const din = pd($('#in').value), dout = pd($('#out').value);
      let n = Math.round((dout - din) / DAY);
      if (!(n > 0)) n = 1;
      const base = r.rate * n;
      const code = $('#code').value.trim().toUpperCase();
      let off = null, msg = '', ok = false;
      if (code) {
        const o = H.offers.find(x => x.code === code);
        const err = check(o, din, n);
        if (!err) { off = o; ok = true; msg = o.title + ': ' + o.discount + '% off applied.'; } else msg = err;
      } else {
        const best = H.offers.filter(o => !check(o, din, n)).sort((a, b) => b.discount - a.discount)[0];
        if (best) { off = best; ok = true; msg = best.title + ' applied automatically.'; }
        else msg = 'No seasonal offer matches these dates yet.';
      }
      const disc = off ? r2(base * off.discount / 100) : 0;
      const adds = $$('input[name="addon"]:checked').map(a => ({ name: a.dataset.name, v: (+a.dataset.price) * (a.dataset.per === 'night' ? n : 1) }));
      const addT = adds.reduce((s, a) => s + a.v, 0);
      const sub = base - disc + addT;
      const tax = r2(sub * H.tax);
      const total = r2(sub + tax);
      const cm = $('#code-msg');
      if (cm) { cm.textContent = msg; cm.dataset.ok = String(ok); }
      $('#s-room').textContent = r.name;
      $('#s-img').src = H.img + r.image + '.jpg';
      $('#s-img').alt = r.name;
      $('#s-dates').textContent = niceY(din) + ' to ' + niceY(dout) + ' \u00b7 ' + n + (n === 1 ? ' night' : ' nights');
      const g = +$('#guests').value;
      $('#s-guests').textContent = g + (g === 1 ? ' guest' : ' guests');
      const rows = [[fmt(r.rate) + ' \u00d7 ' + n + (n === 1 ? ' night' : ' nights'), fmt(base), '']];
      if (off) rows.push([off.season + ' offer, ' + off.code + ' (\u2212' + off.discount + '%)', '\u2212' + fmt(disc), 'deal']);
      adds.forEach(a => rows.push([a.name, '+' + fmt(a.v), '']));
      rows.push(['Taxes and fees (' + Math.round(H.tax * 1000) / 10 + '%)', fmt(tax), '']);
      $('#s-lines').innerHTML = rows.map(([a, b, c]) => '<div class="line' + (c ? ' ' + c : '') + '"><span>' + esc(a) + '</span><b>' + esc(b) + '</b></div>').join('');
      $('#s-total').textContent = fmt(total);
      $('#pay-btn').textContent = 'Confirm and pay ' + fmt(total);
      const save = $('#s-save');
      if (save) { save.hidden = !off; save.textContent = off ? 'You save ' + fmt(disc) + ' with ' + off.season.toLowerCase() + ' pricing' : ''; }
      return { r, din, dout, n, total, off, g };
    };
    form.addEventListener('input', compute);
    form.addEventListener('change', compute);
    const ap = $('#apply'); if (ap) ap.addEventListener('click', compute);
    const payRadios = $$('input[name="pay"]');
    const cardBox = $('#card-fields');
    const syncPay = () => { const v = (payRadios.find(p => p.checked) || {}).value; if (cardBox) { cardBox.hidden = v !== 'card'; $$('input', cardBox).forEach(i => { i.required = v === 'card'; }); } };
    payRadios.forEach(p => p.addEventListener('change', syncPay));
    syncPay();
    compute();
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const c = compute();
      const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let id = H.prefix + '-';
      for (let i = 0; i < 4; i++) id += A[Math.floor(Math.random() * A.length)];
      const b = { id, last: $('#last').value.trim(), first: $('#first').value.trim(), room: c.r.id, in: ymd(c.din), out: ymd(c.dout), guests: c.g, total: fmt(c.total), offer: c.off ? c.off.code : '', made: new Date().toISOString() };
      const list = store.get(K('bookings'), []);
      list.push(b); store.set(K('bookings'), list); store.set(K('last'), { id, last: b.last });
      $('#c-id').textContent = id;
      $('#c-name').textContent = b.first;
      $('#c-room').textContent = c.r.name;
      $('#c-dates').textContent = niceY(c.din) + ' to ' + niceY(c.dout);
      $('#c-total').textContent = b.total;
      $('#c-email').textContent = $('#email').value.trim();
      form.reset();
      form.hidden = true;
      const conf = $('#confirm');
      conf.hidden = false;
      conf.scrollIntoView({ behavior: 'smooth', block: 'start' });
      conf.focus();
    });
  }

  /* ---------- Verify a booking ---------- */
  const vf = $('#verify-form');
  if (vf) {
    const last = store.get(K('last'), null);
    if (last) { $('#v-id').value = last.id; $('#v-last').value = last.last; }
    vf.addEventListener('submit', e => {
      e.preventDefault();
      if (!vf.reportValidity()) return;
      const id = $('#v-id').value.trim().toUpperCase();
      const ln = $('#v-last').value.trim().toLowerCase();
      const all = store.get(K('bookings'), []).concat([H.demo]);
      const b = all.find(x => x.id.toUpperCase() === id && x.last.toLowerCase() === ln);
      const out = $('#verify-result');
      if (b) {
        const r = H.rooms.find(x => x.id === b.room) || H.rooms[0];
        out.innerHTML = '<div class="vr ok" role="status"><div class="vr-head"><b>Booking confirmed</b><span class="pill ok-pill">Verified</span></div>' +
          '<dl><div><dt>Reference</dt><dd>' + esc(b.id) + '</dd></div><div><dt>Room</dt><dd>' + esc(r.name) + '</dd></div>' +
          '<div><dt>Dates</dt><dd>' + esc(niceY(pd(b.in))) + ' to ' + esc(niceY(pd(b.out))) + '</dd></div><div><dt>Guests</dt><dd>' + esc(b.guests) + '</dd></div>' +
          '<div><dt>Total</dt><dd>' + esc(b.total) + '</dd></div></dl><p class="small">Issued by ' + esc(H.name) + ' through this website. Show this reference at check-in.</p></div>';
      } else {
        out.innerHTML = '<div class="vr no" role="status"><div class="vr-head"><b>No booking found</b><span class="pill no-pill">Not verified</span></div>' +
          '<p>Check the reference in your confirmation, or contact us through the official channels on this page before you pay anyone.</p></div>';
      }
    });
  }

  /* ---------- Digital check-in ---------- */
  const ciId = $('#ci-id'), ciSelfie = $('#ci-selfie');
  if (ciId && ciSelfie) {
    const done = { id: false, selfie: false };
    const prev = (input, key) => input.addEventListener('change', () => {
      const f = input.files && input.files[0];
      const box = $('#ci-' + key + '-prev');
      if (f && box) { box.style.backgroundImage = 'url("' + URL.createObjectURL(f) + '")'; box.classList.add('has'); }
      done[key] = !!f;
      const step = $('[data-step="' + key + '"]'); if (step) step.classList.toggle('done', !!f);
      $('#ci-key').disabled = !(done.id && done.selfie);
    });
    prev(ciId, 'id'); prev(ciSelfie, 'selfie');
    $('#ci-key').addEventListener('click', () => {
      const out = $('#ci-done');
      const code = String(Math.floor(100000 + Math.random() * 900000));
      const room = 200 + Math.floor(Math.random() * 40);
      out.innerHTML = '<div class="keycard"><span class="small">Digital key \u00b7 demo</span><b>Room ' + room + '</b><span class="code">' + code + '</span><span class="small">Valid from 3 pm on your arrival day</span></div>';
      out.hidden = false;
      const step = $('[data-step="key"]'); if (step) step.classList.add('done');
    });
  }

  /* ---------- Certificates ---------- */
  const dlg = $('#cert');
  if (dlg) {
    $$('[data-cert]').forEach(b => b.addEventListener('click', () => {
      $('#cert-title').textContent = b.dataset.title;
      $('#cert-detail').textContent = b.dataset.detail;
      $('#cert-date').textContent = b.dataset.date;
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    }));
    $$('[data-close]', dlg).forEach(b => b.addEventListener('click', () => dlg.close ? dlg.close() : dlg.removeAttribute('open')));
  }

  /* ---------- Gallery ---------- */
  $$('.gallery').forEach(g => {
    const track = $('.gallery-track', g);
    const go = dir => track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: 'smooth' });
    $$('[data-gal]', g).forEach(b => b.addEventListener('click', () => go(b.dataset.gal === 'next' ? 1 : -1)));
    track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
  });

  /* ---------- Contact and sign-up forms (demo: nothing is sent) ---------- */
  $$('form[data-demo]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const note = $('.form-note', f);
    const name = $('[name="name"]', f);
    if (note) {
      note.textContent = f.dataset.demo === 'contact'
        ? 'Thanks' + (name && name.value ? ', ' + name.value.trim().split(' ')[0] : '') + '. This demo form does not send messages yet: connect it to your inbox or booking system.'
        : 'Saved for this demo. Connect your email tool to collect real sign-ups.';
      note.hidden = false;
    }
    f.reset();
  }));
}

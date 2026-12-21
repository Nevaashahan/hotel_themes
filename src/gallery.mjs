// The collection's landing page: one band per theme with links to its five pages.
export default (themes, X) => {
  const { esc, ic, featured } = X;
  const band = T => {
    const f = featured(T);
    return `<article class="th" style="--sw:${T.swatches[0]}">
<a class="th-img" href="${T.key}/index.html" aria-label="Open the ${esc(T.style)} home page"><img src="assets/img/${T.heroImg}.jpg" alt="${esc(T.name)} hero photo" loading="lazy"><span class="th-live">${ic('sparkle')}Live offer: ${esc(f.title)}</span></a>
<div class="th-body">
<p class="th-hotel">${esc(T.name)} \u00b7 ${esc(T.city)}</p>
<h2>${esc(T.style)}</h2>
<p>${esc(T.vibe)}</p>
<div class="th-meta"><span class="sw">${T.swatches.map(c => `<i style="background:${c}" title="${c}"></i>`).join('')}</span><span>${esc(T.typeLabel)}</span></div>
<nav class="th-pages" aria-label="${esc(T.style)} pages">${X.PAGES.map(([k, l]) => `<a href="${T.key}/${k}.html">${l}</a>`).join('')}</nav>
</div></article>`;
  };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Gen Z hotel themes</title>
<meta name="claude:search" content="A collection of five hotel website themes for young travellers: neo-brutalist, dark aurora glass, Mediterranean editorial, retro motel and Y2K bento. Each theme has a home page led by the live seasonal offer, plus rooms, booking, verification and experiences pages that you can click through and try.">
${X.galleryFonts}
<style>
:root{color-scheme:light;--ink:#121212;--muted:#5a5a5a;--line:#e6e6e6}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:#fff;color:var(--ink);font:17px/1.55 'Hanken Grotesk',system-ui,sans-serif;overflow-x:clip}
img{max-width:100%;display:block}
a{color:inherit}
.wrap{width:min(1240px,100%);margin-inline:auto;padding-inline:max(5vw,16px)}
header{padding-block:clamp(40px,7vw,96px) clamp(24px,4vw,48px)}
h1{font:800 clamp(40px,6vw,84px)/1.02 'Hanken Grotesk',sans-serif;letter-spacing:-.035em;margin:0 0 18px;max-width:16ch}
header p{max-width:62ch;color:var(--muted);margin:0}
.how{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:28px}
.how div{border:1px solid var(--line);border-radius:16px;padding:16px 18px;font-size:15px}
.how b{display:block;margin-bottom:4px}
@media(max-width:760px){.how{grid-template-columns:1fr}}
.th{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:clamp(20px,4vw,56px);align-items:center;padding-block:clamp(28px,4vw,56px);border-top:1px solid var(--line)}
.th:nth-child(even) .th-img{order:2}
@media(max-width:860px){.th{grid-template-columns:1fr}.th:nth-child(even) .th-img{order:0}}
.th-img{position:relative;display:block;border-radius:22px;overflow:hidden;aspect-ratio:16/10;background:var(--sw)}
.th-img img{width:100%;height:100%;object-fit:cover;transition:transform .4s}
.th-img:hover img{transform:scale(1.03)}
.th-live{position:absolute;left:14px;bottom:14px;display:inline-flex;gap:8px;align-items:center;background:#fff;color:#111;border-radius:999px;padding:8px 14px;font-size:14px;font-weight:600;max-width:calc(100% - 28px)}
.th-live .ic{color:var(--sw)}
.th-body{display:grid;gap:14px;justify-items:start}
.th-hotel{margin:0;color:var(--muted);font-weight:600}
.th h2{font:800 clamp(32px,4vw,52px)/1.05 'Hanken Grotesk',sans-serif;letter-spacing:-.03em;margin:0}
.th-body>p:not(.th-hotel){margin:0;color:var(--muted);max-width:48ch}
.th-meta{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;font-size:14px;color:var(--muted)}
.sw{display:inline-flex}
.sw i{width:26px;height:26px;border-radius:50%;border:2px solid #fff;margin-left:-6px;box-shadow:0 0 0 1px rgba(0,0,0,.12)}
.sw i:first-child{margin-left:0}
.th-pages{display:flex;flex-wrap:wrap;gap:8px}
.th-pages a{display:inline-flex;align-items:center;min-height:44px;padding:8px 16px;border-radius:999px;border:1px solid #cfcfcf;text-decoration:none;font-weight:600;font-size:15px}
.th-pages a:first-child{background:var(--ink);color:#fff;border-color:var(--ink)}
.th-pages a:hover{border-color:var(--ink)}
.ic{width:1.1em;height:1.1em;flex:none}
footer{padding-block:40px 56px;border-top:1px solid var(--line);color:var(--muted);font-size:14px}
:focus-visible{outline:3px solid #111;outline-offset:3px}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
</head>
<body>
<header class="wrap">
<h1>Five hotel website themes</h1>
<p>Each theme is a complete five-page site: a home page led by the live seasonal offer, rooms, booking with live prices, a verification page and experiences with contact. Open any page and try it.</p>
<div class="how">
<div><b>Seasonal offers up front</b>The home hero shows whichever offer is live today, with a countdown, and switches by date on its own.</div>
<div><b>Booking that adds up</b>Pick a room and dates, and the right offer, add-ons and taxes land in the total.</div>
<div><b>Verified hotel</b>Licences and checks on show, booking reference lookup and online check-in.</div>
</div>
</header>
<main class="wrap">
${themes.map(band).join('\n')}
</main>
<footer class="wrap">Sample hotels, content and AI-generated photos. Offers, rooms and prices live in each theme\u2019s config.js.</footer>
</body>
</html>
`;
};

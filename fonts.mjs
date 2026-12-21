// Downloads each theme's Google Fonts (latin subset) so the sites work offline and import cleanly into Figma.
// Usage: node fonts.mjs   (writes docs/assets/fonts/<theme>.css and the .woff2 files)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, 'docs/assets/fonts');
fs.mkdirSync(OUT, { recursive: true });
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const get = (url, file) => execFileSync('curl', ['-sS', '-f', '-L', '-A', UA, ...(file ? ['-o', file] : []), url], { encoding: file ? undefined : 'utf8', maxBuffer: 1 << 26 });

const sets = { gallery: 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;800&display=swap' };
for (const k of ['pop', 'aura', 'terra', 'motel', 'orbit']) {
  const f = path.join(ROOT, 'src/themes', k + '.mjs');
  if (fs.existsSync(f)) sets[k] = (await import(f)).default.fonts;
}
for (const [key, url] of Object.entries(sets)) {
  const css = get(url);
  const blocks = css.split(/(?=\/\* [a-z-]+ \*\/)/).filter(b => b.startsWith('/* latin */'));
  let out = '';
  for (const b of blocks) {
    const m = b.match(/url\((https:[^)]+\.woff2)\)/);
    if (!m) continue;
    const name = m[1].split('/').slice(-3).join('-');
    const file = path.join(OUT, name);
    if (!fs.existsSync(file)) get(m[1], file);
    out += b.replace(m[1], name).replace('/* latin */\n', '');
  }
  if (!out) throw new Error(key + ': no latin woff2 faces found, try again');
  fs.writeFileSync(path.join(OUT, key + '.css'), out);
  console.log(key, blocks.length, 'faces');
}

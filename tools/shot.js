/* shot.js — screenshot animations of a day at a given step, to look at them without clicking.
 *
 *   node tools/shot.js <day> <step> <out.png> <sectionId> [sectionId ...]
 *   node tools/shot.js 1 40 C:/temp/shot.png is-prime loops
 *
 * Builds a throwaway page with only those sections' animations, opens it in headless
 * Chrome or Edge with ?vzstep=<step>, saves the PNG, deletes the throwaway page.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.join(__dirname, '..');
const args = process.argv.slice(2);
const nn = String(args[0] || '').padStart(2, '0');
const step = args[1], out = path.resolve(args[2] || 'shot.png'), ids = args.slice(3);
const pagePath = path.join(root, 'docs', 'days', 'day' + nn + '.html');
const html = fs.readFileSync(pagePath, 'utf8');

const browser = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe'
].find(p => fs.existsSync(p));
if (!browser) { console.error('No Chrome or Edge found.'); process.exit(1); }

const parts = ids.map(id => {
  const m = html.match(new RegExp('<section[^>]*\\sid="' + id + '"[\\s\\S]*?</section>'));
  if (!m) { console.error('No section #' + id); process.exit(1); }
  const viz = m[0].match(/<div class="vz"[^>]*><\/div>/g) || [];
  const code = m[0].match(/<pre class="code">[\s\S]*?<\/pre>/g) || [];
  return '<section>' + viz.join('\n') + '<div hidden>' + code.join('\n') + '</div></section>';
});

const tmp = path.join(root, 'docs', 'days', '_shot-day' + nn + '.html');
fs.writeFileSync(tmp, html.slice(0, html.indexOf('<main')) + '<main data-day="' + (+nn) + '">' + parts.join('\n') + html.slice(html.indexOf('</main>')));
const height = String(260 + 620 * Math.max(1, (parts.join('').match(/class="vz"/g) || []).length));
spawnSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1150,' + height,
  '--virtual-time-budget=4000', '--screenshot=' + out, 'file:///' + tmp.replace(/\\/g, '/') + '?vzstep=' + step], { stdio: 'ignore' });
fs.unlinkSync(tmp);
console.log(fs.existsSync(out) ? 'saved ' + out : 'screenshot failed');

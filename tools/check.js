/* check.js — the checks that must pass before a day is called done.
 *
 *   node tools/check.js 1
 *
 * 1. Compiles every code/dayNN/*.cpp with g++ -std=c++14 -Wall -Wextra (warnings fail).
 * 2. Runs every animation of the day on its default input and its extra `tests`,
 *    and compares the animation's final output with the real program's output.
 * 3. Checks the page: every animation and code block it uses exists, the code on the page
 *    is the code on disk, and in-page links and day links point at something real.
 */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.join(__dirname, '..');
const nn = String(process.argv[2] || '').padStart(2, '0');
const codeDir = path.join(root, 'code', 'day' + nn);
const pagePath = path.join(root, 'docs', 'days', 'day' + nn + '.html');
const vizPath = path.join(root, 'docs', 'days', 'day' + nn + '.viz.js');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dsa1-day' + nn + '-'));

let fails = 0;
const fail = msg => { fails++; console.log('  FAIL  ' + msg); };
const norm = s => s.replace(/\r\n/g, '\n').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');

/* ---- 1. compile */
console.log('1. Compile (g++ -std=c++14 -Wall -Wextra)');
const exe = {}, lineCount = {};
fs.readdirSync(codeDir).filter(f => f.endsWith('.cpp')).forEach(f => {
  const name = f.replace(/\.cpp$/, '');
  const out = path.join(tmp, name + '.exe');
  const r = spawnSync('g++', ['-std=c++14', '-Wall', '-Wextra', '-o', out, path.join(codeDir, f)], { encoding: 'utf8' });
  lineCount[name] = norm(fs.readFileSync(path.join(codeDir, f), 'utf8')).split('\n').length;
  if (r.status !== 0 || (r.stderr || '').trim()) fail(f + '\n' + (r.stderr || r.error));
  else { exe[name] = out; console.log('  ok    ' + f); }
});

/* ---- 2. animations against the real programs */
console.log('2. Animations vs real output');
const Viz = require(path.join(root, 'docs', 'assets', 'viz.js'));
require(vizPath);
const ids = Object.keys(Viz.specs);
ids.forEach(id => {
  const spec = Viz.specs[id];
  const name = path.basename(spec.file, '.cpp');
  if (spec.code !== name) fail(id + ': code "' + spec.code + '" does not match file ' + spec.file);
  const cases = [Viz.defaults(spec)].concat(spec.tests || []);
  let frames = 0;
  cases.forEach(inp => {
    const tag = id + ' ' + JSON.stringify(inp);
    let fr;
    try { if (spec.validate) spec.validate(inp); fr = Viz.trace(spec, inp); }
    catch (e) { fail(tag + ': threw ' + e.message); return; }
    if (!fr.length) { fail(tag + ': no frames'); return; }
    frames += fr.length;
    fr.forEach((f, i) => {
      if (!(f.line >= 1 && f.line <= lineCount[name])) fail(tag + ': frame ' + i + ' points at line ' + f.line);
      if (!f.note) fail(tag + ': frame ' + i + ' has no caption');
    });
    if (!exe[name]) { fail(tag + ': no compiled program ' + name); return; }
    const r = spawnSync(exe[name], [], { input: spec.stdin(inp), encoding: 'utf8', timeout: 10000 });
    if (r.status !== 0) { fail(tag + ': program exited with ' + r.status); return; }
    if (norm(r.stdout) !== norm(fr[fr.length - 1].out)) {
      fail(tag + ': output differs\n--- program\n' + norm(r.stdout) + '\n--- animation\n' + norm(fr[fr.length - 1].out));
    }
  });
  console.log('  ok    ' + id + '  (' + cases.length + ' inputs, ' + frames + ' frames)');
});

/* ---- 3. page */
console.log('3. Page');
const html = fs.readFileSync(pagePath, 'utf8');
const unesc = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const used = [];
html.replace(/data-viz="([^"]+)"/g, (m, id) => { used.push(id); return m; });
used.forEach(id => { if (!Viz.specs[id]) fail('page uses unknown animation ' + id); });
ids.forEach(id => { if (used.indexOf(id) < 0) fail('animation ' + id + ' is registered but not on the page'); });
const blocks = {};
html.replace(/<code class="language-cpp" id="code-([\w-]+)">([\s\S]*?)<\/code>/g, (m, name, body) => { blocks[name] = unesc(body); return m; });
Object.keys(exe).forEach(name => {
  if (!(name in blocks)) { fail('code/day' + nn + '/' + name + '.cpp is not shown on the page'); return; }
  if (norm(blocks[name]) !== norm(fs.readFileSync(path.join(codeDir, name + '.cpp'), 'utf8'))) fail('page code for ' + name + ' is stale: run node tools/sync.js ' + (+nn));
});
const idsOnPage = new Set();
html.replace(/\sid="([^"]+)"/g, (m, id) => { if (idsOnPage.has(id)) fail('duplicate id ' + id); idsOnPage.add(id); return m; });
html.replace(/href="#([^"]+)"/g, (m, id) => { if (!idsOnPage.has(id)) fail('link to missing #' + id); return m; });
html.replace(/(?:href|src)="((?!https?:|#|mailto:)[^"]+)"/g, (m, rel) => {
  const target = path.join(path.dirname(pagePath), rel.split('#')[0]);
  if (!fs.existsSync(target)) { fail('missing file ' + rel); return m; }
  const anchor = rel.split('#')[1];
  if (anchor && !new RegExp('\\sid="' + anchor + '"').test(fs.readFileSync(target, 'utf8'))) fail('link to missing anchor ' + rel);
  return m;
});
const tracked = (html.match(/<section[^>]*data-id="/g) || []).length;
console.log('  ' + used.length + ' animations, ' + Object.keys(blocks).length + ' code blocks, ' + tracked + ' trackable sections (course.js items)');

fs.rmSync(tmp, { recursive: true, force: true });
console.log(fails ? '\n' + fails + ' problem(s).' : '\nAll checks passed.');
process.exit(fails ? 1 : 0);

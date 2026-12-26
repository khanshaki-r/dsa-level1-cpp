/* check.js — the checks that must pass before a day is called done.
 *
 *   node tools/check.js 1
 *
 * 1. Compiles every code/dayNN/*.cpp with g++ -std=c++14 -Wall -Wextra (warnings fail).
 * 2. Runs every animation of the day on its default input and its extra `tests`,
 *    and compares the animation's final output with the real program's output.
 * 3. Checks the page: every animation and code block it uses exists, the code on the page
 *    is the code on disk, and in-page links and day links point at something real.
 * 4. Checks the judge data (docs/days/dayNN.tests.js, built by tools/tests.js): every problem
 *    section has a difficulty and tests, the reference program still prints exactly the
 *    expected output of every test, and every sample Input/Output written in the statement
 *    is one of the tests (so the page cannot show an output the program does not print).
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

/* ---- 4. judge data */
console.log('4. Judge tests');
const testsPath = path.join(root, 'docs', 'days', 'day' + nn + '.tests.js');
const Judge = require(path.join(root, 'docs', 'assets', 'judge.js'));
if (!fs.existsSync(testsPath)) fail('no day' + nn + '.tests.js: run node tools/tests.js ' + (+nn));
else {
  require(testsPath);
  const index = fs.readFileSync(path.join(root, 'docs', 'assets', 'problems.js'), 'utf8');
  let nTests = 0, nProblems = 0, nSamples = 0;
  const pageSamples = {};
  require('./tests.js').sections(html).forEach(x => { pageSamples[x.id] = x.samples; });
  html.replace(/<section class="problem"([^>]*)>/g, (m, attrs) => {
    const attr = k => { const a = new RegExp('\\s' + k + '="([^"]*)"').exec(attrs); return a ? a[1] : ''; };
    const id = attr('data-id');
    if (!id) return m;
    if (!/^(easy|medium|hard)$/.test(attr('data-level'))) fail(id + ': data-level must be easy, medium or hard');
    const p = Judge.problems[id];
    if (!p) { fail(id + ': no judge tests: run node tools/tests.js ' + (+nn)); return m; }
    if (index.indexOf('"id": ' + JSON.stringify(id)) < 0) fail(id + ': not in docs/assets/problems.js: run node tools/tests.js ' + (+nn));
    const name = path.basename(p.ref, '.cpp');
    const noInput = p.tests.every(t => !t.in.trim());
    if (p.tests.length < 3 && !noInput) fail(id + ': only ' + p.tests.length + ' test(s); add inputs to the animation tests or to code/day' + nn + '/' + name + '.in.txt');
    p.tests.forEach((t, i) => {
      if (!exe[name]) { fail(id + ': no compiled program ' + name); return; }
      const r = spawnSync(exe[name], [], { input: t.in, encoding: 'utf8', timeout: 10000 });
      if (r.status !== 0 || norm(r.stdout) !== norm(t.out)) fail(id + ': test ' + (i + 1) + ' is stale: run node tools/tests.js ' + (+nn));
      if (!norm(t.out)) fail(id + ': test ' + (i + 1) + ' expects empty output');
      nTests++;
    });
    if (!(pageSamples[id] || []).length) fail(id + ': the statement shows no sample Input/Output');
    (pageSamples[id] || []).forEach((sm, i) => {
      const t = p.tests.filter(x => norm(x.in) === norm(sm.in))[0];
      if (!t) fail(id + ': sample ' + (i + 1) + ' on the page is not a test: run node tools/tests.js ' + (+nn));
      else if (norm(t.out) !== norm(sm.out)) fail(id + ': sample ' + (i + 1) + ' output on the page is not what the program prints\n--- page\n' + norm(sm.out) + '\n--- program\n' + norm(t.out));
      nSamples++;
    });
    if (pageSamples[id] && pageSamples[id][0] && norm(p.tests[0].in) !== norm(pageSamples[id][0].in)) fail(id + ': tests[0] is not the first sample on the page: run node tools/tests.js ' + (+nn));
    nProblems++;
    return m;
  });
  console.log('  ' + nProblems + ' problems, ' + nTests + ' tests, reference programs pass all of them; ' + nSamples + ' page samples match');
}

fs.rmSync(tmp, { recursive: true, force: true });
console.log(fails ? '\n' + fails + ' problem(s).' : '\nAll checks passed.');
process.exit(fails ? 1 : 0);

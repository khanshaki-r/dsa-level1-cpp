/* sync.js — fills a day page from the files on disk, so code is never typed twice.
 *
 *   node tools/sync.js 1
 *
 * In docs/days/dayNN.html it rewrites:
 *   <!--code:NAME--> ... <!--/code-->        with code/dayNN/NAME.cpp
 *   <!--videos:1-16,360-365--> ... <!--/videos-->   with those rows of PLAYLIST.tsv
 */
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const nn = String(process.argv[2] || '').padStart(2, '0');
const page = path.join(root, 'docs', 'days', 'day' + nn + '.html');
if (!fs.existsSync(page)) { console.error('No page: ' + page); process.exit(1); }

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const LIST = 'PL-Jc9J83PIiFj7YSPl2ulcpwy-mwj1SSk';

const videos = fs.readFileSync(path.join(root, 'PLAYLIST.tsv'), 'utf8').split(/\r?\n/).slice(1)
  .filter(Boolean).map(l => { const p = l.split('\t'); return { pos: +p[0], id: p[1], len: p[2], title: p[3] }; });

let html = fs.readFileSync(page, 'utf8');
let nCode = 0, nVid = 0;

html = html.replace(/<!--code:([\w-]+)-->[\s\S]*?<!--\/code-->/g, (m, name) => {
  const file = path.join(root, 'code', 'day' + nn, name + '.cpp');
  const src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').replace(/\s+$/, '');
  nCode++;
  return '<!--code:' + name + '-->\n<div class="file">code/day' + nn + '/' + name + '.cpp</div>\n' +
    '<pre class="code"><code class="language-cpp" id="code-' + name + '">' + esc(src) + '</code></pre>\n<!--/code-->';
});

html = html.replace(/<!--videos:([\d,\- ]+)-->[\s\S]*?<!--\/videos-->/g, (m, spec) => {
  const want = [];
  spec.split(',').forEach(part => {
    const ab = part.trim().split('-').map(Number);
    for (let i = ab[0]; i <= (ab[1] || ab[0]); i++) want.push(i);
  });
  const seen = new Set();
  const rows = [];
  want.forEach(pos => {
    const v = videos.find(x => x.pos === pos);
    if (!v || seen.has(v.id)) return;
    seen.add(v.id);
    nVid++;
    rows.push('  <li><span class="len">' + esc(v.len) + '</span><a href="https://www.youtube.com/watch?v=' + v.id +
      '&amp;list=' + LIST + '" rel="noopener">' + esc(v.title) + '</a></li>');
  });
  return '<!--videos:' + spec + '-->\n<ul class="videos">\n' + rows.join('\n') + '\n</ul>\n<!--/videos-->';
});

fs.writeFileSync(page, html);
console.log('day' + nn + ': ' + nCode + ' code blocks, ' + nVid + ' videos synced');

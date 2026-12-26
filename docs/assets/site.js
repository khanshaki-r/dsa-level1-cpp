/* site.js — theme, table of contents, progress (localStorage), copy buttons, home page. */
(function () {
  'use strict';
  var KEY = 'dsa1.done';

  function loadDone() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function saveDone(m) { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) { /* private mode */ } }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------------------------------------------------------------- theme */
  function initTheme() {
    var btn = $('#theme');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var root = document.documentElement;
      var dark = root.getAttribute('data-theme')
        ? root.getAttribute('data-theme') === 'dark'
        : window.matchMedia('(prefers-color-scheme: dark)').matches;
      var next = dark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('dsa1.theme', next); } catch (e) { /* ignore */ }
    });
  }

  /* ---------------------------------------------------------------- day page */
  function initDay() {
    var main = $('main[data-day]');
    if (!main) return;
    var done = loadDone();
    var toc = $('#toc'), checklist = $('#checklist'), pill = $('#day-count');
    var tracked = [];

    if (toc) toc.appendChild(el('h4', null, 'Aaj ka raasta'));

    $all('section[data-title]', main).forEach(function (sec) {
      var id = sec.id, key = sec.getAttribute('data-id'), title = sec.getAttribute('data-title');
      var link = el('a', key ? '' : 'sub');
      link.href = '#' + id;
      var mark = el('span', 'mark', key ? '\u2610' : '\u00B7');
      link.appendChild(mark);
      link.appendChild(el('span', null, title));
      if (toc) toc.appendChild(link);
      if (!key) return;

      var item = el('li'), a = el('a'), m2 = el('span', 'mark', '\u2610');
      a.href = '#' + id; a.appendChild(m2); a.appendChild(el('span', null, title)); item.appendChild(a);
      if (checklist) checklist.appendChild(item);

      var btn = el('button', 'done-btn');
      btn.type = 'button';
      var head = $('.sec-head', sec);
      if (head) head.appendChild(btn);

      function paint() {
        var on = !!done[key];
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.textContent = on ? '\u2713 Ho gaya' : '\u2610 Ho gaya?';
        mark.textContent = m2.textContent = on ? '\u2713' : '\u2610';
        link.classList.toggle('done', on); a.classList.toggle('done', on);
        if (pill) pill.textContent = tracked.filter(function (k) { return done[k]; }).length + ' / ' + tracked.length + ' ho gaye';
      }
      tracked.push(key);
      btn.addEventListener('click', function () {
        done = loadDone();
        if (done[key]) delete done[key]; else done[key] = true;
        saveDone(done);
        paints.forEach(function (p) { p(); });
      });
      paints.push(paint);
    });
    paints.forEach(function (p) { p(); });
  }
  var paints = [];

  /* ---------------------------------------------------------------- code blocks */
  function initCode() {
    $all('pre.code').forEach(function (pre) {
      var code = $('code', pre);
      var b = el('button', 'copy', 'Copy');
      b.type = 'button';
      b.addEventListener('click', function () {
        var text = code.textContent;
        function ok() { b.textContent = 'Copied \u2713'; setTimeout(function () { b.textContent = 'Copy'; }, 1500); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(ok, function () { b.textContent = 'Select karke copy karo'; });
        } else {
          var r = document.createRange(); r.selectNodeContents(code);
          var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
          try { document.execCommand('copy'); ok(); } catch (e) { b.textContent = 'Select karke copy karo'; }
        }
      });
      pre.appendChild(b);
    });
    if (window.hljs) {
      $all('pre.code code, pre.snip code').forEach(function (c) {
        try { window.hljs.highlightElement(c); } catch (e) { /* plain text is fine */ }
      });
    }
  }

  /* ---------------------------------------------------------------- home */
  function initHome() {
    var host = $('#course');
    if (!host || !window.COURSE) return;
    var done = loadDone();
    var total = 0, got = 0;

    function countDone(n) {
      var p = 'd' + pad(n) + '-', c = 0;
      Object.keys(done).forEach(function (k) { if (done[k] && k.indexOf(p) === 0) c++; });
      return c;
    }

    window.COURSE.modules.forEach(function (mod) {
      var days = window.COURSE.days.filter(function (d) { return d.m === mod.n; });
      var box = el('section', 'module');
      var h2 = el('h2', null, 'Module ' + mod.n + ': ' + mod.title);
      h2.appendChild(el('small', null, 'Day ' + days[0].n + (days.length > 1 ? ' se ' + days[days.length - 1].n : '')));
      box.appendChild(h2);
      var grid = el('div', 'days');
      days.forEach(function (d) {
        var c = d.ready ? countDone(d.n) : 0;
        if (d.ready) { total += d.items; got += Math.min(c, d.items); }
        var card = el(d.ready ? 'a' : 'div', 'day' + (d.ready ? '' : ' locked'));
        if (d.ready) card.href = 'days/day' + pad(d.n) + '.html';
        var top = el('div', 'top');
        top.appendChild(el('span', 'num', 'DAY ' + pad(d.n)));
        var state = !d.ready ? ['Jald aa raha hai', ''] : c >= d.items ? ['\u2713 Poora', ' done'] : [c + ' / ' + d.items, ' ready'];
        top.appendChild(el('span', 'state' + state[1], state[0]));
        card.appendChild(top);
        card.appendChild(el('h3', null, d.title));
        card.appendChild(el('p', null, d.topics));
        grid.appendChild(card);
      });
      box.appendChild(grid);
      host.appendChild(box);
    });

    var bar = $('#bar'), nums = $('#nums'), built = window.COURSE.days.filter(function (d) { return d.ready; }).length;
    if (bar) bar.style.width = (total ? Math.round(100 * got / total) : 0) + '%';
    if (nums) {
      nums.appendChild(el('span', null, got + ' / ' + total + ' topics ho gaye'));
      nums.appendChild(el('span', null, built + ' / 45 din taiyaar hain'));
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initCode();
    initDay();
    initHome();
    if (window.Viz && window.Viz.mountAll) window.Viz.mountAll();
  });
})();

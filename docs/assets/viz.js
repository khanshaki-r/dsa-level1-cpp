/* viz.js — the shared animation engine (trace player).
 *
 * A day file registers animations:
 *
 *   Viz.register('d01-prime', {
 *     title: '...',
 *     code: 'is-prime',                 // id suffix of the page's code block (#code-is-prime)
 *     file: 'day01/is-prime.cpp',       // same code on disk (used by tools/check.js)
 *     inputs: [{ key: 'n', label: 'n', type: 'int', value: 13, min: 1, max: 500 }],
 *     stdin: function (inp) { return '1\n' + inp.n + '\n'; },   // what the C++ program reads
 *     tests: [{ n: 1 }, { n: 49 }],     // extra inputs checked against the real program
 *     run: function (inp, t) {          // runs the SAME algorithm and records frames
 *       t.vars.n = inp.n;
 *       t.snap(10, 'n padh liya.');     // (C++ line number, caption)
 *     }
 *   });
 *
 * Recorder `t`:  t.vars (object, shown as variable boxes)   t.print(text)  (program output)
 *                t.view(name, {type, ...})  t.drop(name)    t.snap(line, note)
 *
 * View types:
 *   array  { type:'array', label, data:[..], idx:false|[labels], ptrs:{name:index},
 *            cls:{index:'hl|ok|bad|dim'}, tags:{index:'text'} }
 *   grid   { type:'grid',  label, rows:[[..]], cls:{'r,c':'hl|ok|bad|dim'} }
 *   table  { type:'table', label, head:[..], rows:[[..]], hl:rowIndex }
 *   stack  { type:'stack', label, frames:[{ name:'main()', vars:{n:5}, note:'line 9 par ruka' }] }
 *          frames[0] is the bottom (main). The last frame is the one running now.
 *
 * Spec options: noOut:true hides the output panel, noVars:true hides the variables panel.
 * Debug: open a page with ?vzstep=12 to start every animation at step 12 (for screenshots).
 */
(function (root) {
  'use strict';

  var MAX_FRAMES = 3000;
  var specs = {};

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function Recorder() {
    this.vars = {};
    this.views = {};
    this.out = '';
    this.frames = [];
  }
  Recorder.prototype.print = function (s) { this.out += String(s); };
  Recorder.prototype.view = function (name, v) { this.views[name] = v; return v; };
  Recorder.prototype.drop = function (name) { delete this.views[name]; };
  Recorder.prototype.snap = function (line, note) {
    if (this.frames.length >= MAX_FRAMES) throw new Error('TOO_MANY_FRAMES');
    this.frames.push({
      line: line, note: note || '',
      vars: clone(this.vars), views: clone(this.views), out: this.out
    });
  };

  function defaults(spec) {
    var o = {};
    (spec.inputs || []).forEach(function (i) { o[i.key] = i.value; });
    return o;
  }

  function trace(spec, inp) {
    var t = new Recorder();
    spec.run(inp || defaults(spec), t);
    return t.frames;
  }

  function register(id, spec) { spec.id = id; specs[id] = spec; }

  var api = { register: register, specs: specs, trace: trace, defaults: defaults };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Viz = api;
  if (typeof document === 'undefined') return;

  /* ------------------------------------------------------------------ DOM */

  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'class') e.className = attrs[k];
        else if (k === 'text') e.textContent = attrs[k];
        else e.setAttribute(k, attrs[k]);
      });
    }
    (kids || []).forEach(function (c) {
      if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return e;
  }

  function show(v) {
    if (v === true) return 'true';
    if (v === false) return 'false';
    return String(v);
  }

  var draw = {
    array: function (v) {
      var wrap = h('div', { class: 'vz-array' });
      (v.data || []).forEach(function (val, i) {
        var c = (v.cls && v.cls[i]) || '';
        var cell = h('div', { class: 'vz-cell ' + c });
        cell.appendChild(h('div', { class: 'vz-val', text: show(val) }));
        if (v.idx !== false) {
          cell.appendChild(h('div', { class: 'vz-idx', text: String(v.idx && v.idx.length ? v.idx[i] : i) }));
        }
        if (v.tags && v.tags[i] != null) cell.appendChild(h('div', { class: 'vz-tag', text: v.tags[i] }));
        var ps = [];
        Object.keys(v.ptrs || {}).forEach(function (p) { if (v.ptrs[p] === i) ps.push(p); });
        if (ps.length) cell.appendChild(h('div', { class: 'vz-ptr', text: '\u25B2 ' + ps.join(', ') }));
        wrap.appendChild(cell);
      });
      if (!(v.data || []).length) wrap.appendChild(h('div', { class: 'vz-empty', text: '(khaali)' }));
      return wrap;
    },
    grid: function (v) {
      var wrap = h('div', { class: 'vz-grid' });
      (v.rows || []).forEach(function (row, r) {
        var line = h('div', { class: 'vz-grow' });
        row.forEach(function (val, c) {
          var k = (v.cls && v.cls[r + ',' + c]) || '';
          line.appendChild(h('div', { class: 'vz-gcell ' + k, text: val === ' ' ? '\u00B7' : show(val) }));
        });
        wrap.appendChild(line);
      });
      return wrap;
    },
    stack: function (v) {
      var wrap = h('div', { class: 'vz-stack' });
      var fr = v.frames || [];
      for (var i = fr.length - 1; i >= 0; i--) {
        var top = i === fr.length - 1;
        var box = h('div', { class: 'vz-frame' + (top ? ' on' : '') });
        box.appendChild(h('div', { class: 'vz-fname', text: (top ? '\u25B6 ' : '') + fr[i].name + (top ? '  (abhi chal raha hai)' : '') }));
        var vs = h('div', { class: 'vz-fvars' });
        Object.keys(fr[i].vars || {}).forEach(function (k) {
          vs.appendChild(h('span', { class: 'vz-fvar', text: k + ' = ' + show(fr[i].vars[k]) }));
        });
        box.appendChild(vs);
        if (fr[i].note) box.appendChild(h('div', { class: 'vz-fnote', text: fr[i].note }));
        wrap.appendChild(box);
      }
      if (!fr.length) wrap.appendChild(h('div', { class: 'vz-empty', text: '(khaali)' }));
      return wrap;
    },
    table: function (v) {
      var tb = h('table', { class: 'vz-table' });
      tb.appendChild(h('thead', null, [h('tr', null, (v.head || []).map(function (x) { return h('th', { text: x }); }))]));
      var body = h('tbody');
      (v.rows || []).forEach(function (row, r) {
        var tr = h('tr', { class: r === v.hl ? 'on' : '' });
        row.forEach(function (x) { tr.appendChild(h('td', { text: show(x) })); });
        body.appendChild(tr);
      });
      tb.appendChild(body);
      return h('div', { class: 'vz-tablewrap' }, [tb]);
    }
  };

  function parseInput(def, raw) {
    raw = String(raw).trim();
    var n, parts, i;
    if (def.type === 'int') {
      if (!/^-?\d+$/.test(raw)) throw new Error(def.label + ': poora number likho.');
      n = parseInt(raw, 10);
      if (n < def.min || n > def.max) throw new Error(def.label + ': ' + def.min + ' se ' + def.max + ' ke beech rakho.');
      return n;
    }
    if (def.type === 'ints') {
      parts = raw.split(/[\s,]+/).filter(Boolean);
      if (!parts.length || parts.length > def.maxLen) throw new Error(def.label + ': 1 se ' + def.maxLen + ' numbers do.');
      for (i = 0; i < parts.length; i++) {
        if (!/^-?\d+$/.test(parts[i])) throw new Error(def.label + ': sirf poore numbers, comma se alag.');
        parts[i] = parseInt(parts[i], 10);
        if (parts[i] < def.min || parts[i] > def.max) throw new Error(def.label + ': har number ' + def.min + ' se ' + def.max + ' ke beech rakho.');
      }
      return parts;
    }
    if (!/^\S+$/.test(raw) || raw.length > (def.maxLen || 12)) {
      throw new Error(def.label + ': bina space ka chhota word likho.');
    }
    return raw;
  }

  function codeLines(spec) {
    var src = document.getElementById('code-' + spec.code);
    var text = src ? src.textContent.replace(/\s+$/, '') : '';
    return text.split('\n');
  }

  function mount(host, spec) {
    var frames = [], idx = 0, timer = null, speed = 1;
    var lines = codeLines(spec);

    host.innerHTML = '';
    host.classList.add('vz');

    /* header + inputs */
    var form = h('form', { class: 'vz-form' });
    var fields = (spec.inputs || []).map(function (def) {
      var inp = h('input', {
        type: 'text', class: 'vz-in', value: Array.isArray(def.value) ? def.value.join(', ') : String(def.value),
        inputmode: def.type === 'text' ? 'text' : 'numeric', size: def.type === 'ints' ? 30 : 6,
        'aria-label': def.label
      });
      form.appendChild(h('label', { class: 'vz-field' }, [h('span', { text: def.label }), inp]));
      return { def: def, el: inp };
    });
    if (fields.length) form.appendChild(h('button', { type: 'submit', class: 'vz-btn', text: 'Is input par chalao' }));
    var head = h('div', { class: 'vz-head' }, [h('div', { class: 'vz-title', text: spec.title || 'Dry run' }), fields.length ? form : null]);

    /* code pane */
    var codeList = h('ol', { class: 'vz-code', tabindex: '0', 'aria-label': 'C++ code' });
    var hl = root.hljs;
    var lineEls = lines.map(function (ln) {
      var li = h('li');
      var span = h('span', { class: 'vz-ln' });
      if (hl && ln.trim()) {
        try { span.innerHTML = hl.highlight(ln, { language: 'cpp' }).value; } catch (e) { span.textContent = ln; }
      } else { span.textContent = ln || ' '; }
      li.appendChild(span);
      codeList.appendChild(li);
      return li;
    });
    var codePane = h('div', { class: 'vz-codepane' }, [codeList]);

    /* stage */
    var stage = h('div', { class: 'vz-stage' });
    var varsBox = h('div', { class: 'vz-vars' });
    var outBox = h('pre', { class: 'vz-out' });
    var right = h('div', { class: 'vz-right' }, [
      stage,
      spec.noVars ? null : h('div', { class: 'vz-block' }, [h('div', { class: 'vz-label', text: 'Variables (memory ke dabbe)' }), varsBox]),
      spec.noOut ? null : h('div', { class: 'vz-block' }, [h('div', { class: 'vz-label', text: 'Output (screen)' }), outBox])
    ]);

    var note = h('div', { class: 'vz-note', 'aria-live': 'polite' });

    /* controls */
    function btn(label, title, fn) {
      var b = h('button', { type: 'button', class: 'vz-btn', title: title, 'aria-label': title, text: label });
      b.addEventListener('click', fn);
      return b;
    }
    var bFirst = btn('\u23EE Shuru', 'Shuru se', function () { stop(); go(0); });
    var bPrev = btn('\u25C0 Peeche', 'Ek step peeche', function () { stop(); go(idx - 1); });
    var bPlay = btn('\u25B6 Chalao', 'Chalao ya roko', function () { timer ? stop() : play(); });
    var bNext = btn('Aage \u25B6', 'Ek step aage', function () { stop(); go(idx + 1); });
    bPlay.classList.add('primary');
    var scrub = h('input', { type: 'range', class: 'vz-scrub', min: '0', max: '0', value: '0', 'aria-label': 'Step chuno' });
    scrub.addEventListener('input', function () { stop(); go(parseInt(scrub.value, 10)); });
    var count = h('span', { class: 'vz-count' });
    var speedSel = h('select', { class: 'vz-speed', 'aria-label': 'Speed' });
    [['0.5', 'Dheere'], ['1', 'Normal'], ['2', 'Tez'], ['4', 'Bahut tez']].forEach(function (o) {
      var op = h('option', { value: o[0], text: o[1] });
      if (o[0] === '1') op.selected = true;
      speedSel.appendChild(op);
    });
    speedSel.addEventListener('change', function () { speed = parseFloat(speedSel.value); if (timer) { stop(); play(); } });
    var controls = h('div', { class: 'vz-controls' }, [bFirst, bPrev, bPlay, bNext, scrub, count, speedSel]);

    host.appendChild(head);
    host.appendChild(h('div', { class: 'vz-body' }, [codePane, right]));
    host.appendChild(note);
    host.appendChild(controls);

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      bPlay.textContent = '\u25B6 Chalao';
    }
    function play() {
      if (idx >= frames.length - 1) go(0);
      bPlay.textContent = '\u23F8 Roko';
      timer = setInterval(function () {
        if (idx >= frames.length - 1) { stop(); return; }
        go(idx + 1);
      }, 1300 / speed);
    }

    function go(i) {
      if (!frames.length) return;
      idx = Math.max(0, Math.min(frames.length - 1, i));
      var f = frames[idx], prev = idx > 0 ? frames[idx - 1] : null;

      lineEls.forEach(function (li, n) { li.classList.toggle('on', n + 1 === f.line); });
      var active = lineEls[f.line - 1];
      if (active) {
        var top = active.offsetTop - codeList.clientHeight / 2 + active.offsetHeight / 2;
        codeList.scrollTop = Math.max(0, top);
      }

      stage.innerHTML = '';
      Object.keys(f.views).forEach(function (name) {
        var v = f.views[name];
        if (!draw[v.type]) return;
        stage.appendChild(h('div', { class: 'vz-block' }, [
          v.label ? h('div', { class: 'vz-label', text: v.label }) : null,
          draw[v.type](v)
        ]));
      });

      Array.prototype.forEach.call(stage.querySelectorAll('.vz-tablewrap'), function (w) {
        var on = w.querySelector('tr.on');
        if (on) w.scrollTop = Math.max(0, on.offsetTop - w.clientHeight / 2);
      });

      varsBox.innerHTML = '';
      var names = Object.keys(f.vars);
      if (!names.length) varsBox.appendChild(h('div', { class: 'vz-empty', text: '(abhi koi variable nahi)' }));
      names.forEach(function (name) {
        var changed = !prev || !(name in prev.vars) || prev.vars[name] !== f.vars[name];
        varsBox.appendChild(h('div', { class: 'vz-var' + (changed ? ' chg' : '') }, [
          h('div', { class: 'vz-vname', text: name }),
          h('div', { class: 'vz-vval', text: show(f.vars[name]) }),
          changed ? h('div', { class: 'vz-vflag', text: prev && (name in prev.vars) ? 'badla' : 'naya' }) : null
        ]));
      });

      outBox.textContent = f.out;
      outBox.appendChild(h('span', { class: 'vz-cursor', text: '\u2588' }));
      outBox.scrollTop = outBox.scrollHeight;

      note.textContent = f.note;
      note.classList.remove('err');
      scrub.value = String(idx);
      count.textContent = 'Step ' + (idx + 1) + ' / ' + frames.length;
      bPrev.disabled = bFirst.disabled = idx === 0;
      bNext.disabled = idx === frames.length - 1;
    }

    function load() {
      stop();
      var inp = {};
      try {
        fields.forEach(function (f) { inp[f.def.key] = parseInput(f.def, f.el.value); });
        if (spec.validate) spec.validate(inp);
        frames = trace(spec, fields.length ? inp : undefined);
      } catch (e) {
        note.textContent = e.message === 'TOO_MANY_FRAMES' ? 'Yeh input bahut bada hai. Chhota input do.' : e.message;
        note.classList.add('err');
        return;
      }
      scrub.max = String(frames.length - 1);
      go(0);
    }

    form.addEventListener('submit', function (e) { e.preventDefault(); load(); });
    host.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'SELECT' || (e.target.tagName === 'INPUT' && e.target.type === 'text')) return;
      if (e.key === 'ArrowRight') { stop(); go(idx + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { stop(); go(idx - 1); e.preventDefault(); }
    });

    load();
    var m = /[?&]vzstep=(\d+)/.exec(root.location ? root.location.search : '');
    if (m) go(parseInt(m[1], 10));
  }

  function mountAll() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-viz]'), function (host) {
      var spec = specs[host.getAttribute('data-viz')];
      if (spec) mount(host, spec);
      else host.textContent = 'Animation nahi mila: ' + host.getAttribute('data-viz');
    });
  }

  api.mount = mount;
  api.mountAll = mountAll;
})(typeof window !== 'undefined' ? window : globalThis);

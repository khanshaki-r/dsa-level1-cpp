/* Day 3 animations: Patterns 1 to 20. Each run() executes the same loops as the C++ file and
 * records frames. Line numbers point into code/day03/pattern-NN.cpp.
 * Every printed cell is followed by a tab, exactly as the programs print.
 * Checked by: node tools/check.js 3 */
(function (Viz) {
  'use strict';

  /* ================================================================ shared helpers */

  function two(k) { return (k < 10 ? '0' : '') + k; }

  /* "1 number", "3 numbers" */
  function cnt(k, word) { return k + ' ' + word + (k === 1 ? '' : 's'); }

  /* Registers d03-pattern-NN. o: { n: default, max, odd: true|false, tests: [n, ...] } */
  function reg(num, title, o, run) {
    Viz.register('d03-pattern-' + two(num), {
      title: title,
      code: 'pattern-' + two(num), file: 'day03/pattern-' + two(num) + '.cpp',
      inputs: [{ key: 'n', label: o.odd ? 'n (odd)' : 'n', type: 'int', value: o.n, min: 1, max: o.max || 9 }],
      validate: o.odd ? function (inp) {
        if (inp.n % 2 === 0) throw new Error('Is pattern ke liye n odd rakho, jaise 1, 3, 5, 7.');
      } : undefined,
      stdin: function (inp) { return inp.n + '\n'; },
      tests: o.tests.map(function (n) { return { n: n }; }),
      run: run
    });
  }

  /* Lines 5 and 6 are the same in every file: "int n;" and "cin >> n;". */
  function readN(inp, t, why) {
    t.vars.n = '?';
    t.snap(5, 'n naam ka dabba bana.');
    t.vars.n = inp.n;
    t.snap(6, 'cin ne n = ' + inp.n + ' padha. ' + (why || ''));
    return inp.n;
  }

  /* The screen as a grid of cells. put(val) prints one cell (val, then a tab) and highlights it.
   * val '' is a blank cell: only the tab is printed. nl() prints the newline. */
  function screen(t, rows, cols) {
    var data = [], r, c, row;
    for (r = 0; r < rows; r++) {
      row = [];
      for (c = 0; c < cols; c++) row.push('');
      data.push(row);
    }
    var g = t.view('scr', { type: 'grid', label: 'Screen (har dabba = ek cell, \u00B7 = blank cell)', rows: data, cls: {} });
    var cr = 0, cc = 0;
    return {
      put: function (val) {
        g.cls = {};
        if (cr < rows && cc < cols) {
          data[cr][cc] = val === '' ? ' ' : val;
          g.cls[cr + ',' + cc] = 'hl';
        }
        cc++;
        t.print(val + '\t');
      },
      nl: function () { g.cls = {}; cr++; cc = 0; t.print('\n'); }
    };
  }

  function rowStart(t, line, i, text) {
    t.vars.i = i;
    t.snap(line, 'Row ' + i + ' shuru. ' + text);
  }

  function rowEnd(t, scr, line, i) {
    scr.nl();
    t.snap(line, 'Row ' + i + ' poori hui. "\\n" ne cursor ko agli line ke pehle cell par bhej diya.');
  }

  /* The outer loop's last, failing check, then "return 0". */
  function finish(t, outerLine, retLine, last) {
    t.vars.i = last;
    t.snap(outerLine, 'i = ' + last + ' ho gaya. Ab bahar ke loop ki condition jhooth hai, isliye loop khatam. Saari rows ban chuki hain.');
    delete t.vars.i;
    t.snap(retLine, 'Program khatam.');
  }

  /* Runs "for (int j = 1; j <= count; j++) { print one cell }": one frame per cell.
   * o: { count, name, loop: line of the for, line: line of the cout, val: '' | '*', none: caption } */
  function cells(t, scr, o) {
    var j, tail;
    if (o.count <= 0) {
      t.snap(o.loop, o.none || (o.name + ' = ' + o.count + ' hai, isliye yeh loop ek baar bhi nahi chalta. Koi special case likhna nahi pada.'));
      return;
    }
    for (j = 1; j <= o.count; j++) {
      t.vars.j = j;
      scr.put(o.val);
      tail = j < o.count
        ? ' Loop ki limit ' + o.name + ' = ' + o.count + ' hai, toh ' + (o.count - j) + ' aur baaki.'
        : ' Loop ki limit ' + o.name + ' = ' + o.count + ' poori hui.';
      t.snap(o.line, (o.val === ''
        ? 'j = ' + j + ': blank cell. Sirf tab print hua, cursor ek cell aage gaya.'
        : 'j = ' + j + ': star print hua, uske baad tab.') + tail);
    }
    delete t.vars.j;
  }

  /* The "if (i <= n / 2) { ... } else { ... }" at the end of a row.
   * S holds the counters; top and bottom are lists of [name, delta, line]. */
  function halfStep(t, i, n, ifLine, S, top, bottom) {
    var half = Math.floor(n / 2), isTop = i <= half;
    t.snap(ifLine, 'Agli row ki tayyari. Kya i <= n / 2, yaani ' + i + ' <= ' + half + '? ' + (isTop
      ? 'Haan. Hum abhi beech ki row se upar hain.'
      : 'Nahi. Beech ki row aa chuki hai, ab update ulta hoga.'));
    (isTop ? top : bottom).forEach(function (u) {
      S[u[0]] += u[1];
      t.vars[u[0]] = S[u[0]];
      t.snap(u[2], u[0] + ' ' + (u[1] > 0 ? 'badha' : 'ghata') + ' (' + (u[1] > 0 ? '+' : '\u2212') + Math.abs(u[1]) + '). Ab ' + u[0] + ' = ' + S[u[0]] + '.');
    });
  }

  /* Position patterns (7, 8, 9, 20): every row has n cells, pick(i, j, n) decides each cell.
   * pick returns { val: '*' | '', line: line of the cout that runs, note: why }. */
  function byPosition(inp, t, o) {
    var n = readN(inp, t, 'Screen ko ' + inp.n + ' \u00D7 ' + inp.n + ' ki jaali samjho. Har cell ka pata (i, j) hai.');
    var scr = screen(t, n, n), i, j, c;
    for (i = 1; i <= n; i++) {
      rowStart(t, o.outer, i, 'j ab 1 se ' + n + ' tak har cell par jayega. Har cell par ek hi sawaal: ' + o.ask);
      for (j = 1; j <= n; j++) {
        t.vars.j = j;
        c = o.pick(i, j, n);
        scr.put(c.val);
        t.snap(c.line, 'i = ' + i + ', j = ' + j + ': ' + c.note);
      }
      delete t.vars.j;
      rowEnd(t, scr, o.nl, i);
    }
    finish(t, o.outer, o.ret, n + 1);
  }

  /* ================================================================ method (uses pattern-01.cpp) */
  Viz.register('d03-method', {
    title: 'Tareeka: bahar ka loop rows, andar ka loop ek row ke cells',
    code: 'pattern-01', file: 'day03/pattern-01.cpp',
    inputs: [{ key: 'n', label: 'n', type: 'int', value: 4, min: 1, max: 6 }],
    stdin: function (inp) { return inp.n + '\n'; },
    tests: [{ n: 1 }, { n: 6 }],
    run: function (inp, t) {
      var n = readN(inp, t, 'Kul ' + inp.n + ' rows banani hain.'), i, j, rows = [];
      for (i = 1; i <= n; i++) rows.push([i, i, 0]);
      var scr = screen(t, n, n);
      var tb = t.view('plan', { type: 'table', label: 'Kaagaz wali table', head: ['Row i', 'Stars chahiye', 'Ab tak chhape'], rows: rows, hl: -1 });
      t.snap(6, 'Code se pehle table banao: row 1 mein 1 star, row 2 mein 2 ... row i mein i stars. Ab yahi table loops mein badlegi.');
      i = 1;
      t.vars.i = i;
      t.snap(8, 'Bahar ka loop shuru: i = 1. i batata hai ki hum kaunsi row par hain.');
      while (true) {
        if (!(i <= n)) {
          tb.hl = -1;
          t.snap(8, 'Bahar ki condition: ' + i + ' <= ' + n + '? Nahi. Saari rows ban gayi, loop khatam.');
          break;
        }
        tb.hl = i - 1;
        t.snap(8, 'Bahar ki condition: ' + i + ' <= ' + n + '? Haan. Row ' + i + ' banani hai. Table kehti hai: ' + i + ' star.');
        j = 1;
        while (true) {
          t.vars.j = j;
          if (!(j <= i)) {
            t.snap(9, 'Andar ki condition: j <= i, yaani ' + j + ' <= ' + i + '? Nahi. Is row ke stars poore ho gaye.');
            break;
          }
          t.snap(9, 'Andar ki condition: j <= i, yaani ' + j + ' <= ' + i + '? Haan. Ek star aur chahiye.');
          scr.put('*');
          rows[i - 1][2] = j;
          t.snap(10, 'Star print hua, uske baad tab. Cursor usi row ke agle cell par hai.');
          j++;
        }
        delete t.vars.j;
        scr.nl();
        t.snap(12, '"\\n" andar wale loop ke bahar hai, isliye poori row mein ek hi baar chalta hai. Cursor agli line par gaya. j bhi khatam, agli row mein naya j banega.');
        i++;
        t.vars.i = i;
        t.snap(8, 'i++: i ab ' + i + ' hai. Phir se bahar ki condition check hogi.');
      }
      delete t.vars.i;
      t.snap(14, 'Program khatam. Bahar ka loop ' + n + ' baar chala. Andar ka loop har row mein dobara 1 se shuru hua.');
    }
  });

  /* ================================================================ 1 and 2: triangles by formula */
  reg(1, 'Pattern 1: row i mein i stars', { n: 5, tests: [1, 2, 9] }, function (inp, t) {
    var n = readN(inp, t, 'Kul ' + inp.n + ' rows banengi.'), i, scr = screen(t, n, n);
    for (i = 1; i <= n; i++) {
      rowStart(t, 8, i, 'Is row mein ' + i + ' star chahiye, isliye andar ka loop j ko 1 se ' + i + ' tak le jayega.');
      cells(t, scr, { count: i, name: 'i', loop: 9, line: 10, val: '*' });
      rowEnd(t, scr, 12, i);
    }
    finish(t, 8, 14, n + 1);
  });

  reg(2, 'Pattern 2: row i mein n - i + 1 stars', { n: 5, tests: [1, 2, 9] }, function (inp, t) {
    var n = readN(inp, t, 'Pehli row mein ' + inp.n + ' star honge, phir har row mein ek kam.'), i, cnt, scr = screen(t, n, n);
    for (i = 1; i <= n; i++) {
      cnt = n - i + 1;
      rowStart(t, 8, i, 'Stars = n - i + 1 = ' + n + ' - ' + i + ' + 1 = ' + cnt + '.');
      cells(t, scr, { count: cnt, name: 'n - i + 1', loop: 9, line: 10, val: '*' });
      rowEnd(t, scr, 12, i);
    }
    finish(t, 8, 14, n + 1);
  });

  /* ================================================================ 3 and 4: sp and st, same file layout */
  function spStTriangle(num, title, o) {
    reg(num, title, { n: 5, tests: [1, 2, 9] }, function (inp, t) {
      var n = readN(inp, t, 'Har row ' + inp.n + ' cells ki hai: kuch blank, kuch star.'), i;
      var S = { sp: o.sp(n), st: o.st(n) }, scr = screen(t, n, n);
      t.vars.sp = S.sp;
      t.snap(8, 'sp = ' + S.sp + '. ' + o.spWhy);
      t.vars.st = S.st;
      t.snap(9, 'st = ' + S.st + '. ' + o.stWhy);
      for (i = 1; i <= n; i++) {
        rowStart(t, 10, i, 'Pehle ' + cnt(S.sp, 'blank cell') + ', phir ' + S.st + ' star. Dono ka jod ' + (S.sp + S.st) + ' = n hai.');
        cells(t, scr, { count: S.sp, name: 'sp', loop: 11, line: 12, val: '' });
        cells(t, scr, { count: S.st, name: 'st', loop: 14, line: 15, val: '*' });
        rowEnd(t, scr, 17, i);
        S.sp += o.d; t.vars.sp = S.sp;
        t.snap(18, 'Agli row ki tayyari: sp ' + (o.d < 0 ? 'ek ghata' : 'ek badha') + '. Ab sp = ' + S.sp + '.');
        S.st -= o.d; t.vars.st = S.st;
        t.snap(19, 'st ' + (o.d < 0 ? 'ek badha' : 'ek ghata') + '. Ab st = ' + S.st + '.');
      }
      finish(t, 10, 21, n + 1);
    });
  }

  spStTriangle(3, 'Pattern 3: pehle blank cells, phir stars', {
    sp: function (n) { return n - 1; }, st: function () { return 1; }, d: -1,
    spWhy: 'Pehli row mein star sabse daayein hai, usse pehle n - 1 blank cells hain.',
    stWhy: 'Pehli row mein ek hi star hai.'
  });

  spStTriangle(4, 'Pattern 4: sp badhta hai, st ghat-ta hai', {
    sp: function () { return 0; }, st: function (n) { return n; }, d: 1,
    spWhy: 'Pehli row poori bhari hai, koi blank cell nahi.',
    stWhy: 'Pehli row mein n stars hain.'
  });

  /* ================================================================ 5: diamond */
  reg(5, 'Pattern 5: diamond, update do hisson mein', { n: 5, odd: true, tests: [1, 3, 9] }, function (inp, t) {
    var n = readN(inp, t), i, S = { sp: Math.floor(n / 2), st: 1 }, scr = screen(t, n, n);
    t.vars.sp = S.sp;
    t.snap(8, 'sp = n / 2 = ' + S.sp + '. Pehli row ka akela star beech mein hai, usse pehle ' + cnt(S.sp, 'blank cell') + ' hain.');
    t.vars.st = S.st;
    t.snap(9, 'st = 1. Pehli row mein ek star.');
    for (i = 1; i <= n; i++) {
      rowStart(t, 10, i, 'Is row mein ' + cnt(S.sp, 'blank cell') + ', phir ' + S.st + ' star.');
      cells(t, scr, { count: S.sp, name: 'sp', loop: 11, line: 12, val: '' });
      cells(t, scr, { count: S.st, name: 'st', loop: 14, line: 15, val: '*' });
      rowEnd(t, scr, 17, i);
      halfStep(t, i, n, 19, S, [['sp', -1, 20], ['st', 2, 21]], [['sp', 1, 23], ['st', -2, 24]]);
    }
    finish(t, 10, 27, n + 1);
  });

  /* ================================================================ 6: stars, blanks, stars */
  reg(6, 'Pattern 6: stars, blank cells, phir stars', { n: 5, max: 7, odd: true, tests: [1, 3, 7] }, function (inp, t) {
    var n = readN(inp, t, 'Har row ' + (inp.n + 2) + ' cells ki hogi.'), i;
    var S = { st: Math.floor(n / 2) + 1, sp: 1 }, scr = screen(t, n, n + 2);
    t.vars.st = S.st;
    t.snap(8, 'st = n / 2 + 1 = ' + S.st + '. Yeh EK taraf ke stars hain. Row mein st do baar chhapega: baayein aur daayein.');
    t.vars.sp = S.sp;
    t.snap(9, 'sp = 1. Pehli row ke beech mein ek blank cell hai.');
    for (i = 1; i <= n; i++) {
      rowStart(t, 10, i, 'Is row mein ' + S.st + ' star, ' + cnt(S.sp, 'blank cell') + ', phir ' + S.st + ' star.');
      cells(t, scr, { count: S.st, name: 'st', loop: 11, line: 12, val: '*' });
      cells(t, scr, { count: S.sp, name: 'sp', loop: 14, line: 15, val: '' });
      cells(t, scr, { count: S.st, name: 'st', loop: 17, line: 18, val: '*' });
      rowEnd(t, scr, 20, i);
      halfStep(t, i, n, 22, S, [['st', -1, 23], ['sp', 2, 24]], [['st', 1, 26], ['sp', -2, 27]]);
    }
    finish(t, 10, 30, n + 1);
  });

  /* ================================================================ 7, 8, 9: diagonals */
  reg(7, 'Pattern 7: star wahan jahan i == j', { n: 5, tests: [1, 2, 9] }, function (inp, t) {
    byPosition(inp, t, {
      outer: 8, nl: 16, ret: 18, ask: 'kya i == j hai?',
      pick: function (i, j) {
        return i === j
          ? { val: '*', line: 11, note: 'row number aur column number barabar hain. i == j sach hai, isliye star.' }
          : { val: '', line: 13, note: 'i == j jhooth hai, isliye blank cell (sirf tab).' };
      }
    });
  });

  reg(8, 'Pattern 8: star wahan jahan i + j == n + 1', { n: 5, tests: [1, 2, 9] }, function (inp, t) {
    byPosition(inp, t, {
      outer: 8, nl: 16, ret: 18, ask: 'kya i + j == n + 1 hai?',
      pick: function (i, j, n) {
        return i + j === n + 1
          ? { val: '*', line: 11, note: 'i + j = ' + (i + j) + ', aur n + 1 bhi ' + (n + 1) + ' hai. Star.' }
          : { val: '', line: 13, note: 'i + j = ' + (i + j) + ', par n + 1 = ' + (n + 1) + ' hai. Blank cell.' };
      }
    });
  });

  reg(9, 'Pattern 9: dono diagonal, ek hi if mein', { n: 5, odd: true, tests: [1, 3, 9] }, function (inp, t) {
    byPosition(inp, t, {
      outer: 8, nl: 16, ret: 18, ask: 'kya i == j hai YA i + j == n + 1 hai?',
      pick: function (i, j, n) {
        var d1 = i === j, d2 = i + j === n + 1;
        if (d1 && d2) return { val: '*', line: 11, note: 'dono shartein sach hain, yeh beech ka cell hai. || ki wajah se star ek hi baar chhapta hai.' };
        if (d1) return { val: '*', line: 11, note: 'i == j sach hai (pehla diagonal). Star.' };
        if (d2) return { val: '*', line: 11, note: 'i + j = ' + (i + j) + ' = n + 1 (doosra diagonal). Star.' };
        return { val: '', line: 13, note: 'dono shartein jhooth hain. Blank cell.' };
      }
    });
  });

  /* ================================================================ 10: hollow diamond */
  reg(10, 'Pattern 10: khokhla diamond, os aur is', { n: 5, odd: true, tests: [1, 3, 9] }, function (inp, t) {
    var n = readN(inp, t), i, S = { os: Math.floor(n / 2), is: -1 }, scr = screen(t, n, n);
    t.vars.os = S.os;
    t.snap(8, 'os (outer space) = n / 2 = ' + S.os + '. Yeh pehle star se pehle ke blank cells hain.');
    t.vars.is = S.is;
    t.snap(9, 'is (inner space) = -1. Yeh do stars ke beech ke blank cells hain. -1 isliye, taaki +2 karne par agli row mein 1 aaye.');
    for (i = 1; i <= n; i++) {
      rowStart(t, 10, i, S.is > 0
        ? S.os + ' outer blank, ek star, ' + S.is + ' inner blank, phir doosra star.'
        : S.os + ' outer blank aur sirf ek star. Is row mein doosra star nahi hai.');
      cells(t, scr, { count: S.os, name: 'os', loop: 11, line: 12, val: '' });
      scr.put('*');
      t.snap(14, 'Pehla star. Yeh har row mein chhapta hai, isliye kisi if ke andar nahi hai.');
      cells(t, scr, {
        count: S.is, name: 'is', loop: 15, line: 16, val: '',
        none: 'is = ' + S.is + ' hai. j = 1 se shuru hota hai aur 1 <= ' + S.is + ' jhooth hai, isliye yeh loop ek baar bhi nahi chalta.'
      });
      if (i > 1 && i < n) {
        scr.put('*');
        t.snap(19, 'i = ' + i + ' na pehli row hai, na aakhri. Isliye doosra star bhi chhapa.');
      } else {
        t.snap(18, 'i = ' + i + ' ' + (i === 1 ? 'pehli' : 'aakhri') + ' row hai. Yahan doosra star nahi chahiye, warna nok par do star ban jaate.');
      }
      rowEnd(t, scr, 21, i);
      halfStep(t, i, n, 23, S, [['os', -1, 24], ['is', 2, 25]], [['os', 1, 27], ['is', -2, 28]]);
    }
    finish(t, 10, 31, n + 1);
  });

  /* ================================================================ 11: running counter */
  reg(11, 'Pattern 11: ek counter jo reset nahi hota', { n: 5, tests: [1, 2, 9] }, function (inp, t) {
    var n = readN(inp, t), i, j, val = 1, scr = screen(t, n, n);
    t.vars.val = val;
    t.snap(8, 'val = 1. Yeh dono loops ke bahar bana hai, isliye row badalne par bhi apni value yaad rakhega.');
    for (i = 1; i <= n; i++) {
      rowStart(t, 9, i, 'Is row mein ' + cnt(i, 'number') + '. Pehla number ' + val + ' hoga, kyunki val wahin se aage chalta hai jahan pichhli row ne chhoda tha.');
      for (j = 1; j <= i; j++) {
        t.vars.j = j;
        scr.put(val);
        t.snap(11, 'j = ' + j + ': val = ' + val + ' print hua, uske baad tab.');
        val++;
        t.vars.val = val;
        t.snap(12, 'val++. Agla number ' + val + ' tayyar hai.');
      }
      delete t.vars.j;
      rowEnd(t, scr, 14, i);
    }
    finish(t, 9, 16, n + 1);
  });

  /* ================================================================ 12: Fibonacci triangle
   * Three-digit numbers do not fit a grid cell, so the screen is drawn with the table view. */
  reg(12, 'Pattern 12: triangle mein Fibonacci', { n: 5, max: 5, tests: [1, 2, 3] }, function (inp, t) {
    var n = readN(inp, t), i, j, a = 0, b = 1, c, rows = [], head = ['Row'], row;
    for (i = 1; i <= n; i++) {
      head.push('j=' + i);
      row = [i];
      for (j = 1; j <= n; j++) row.push('');
      rows.push(row);
    }
    var tb = t.view('scr', { type: 'table', label: 'Screen (har column = ek cell, j = cell ka number)', head: head, rows: rows, hl: -1 });
    t.vars.a = a;
    t.snap(8, 'a = 0. Day 1 ki tarah: a woh number hai jo ab print hona hai.');
    t.vars.b = b;
    t.snap(9, 'b = 1. Yeh a ke baad wala number hai. Dono loops ke bahar bane hain, isliye series row badalne par tootegi nahi.');
    for (i = 1; i <= n; i++) {
      delete t.vars.c;
      rowStart(t, 10, i, 'Is row mein series ' + (i === 1 ? 'ka agla 1 number aayega.' : 'ke agle ' + i + ' numbers aayenge.'));
      for (j = 1; j <= i; j++) {
        delete t.vars.c;
        t.vars.j = j;
        rows[i - 1][j] = a;
        tb.hl = i - 1;
        t.print(a + '\t');
        t.snap(12, 'j = ' + j + ': a = ' + a + ' print hua, uske baad tab. Yeh row ' + i + ' ka cell ' + j + ' hai.');
        c = a + b; t.vars.c = c;
        t.snap(13, 'c = a + b = ' + a + ' + ' + b + ' = ' + c + '. Agla number side mein bacha liya.');
        a = b; t.vars.a = a;
        t.snap(14, 'a = b. a ek kadam aage: ab ' + a + '.');
        b = c; t.vars.b = b;
        t.snap(15, 'b = c. b bhi ek kadam aage: ab ' + b + '.');
      }
      delete t.vars.j;
      delete t.vars.c;
      t.print('\n');
      t.snap(17, 'Row ' + i + ' poori hui. "\\n" ne cursor ko agli line par bhej diya. a aur b wahin se aage chalenge.');
    }
    tb.hl = -1;
    finish(t, 10, 19, n + 1);
  });

  /* ================================================================ 13: Pascal's triangle */
  reg(13, 'Pattern 13: Pascal, row ke saath saath iCj', { n: 5, tests: [1, 2, 9] }, function (inp, t) {
    var n = readN(inp, t, 'Rows 0 se ' + (inp.n - 1) + ' tak ginenge, kyunki iCj mein i = 0 se shuru hota hai.');
    var i, j, val, next, scr = screen(t, n, n);
    for (i = 0; i < n; i++) {
      delete t.vars.val;
      t.vars.i = i;
      t.snap(8, 'Row i = ' + i + ' shuru. Is row mein ' + cnt(i + 1, 'number') + ': ' + i + 'C0 se ' + i + 'C' + i + ' tak.');
      val = 1; t.vars.val = val;
      t.snap(9, 'val = 1, kyunki ' + i + 'C0 hamesha 1 hota hai. Har row yahin se shuru hoti hai.');
      for (j = 0; j <= i; j++) {
        t.vars.j = j;
        scr.put(val);
        t.snap(11, 'j = ' + j + ': ' + i + 'C' + j + ' = ' + val + ' print hua.');
        next = Math.floor(val * (i - j) / (j + 1));
        t.vars.val = next;
        t.snap(12, j < i
          ? 'Agla number: val * (i - j) / (j + 1) = ' + val + ' * ' + (i - j) + ' / ' + (j + 1) + ' = ' + (val * (i - j)) + ' / ' + (j + 1) + ' = ' + next + '. Yeh ' + i + 'C' + (j + 1) + ' hai.'
          : 'i - j = 0 hai, toh val = 0 ban gaya. Row khatam ho chuki hai, yeh 0 kahin print nahi hoga.');
        val = next;
      }
      delete t.vars.j;
      scr.nl();
      t.snap(14, 'Row i = ' + i + ' poori hui. Cursor agli line par.');
    }
    delete t.vars.val;
    finish(t, 8, 16, n);
  });

  /* ================================================================ 14: multiplication table */
  reg(14, 'Pattern 14: n ka table', { n: 3, max: 100, tests: [1, 12, 100] }, function (inp, t) {
    var n = readN(inp, t, 'Hume ' + inp.n + ' ka table 1 se 10 tak chhapna hai.'), i, line, rows = [];
    var tb = t.view('tbl', { type: 'table', label: n + ' ka table', head: ['i', 'n * i', 'Chhapi hui line'], rows: rows, hl: -1 });
    for (i = 1; i <= 10; i++) {
      t.vars.i = i;
      t.snap(8, 'i = ' + i + '. ' + i + ' <= 10 sach hai. Dhyan do: yahan loop n tak nahi, hamesha 10 tak chalta hai.');
      line = n + ' * ' + i + ' = ' + n * i;
      t.print(line + '\n');
      rows.push([i, n * i, line]);
      tb.hl = rows.length - 1;
      t.snap(9, '"' + line + '" print hua. " * " aur " = " quotes mein hain, isliye waise hi chhape. n * i bina quotes ke hai, isliye uska hisaab hua.');
    }
    tb.hl = -1;
    finish(t, 8, 11, 11);
  });

  /* ================================================================ 15: number diamond */
  reg(15, 'Pattern 15: diamond mein numbers', { n: 5, odd: true, tests: [1, 3, 9] }, function (inp, t) {
    var n = readN(inp, t), i, j, cval, half;
    var S = { sp: Math.floor(n / 2), st: 1, val: 1 }, scr = screen(t, n, n);
    t.vars.sp = S.sp;
    t.snap(8, 'sp = n / 2 = ' + S.sp + '. Shape wahi diamond hai jo Pattern 5 mein tha.');
    t.vars.st = S.st;
    t.snap(9, 'st = 1. Ab st stars nahi, numbers ki ginti hai.');
    t.vars.val = S.val;
    t.snap(10, 'val = 1. val yaad rakhta hai ki row kis number se shuru hogi.');
    for (i = 1; i <= n; i++) {
      delete t.vars.cval;
      rowStart(t, 11, i, 'Is row mein ' + cnt(S.sp, 'blank cell') + ', phir ' + cnt(S.st, 'number') + ', ' + S.val + ' se shuru.');
      cells(t, scr, { count: S.sp, name: 'sp', loop: 12, line: 13, val: '' });
      cval = S.val; t.vars.cval = cval;
      t.snap(15, 'cval = val = ' + cval + '. Row ke andar cval badlega. val ko nahi chhedenge, warna agli row ka shuruaati number kho jayega.');
      half = Math.floor(S.st / 2);
      for (j = 1; j <= S.st; j++) {
        t.vars.j = j;
        scr.put(cval);
        t.snap(17, 'j = ' + j + ': cval = ' + cval + ' print hua.');
        if (j <= half) {
          cval++; t.vars.cval = cval;
          t.snap(19, 'j = ' + j + ' <= st / 2 = ' + half + ': abhi row ke beech tak nahi pahunche, isliye cval badha. Ab ' + cval + '.');
        } else {
          cval--; t.vars.cval = cval;
          t.snap(21, 'j = ' + j + ' > st / 2 = ' + half + ': beech ka number chhap chuka hai, isliye cval ghata. Ab ' + cval + '.');
        }
      }
      delete t.vars.j;
      delete t.vars.cval;
      rowEnd(t, scr, 24, i);
      halfStep(t, i, n, 26, S, [['sp', -1, 27], ['st', 2, 28], ['val', 1, 29]], [['sp', 1, 31], ['st', -2, 32], ['val', -1, 33]]);
    }
    finish(t, 11, 36, n + 1);
  });

  /* ================================================================ 16: numbers with a gap */
  reg(16, 'Pattern 16: 1 se i, khaali jagah, i se 1', { n: 4, max: 5, tests: [1, 2, 5] }, function (inp, t) {
    var n = readN(inp, t, 'Har row 2n - 1 = ' + (2 * inp.n - 1) + ' cells ki hai.'), i, j, val;
    var S = { st: 1, sp: 2 * n - 3 }, scr = screen(t, n, 2 * n - 1);
    t.vars.st = S.st;
    t.snap(8, 'st = 1. Yeh EK taraf ke numbers ki ginti hai. Pehli row mein dono taraf ek ek number.');
    t.vars.sp = S.sp;
    t.snap(9, 'sp = 2 * n - 3 = ' + S.sp + '. Row ke ' + (2 * n - 1) + ' cells mein se 2 number ke hain, baaki beech ke blank.');
    for (i = 1; i <= n; i++) {
      delete t.vars.val;
      rowStart(t, 10, i, 'Baayein ' + cnt(S.st, 'number') + ', beech mein ' + cnt(Math.max(S.sp, 0), 'blank cell') + ', phir daayein numbers.');
      val = 1; t.vars.val = val;
      t.snap(11, 'val = 1. Yeh loop ke andar bana hai, isliye har row phir 1 se shuru hoti hai.');
      for (j = 1; j <= S.st; j++) {
        t.vars.j = j;
        scr.put(val);
        t.snap(13, 'Baayaan hissa, j = ' + j + ': ' + val + ' print hua.');
        val++; t.vars.val = val;
        t.snap(14, 'val++. Ab val = ' + val + '.');
      }
      delete t.vars.j;
      cells(t, scr, {
        count: S.sp, name: 'sp', loop: 16, line: 17, val: '',
        none: 'sp = ' + S.sp + ' hai, isliye blank wala loop nahi chalta. Aakhri row mein beech mein koi khaali jagah nahi hai.'
      });
      if (i === n) {
        t.snap(19, 'i == n: yeh aakhri row hai. Beech ka number ' + n + ' baayein hisse mein chhap chuka hai. Use dobara nahi chhapna.');
        S.st--; t.vars.st = S.st;
        t.snap(20, 'st--: daayein hisse mein ek number kam chhapega. Ab st = ' + S.st + '.');
        val--; t.vars.val = val;
        t.snap(21, S.st > 0
          ? 'val--: taaki daayaan hissa ' + (val - 1) + ' se shuru ho, ' + val + ' se nahi.'
          : 'val--. n = 1 mein st = 0 ho gaya, toh daayaan hissa chhapega hi nahi.');
      } else {
        t.snap(19, 'i == n? Nahi, ' + i + ' aakhri row nahi hai. Kuch nahi badla.');
      }
      for (j = 1; j <= S.st; j++) {
        t.vars.j = j;
        val--; t.vars.val = val;
        t.snap(24, 'Daayaan hissa, j = ' + j + ': pehle val--. Baayaan loop val ko ek aage chhod gaya tha. Ab val = ' + val + '.');
        scr.put(val);
        t.snap(25, val + ' print hua.');
      }
      delete t.vars.j;
      rowEnd(t, scr, 27, i);
      S.st++; t.vars.st = S.st;
      t.snap(29, 'Agli row ki tayyari: st++. Ab st = ' + S.st + '.');
      S.sp -= 2; t.vars.sp = S.sp;
      t.snap(30, 'sp do ghata, kyunki dono taraf ek ek number badha. Ab sp = ' + S.sp + '.');
    }
    delete t.vars.val;
    finish(t, 10, 32, n + 1);
  });

  /* ================================================================ 17: arrow */
  reg(17, 'Pattern 17: teer, beech ki row mein space ki jagah star', { n: 5, odd: true, tests: [1, 3, 9] }, function (inp, t) {
    var n = readN(inp, t), i, j, mid, half = Math.floor(n / 2);
    var S = { sp: half, st: 1 }, scr = screen(t, n, n);
    t.vars.sp = S.sp;
    t.snap(8, 'sp = n / 2 = ' + S.sp + '. Yeh poore pattern mein nahi badlega: har row ke pehle ' + S.sp + ' cells teer ki dandi ki jagah hain.');
    t.vars.st = S.st;
    t.snap(9, 'st = 1. Teer ka sir: 1 star se shuru.');
    for (i = 1; i <= n; i++) {
      mid = i === half + 1;
      rowStart(t, 10, i, mid
        ? 'Yeh beech ki row hai (i = n / 2 + 1). Yahan pehle ' + S.sp + ' cells bhi star honge.'
        : 'Pehle ' + cnt(S.sp, 'blank cell') + ', phir ' + S.st + ' star.');
      if (S.sp <= 0) t.snap(11, 'sp = 0 hai, isliye yeh loop nahi chalta.');
      for (j = 1; j <= S.sp; j++) {
        t.vars.j = j;
        if (mid) {
          scr.put('*');
          t.snap(13, 'j = ' + j + ': i == n / 2 + 1 sach hai. Space ki jagah star chhapa. Yeh teer ki dandi hai.');
        } else {
          scr.put('');
          t.snap(15, 'j = ' + j + ': i == n / 2 + 1 jhooth hai. Blank cell.');
        }
      }
      delete t.vars.j;
      cells(t, scr, { count: S.st, name: 'st', loop: 18, line: 19, val: '*' });
      rowEnd(t, scr, 21, i);
      halfStep(t, i, n, 23, S, [['st', 1, 24]], [['st', -1, 26]]);
    }
    finish(t, 10, 29, n + 1);
  });

  /* ================================================================ 18: hollow top, filled bottom */
  reg(18, 'Pattern 18: upar khokhla, neeche bhara', { n: 7, odd: true, tests: [1, 3, 5, 9] }, function (inp, t) {
    var n = readN(inp, t), i, j, half = Math.floor(n / 2);
    var S = { sp: 0, st: n }, scr = screen(t, n, n);
    t.vars.sp = S.sp;
    t.snap(8, 'sp = 0. Pehli row kinaare se shuru hoti hai.');
    t.vars.st = S.st;
    t.snap(9, 'st = n = ' + S.st + '. Dhyan do: khokhli rows mein st "stars" nahi, "row ki chaudai" hai. Uske andar kaun sa cell star hai, yeh if tay karega.');
    for (i = 1; i <= n; i++) {
      rowStart(t, 10, i, cnt(S.sp, 'blank cell') + ', phir ' + cnt(S.st, 'cell') + ' ki chaudai. ' + (i > 1 && i <= half
        ? 'Yeh row khokhli hai: sirf dono kinaare star.'
        : 'Yeh row poori bhari hai.'));
      cells(t, scr, { count: S.sp, name: 'sp', loop: 11, line: 12, val: '' });
      for (j = 1; j <= S.st; j++) {
        t.vars.j = j;
        if (i > 1 && i <= half && j > 1 && j < S.st) {
          scr.put('');
          t.snap(16, 'j = ' + j + ': row upar ke hisse mein hai (1 < i <= n / 2) aur cell kinaare par nahi hai (1 < j < st). Blank cell.');
        } else {
          scr.put('*');
          t.snap(18, 'j = ' + j + ': ' + (i === 1 ? 'pehli row poori bhari hoti hai.'
            : i > half ? 'i > n / 2, yaani neeche ka bhara hua hissa.'
              : 'j row ka kinaara hai (j = 1 ya j = st).') + ' Star.');
        }
      }
      delete t.vars.j;
      rowEnd(t, scr, 21, i);
      halfStep(t, i, n, 23, S, [['sp', 1, 24], ['st', -2, 25]], [['sp', -1, 27], ['st', 2, 28]]);
    }
    finish(t, 10, 31, n + 1);
  });

  /* ================================================================ 19: five row bands */
  reg(19, 'Pattern 19: row ke hisaab se niyam', { n: 7, odd: true, tests: [1, 3, 5, 9] }, function (inp, t) {
    var n = readN(inp, t), i, j, star, line, why, mid = Math.floor(n / 2) + 1, scr = screen(t, n, n);
    t.vars.mid = mid;
    t.snap(8, 'mid = n / 2 + 1 = ' + mid + '. Beech ki row aur beech ka column, dono ka number yahi hai.');
    for (i = 1; i <= n; i++) {
      delete t.vars.star;
      rowStart(t, 9, i, i === 1 ? 'Pehli row ka niyam: j <= mid ya j == n.'
        : i < mid ? 'Upar ka hissa (1 < i < mid). Niyam: j == mid ya j == n.'
          : i === mid ? 'Beech ki row. Niyam: har cell star.'
            : i < n ? 'Neeche ka hissa (mid < i < n). Niyam: j == 1 ya j == mid.'
              : 'Aakhri row ka niyam: j == 1 ya j >= mid.');
      for (j = 1; j <= n; j++) {
        t.vars.j = j;
        if (i === 1) { star = j <= mid || j === n; line = 13; why = 'j <= ' + mid + ' ya j == ' + n; }
        else if (i < mid) { star = j === mid || j === n; line = 15; why = 'j == ' + mid + ' ya j == ' + n; }
        else if (i === mid) { star = true; line = 17; why = 'beech ki row mein sab star'; }
        else if (i < n) { star = j === 1 || j === mid; line = 19; why = 'j == 1 ya j == ' + mid; }
        else { star = j === 1 || j >= mid; line = 21; why = 'j == 1 ya j >= ' + mid; }
        t.vars.star = star;
        t.snap(line, 'i = ' + i + ', j = ' + j + ': niyam "' + why + '" ' + (star ? 'sach' : 'jhooth') + ' hai. star = ' + star + '.');
        if (star) {
          scr.put('*');
          t.snap(25, 'star true hai, isliye star print hua.');
        } else {
          scr.put('');
          t.snap(27, 'star false hai, isliye blank cell.');
        }
      }
      delete t.vars.j;
      delete t.vars.star;
      rowEnd(t, scr, 30, i);
    }
    finish(t, 9, 32, n + 1);
  });

  /* ================================================================ 20: W */
  reg(20, 'Pattern 20: W, do deewarein aur neeche ke diagonal', { n: 5, odd: true, tests: [1, 3, 7, 9] }, function (inp, t) {
    byPosition(inp, t, {
      outer: 8, nl: 18, ret: 20, ask: 'kya yeh deewar hai, ya neeche ke hisse ka diagonal?',
      pick: function (i, j, n) {
        var half = Math.floor(n / 2);
        if (j === 1 || j === n) return { val: '*', line: 11, note: 'j ' + (j === 1 ? '== 1' : '== n') + ', yaani ' + (j === 1 ? 'baayin' : 'daayin') + ' deewar. Star.' };
        if (i > half && (i === j || i + j === n + 1)) {
          return { val: '*', line: 13, note: 'i > n / 2 (' + i + ' > ' + half + ') aur ' + (i === j ? 'i == j' : 'i + j == n + 1') + '. Neeche ke hisse ka diagonal. Star.' };
        }
        return {
          val: '', line: 15, note: i > half
            ? 'deewar nahi, aur kisi diagonal par bhi nahi. Blank cell.'
            : 'deewar nahi hai. i > n / 2 jhooth hai (' + i + ' > ' + half + ' nahi), isliye diagonal dekha hi nahi jaata. Blank cell.'
        };
      }
    });
  });
})(typeof window !== 'undefined' ? window.Viz : globalThis.Viz);

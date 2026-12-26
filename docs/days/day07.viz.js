/* Day 7 animations. Each run() executes the same steps as the C++ file and records frames.
 * Line numbers point into code/day07/<file>.cpp. Checked by: node tools/check.js 7
 *
 * The grid view has no index labels, so every matrix is drawn with one extra header row
 * (c0, c1, ...) and one extra header column (r0, r1, ...), both dimmed. K(i, j) gives the
 * cls key of matrix cell (i, j) inside that bigger grid. */
(function (Viz) {
  'use strict';

  /* ---------------------------------------------------------------- helpers */
  function toMatrix(n, m, vals) {
    var a = [], i;
    for (i = 0; i < n; i++) a.push(vals.slice(i * m, (i + 1) * m));
    return a;
  }
  function needCount(inp, n, m) {
    if (inp.vals.length !== n * m) {
      throw new Error(n + ' x ' + m + ' matrix ke liye ' + (n * m) + ' numbers chahiye. Tumne ' + inp.vals.length + ' diye hain.');
    }
  }
  function matStdin(a) {
    return a.map(function (row) { return row.join(' '); }).join('\n') + '\n';
  }
  function K(i, j) { return (i + 1) + ',' + (j + 1); }
  function gridRows(a) {
    var rows = [], head = [''], i, j;
    for (j = 0; j < a[0].length; j++) head.push('c' + j);
    rows.push(head);
    for (i = 0; i < a.length; i++) rows.push(['r' + i].concat(a[i]));
    return rows;
  }
  function baseCls(n, m) {
    var cls = {}, i, j;
    for (j = 0; j <= m; j++) cls['0,' + j] = 'dim';
    for (i = 1; i <= n; i++) cls[i + ',0'] = 'dim';
    return cls;
  }
  function newGrid(t, label, a) {
    return t.view('grid', { type: 'grid', label: label, rows: gridRows(a), cls: baseCls(a.length, a[0].length) });
  }
  var MAT = { min: 0, max: 99 };

  /* ---------------------------------------------------------------- shells (lesson) */
  Viz.register('d07-shells', {
    title: 'Chaar boundary variables: box (shell) andar ki taraf sikudta hai',
    code: 'shells', file: 'day07/shells.cpp',
    inputs: [
      { key: 'n', label: 'rows n', type: 'int', value: 5, min: 1, max: 5 },
      { key: 'm', label: 'cols m', type: 'int', value: 6, min: 1, max: 6 }
    ],
    stdin: function (inp) { return inp.n + ' ' + inp.m + '\n'; },
    tests: [{ n: 1, m: 1 }, { n: 1, m: 6 }, { n: 5, m: 1 }, { n: 4, m: 4 }, { n: 2, m: 5 }, { n: 5, m: 3 }],
    run: function (inp, t) {
      var n = inp.n, m = inp.m, i, j, blank = [], row;
      for (i = 0; i < n; i++) { row = []; for (j = 0; j < m; j++) row.push(''); blank.push(row); }
      function ring(minr, minc, maxr, maxc, fn) {
        var a, b;
        for (a = minr; a <= maxr; a++) {
          for (b = minc; b <= maxc; b++) {
            if (a === minr || a === maxr || b === minc || b === maxc) fn(a, b);
          }
        }
      }
      t.vars.n = '?'; t.vars.m = '?';
      t.snap(5, 'n (rows) aur m (columns) ke liye do dabbe bane.');
      t.vars.n = n; t.vars.m = m;
      var g = newGrid(t, 'Grid: r = row index, c = column index. Dabbe ke andar shell ka number aayega.', blank);
      t.snap(6, 'n = ' + n + ', m = ' + m + ' padhe. Yeh ' + n + ' rows aur ' + m + ' columns ki grid hai. Rows 0 se ' + (n - 1) + ' tak hain, columns 0 se ' + (m - 1) + ' tak.');
      var minr = 0, minc = 0, maxr = n - 1, maxc = m - 1, shell = 1, rows, cols;
      t.vars.minr = minr; t.vars.minc = minc;
      t.snap(8, 'minr = 0, minc = 0. Yeh box ka upar-baayan kona hai: sabse upar wali row aur sabse baayan column.');
      t.vars.maxr = maxr; t.vars.maxc = maxc;
      t.snap(9, 'maxr = n - 1 = ' + maxr + ', maxc = m - 1 = ' + maxc + '. Yeh box ka neeche-daayan kona hai. Chaar numbers se poora rectangle tay ho gaya.');
      t.vars.shell = shell;
      t.snap(10, 'shell = 1. Sabse bahar wali parat ko shell 1 kehte hain.');
      while (true) {
        if (!(minr <= maxr && minc <= maxc)) {
          t.snap(12, 'Check: minr (' + minr + ') <= maxr (' + maxr + ') ' + (minr <= maxr ? 'sach' : 'jhooth') + ', minc (' + minc + ') <= maxc (' + maxc + ') ' + (minc <= maxc ? 'sach' : 'jhooth') + '. Deewarein ek doosre ko paar kar gayi, matlab box mein ab koi cell nahi bacha. Loop khatam.');
          break;
        }
        ring(minr, minc, maxr, maxc, function (a, b) { g.rows[a + 1][b + 1] = shell; g.cls[K(a, b)] = 'hl'; });
        t.snap(12, 'Check: minr (' + minr + ') <= maxr (' + maxr + ') aur minc (' + minc + ') <= maxc (' + maxc + '). Dono sach, toh box abhi bacha hai. Mote border wale dabbe is box ki chaar deewarein hain: yahi shell ' + shell + ' hai.');
        rows = maxr - minr + 1; cols = maxc - minc + 1;
        t.vars.rows = rows; t.vars.cols = cols;
        t.snap(14, 'Is box mein rows = maxr - minr + 1 = ' + rows + ' aur cols = maxc - minc + 1 = ' + cols + '. "+ 1" isliye, kyunki dono kinaare shaamil hain.'
          + (rows === 1 || cols === 1 ? ' Dhyan do: yeh shell sirf ek seedhi line hai, poora chhalla nahi.' : ''));
        t.print('shell ' + shell + ': rows ' + minr + ' to ' + maxr + ', cols ' + minc + ' to ' + maxc + ' (' + rows + ' x ' + cols + ')\n');
        t.snap(15, 'Shell ' + shell + ' ki boundaries print hui.');
        ring(minr, minc, maxr, maxc, function (a, b) { g.cls[K(a, b)] = 'ok'; });
        minr++; t.vars.minr = minr;
        t.snap(19, 'minr++: upar wali deewar ek row neeche aa gayi. minr ab ' + minr + ' hai.');
        minc++; t.vars.minc = minc;
        t.snap(20, 'minc++: baayi deewar ek column daayein aa gayi. minc ab ' + minc + ' hai.');
        maxr--; t.vars.maxr = maxr;
        t.snap(21, 'maxr--: neeche wali deewar ek row upar aa gayi. maxr ab ' + maxr + ' hai.');
        maxc--; t.vars.maxc = maxc;
        t.snap(22, 'maxc--: daayi deewar ek column baayein aa gayi. maxc ab ' + maxc + ' hai. Box chaaron taraf se ek kadam sikud gaya.');
        shell++; t.vars.shell = shell;
        delete t.vars.rows; delete t.vars.cols;
        t.snap(23, 'shell++. Ab andar wale box ki baari, agar woh bacha hai.');
      }
      t.snap(25, 'Program khatam. ' + n + ' x ' + m + ' grid mein ' + (shell - 1) + ' shell nikle. Har cell par us shell ka number likha hai jisme woh aata hai.');
    }
  });

  /* ---------------------------------------------------------------- spiral traversal */
  Viz.register('d07-spiral', {
    title: 'Spiral Traversal: chaar deewarein, phir box andar',
    code: 'spiral-traversal', file: 'day07/spiral-traversal.cpp',
    inputs: [
      { key: 'n', label: 'rows n', type: 'int', value: 3, min: 1, max: 5 },
      { key: 'm', label: 'cols m', type: 'int', value: 5, min: 1, max: 6 },
      { key: 'vals', label: 'matrix (row by row)', type: 'ints', value: [11, 12, 13, 14, 15, 21, 22, 23, 24, 25, 31, 32, 33, 34, 35], min: MAT.min, max: MAT.max, maxLen: 30 }
    ],
    validate: function (inp) { needCount(inp, inp.n, inp.m); },
    stdin: function (inp) { return inp.n + ' ' + inp.m + '\n' + matStdin(toMatrix(inp.n, inp.m, inp.vals)); },
    tests: [
      { n: 1, m: 1, vals: [7] },
      { n: 1, m: 4, vals: [1, 2, 3, 4] },
      { n: 4, m: 1, vals: [1, 2, 3, 4] },
      { n: 2, m: 2, vals: [1, 2, 3, 4] },
      { n: 3, m: 3, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
      { n: 4, m: 3, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
      { n: 4, m: 4, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16] },
      { n: 2, m: 5, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
      { n: 5, m: 6, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30] }
    ],
    run: function (inp, t) {
      var n = inp.n, m = inp.m, arr = toMatrix(n, m, inp.vals);
      var minr, minc, maxr, maxc, total, cnt, shell = 0, g;

      t.vars.n = '?'; t.vars.m = '?';
      t.snap(45, 'main(): n aur m ke dabbe bane.');
      t.vars.n = n; t.vars.m = m;
      t.snap(46, 'n = ' + n + ' rows aur m = ' + m + ' columns padhe.');
      g = newGrid(t, 'arr (r = row, c = column). Mota border = abhi wali deewar, hara = print ho chuka', arr);
      t.snap(50, 'Do loops ne ' + n + ' x ' + m + ' = ' + (n * m) + ' numbers padh kar arr mein bhar diye.');
      t.snap(54, 'spiralDisplay(arr) call hua. arr reference se gaya hai, isliye matrix ki copy nahi bani.');
      minr = 0; minc = 0; t.vars.minr = 0; t.vars.minc = 0;
      t.snap(8, 'minr = 0, minc = 0: box ka upar-baayan kona.');
      maxr = n - 1; maxc = m - 1; t.vars.maxr = maxr; t.vars.maxc = maxc;
      t.snap(9, 'maxr = ' + maxr + ', maxc = ' + maxc + ': box ka neeche-daayan kona. Abhi box poori matrix hai.');
      total = n * m; t.vars.total = total;
      t.snap(10, 'total = n * m = ' + total + '. Itne hi elements print karne hain, na ek kam na ek zyada.');
      cnt = 0; t.vars.cnt = cnt;
      t.snap(11, 'cnt = 0. Yeh ginega ki ab tak kitne elements print hue.');

      function wall(o) {
        var i = o.i0, j = o.j0, a = i, b = j, c = cnt, cells = [], k, rangeOk = o.ok(i, j);
        while (o.ok(a, b) && c < total) { cells.push([a, b]); c++; a += o.di; b += o.dj; }
        t.vars.i = i; t.vars.j = j;
        if (!cells.length) {
          if (!rangeOk) {
            t.snap(o.line, o.name + ': shuru mein hi ' + o.cond + ' jhooth hai. Is deewar mein koi cell nahi bacha, loop ek baar bhi nahi chalta.');
          } else {
            t.snap(o.line, o.name + ': ' + o.cond + ' toh sach hai, par cnt (' + cnt + ') < total (' + total + ') jhooth hai. Saare elements print ho chuke hain, isliye loop nahi chalta. Yeh guard na hota toh '
              + (arr[i] && arr[i][j] !== undefined ? 'arr[' + i + '][' + j + '] = ' + arr[i][j] : 'ek purana element') + ' dobara print ho jaata.');
          }
        } else {
          for (k = 0; k < cells.length; k++) g.cls[K(cells[k][0], cells[k][1])] = 'hl';
          t.snap(o.line, o.name + ' (' + o.way + '): ' + o.where + '. Is deewar par ' + cells.length + ' element ' + (cells.length === 1 ? 'hai' : 'hain') + '.');
          for (k = 0; k < cells.length; k++) {
            i = cells[k][0]; j = cells[k][1];
            t.vars.i = i; t.vars.j = j;
            t.print(arr[i][j] + '\n');
            cnt++; t.vars.cnt = cnt;
            g.cls[K(i, j)] = 'ok';
            t.snap(o.line + 1, 'arr[' + i + '][' + j + '] = ' + arr[i][j] + ' print hua. cnt ab ' + cnt + ' hai.');
          }
        }
        delete t.vars.i; delete t.vars.j;
      }

      while (true) {
        if (!(cnt < total)) {
          t.snap(13, 'cnt (' + cnt + ') < total (' + total + ')? Nahi. Saare ' + total + ' elements print ho gaye. Bahar wala loop khatam.');
          break;
        }
        shell++;
        t.snap(13, 'cnt (' + cnt + ') < total (' + total + ')? Haan. Shell ' + shell + ' shuru: box rows ' + minr + ' se ' + maxr + ', columns ' + minc + ' se ' + maxc + '.');

        wall({ line: 15, name: 'Left wall', way: 'upar se neeche', cond: 'i <= maxr (' + minr + ' <= ' + maxr + ')',
          where: 'column j = minc = ' + minc + ' par ruko, i ko minr = ' + minr + ' se maxr = ' + maxr + ' tak le jao',
          i0: minr, j0: minc, di: 1, dj: 0, ok: function (i) { return i <= maxr; } });
        minc++; t.vars.minc = minc;
        t.snap(19, 'Left wall ka kaam khatam. minc++: minc ab ' + minc + '. Column ' + (minc - 1) + ' ab box ke bahar hai, use dobara nahi chhuenge.');

        wall({ line: 22, name: 'Bottom wall', way: 'baayein se daayein', cond: 'j <= maxc (' + minc + ' <= ' + maxc + ')',
          where: 'row i = maxr = ' + maxr + ' par ruko, j ko minc = ' + minc + ' se maxc = ' + maxc + ' tak le jao. minc badh chuka hai, isliye kona dobara nahi aata',
          i0: maxr, j0: minc, di: 0, dj: 1, ok: function (i, j) { return j <= maxc; } });
        maxr--; t.vars.maxr = maxr;
        t.snap(26, 'Bottom wall ka kaam khatam. maxr--: maxr ab ' + maxr + '. Row ' + (maxr + 1) + ' ab box ke bahar hai.');

        wall({ line: 29, name: 'Right wall', way: 'neeche se upar', cond: 'i >= minr (' + maxr + ' >= ' + minr + ')',
          where: 'column j = maxc = ' + maxc + ' par ruko, i ko maxr = ' + maxr + ' se minr = ' + minr + ' tak upar le jao',
          i0: maxr, j0: maxc, di: -1, dj: 0, ok: function (i) { return i >= minr; } });
        maxc--; t.vars.maxc = maxc;
        t.snap(33, 'Right wall ka kaam khatam. maxc--: maxc ab ' + maxc + '. Column ' + (maxc + 1) + ' ab box ke bahar hai.');

        wall({ line: 36, name: 'Top wall', way: 'daayein se baayein', cond: 'j >= minc (' + maxc + ' >= ' + minc + ')',
          where: 'row i = minr = ' + minr + ' par ruko, j ko maxc = ' + maxc + ' se minc = ' + minc + ' tak baayein le jao',
          i0: minr, j0: maxc, di: 0, dj: -1, ok: function (i, j) { return j >= minc; } });
        minr++; t.vars.minr = minr;
        t.snap(40, 'Top wall ka kaam khatam. minr++: minr ab ' + minr + '. Chaaron boundaries ek ek kadam andar aa gayi, yaani box ek shell chhota ho gaya.');
      }
      t.snap(42, 'spiralDisplay khatam. Har element theek ek baar print hua, bahar se andar ki taraf.');
      t.snap(55, 'main() mein wapas. Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- exit point */
  var DIRS = ['east \u2192', 'south \u2193', 'west \u2190', 'north \u2191'];
  function dirShow(d) { return d + ' (' + DIRS[d] + ')'; }

  Viz.register('d07-exit', {
    title: 'Exit Point: direction ek number hai (0, 1, 2, 3)',
    code: 'exit-point', file: 'day07/exit-point.cpp',
    inputs: [
      { key: 'n', label: 'rows n', type: 'int', value: 4, min: 1, max: 5 },
      { key: 'm', label: 'cols m', type: 'int', value: 5, min: 1, max: 6 },
      { key: 'vals', label: 'matrix (sirf 0 aur 1)', type: 'ints', value: [0, 0, 0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0], min: 0, max: 1, maxLen: 30 }
    ],
    validate: function (inp) { needCount(inp, inp.n, inp.m); },
    stdin: function (inp) { return inp.n + ' ' + inp.m + '\n' + matStdin(toMatrix(inp.n, inp.m, inp.vals)); },
    tests: [
      { n: 1, m: 1, vals: [0] },
      { n: 1, m: 1, vals: [1] },
      { n: 2, m: 2, vals: [0, 1, 0, 1] },
      { n: 2, m: 2, vals: [0, 1, 1, 1] },
      { n: 1, m: 4, vals: [0, 0, 0, 0] },
      { n: 1, m: 4, vals: [0, 0, 1, 0] },
      { n: 3, m: 1, vals: [1, 0, 0] },
      { n: 3, m: 1, vals: [0, 1, 1] },
      { n: 3, m: 3, vals: [1, 1, 1, 1, 1, 1, 1, 1, 1] },
      { n: 4, m: 4, vals: [0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0] },
      { n: 5, m: 6, vals: [0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1] }
    ],
    run: function (inp, t) {
      var n = inp.n, m = inp.m, arr = toMatrix(n, m, inp.vals);
      var i, j, dir, old, cur, line, steps = 0, inside, g, moveTxt;

      t.vars.n = n; t.vars.m = m;
      g = newGrid(t, 'arr (r = row, c = column). Mota border = abhi yahan hain, hara = yahan se guzar chuke', arr);
      t.snap(49, 'main() ne n = ' + n + ', m = ' + m + ' aur ' + n + ' x ' + m + ' matrix padh li. Isme sirf 0 aur 1 hain.');
      t.snap(53, 'exitPoint(arr) call hua.');
      i = 0; j = 0; t.vars.i = i; t.vars.j = j;
      g.cls[K(0, 0)] = 'hl';
      t.snap(8, 'i = 0, j = 0. Hum upar-baayein kone wale cell se andar aate hain.');
      dir = 0; t.vars.dir = dirShow(dir);
      t.snap(9, 'dir = 0, yaani east (daayein). Direction ko number banaya hai: 0 east, 1 south, 2 west, 3 north. Yeh order ghadi ki disha (clockwise) mein hai.');

      while (true) {
        if (++steps > 500) throw new Error('Path bahut lamba ho gaya.');
        cur = arr[i][j]; old = dir;
        dir = (dir + cur) % 4;
        t.vars.dir = dirShow(dir);
        g.cls[K(i, j)] = 'hl';
        if (cur === 0) {
          t.snap(12, 'arr[' + i + '][' + j + '] = 0. Zero par seedhe chalna hai. dir = (' + old + ' + 0) % 4 = ' + dir + '. Direction wahi rahi: ' + DIRS[dir] + '.');
        } else if (old === 3) {
          t.snap(12, 'arr[' + i + '][' + j + '] = 1. Yahan 90\u00B0 right mudna hai. dir = (3 + 1) % 4 = 0. North ke baad ghoom kar wapas east aa gaye. % 4 isi kaam ke liye hai.');
        } else {
          t.snap(12, 'arr[' + i + '][' + j + '] = 1. Yahan 90\u00B0 right mudna hai. dir = (' + old + ' + 1) % 4 = ' + dir + '. Pehle ' + DIRS[old] + ' tha, ab ' + DIRS[dir] + '.');
        }
        g.cls[K(i, j)] = 'ok';
        if (dir === 0) { j++; line = 15; moveTxt = 'j++'; }
        else if (dir === 1) { i++; line = 17; moveTxt = 'i++'; }
        else if (dir === 2) { j--; line = 19; moveTxt = 'j--'; }
        else { i--; line = 21; moveTxt = 'i--'; }
        t.vars.i = i; t.vars.j = j;
        inside = i >= 0 && j >= 0 && i < n && j < m;
        if (inside) {
          g.cls[K(i, j)] = 'hl';
          t.snap(line, 'dir = ' + dir + ' (' + DIRS[dir] + '), isliye ' + moveTxt + '. Ab (' + i + ', ' + j + ') par hain. Yeh matrix ke andar hai, toh chaaron checks jhooth niklenge aur loop chalta rahega.');
          continue;
        }
        t.snap(line, 'dir = ' + dir + ' (' + DIRS[dir] + '), isliye ' + moveTxt + '. Ab (' + i + ', ' + j + ') par hain. Yeh matrix ke bahar hai!');
        if (i < 0) {
          i++; t.vars.i = i; g.cls[K(i, j)] = 'hl';
          t.snap(25, 'i < 0 sach hai: upar wali deewar se bahar nikle. i++ karke ek kadam wapas aao. Aakhri andar wala cell (' + i + ', ' + j + ') hai. Phir break.');
        } else if (j < 0) {
          j++; t.vars.j = j; g.cls[K(i, j)] = 'hl';
          t.snap(28, 'j < 0 sach hai: baayi deewar se bahar nikle. j++ karke ek kadam wapas aao. Aakhri andar wala cell (' + i + ', ' + j + ') hai. Phir break.');
        } else if (i === n) {
          i--; t.vars.i = i; g.cls[K(i, j)] = 'hl';
          t.snap(31, 'i == n sach hai: neeche wali deewar se bahar nikle. i-- karke ek kadam wapas aao. Aakhri andar wala cell (' + i + ', ' + j + ') hai. Phir break.');
        } else {
          j--; t.vars.j = j; g.cls[K(i, j)] = 'hl';
          t.snap(34, 'j == m sach hai: daayi deewar se bahar nikle. j-- karke ek kadam wapas aao. Aakhri andar wala cell (' + i + ', ' + j + ') hai. Phir break.');
        }
        break;
      }
      t.print(i + '\n');
      t.snap(39, 'Exit point ki row print hui: ' + i + '.');
      t.print(j + '\n');
      t.snap(40, 'Exit point ka column print hua: ' + j + '. Jawaab (' + i + ', ' + j + ').');
      t.snap(54, 'main() mein wapas. Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- rotate by 90 */
  Viz.register('d07-rotate', {
    title: 'Rotate by 90: pehle transpose, phir har row ulti',
    code: 'rotate-by-90', file: 'day07/rotate-by-90.cpp',
    inputs: [
      { key: 'n', label: 'n', type: 'int', value: 4, min: 1, max: 5 },
      { key: 'vals', label: 'matrix (row by row)', type: 'ints', value: [11, 12, 13, 14, 21, 22, 23, 24, 31, 32, 33, 34, 41, 42, 43, 44], min: MAT.min, max: MAT.max, maxLen: 25 }
    ],
    validate: function (inp) { needCount(inp, inp.n, inp.n); },
    stdin: function (inp) { return inp.n + '\n' + matStdin(toMatrix(inp.n, inp.n, inp.vals)); },
    tests: [
      { n: 1, vals: [5] },
      { n: 2, vals: [1, 2, 3, 4] },
      { n: 3, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
      { n: 5, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25] }
    ],
    run: function (inp, t) {
      var n = inp.n, arr = toMatrix(n, n, inp.vals), i, j, tmp, left, right, g, d, swaps = 0;
      function put(a, b) { g.rows[a + 1][b + 1] = arr[a][b]; }
      function diag() { g.cls = baseCls(n, n); for (d = 0; d < n; d++) g.cls[K(d, d)] = 'ok'; }

      t.vars.n = n;
      g = newGrid(t, 'arr (r = row, c = column)', arr);
      t.snap(44, 'main() ne n = ' + n + ' aur ' + n + ' x ' + n + ' matrix padh li.');
      diag();
      t.snap(48, 'Step 1: transpose(arr). Transpose mein row aur column ki adla-badli hoti hai: arr[i][j] aur arr[j][i]. Hare dabbe main diagonal hain (i == j). Woh apni jagah par hi rehte hain.');
      for (i = 0; i < n; i++) {
        t.vars.i = i;
        if (i + 1 >= n) {
          t.vars.j = i + 1;
          diag();
          t.snap(9, 'i = ' + i + ': j = i + 1 = ' + (i + 1) + ' se shuru hota, par ' + (i + 1) + ' < ' + n + ' jhooth hai. Aakhri row mein diagonal ke daayein kuch nahi hai.');
          continue;
        }
        for (j = i + 1; j < n; j++) {
          t.vars.j = j;
          tmp = arr[i][j]; arr[i][j] = arr[j][i]; arr[j][i] = tmp;
          put(i, j); put(j, i); swaps++;
          diag(); g.cls[K(i, j)] = 'hl'; g.cls[K(j, i)] = 'hl';
          t.snap(10, 'i = ' + i + ', j = ' + j + ': arr[' + i + '][' + j + '] aur arr[' + j + '][' + i + '] ki adla-badli. ' + arr[j][i] + ' diagonal ke neeche gaya, ' + arr[i][j] + ' upar aaya. j hamesha i se bada hai, isliye har jodi sirf ek baar badalti hai.');
        }
      }
      delete t.vars.i; delete t.vars.j;
      diag();
      t.snap(13, 'transpose poora hua (' + swaps + ' swaps). Jo pehle rows thi, woh ab columns hain. Par yeh abhi rotation nahi hai.');
      g.cls = baseCls(n, n);
      t.snap(49, 'Step 2: reverseRows(arr). Har row ko do pointers se ulta karenge, bilkul Day 5 ke Reverse an Array ki tarah.');
      for (i = 0; i < n; i++) {
        t.vars.i = i;
        left = 0; right = n - 1; t.vars.left = left; t.vars.right = right;
        for (j = 0; j < n; j++) g.cls[K(i, j)] = 'hl';
        t.snap(19, 'Row ' + i + ': left = 0, right = n - 1 = ' + right + '.' + (left < right ? '' : ' left < right jhooth hai, is row mein badalne ko kuch nahi.'));
        while (left < right) {
          tmp = arr[i][left]; arr[i][left] = arr[i][right]; arr[i][right] = tmp;
          put(i, left); put(i, right);
          for (j = 0; j < n; j++) delete g.cls[K(i, j)];
          g.cls[K(i, left)] = 'hl'; g.cls[K(i, right)] = 'hl';
          t.snap(21, 'arr[' + i + '][' + left + '] aur arr[' + i + '][' + right + '] ki adla-badli: ' + arr[i][right] + ' aur ' + arr[i][left] + '.');
          left++; right--; t.vars.left = left; t.vars.right = right;
          if (!(left < right)) {
            t.snap(20, 'left = ' + left + ', right = ' + right + '. left < right jhooth hai' + (left === right ? ' (beech wala element apni jagah rehta hai)' : '') + '. Row ' + i + ' ulti ho gayi.');
          }
        }
        for (j = 0; j < n; j++) g.cls[K(i, j)] = 'ok';
      }
      delete t.vars.i; delete t.vars.left; delete t.vars.right;
      t.snap(26, 'Saari rows ulti ho gayi. Matrix ab 90\u00B0 clockwise ghoom chuki hai: pehle jo sabse neeche wali row thi, woh ab pehla column hai (upar se neeche padho).');
      t.snap(50, 'display(arr): ab ghoomi hui matrix print karo.');
      g.cls = baseCls(n, n);
      for (i = 0; i < n; i++) {
        t.print(arr[i].join(' ') + ' \n');
        for (j = 0; j < n; j++) g.cls[K(i, j)] = 'ok';
        t.snap(34, 'Row ' + i + ' print hui: numbers ke beech space, row ke end mein nayi line.');
      }
      t.snap(51, 'Program khatam. Koi doosri matrix nahi bani: saara kaam usi arr ke andar hua (in place).');
    }
  });

  /* ---------------------------------------------------------------- shell rotate */
  function shellWalls(minr, minc, maxr, maxc) {
    return [
      { name: 'Left wall', way: 'upar se neeche', i0: minr, j0: minc, di: 1, dj: 0,
        ok: function (i) { return i <= maxr; },
        note: 'column ' + minc + ' par, row ' + minr + ' se ' + maxr + ' tak. Dono kone isi deewar mein gin liye',
        none: '' },
      { name: 'Bottom wall', way: 'baayein se daayein', i0: maxr, j0: minc + 1, di: 0, dj: 1,
        ok: function (i, j) { return j <= maxc; },
        note: 'row ' + maxr + ' par, j = minc + 1 = ' + (minc + 1) + ' se ' + maxc + ' tak. minc wala kona left wall le chuki hai, isliye + 1',
        none: '' },
      { name: 'Right wall', way: 'neeche se upar', i0: maxr - 1, j0: maxc, di: -1, dj: 0,
        ok: function (i) { return i >= minr; },
        note: 'column ' + maxc + ' par, i = maxr - 1 = ' + (maxr - 1) + ' se ' + minr + ' tak upar. maxr wala kona bottom wall le chuki hai, isliye - 1',
        none: '' },
      { name: 'Top wall', way: 'daayein se baayein', i0: minr, j0: maxc - 1, di: 0, dj: -1,
        ok: function (i, j) { return j >= minc + 1; },
        note: 'row ' + minr + ' par, j = maxc - 1 = ' + (maxc - 1) + ' se minc + 1 = ' + (minc + 1) + ' tak. Dono kone pehle hi aa chuke hain',
        none: 'j = maxc - 1 = ' + (maxc - 1) + ' se shuru hota, par j >= minc + 1 (' + (maxc - 1) + ' >= ' + (minc + 1) + ') jhooth hai. Is shell mein sirf 2 columns hain, toh top wall ke dono cell kone hain aur pehle hi aa chuke hain. Loop nahi chalta' }
    ];
  }
  function wallCells(w) {
    var cells = [], i = w.i0, j = w.j0;
    while (w.ok(i, j)) { cells.push([i, j]); i += w.di; j += w.dj; }
    return cells;
  }

  Viz.register('d07-shell-rotate', {
    title: 'Shell Rotate: shell nikaalo (2-D se 1-D), ghumao, wapas bharo',
    code: 'shell-rotate', file: 'day07/shell-rotate.cpp',
    inputs: [
      { key: 'n', label: 'rows n', type: 'int', value: 5, min: 2, max: 5 },
      { key: 'm', label: 'cols m', type: 'int', value: 6, min: 2, max: 6 },
      { key: 'vals', label: 'matrix (row by row)', type: 'ints', value: [11, 12, 13, 14, 15, 16, 21, 22, 23, 24, 25, 26, 31, 32, 33, 34, 35, 36, 41, 42, 43, 44, 45, 46, 51, 52, 53, 54, 55, 56], min: MAT.min, max: MAT.max, maxLen: 30 },
      { key: 's', label: 'shell s', type: 'int', value: 2, min: 1, max: 3 },
      { key: 'r', label: 'r', type: 'int', value: 3, min: -99, max: 99 }
    ],
    validate: function (inp) {
      needCount(inp, inp.n, inp.m);
      var most = Math.floor(Math.min(inp.n, inp.m) / 2);
      if (inp.s > most) throw new Error(inp.n + ' x ' + inp.m + ' matrix mein poore chhalle wale shell sirf ' + most + ' hain. s ko 1 se ' + most + ' ke beech rakho.');
    },
    stdin: function (inp) { return inp.n + ' ' + inp.m + '\n' + matStdin(toMatrix(inp.n, inp.m, inp.vals)) + inp.s + '\n' + inp.r + '\n'; },
    tests: [
      { n: 2, m: 2, vals: [1, 2, 3, 4], s: 1, r: 1 },
      { n: 2, m: 2, vals: [1, 2, 3, 4], s: 1, r: -1 },
      { n: 2, m: 5, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], s: 1, r: 2 },
      { n: 5, m: 2, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], s: 1, r: -3 },
      { n: 3, m: 3, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9], s: 1, r: -2 },
      { n: 4, m: 4, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], s: 1, r: 0 },
      { n: 4, m: 4, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], s: 1, r: 12 },
      { n: 4, m: 4, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], s: 2, r: 5 },
      { n: 4, m: 6, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24], s: 2, r: 1 },
      { n: 5, m: 6, vals: [11, 12, 13, 14, 15, 16, 21, 22, 23, 24, 25, 26, 31, 32, 33, 34, 35, 36, 41, 42, 43, 44, 45, 46, 51, 52, 53, 54, 55, 56], s: 1, r: -20 },
      { n: 5, m: 6, vals: [11, 12, 13, 14, 15, 16, 21, 22, 23, 24, 25, 26, 31, 32, 33, 34, 35, 36, 41, 42, 43, 44, 45, 46, 51, 52, 53, 54, 55, 56], s: 2, r: -3 }
    ],
    run: function (inp, t) {
      var n = inp.n, m = inp.m, s = inp.s, r = inp.r, arr = toMatrix(n, m, inp.vals);
      var minr, minc, maxr, maxc, rows, cols, len, idx, oned = [], g, ov, walls, cells, w, k, i, j, x;
      var L1 = [17, 22, 27, 32], L3 = [65, 69, 73, 77];

      t.vars.n = n; t.vars.m = m;
      g = newGrid(t, 'arr (r = row, c = column)', arr);
      t.snap(106, 'main() ne n = ' + n + ', m = ' + m + ' aur matrix padh li.');
      t.vars.s = s; t.vars.r = r;
      t.snap(110, 's = ' + s + ' aur r = ' + r + ' padhe. Shell ' + s + ' ko ' + (r >= 0 ? r + ' kadam anticlockwise' : (-r) + ' kadam clockwise (r negative hai)') + ' ghumana hai.');
      t.snap(112, 'rotateShell(arr, s, r) call hua. Yeh teen kaam karega: shell ko 1-D array mein nikaalna, us array ko ghumana, aur wapas shell mein bharna.');

      /* ---- phase 1: shell -> oned */
      t.snap(84, 'Kaam 1: fillOnedFromShell(arr, s). Shell ke saare elements ek seedhi line (1-D array) mein utaar lo.');
      minr = s - 1; minc = s - 1; t.vars.minr = minr; t.vars.minc = minc;
      t.snap(9, 'minr = s - 1 = ' + minr + ', minc = s - 1 = ' + minc + '. Shell ' + s + ' tak pahunchne ke liye upar se aur baayein se s - 1 = ' + (s - 1) + ' parat chhodni hai.');
      maxr = n - s; maxc = m - s; t.vars.maxr = maxr; t.vars.maxc = maxc;
      walls = shellWalls(minr, minc, maxr, maxc);
      for (w = 0; w < 4; w++) {
        cells = wallCells(walls[w]);
        for (k = 0; k < cells.length; k++) g.cls[K(cells[k][0], cells[k][1])] = 'hl';
      }
      t.snap(10, 'maxr = n - s = ' + maxr + ', maxc = m - s = ' + maxc + '. Neeche se aur daayein se bhi utni hi parat chhodi. Mote border wale dabbe shell ' + s + ' hain.');
      rows = maxr - minr + 1; cols = maxc - minc + 1; t.vars.rows = rows; t.vars.cols = cols;
      t.snap(12, 'Shell ke box mein rows = ' + rows + ' aur cols = ' + cols + ' hain.');
      len = 2 * (rows + cols) - 4;
      for (k = 0; k < len; k++) oned.push(0);
      ov = t.view('oned', { type: 'array', label: 'oned (shell ke elements, chalne ke order mein)', data: oned, ptrs: {}, cls: {}, tags: {} });
      t.snap(13, 'Shell mein 2 * (rows + cols) - 4 = 2 * (' + rows + ' + ' + cols + ') - 4 = ' + len + ' elements hain. "- 4" isliye, kyunki chaaron kone do do deewaron mein gine gaye the. Itne size ka oned bana, abhi sab 0.');
      idx = 0; t.vars.idx = idx;
      t.snap(14, 'idx = 0. Yeh batata hai ki oned mein agla element kahan rakhna hai.');
      g.cls = baseCls(n, m);
      for (w = 0; w < 4; w++) {
        cells = wallCells(walls[w]);
        if (!cells.length) {
          t.snap(L1[w], walls[w].name + ': ' + walls[w].none + '.');
          continue;
        }
        for (k = 0; k < cells.length; k++) g.cls[K(cells[k][0], cells[k][1])] = 'hl';
        t.vars.i = walls[w].i0; t.vars.j = walls[w].j0;
        t.snap(L1[w], walls[w].name + ' (' + walls[w].way + '): ' + walls[w].note + '. ' + cells.length + ' cell.');
        for (k = 0; k < cells.length; k++) {
          i = cells[k][0]; j = cells[k][1];
          t.vars.i = i; t.vars.j = j; t.vars.idx = idx;
          oned[idx] = arr[i][j];
          ov.cls[idx] = 'ok'; ov.ptrs = { idx: idx };
          g.cls[K(i, j)] = 'ok';
          t.snap(L1[w] + 1, 'oned[' + idx + '] = arr[' + i + '][' + j + '] = ' + arr[i][j] + '. Phir idx++.');
          idx++;
        }
      }
      t.vars.idx = idx; ov.ptrs = {};
      delete t.vars.i; delete t.vars.j;
      t.snap(36, 'idx = ' + idx + ' = oned ka size. Poora shell 1-D array mein aa gaya, aur koi kona do baar nahi aaya. oned wapas bheja.');
      delete t.vars.minr; delete t.vars.minc; delete t.vars.maxr; delete t.vars.maxc;
      delete t.vars.rows; delete t.vars.cols; delete t.vars.idx;

      /* ---- phase 2: rotate oned */
      function reversePart(lo, hi, line, what) {
        var a, tmp;
        ov.cls = {}; ov.ptrs = {};
        for (a = lo; a <= hi; a++) ov.cls[a] = 'hl';
        t.vars.lo = lo; t.vars.hi = hi;
        t.snap(line, what + ': reverseRange(oned, ' + lo + ', ' + hi + '). '
          + (lo < hi ? 'Index ' + lo + ' se ' + hi + ' tak ka hissa ulta hoga.' : 'lo < hi jhooth hai (is hisse mein ' + (hi - lo + 1 > 0 ? '1 element' : 'koi element nahi') + '), toh kuch nahi badlega.'));
        while (lo < hi) {
          tmp = oned[lo]; oned[lo] = oned[hi]; oned[hi] = tmp;
          ov.cls = {}; ov.cls[lo] = 'hl'; ov.cls[hi] = 'hl';
          ov.ptrs = { lo: lo, hi: hi };
          t.vars.lo = lo; t.vars.hi = hi;
          t.snap(41, 'oned[' + lo + '] aur oned[' + hi + '] ki adla-badli: ' + oned[hi] + ' aur ' + oned[lo] + '. Phir lo++ aur hi--.');
          lo++; hi--;
        }
        ov.cls = {}; ov.ptrs = {};
        delete t.vars.lo; delete t.vars.hi;
      }
      t.snap(85, 'Kaam 2: rotateOned(oned, r). Ab sawaal 2-D ka nahi raha. Yeh Day 5 wala "Rotate an Array" hai.');
      t.vars.len = len;
      t.snap(48, 'len = ' + len + '.');
      x = r; r = r % len; t.vars.r = r;
      t.snap(49, 'r = ' + x + ' % ' + len + ' = ' + r + '. ' + len + ' kadam ghumane par shell wapas wahin aa jaata hai, isliye poore chakkar hata diye.');
      if (r < 0) {
        t.snap(50, 'r < 0 sach hai. Negative r ka matlab ulti disha (clockwise).');
        x = r; r = r + len; t.vars.r = r;
        t.snap(51, 'r = ' + x + ' + ' + len + ' = ' + r + '. ' + (-x) + ' kadam peeche jaana aur ' + r + ' kadam aage jaana ek hi baat hai, kyunki chhalla gol hai.');
      } else {
        t.snap(50, 'r < 0 jhooth hai. r = ' + r + ' waise hi rahega.');
      }
      reversePart(0, len - r - 1, 53, 'Reversal 1 (pehle len - r = ' + (len - r) + ' elements)');
      reversePart(len - r, len - 1, 54, 'Reversal 2 (aakhri r = ' + r + ' elements)');
      reversePart(0, len - 1, 55, 'Reversal 3 (poora array)');
      t.snap(56, 'oned ghoom gaya. Har element apni jagah se ' + r + ' kadam aage (daayein) gaya, aur aakhri ' + r + ' elements ghoom kar shuru mein aa gaye.');
      delete t.vars.len; delete t.vars.r;

      /* ---- phase 3: oned -> shell */
      t.snap(86, 'Kaam 3: fillShellFromOned(arr, s, oned). Ghoome hue oned ko usi order mein wapas shell mein bharo: left, bottom, right, top.');
      t.vars.minr = minr; t.vars.minc = minc; t.vars.maxr = maxr; t.vars.maxc = maxc;
      idx = 0; t.vars.idx = idx;
      t.snap(63, 'Wahi chaar boundaries dobara nikali (minr = ' + minr + ', minc = ' + minc + ', maxr = ' + maxr + ', maxc = ' + maxc + ') aur idx = 0.');
      g.cls = baseCls(n, m);
      for (w = 0; w < 4; w++) {
        cells = wallCells(walls[w]);
        if (!cells.length) {
          t.snap(L3[w], walls[w].name + ': ' + walls[w].none + '.');
          continue;
        }
        for (k = 0; k < cells.length; k++) g.cls[K(cells[k][0], cells[k][1])] = 'hl';
        t.vars.i = walls[w].i0; t.vars.j = walls[w].j0;
        t.snap(L3[w], walls[w].name + ' (' + walls[w].way + '): wahi loop, bas ab assignment ulta hai. ' + cells.length + ' cell bharne hain.');
        for (k = 0; k < cells.length; k++) {
          i = cells[k][0]; j = cells[k][1];
          t.vars.i = i; t.vars.j = j; t.vars.idx = idx;
          x = arr[i][j];
          arr[i][j] = oned[idx];
          g.rows[i + 1][j + 1] = arr[i][j];
          g.cls[K(i, j)] = 'ok';
          if (idx > 0) ov.cls[idx - 1] = 'dim';
          ov.cls[idx] = 'hl'; ov.ptrs = { idx: idx };
          t.snap(L3[w] + 1, 'arr[' + i + '][' + j + '] = oned[' + idx + '] = ' + oned[idx] + '. (Pehle yahan ' + x + ' tha.) Phir idx++.');
          idx++;
        }
      }
      ov.cls = {}; ov.ptrs = {};
      t.vars.idx = idx;
      delete t.vars.i; delete t.vars.j;
      t.snap(81, 'Shell bhar gaya. Sirf shell ' + s + ' ke elements khiske hain, baaki matrix ko kisi ne chhua bhi nahi.');
      delete t.vars.minr; delete t.vars.minc; delete t.vars.maxr; delete t.vars.maxc; delete t.vars.idx;
      t.drop('oned');
      g.cls = baseCls(n, m);
      t.snap(113, 'display(arr): poori matrix print karo.');
      for (i = 0; i < n; i++) {
        t.print(arr[i].join(' ') + ' \n');
        for (j = 0; j < m; j++) g.cls[K(i, j)] = 'ok';
        t.snap(96, 'Row ' + i + ' print hui.');
      }
      t.snap(114, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- diagonal traversal */
  Viz.register('d07-diagonal', {
    title: 'Diagonal Traversal: gap wala loop',
    code: 'diagonal-traversal', file: 'day07/diagonal-traversal.cpp',
    inputs: [
      { key: 'n', label: 'n', type: 'int', value: 4, min: 1, max: 5 },
      { key: 'vals', label: 'matrix (row by row)', type: 'ints', value: [11, 12, 13, 14, 21, 22, 23, 24, 31, 32, 33, 34, 41, 42, 43, 44], min: MAT.min, max: MAT.max, maxLen: 25 }
    ],
    validate: function (inp) { needCount(inp, inp.n, inp.n); },
    stdin: function (inp) { return inp.n + '\n' + matStdin(toMatrix(inp.n, inp.n, inp.vals)); },
    tests: [
      { n: 1, vals: [9] },
      { n: 2, vals: [1, 2, 3, 4] },
      { n: 3, vals: [5, 0, 7, 8, 1, 6, 3, 4, 2] },
      { n: 5, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25] }
    ],
    run: function (inp, t) {
      var n = inp.n, arr = toMatrix(n, n, inp.vals), gap, i, j, g, a;
      t.vars.n = n;
      g = newGrid(t, 'arr (r = row, c = column). Mota border = abhi wala diagonal, hara = print ho chuka', arr);
      t.snap(20, 'main() ne n = ' + n + ' aur ' + n + ' x ' + n + ' matrix padh li.');
      t.snap(24, 'diagonalTraversal(arr) call hua.');
      for (gap = 0; gap < n; gap++) {
        t.vars.g = gap;
        delete t.vars.i; delete t.vars.j;
        for (a = 0; a + gap < n; a++) g.cls[K(a, a + gap)] = 'hl';
        t.snap(7, 'g = ' + gap + '. ' + (gap === 0
          ? 'Gap 0 ka matlab main diagonal: har cell mein j - i = 0, yaani i == j.'
          : 'Is diagonal ke har cell mein j - i = ' + gap + ' hai. Yeh main diagonal se ' + gap + ' kadam daayein hai aur isme ' + (n - gap) + ' cell ' + (n - gap === 1 ? 'hai' : 'hain') + '.'));
        for (i = 0, j = gap; j < n; i++, j++) {
          t.vars.i = i; t.vars.j = j;
          t.print(arr[i][j] + '\n');
          g.cls[K(i, j)] = 'ok';
          t.snap(9, (i === 0 ? 'Diagonal hamesha row 0 se shuru hota hai: i = 0, j = g = ' + gap + '. ' : 'i++ aur j++ saath saath: ek kadam neeche, ek kadam daayein. ')
            + 'arr[' + i + '][' + j + '] = ' + arr[i][j] + ' print hua.');
        }
        t.vars.i = i; t.vars.j = j;
        t.snap(8, 'j = ' + j + ' ho gaya. j < n (' + j + ' < ' + n + ') jhooth hai, daayi deewar aa gayi. Yeh diagonal khatam.');
      }
      delete t.vars.i; delete t.vars.j;
      t.vars.g = n;
      t.snap(7, 'g = ' + n + '. g < n jhooth hai. Saare ' + n + ' diagonals ho gaye.');
      t.snap(12, 'Sirf upper triangle print hua (diagonal aur uske upar wale cell). Neeche wale cell is sawaal mein nahi chahiye.');
      t.snap(25, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- saddle point */
  function distinct(vals) {
    var seen = {}, i;
    for (i = 0; i < vals.length; i++) {
      if (seen[vals[i]]) throw new Error('Saare numbers alag alag hone chahiye. ' + vals[i] + ' do baar aaya hai.');
      seen[vals[i]] = true;
    }
  }

  Viz.register('d07-saddle', {
    title: 'Saddle Point: row ka sabse chhota, phir column mein check',
    code: 'saddle-point', file: 'day07/saddle-point.cpp',
    inputs: [
      { key: 'n', label: 'n', type: 'int', value: 4, min: 1, max: 5 },
      { key: 'vals', label: 'matrix (sab alag)', type: 'ints', value: [21, 15, 34, 40, 36, 17, 25, 42, 28, 19, 31, 33, 44, 12, 38, 29], min: MAT.min, max: MAT.max, maxLen: 25 }
    ],
    validate: function (inp) { needCount(inp, inp.n, inp.n); distinct(inp.vals); },
    stdin: function (inp) { return inp.n + '\n' + matStdin(toMatrix(inp.n, inp.n, inp.vals)); },
    tests: [
      { n: 1, vals: [5] },
      { n: 2, vals: [1, 4, 3, 2] },
      { n: 3, vals: [7, 8, 9, 4, 5, 6, 1, 2, 3] },
      { n: 3, vals: [1, 5, 9, 8, 3, 4, 6, 7, 2] },
      { n: 4, vals: [11, 12, 13, 14, 21, 22, 23, 24, 31, 32, 33, 34, 41, 42, 43, 44] },
      { n: 5, vals: [30, 31, 32, 33, 5, 40, 41, 42, 43, 6, 54, 53, 52, 51, 9, 20, 21, 22, 23, 4, 10, 3, 12, 13, 8] }
    ],
    run: function (inp, t) {
      var n = inp.n, arr = toMatrix(n, n, inp.vals), i, j, k, svj, isSaddle, g, found = false;
      t.vars.n = n;
      g = newGrid(t, 'arr (r = row, c = column). Hara = is row ka ab tak ka sabse chhota, mota border = jisse compare ho raha hai', arr);
      t.snap(37, 'main() ne n = ' + n + ' aur ' + n + ' x ' + n + ' matrix padh li. Saare numbers alag alag hain.');
      t.snap(41, 'saddlePoint(arr) call hua.');
      for (i = 0; i < n; i++) {
        g.cls = baseCls(n, n);
        delete t.vars.j; delete t.vars.k; delete t.vars.isSaddle;
        t.vars.i = i;
        svj = 0; t.vars.svj = svj;
        g.cls[K(i, 0)] = 'ok';
        t.snap(8, 'Row ' + i + ': maan lo ki sabse chhota element column 0 par hai. svj = 0 (svj = smallest value ka j). Abhi ka candidate ' + arr[i][0] + '.');
        for (j = 1; j < n; j++) {
          t.vars.j = j;
          g.cls[K(i, j)] = 'hl';
          if (arr[i][j] < arr[i][svj]) {
            t.snap(10, 'arr[' + i + '][' + j + '] = ' + arr[i][j] + ' < arr[' + i + '][' + svj + '] = ' + arr[i][svj] + '? Haan, isse chhota mil gaya.');
            delete g.cls[K(i, svj)];
            svj = j; t.vars.svj = svj;
            g.cls[K(i, j)] = 'ok';
            t.snap(11, 'svj = ' + j + '. Row ' + i + ' ka ab tak ka sabse chhota ' + arr[i][svj] + ' hai.');
          } else {
            t.snap(10, 'arr[' + i + '][' + j + '] = ' + arr[i][j] + ' < arr[' + i + '][' + svj + '] = ' + arr[i][svj] + '? Nahi. svj wahi rahega.');
            delete g.cls[K(i, j)];
          }
        }
        delete t.vars.j;
        isSaddle = true; t.vars.isSaddle = true;
        t.snap(15, 'Row ' + i + ' ka sabse chhota ' + arr[i][svj] + ' hai, column ' + svj + ' par. Poori row mein sirf yahi saddle ho sakta hai. Maan lo ki hai (isSaddle = true), ab column ' + svj + ' mein isse bada dhoondho.');
        for (k = 0; k < n; k++) {
          t.vars.k = k;
          if (k !== i) g.cls[K(k, svj)] = 'hl';
          if (arr[k][svj] > arr[i][svj]) {
            t.snap(17, 'arr[' + k + '][' + svj + '] = ' + arr[k][svj] + ' > ' + arr[i][svj] + '? Haan. Column mein isse bada maujood hai, toh ' + arr[i][svj] + ' column ka sabse bada nahi hai.');
            isSaddle = false; t.vars.isSaddle = false;
            t.snap(18, 'isSaddle = false. Row ' + i + ' mein koi saddle point nahi hai.');
            t.snap(19, 'break: ek bada mil gaya, baaki column dekhna bekaar hai.');
            break;
          }
          t.snap(17, k === i
            ? 'k = ' + k + ' par woh khud hai: ' + arr[i][svj] + ' > ' + arr[i][svj] + '? Nahi.'
            : 'arr[' + k + '][' + svj + '] = ' + arr[k][svj] + ' > ' + arr[i][svj] + '? Nahi, yeh chhota hai.');
          if (k !== i) delete g.cls[K(k, svj)];
        }
        delete t.vars.k;
        if (isSaddle) {
          for (k = 0; k < n; k++) { g.cls[K(i, k)] = 'hl'; g.cls[K(k, svj)] = 'hl'; }
          g.cls[K(i, svj)] = 'ok';
          t.snap(23, 'isSaddle true bacha. ' + arr[i][svj] + ' apni row (mota border) ka sabse chhota hai aur apne column ka sabse bada. Yahi saddle point hai.');
          t.print(arr[i][svj] + '\n');
          t.snap(24, arr[i][svj] + ' print hua.');
          t.snap(25, 'return: saddle point ek hi ho sakta hai, isliye baaki rows dekhne ki zaroorat nahi.');
          found = true;
          break;
        }
        t.snap(23, 'isSaddle false hai. Agli row par jao.');
      }
      if (!found) {
        g.cls = baseCls(n, n);
        delete t.vars.i; delete t.vars.svj; delete t.vars.isSaddle;
        t.snap(7, 'Saari ' + n + ' rows dekh li. Kisi bhi row ka sabse chhota apne column ka sabse bada nahi nikla.');
        t.print('Invalid input\n');
        t.snap(28, 'Koi saddle point nahi hai, isliye "Invalid input" print hua.');
      }
      t.snap(42, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- search in sorted 2-D */
  Viz.register('d07-search', {
    title: 'Search in a Sorted 2-D Array: upar-daayein kone se seedhi (staircase)',
    code: 'search-sorted-2d', file: 'day07/search-sorted-2d.cpp',
    inputs: [
      { key: 'n', label: 'n', type: 'int', value: 4, min: 1, max: 5 },
      { key: 'vals', label: 'matrix (rows aur columns sorted)', type: 'ints', value: [10, 20, 30, 40, 15, 25, 35, 45, 27, 29, 37, 48, 32, 33, 39, 50], min: MAT.min, max: MAT.max, maxLen: 25 },
      { key: 'x', label: 'x', type: 'int', value: 29, min: -99, max: 999 }
    ],
    validate: function (inp) {
      needCount(inp, inp.n, inp.n);
      var a = toMatrix(inp.n, inp.n, inp.vals), i, j;
      for (i = 0; i < inp.n; i++) {
        for (j = 0; j < inp.n; j++) {
          if (j > 0 && a[i][j] < a[i][j - 1]) throw new Error('Row ' + i + ' baayein se daayein sorted nahi hai (' + a[i][j - 1] + ' ke baad ' + a[i][j] + ').');
          if (i > 0 && a[i][j] < a[i - 1][j]) throw new Error('Column ' + j + ' upar se neeche sorted nahi hai (' + a[i - 1][j] + ' ke neeche ' + a[i][j] + ').');
        }
      }
    },
    stdin: function (inp) { return inp.n + '\n' + matStdin(toMatrix(inp.n, inp.n, inp.vals)) + inp.x + '\n'; },
    tests: [
      { n: 4, vals: [10, 20, 30, 40, 15, 25, 35, 45, 27, 29, 37, 48, 32, 33, 39, 50], x: 40 },
      { n: 4, vals: [10, 20, 30, 40, 15, 25, 35, 45, 27, 29, 37, 48, 32, 33, 39, 50], x: 32 },
      { n: 4, vals: [10, 20, 30, 40, 15, 25, 35, 45, 27, 29, 37, 48, 32, 33, 39, 50], x: 5 },
      { n: 4, vals: [10, 20, 30, 40, 15, 25, 35, 45, 27, 29, 37, 48, 32, 33, 39, 50], x: 99 },
      { n: 4, vals: [10, 20, 30, 40, 15, 25, 35, 45, 27, 29, 37, 48, 32, 33, 39, 50], x: 28 },
      { n: 1, vals: [5], x: 5 },
      { n: 1, vals: [5], x: 3 },
      { n: 1, vals: [5], x: 9 },
      { n: 2, vals: [1, 2, 3, 4], x: 3 },
      { n: 5, vals: [1, 4, 7, 11, 15, 2, 5, 8, 12, 19, 3, 6, 9, 16, 22, 10, 13, 14, 17, 24, 18, 21, 23, 26, 30], x: 13 }
    ],
    run: function (inp, t) {
      var n = inp.n, x = inp.x, arr = toMatrix(n, n, inp.vals), i, j, a, g, found = false;
      t.vars.n = n;
      g = newGrid(t, 'arr (r = row, c = column). Mota border = abhi yahan hain, halke dabbe = discard ho chuke', arr);
      t.snap(30, 'main() ne n = ' + n + ' aur matrix padh li. Har row baayein se daayein sorted hai aur har column upar se neeche.');
      t.vars.x = x;
      t.snap(34, 'x = ' + x + ' padha. Isi ko dhoondhna hai.');
      t.snap(36, 'searchSorted(arr, x) call hua.');
      i = 0; t.vars.i = i;
      t.snap(7, 'i = 0: sabse upar wali row.');
      j = n - 1; t.vars.j = j;
      g.cls[K(i, j)] = 'hl';
      t.snap(8, 'j = n - 1 = ' + j + ': sabse daayan column. Hum upar-daayein kone par khade hain. Yahan se baayein jaane par numbers ghat-te hain aur neeche jaane par badhte hain.');
      while (true) {
        if (!(i < n && j >= 0)) {
          t.snap(10, (j < 0 ? 'j = -1 ho gaya: saare columns discard ho gaye.' : 'i = ' + i + ' = n ho gaya: saari rows discard ho gayi.') + ' Dhoondhne ko koi cell nahi bacha. Loop khatam.');
          break;
        }
        g.cls[K(i, j)] = 'hl';
        if (arr[i][j] === x) {
          g.cls[K(i, j)] = 'ok';
          t.snap(11, 'arr[' + i + '][' + j + '] = ' + arr[i][j] + ' == ' + x + '? Haan. Mil gaya.');
          t.print(i + '\n');
          t.snap(12, 'Row print hui: ' + i + '.');
          t.print(j + '\n');
          t.snap(13, 'Column print hua: ' + j + '.');
          t.snap(14, 'return: kaam ho gaya.');
          found = true;
          break;
        }
        if (arr[i][j] > x) {
          t.snap(15, 'arr[' + i + '][' + j + '] = ' + arr[i][j] + ', yeh ' + x + ' ke barabar nahi hai. ' + arr[i][j] + ' > ' + x + '? Haan. Column ' + j + ' mein iske neeche wale sab ' + arr[i][j] + ' ya usse bade hain, toh ' + x + ' is column mein ho hi nahi sakta.');
          for (a = i; a < n; a++) g.cls[K(a, j)] = 'dim';
          j--; t.vars.j = j;
          if (j >= 0) g.cls[K(i, j)] = 'hl';
          t.snap(16, 'j--: poora column ' + (j + 1) + ' discard. Ek kadam baayein' + (j >= 0 ? ', ab (' + i + ', ' + j + ') par.' : '. j ab -1 hai.'));
        } else {
          t.snap(15, 'arr[' + i + '][' + j + '] = ' + arr[i][j] + ', yeh ' + x + ' ke barabar nahi hai. ' + arr[i][j] + ' > ' + x + '? Nahi, yeh ' + x + ' se chhota hai. Row ' + i + ' mein iske baayein wale sab ' + arr[i][j] + ' ya usse chhote hain, toh ' + x + ' is row mein ho hi nahi sakta.');
          for (a = 0; a <= j; a++) g.cls[K(i, a)] = 'dim';
          i++; t.vars.i = i;
          if (i < n) g.cls[K(i, j)] = 'hl';
          t.snap(18, 'i++: poori row ' + (i - 1) + ' discard. Ek kadam neeche' + (i < n ? ', ab (' + i + ', ' + j + ') par.' : '. i ab ' + i + ' hai.'));
        }
      }
      if (!found) {
        t.print('Not Found\n');
        t.snap(21, x + ' matrix mein nahi hai. "Not Found" print hua.');
      }
      t.snap(37, 'Program khatam.');
    }
  });
})(typeof window !== 'undefined' ? window.Viz : globalThis.Viz);

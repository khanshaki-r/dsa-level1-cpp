/* Day 6 animations. Each run() executes the same steps as the C++ file and records frames.
 * Line numbers point into code/day06/<file>.cpp. Checked by: node tools/check.js 6 */
(function (Viz) {
  'use strict';

  function needSorted(arr, strict) {
    for (var x = 1; x < arr.length; x++) {
      if (arr[x] < arr[x - 1]) throw new Error('Array sorted hona chahiye (chhote se bada). Binary search sirf sorted array par chalta hai.');
      if (strict && arr[x] === arr[x - 1]) throw new Error('Is sawaal mein saari values alag (distinct) honi chahiye.');
    }
  }

  function arrStdin(arr) { return arr.length + '\n' + arr.join(' ') + '\n'; }

  function matStdin(n, m, vals) {
    var s = n + ' ' + m + '\n', r;
    for (r = 0; r < n; r++) s += vals.slice(r * m, r * m + m).join(' ') + '\n';
    return s;
  }

  function toRows(n, m, vals) {
    var rows = [], r;
    for (r = 0; r < n; r++) rows.push(vals.slice(r * m, r * m + m));
    return rows;
  }

  function needCount(label, n, m, vals) {
    if (vals.length !== n * m) {
      throw new Error(label + ': ' + n + ' \u00D7 ' + m + ' = ' + (n * m) + ' numbers chahiye, tumne ' + vals.length + ' diye.');
    }
  }

  /* ---------------------------------------------------------------- subarrays */
  Viz.register('d06-subarrays', {
    title: 'Subarrays: start i, end j, print k',
    code: 'subarrays', file: 'day06/subarrays.cpp',
    inputs: [{ key: 'arr', label: 'arr', type: 'ints', value: [10, 20, 30], min: -99, max: 99, maxLen: 6 }],
    stdin: function (inp) { return arrStdin(inp.arr); },
    tests: [{ arr: [5] }, { arr: [1, 2] }, { arr: [4, -1, 7, 0, 9, 3] }],
    run: function (inp, t) {
      var arr = inp.arr, n = arr.length, i, j, k, x, count = 0, perStart;
      t.vars.n = n;
      var v = t.view('arr', { type: 'array', label: 'arr', data: arr.slice(), ptrs: {}, cls: {} });
      var rows = [];
      var tb = t.view('cnt', { type: 'table', label: 'Har start se kitne subarrays bane', head: ['start i', 'end j kahan tak', 'subarrays'], rows: rows, hl: -1 });
      t.snap(10, 'n = ' + n + ' aur array padh liya. Ab har subarray ko uske start aur end se pehchanenge.');
      for (i = 0; i < n; i++) {
        delete t.vars.j; delete t.vars.k;
        t.vars.i = i;
        v.ptrs = { i: i }; v.cls = {};
        perStart = 0;
        rows.push([i, i + ' se ' + (n - 1), 0]);
        tb.hl = i;
        t.snap(13, 'Bahar ka loop subarray ka START chunta hai: i = ' + i + ' (arr[i] = ' + arr[i] + '). Is start se ' + (n - i) + ' subarrays banenge, kyunki end ' + i + ' se ' + (n - 1) + ' tak kahin bhi ho sakta hai.');
        for (j = i; j < n; j++) {
          delete t.vars.k;
          t.vars.j = j;
          v.ptrs = { i: i, j: j }; v.cls = {};
          for (x = i; x <= j; x++) v.cls[x] = 'hl';
          t.snap(14, 'Beech ka loop END chunta hai: j = ' + j + '. Subarray tay ho gaya: index ' + i + ' se ' + j + ' tak, yaani [' + arr.slice(i, j + 1).join(', ') + ']. End hamesha start se shuru hota hai (j = i), isliye peeche kabhi nahi jaata.');
          for (k = i; k <= j; k++) {
            t.vars.k = k;
            v.ptrs = { i: i, j: j, k: k };
            v.cls[k] = 'ok';
            t.print(arr[k] + '\t');
            t.snap(16, 'Andar ka loop print karta hai: k = ' + k + ', arr[k] = ' + arr[k] + ' print hua, uske baad ek tab.');
          }
          delete t.vars.k;
          t.print('\n');
          count++; perStart++;
          rows[i][2] = perStart;
          v.ptrs = { i: i, j: j };
          t.snap(18, 'k ab j se aage nikal gaya, toh yeh subarray poora print ho gaya. Nayi line. Ab tak ' + count + ' subarrays.');
        }
        delete t.vars.j;
        v.ptrs = { i: i }; v.cls = {};
        t.snap(14, 'j = ' + n + ' ho gaya, jo n ke barabar hai. Start ' + i + ' wale saare ' + (n - i) + ' subarrays ho gaye.');
      }
      delete t.vars.i;
      v.ptrs = {}; tb.hl = -1;
      t.snap(13, 'i = ' + n + ' ho gaya. Koi start nahi bacha, bahar ka loop khatam.');
      var parts = [];
      for (x = n; x >= 1; x--) parts.push(x);
      t.snap(21, 'Program khatam. Kul subarrays = ' + parts.join(' + ') + ' = ' + count + ', yaani n(n+1)/2 = ' + n + ' \u00D7 ' + (n + 1) + ' / 2.');
    }
  });

  /* ---------------------------------------------------------------- subsets */
  function binStr(x, n) {
    var s = '', q;
    for (q = 0; q < n; q++) { s = (x % 2) + s; x = Math.floor(x / 2); }
    return s;
  }
  function showLine(line) { return '"' + line.replace(/\t/g, ' ').replace(/\s+$/, '') + '"'; }

  Viz.register('d06-subsets', {
    title: 'Subsets: i ke bits batate hain kya lena hai',
    code: 'subsets', file: 'day06/subsets.cpp',
    inputs: [{ key: 'arr', label: 'arr', type: 'ints', value: [10, 20, 30], min: 0, max: 99, maxLen: 4 }],
    stdin: function (inp) { return arrStdin(inp.arr); },
    tests: [{ arr: [7] }, { arr: [1, 2] }, { arr: [5, 6, 7, 8] }],
    run: function (inp, t) {
      var arr = inp.arr, n = arr.length, total, i, j, temp, bit, line, all = [];
      t.vars.n = n;
      var v = t.view('arr', { type: 'array', label: 'arr', data: arr.slice(), ptrs: {}, cls: {}, tags: {} });
      t.snap(11, 'n = ' + n + ' aur array padh liya. Har element ke paas do raaste hain: subset mein aana ya na aana.');
      total = 1; t.vars.total = total;
      t.snap(14, 'total = 1 se shuru. Isko n baar 2 se guna karenge, kyunki har element subsets ki ginti ko dugna kar deta hai.');
      for (i = 0; i < n; i++) {
        total = total * 2; t.vars.total = total;
        t.snap(16, 'arr[' + i + '] = ' + arr[i] + ' ke do raaste (lo ya chhodo): total dugna hokar ' + total + ' ho gaya.');
      }
      t.snap(15, 'total = ' + total + ' = 2 ki power ' + n + '. Ab i ko 0 se ' + (total - 1) + ' tak ginenge. Har i ka binary roop ek alag subset hai.');
      var tb = t.view('tbl', { type: 'table', label: 'i, uske bits, aur subset', head: ['i', 'binary', 'subset'], rows: [], hl: -1 });
      for (i = 0; i < total; i++) {
        delete t.vars.j; delete t.vars.bit; delete t.vars.temp;
        t.vars.i = i;
        v.ptrs = {}; v.cls = {}; v.tags = {};
        v.label = 'arr  (i = ' + i + ', binary mein ' + binStr(i, n) + ')';
        line = ''; t.vars.line = '""';
        t.snap(20, 'i = ' + i + '. Is i ki line khaali string se shuru hoti hai.');
        temp = i; t.vars.temp = temp;
        t.snap(21, 'temp = i = ' + i + '. Bits nikalte waqt number kat-ta jaata hai, isliye i ki copy par kaam karte hain. i loop ka counter hai, use nahi chhedna.');
        for (j = n - 1; j >= 0; j--) {
          t.vars.j = j;
          bit = temp % 2; t.vars.bit = bit;
          v.ptrs = { j: j }; v.cls[j] = 'hl';
          t.snap(23, 'j = ' + j + '. bit = temp % 2 = ' + temp + ' % 2 = ' + bit + '. Yeh temp ka sabse daayan bit hai, aur yeh arr[' + j + '] = ' + arr[j] + ' ka faisla hai.');
          temp = Math.floor(temp / 2); t.vars.temp = temp;
          t.snap(24, 'temp = temp / 2 = ' + temp + '. Daayan bit kat gaya. Agli baar % 2 usse pehle wala bit dega.');
          if (bit === 0) {
            line = '-\t' + line; t.vars.line = showLine(line);
            v.cls[j] = 'dim'; v.tags[j] = 'bit 0: chhodo';
            t.snap(26, 'bit 0 hai: ' + arr[j] + ' is subset mein nahi hai. Line ke AAGE "-" joda, kyunki hum daayein se baayein bana rahe hain.');
          } else {
            line = arr[j] + '\t' + line; t.vars.line = showLine(line);
            v.cls[j] = 'ok'; v.tags[j] = 'bit 1: lo';
            t.snap(28, 'bit 1 hai: ' + arr[j] + ' is subset mein hai. to_string ne number ko text banaya aur woh line ke AAGE jud gaya.');
          }
        }
        delete t.vars.j; delete t.vars.bit;
        v.ptrs = {};
        t.print(line + '\n');
        all.push([i, binStr(i, n), line.replace(/\t/g, ' ').replace(/\s+$/, '')]);
        tb.rows = all.slice(-8);
        tb.hl = tb.rows.length - 1;
        tb.label = all.length > 8 ? 'i, uske bits, aur subset (pichhli 8 lines)' : 'i, uske bits, aur subset';
        t.snap(31, 'j = -1 ho gaya, saare ' + n + ' bits padh liye. Line print hui: i = ' + i + ' \u2192 ' + binStr(i, n) + ' \u2192 ' + all[all.length - 1][2] + '.');
      }
      delete t.vars.temp; delete t.vars.line;
      t.vars.i = total;
      v.cls = {}; v.tags = {}; v.label = 'arr';
      t.snap(19, 'i = ' + total + ' ho gaya, jo total ke barabar hai. Loop khatam.');
      delete t.vars.i;
      t.snap(33, 'Program khatam. 0 se ' + (total - 1) + ' tak har number ek alag bit pattern tha, isliye ' + total + ' subsets bane aur koi dobara nahi aaya.');
    }
  });

  /* ---------------------------------------------------------------- binary search */
  function dimRange(v, from, to) { for (var x = from; x <= to; x++) v.cls[x] = 'dim'; }

  Viz.register('d06-binary-search', {
    title: 'Binary Search: har step mein aadha hissa bahar',
    code: 'binary-search', file: 'day06/binary-search.cpp',
    inputs: [
      { key: 'arr', label: 'arr (sorted)', type: 'ints', value: [10, 20, 30, 40, 50, 60, 70], min: -99, max: 999, maxLen: 10 },
      { key: 'd', label: 'd', type: 'int', value: 50, min: -999, max: 9999 }
    ],
    validate: function (inp) { needSorted(inp.arr, false); },
    stdin: function (inp) { return arrStdin(inp.arr) + inp.d + '\n'; },
    tests: [
      { arr: [10, 20, 30, 40, 50, 60, 70], d: 45 },
      { arr: [10, 20, 30, 40, 50, 60, 70], d: 10 },
      { arr: [10, 20, 30, 40, 50, 60, 70], d: 70 },
      { arr: [10, 20, 30, 40, 50, 60, 70], d: 40 },
      { arr: [10, 20, 30, 40, 50, 60, 70], d: 5 },
      { arr: [10, 20, 30, 40, 50, 60, 70], d: 95 },
      { arr: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100], d: 60 },
      { arr: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100], d: 65 },
      { arr: [-5, -5, 0, 3, 3, 8], d: 3 },
      { arr: [7], d: 7 }, { arr: [7], d: 3 }, { arr: [7], d: 9 },
      { arr: [3, 8], d: 8 }, { arr: [3, 8], d: 5 }
    ],
    run: function (inp, t) {
      var arr = inp.arr, n = arr.length, d = inp.d, lo, hi, mid, res = -1, step = 0, rows = [];
      t.vars.n = n; t.vars.d = d;
      var v = t.view('arr', { type: 'array', label: 'arr (sorted)', data: arr.slice(), ptrs: {}, cls: {}, tags: {} });
      t.snap(30, 'n = ' + n + ', array aur d = ' + d + ' padh liye. Array sorted hai, isliye binary search chal sakta hai.');
      delete t.vars.n;
      t.snap(32, 'main ne binarySearch(arr, d) ko bulaya. arr reference se gaya hai, uski copy nahi bani.');
      lo = 0; t.vars.lo = lo; v.ptrs = { lo: lo };
      t.snap(6, 'lo = 0. lo us hisse ka pehla index hai jahan d abhi bhi ho sakta hai.');
      hi = n - 1; t.vars.hi = hi; v.ptrs = { lo: lo, hi: hi };
      t.snap(7, 'hi = ' + hi + ', yaani aakhri index. Abhi search space poora array hai: ' + n + ' elements.');
      var tb = t.view('steps', { type: 'table', label: 'Search space kaise sikudta hai', head: ['step', 'lo', 'hi', 'mid', 'elements bache'], rows: rows, hl: -1 });
      while (true) {
        delete t.vars.mid;
        v.ptrs = { lo: lo, hi: hi };
        if (!(lo <= hi)) {
          t.snap(9, 'lo = ' + lo + ', hi = ' + hi + '. lo <= hi? Nahi. lo aur hi ek doosre ko paar kar gaye, matlab search space khaali ho gaya. Loop khatam.');
          break;
        }
        step++;
        rows.push([step, lo, hi, '', hi - lo + 1]);
        tb.hl = rows.length - 1;
        t.snap(9, 'lo = ' + lo + ', hi = ' + hi + '. lo <= hi? Haan. Abhi ' + (hi - lo + 1) + ' element' + (hi - lo ? 's' : '') + ' bache hain jahan d ho sakta hai.');
        mid = lo + Math.floor((hi - lo) / 2); t.vars.mid = mid;
        rows[rows.length - 1][3] = mid;
        v.ptrs = { lo: lo, hi: hi, mid: mid }; v.cls[mid] = 'hl';
        t.snap(10, 'mid = lo + (hi - lo) / 2 = ' + lo + ' + ' + (hi - lo) + ' / 2 = ' + mid + '. Beech wala element arr[' + mid + '] = ' + arr[mid] + ' hai.');
        if (arr[mid] < d) {
          t.snap(11, 'arr[mid] < d? ' + arr[mid] + ' < ' + d + ': haan. Array sorted hai, toh mid aur uske baayein wale sab d se chhote hain. d wahan ho hi nahi sakta.');
          dimRange(v, lo, mid);
          lo = mid + 1; t.vars.lo = lo;
          v.ptrs = { lo: lo, hi: hi };
          t.snap(12, 'lo = mid + 1 = ' + lo + '. Baayan hissa (mid ke saath) bahar ho gaya. Ab sirf daayein dekhna hai.');
        } else {
          t.snap(11, 'arr[mid] < d? ' + arr[mid] + ' < ' + d + ': nahi. Agla sawaal poocho.');
          if (arr[mid] > d) {
            t.snap(13, 'arr[mid] > d? ' + arr[mid] + ' > ' + d + ': haan. mid aur uske daayein wale sab d se bade hain. d wahan ho hi nahi sakta.');
            dimRange(v, mid, hi);
            hi = mid - 1; t.vars.hi = hi;
            v.ptrs = { lo: lo, hi: hi };
            t.snap(14, 'hi = mid - 1 = ' + hi + '. Daayan hissa (mid ke saath) bahar ho gaya. Ab sirf baayein dekhna hai.');
          } else {
            t.snap(13, 'arr[mid] > d? ' + arr[mid] + ' > ' + d + ': nahi. Na chhota, na bada. Matlab barabar hai.');
            res = mid;
            v.cls[mid] = 'ok'; v.tags[mid] = 'mil gaya';
            t.snap(16, 'arr[' + mid + '] = ' + d + ' mil gaya. return mid: function turant index ' + mid + ' lauta deta hai. Sirf ' + step + ' step lage, ' + n + ' elements mein.');
            break;
          }
        }
      }
      if (res === -1) {
        v.ptrs = {};
        t.snap(19, 'Loop bina return ke khatam hua. Har jagah jahan d ho sakta tha, dekh li gayi. return -1: d array mein nahi hai.');
      }
      delete t.vars.lo; delete t.vars.hi; delete t.vars.mid;
      v.ptrs = {}; tb.hl = -1;
      t.print(res + '\n');
      t.snap(32, 'main mein wapas. binarySearch ne ' + res + ' lautaya aur woh print hua.' + (res === -1 ? '' : ' Linear search ko yahan tak ' + (res + 1) + ' element dekhne padte.'));
      t.snap(33, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- ceil and floor */
  Viz.register('d06-ceil-floor', {
    title: 'Ceil and Floor: binary search jo candidate yaad rakhta hai',
    code: 'ceil-floor', file: 'day06/ceil-floor.cpp',
    inputs: [
      { key: 'arr', label: 'arr (sorted, alag values)', type: 'ints', value: [1, 5, 10, 15, 22, 33, 40, 42, 55, 66], min: 1, max: 999, maxLen: 10 },
      { key: 'd', label: 'd', type: 'int', value: 34, min: 1, max: 9999 }
    ],
    validate: function (inp) { needSorted(inp.arr, true); },
    stdin: function (inp) { return arrStdin(inp.arr) + inp.d + '\n'; },
    tests: [
      { arr: [1, 5, 10, 15, 22, 33, 40, 42, 55, 66], d: 33 },
      { arr: [1, 5, 10, 15, 22, 33, 40, 42, 55, 66], d: 1 },
      { arr: [1, 5, 10, 15, 22, 33, 40, 42, 55, 66], d: 66 },
      { arr: [1, 5, 10, 15, 22, 33, 40, 42, 55, 66], d: 2 },
      { arr: [1, 5, 10, 15, 22, 33, 40, 42, 55, 66], d: 60 },
      { arr: [5, 10, 15, 22], d: 2 },
      { arr: [5, 10, 15, 22], d: 30 },
      { arr: [8], d: 8 }, { arr: [8], d: 3 }, { arr: [8], d: 9 },
      { arr: [4, 9], d: 6 }
    ],
    run: function (inp, t) {
      var arr = inp.arr, n = arr.length, d = inp.d, lo, hi, mid, ceilVal = -1, floorVal = -1, ci = -1, fi = -1, hit = false;
      var v = t.view('arr', { type: 'array', label: 'arr (sorted)', data: arr.slice(), ptrs: {}, cls: {}, tags: {} });
      function paint() {
        var x;
        v.tags = {};
        for (x = 0; x < n; x++) if (v.cls[x] === 'ok') v.cls[x] = 'dim';
        if (fi >= 0) { v.cls[fi] = 'ok'; v.tags[fi] = 'floor'; }
        if (ci >= 0) { v.cls[ci] = 'ok'; v.tags[ci] = (ci === fi ? 'ceil, floor' : 'ceil'); }
      }
      t.vars.n = n; t.vars.d = d;
      t.snap(13, 'n = ' + n + ', sorted array aur d = ' + d + ' padh liye. Hume d ke sabse paas wali do values chahiye: ek upar se (ceil), ek neeche se (floor).');
      lo = 0; t.vars.lo = lo; v.ptrs = { lo: lo };
      t.snap(15, 'lo = 0.');
      hi = n - 1; t.vars.hi = hi; v.ptrs = { lo: lo, hi: hi };
      t.snap(16, 'hi = ' + hi + '. Search space poora array hai.');
      t.vars.ceilVal = ceilVal;
      t.snap(17, 'ceilVal = -1. Matlab abhi tak d se badi koi value nahi dekhi. Agar end tak -1 hi raha, toh ceil hai hi nahi.');
      t.vars.floorVal = floorVal;
      t.snap(18, 'floorVal = -1. Abhi tak d se chhoti koi value nahi dekhi.');
      while (true) {
        delete t.vars.mid;
        v.ptrs = { lo: lo, hi: hi };
        if (!(lo <= hi)) {
          t.snap(20, 'lo = ' + lo + ', hi = ' + hi + '. lo <= hi? Nahi. Search space khaali. d array mein nahi tha, par raaste mein jo candidates yaad rakhe the wahi jawaab hain.');
          break;
        }
        t.snap(20, 'lo = ' + lo + ', hi = ' + hi + '. lo <= hi? Haan. ' + (hi - lo + 1) + ' element' + (hi - lo ? 's' : '') + ' bache hain.');
        mid = lo + Math.floor((hi - lo) / 2); t.vars.mid = mid;
        v.ptrs = { lo: lo, hi: hi, mid: mid }; v.cls[mid] = 'hl';
        t.snap(21, 'mid = ' + lo + ' + ' + (hi - lo) + ' / 2 = ' + mid + '. arr[mid] = ' + arr[mid] + '.');
        if (arr[mid] < d) {
          t.snap(22, 'arr[mid] < d? ' + arr[mid] + ' < ' + d + ': haan. ' + arr[mid] + ' d se chhota hai, toh yeh floor ka candidate hai.');
          floorVal = arr[mid]; t.vars.floorVal = floorVal;
          dimRange(v, lo, mid); fi = mid; paint();
          t.snap(23, 'floorVal = ' + floorVal + '. ' + (mid > lo ? 'Iske baayein wale sab isse bhi chhote hain, yaani d se aur door. ' : '') + 'Isse behtar floor sirf daayein mil sakta hai.');
          lo = mid + 1; t.vars.lo = lo; v.ptrs = { lo: lo, hi: hi };
          t.snap(24, 'lo = mid + 1 = ' + lo + '. Daayein jao: shayad d ke aur paas wali chhoti value mile. Mili toh floorVal ko overwrite kar degi.');
        } else {
          t.snap(22, 'arr[mid] < d? ' + arr[mid] + ' < ' + d + ': nahi.');
          if (arr[mid] > d) {
            t.snap(25, 'arr[mid] > d? ' + arr[mid] + ' > ' + d + ': haan. ' + arr[mid] + ' d se bada hai, toh yeh ceil ka candidate hai.');
            ceilVal = arr[mid]; t.vars.ceilVal = ceilVal;
            dimRange(v, mid, hi); ci = mid; paint();
            t.snap(26, 'ceilVal = ' + ceilVal + '. ' + (mid < hi ? 'Iske daayein wale sab isse bhi bade hain, yaani d se aur door. ' : '') + 'Isse behtar ceil sirf baayein mil sakta hai.');
            hi = mid - 1; t.vars.hi = hi; v.ptrs = { lo: lo, hi: hi };
            t.snap(27, 'hi = mid - 1 = ' + hi + '. Baayein jao: shayad d ke aur paas wali badi value mile.');
          } else {
            t.snap(25, 'arr[mid] > d? ' + arr[mid] + ' > ' + d + ': nahi. Matlab arr[mid] theek d ke barabar hai.');
            ceilVal = arr[mid]; t.vars.ceilVal = ceilVal;
            ci = mid; paint();
            t.snap(29, 'd khud array mein hai. d se bada ya barabar sabse chhota number d hi hai: ceilVal = ' + ceilVal + '.');
            floorVal = arr[mid]; t.vars.floorVal = floorVal;
            fi = mid; paint();
            t.snap(30, 'Aur d se chhota ya barabar sabse bada number bhi d hi hai: floorVal = ' + floorVal + '.');
            hit = true;
            t.snap(31, 'break: isse behtar jawaab ho hi nahi sakta. Loop se bahar.');
            break;
          }
        }
      }
      delete t.vars.mid; delete t.vars.lo; delete t.vars.hi;
      v.ptrs = {};
      t.print(ceilVal + '\n');
      t.snap(35, ceilVal === -1
        ? 'ceilVal -1 hi raha: array mein d se badi ya barabar koi value nahi hai. -1 print hua, yaani "ceil nahi hai".'
        : 'Ceil print hua: ' + ceilVal + (hit ? '.' : '. Yeh d = ' + d + ' se badi values mein sabse chhoti hai.'));
      t.print(floorVal + '\n');
      t.snap(36, floorVal === -1
        ? 'floorVal -1 hi raha: array mein d se chhoti ya barabar koi value nahi hai. -1 print hua, yaani "floor nahi hai".'
        : 'Floor print hua: ' + floorVal + (hit ? '.' : '. Yeh d = ' + d + ' se chhoti values mein sabse badi hai.'));
      t.snap(37, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- first and last index */
  Viz.register('d06-first-last-index', {
    title: 'First and Last Index: match ke baad bhi dhoondhte raho',
    code: 'first-last-index', file: 'day06/first-last-index.cpp',
    inputs: [
      { key: 'arr', label: 'arr (sorted)', type: 'ints', value: [1, 5, 10, 15, 22, 33, 33, 33, 40, 42], min: -99, max: 999, maxLen: 10 },
      { key: 'd', label: 'd', type: 'int', value: 33, min: -999, max: 9999 }
    ],
    validate: function (inp) { needSorted(inp.arr, false); },
    stdin: function (inp) { return arrStdin(inp.arr) + inp.d + '\n'; },
    tests: [
      { arr: [1, 5, 10, 15, 22, 33, 33, 33, 40, 42], d: 20 },
      { arr: [1, 5, 10, 15, 22, 33, 33, 33, 40, 42], d: 15 },
      { arr: [1, 5, 10, 15, 22, 33, 33, 33, 40, 42], d: 1 },
      { arr: [1, 5, 10, 15, 22, 33, 33, 33, 40, 42], d: 42 },
      { arr: [1, 5, 10, 15, 22, 33, 33, 33, 40, 42], d: 0 },
      { arr: [1, 5, 10, 15, 22, 33, 33, 33, 40, 42], d: 50 },
      { arr: [7, 7, 7, 7, 7], d: 7 },
      { arr: [2, 2, 3, 3, 3, 9, 9], d: 2 },
      { arr: [2, 2, 3, 3, 3, 9, 9], d: 9 },
      { arr: [4], d: 4 }, { arr: [4], d: 5 },
      { arr: [6, 6], d: 6 }
    ],
    run: function (inp, t) {
      var arr = inp.arr, n = arr.length, d = inp.d, first = -1, last;
      var v = t.view('arr', { type: 'array', label: 'arr (sorted)', data: arr.slice(), ptrs: {}, cls: {}, tags: {} });
      t.vars.n = n; t.vars.d = d;
      t.snap(51, 'n = ' + n + ', sorted array aur d = ' + d + ' padh liye. d kai baar ho sakta hai. Hume uski pehli aur aakhri jagah chahiye.');
      delete t.vars.n;

      /* isFirst: true runs firstIndex (lines 5-22), false runs lastIndex (lines 24-41) */
      function search(isFirst) {
        var L = isFirst ? 0 : 19, lo, hi, mid, ans = -1, x, name = isFirst ? 'firstIndex' : 'lastIndex';
        function tag(word) {
          v.tags = {};
          if (!isFirst && first >= 0) v.tags[first] = 'first';
          if (ans >= 0) v.tags[ans] = (v.tags[ans] ? v.tags[ans] + ', ' : '') + word;
        }
        v.cls = {};
        tag('ans');
        v.label = name + '(arr, ' + d + ') chal raha hai';
        lo = 0; t.vars.lo = lo; v.ptrs = { lo: lo };
        t.snap(6 + L, name + ' shuru. lo = 0.');
        hi = n - 1; t.vars.hi = hi; v.ptrs = { lo: lo, hi: hi };
        t.snap(7 + L, 'hi = ' + hi + '. Search space poora array.');
        t.vars.ans = ans;
        t.snap(8 + L, 'ans = -1. Agar d kabhi mila hi nahi, toh yahi -1 wapas jayega.');
        while (true) {
          delete t.vars.mid;
          v.ptrs = { lo: lo, hi: hi };
          if (!(lo <= hi)) {
            t.snap(10 + L, 'lo = ' + lo + ', hi = ' + hi + '. lo <= hi? Nahi. Search space khaali. ' + (ans === -1 ? 'd ek baar bhi nahi mila.' : 'Jo aakhri match yaad rakha tha, wahi ' + (isFirst ? 'sabse pehla' : 'sabse aakhri') + ' hai.'));
            break;
          }
          t.snap(10 + L, 'lo = ' + lo + ', hi = ' + hi + '. lo <= hi? Haan. ' + (hi - lo + 1) + ' element' + (hi - lo ? 's' : '') + ' bache hain.');
          mid = lo + Math.floor((hi - lo) / 2); t.vars.mid = mid;
          v.ptrs = { lo: lo, hi: hi, mid: mid };
          v.cls[mid] = 'hl';
          t.snap(11 + L, 'mid = ' + lo + ' + ' + (hi - lo) + ' / 2 = ' + mid + '. arr[mid] = ' + arr[mid] + '.');
          if (arr[mid] < d) {
            t.snap(12 + L, 'arr[mid] < d? ' + arr[mid] + ' < ' + d + ': haan. d daayein hi ho sakta hai.');
            dimRange(v, lo, mid);
            lo = mid + 1; t.vars.lo = lo; v.ptrs = { lo: lo, hi: hi };
            t.snap(13 + L, 'lo = mid + 1 = ' + lo + '. Baayan hissa bahar.');
          } else {
            t.snap(12 + L, 'arr[mid] < d? ' + arr[mid] + ' < ' + d + ': nahi.');
            if (arr[mid] > d) {
              t.snap(14 + L, 'arr[mid] > d? ' + arr[mid] + ' > ' + d + ': haan. d baayein hi ho sakta hai.');
              dimRange(v, mid, hi);
              hi = mid - 1; t.vars.hi = hi; v.ptrs = { lo: lo, hi: hi };
              t.snap(15 + L, 'hi = mid - 1 = ' + hi + '. Daayan hissa bahar.');
            } else {
              t.snap(14 + L, 'arr[mid] > d? ' + arr[mid] + ' > ' + d + ': nahi. Barabar hai: d mil gaya. Par kya yeh ' + (isFirst ? 'PEHLA' : 'AAKHRI') + ' ' + d + ' hai? Abhi pata nahi.');
              if (ans >= 0) v.cls[ans] = 'dim';
              ans = mid; t.vars.ans = ans;
              v.cls[mid] = 'ok'; tag('ans');
              t.snap(17 + L, 'ans = mid = ' + mid + '. Is index ko yaad rakh lo. return nahi karna, kyunki ' + (isFirst ? 'isse pehle' : 'iske baad') + ' bhi ' + d + ' ho sakta hai.');
              if (isFirst) {
                for (x = mid + 1; x <= hi; x++) v.cls[x] = 'dim';
                hi = mid - 1; t.vars.hi = hi;
                v.ptrs = { lo: lo, hi: hi };
                t.snap(18, 'hi = mid - 1 = ' + hi + '. BAAYEIN dhoondhte raho. Wahan ek aur ' + d + ' mila toh ans aur chhota ho jayega. Nahi mila toh ans = ' + ans + ' hi rahega.');
              } else {
                for (x = lo; x < mid; x++) v.cls[x] = 'dim';
                lo = mid + 1; t.vars.lo = lo;
                v.ptrs = { lo: lo, hi: hi };
                t.snap(37, 'lo = mid + 1 = ' + lo + '. DAAYEIN dhoondhte raho. Wahan ek aur ' + d + ' mila toh ans aur bada ho jayega. Nahi mila toh ans = ' + ans + ' hi rahega.');
              }
            }
          }
        }
        delete t.vars.mid;
        v.ptrs = {};
        tag(isFirst ? 'first' : 'last');
        t.snap(21 + L, 'return ans: ' + name + ' ne ' + ans + ' lautaya.');
        delete t.vars.lo; delete t.vars.hi; delete t.vars.ans;
        return ans;
      }

      t.snap(53, 'main ne firstIndex(arr, d) ko bulaya. Yeh d ka sabse baayan index dhoondhega.');
      first = search(true);
      t.print(first + '\n');
      v.label = 'arr (sorted)';
      t.snap(53, 'Pehla index print hua: ' + first + '.');
      t.snap(54, 'Ab lastIndex(arr, d). Wahi binary search, bas match milne par ulti taraf jaata hai.');
      last = search(false);
      t.print(last + '\n');
      v.label = 'arr (sorted)';
      v.cls = {};
      if (first >= 0) {
        for (var x = first; x <= last; x++) v.cls[x] = 'ok';
        v.tags = {};
        if (first === last) v.tags[first] = 'first, last';
        else { v.tags[first] = 'first'; v.tags[last] = 'last'; }
      }
      t.snap(54, 'Aakhri index print hua: ' + last + '.' + (first >= 0 ? ' ' + d + ' kul ' + (last - first + 1) + ' baar hai (last - first + 1).' : ' d array mein nahi hai, isliye dono -1.'));
      t.snap(55, 'Program khatam. Do binary search lage, dono O(log n).');
    }
  });

  /* ---------------------------------------------------------------- 2-D array: read and display */
  Viz.register('d06-matrix-2d', {
    title: '2-D array: row by row bharna aur print karna',
    code: 'matrix-2d', file: 'day06/matrix-2d.cpp',
    inputs: [
      { key: 'n', label: 'n (rows)', type: 'int', value: 2, min: 1, max: 4 },
      { key: 'm', label: 'm (columns)', type: 'int', value: 3, min: 1, max: 5 },
      { key: 'vals', label: 'numbers (row by row)', type: 'ints', value: [11, 12, 13, 21, 22, 23], min: -9, max: 99, maxLen: 20 }
    ],
    validate: function (inp) { needCount('numbers', inp.n, inp.m, inp.vals); },
    stdin: function (inp) { return matStdin(inp.n, inp.m, inp.vals); },
    tests: [
      { n: 1, m: 1, vals: [5] },
      { n: 3, m: 2, vals: [1, 2, 3, 4, 5, 6] },
      { n: 1, m: 4, vals: [9, 8, 7, 6] },
      { n: 4, m: 5, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20] }
    ],
    run: function (inp, t) {
      var n = inp.n, m = inp.m, vals = inp.vals, i, j, rows = [], p = 0;
      t.vars.n = '?'; t.vars.m = '?';
      var src = t.view('in', { type: 'array', label: 'Input stream (cin yahan se ek ek number uthata hai)', idx: false, data: [n, m].concat(vals), ptrs: { cin: 0 }, cls: {} });
      t.snap(17, 'n aur m ke dabbe bane. n = rows ki ginti, m = columns ki ginti.');
      t.vars.n = n; t.vars.m = m;
      src.cls[0] = 'dim'; src.cls[1] = 'dim'; src.ptrs.cin = 2;
      t.snap(18, 'n = ' + n + ', m = ' + m + ' padhe. Table mein ' + n + ' rows aur ' + m + ' columns honge, yaani kul ' + (n * m) + ' dabbe.');
      for (i = 0; i < n; i++) { rows.push([]); for (j = 0; j < m; j++) rows[i].push(0); }
      var g = t.view('arr', { type: 'grid', label: 'arr: ' + n + ' rows \u00D7 ' + m + ' columns', rows: rows, cls: {} });
      t.snap(20, 'vector<vector<int>> arr(n, vector<int>(m)): ' + n + ' rows bani. Har row khud ek vector<int> hai jisme ' + m + ' ints hain. vector apne ints ko 0 se bhar deta hai.');
      for (i = 0; i < n; i++) {
        delete t.vars.j;
        t.vars.i = i;
        t.snap(21, 'Bahar ka loop ROW chunta hai: i = ' + i + '. Ab andar ka loop is row ke saare columns bharega.');
        for (j = 0; j < m; j++) {
          t.vars.j = j;
          rows[i][j] = vals[p];
          g.cls = {}; g.cls[i + ',' + j] = 'hl';
          src.cls[p + 2] = 'dim'; src.ptrs.cin = p + 3;
          t.snap(23, 'cin >> arr[' + i + '][' + j + ']: agla number ' + vals[p] + ' row ' + i + ', column ' + j + ' mein gaya. Pehla bracket row, doosra column.');
          p++;
        }
        delete t.vars.j;
        g.cls = {};
        t.snap(22, 'j = ' + m + ' ho gaya, row ' + i + ' poori bhar gayi.' + (i + 1 < n ? ' Ab agli row.' : ' Yeh aakhri row thi.'));
      }
      delete t.vars.i;
      t.drop('in');
      t.snap(27, 'display(arr) ko bulaya. Parameter const vector<vector<int>>& hai: poori table reference se gayi, ek bhi int copy nahi hua.');
      delete t.vars.n; delete t.vars.m;
      t.vars.n = n;
      t.snap(6, 'display ke andar: n = arr.size() = ' + n + '. Bahar wale vector ka size rows ki ginti hai.');
      t.vars.m = m;
      t.snap(7, 'm = arr[0].size() = ' + m + '. Pehli row ka size columns ki ginti hai.');
      for (i = 0; i < n; i++) {
        delete t.vars.j;
        t.vars.i = i;
        for (j = 0; j < m; j++) {
          t.vars.j = j;
          g.cls[i + ',' + j] = 'hl';
          t.print(rows[i][j] + ' ');
          t.snap(10, 'arr[' + i + '][' + j + '] = ' + rows[i][j] + ' print hua, uske baad ek space.');
          g.cls[i + ',' + j] = 'ok';
        }
        delete t.vars.j;
        t.print('\n');
        t.snap(12, 'Row ' + i + ' khatam, toh nayi line. Nayi line andar wale loop ke BAAD aati hai, par bahar wale loop ke ANDAR.');
      }
      delete t.vars.i; delete t.vars.n; delete t.vars.m;
      t.vars.n = n; t.vars.m = m;
      g.cls = {};
      t.snap(28, 'display khatam, main mein wapas. Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- matrix multiplication */
  Viz.register('d06-matrix-multiplication', {
    title: 'Matrix Multiplication: row guna column',
    code: 'matrix-multiplication', file: 'day06/matrix-multiplication.cpp',
    inputs: [
      { key: 'n1', label: 'n1', type: 'int', value: 2, min: 1, max: 3 },
      { key: 'm1', label: 'm1', type: 'int', value: 3, min: 1, max: 3 },
      { key: 'a', label: 'a', type: 'ints', value: [1, 2, 3, 4, 5, 6], min: 0, max: 9, maxLen: 9 },
      { key: 'n2', label: 'n2', type: 'int', value: 3, min: 1, max: 3 },
      { key: 'm2', label: 'm2', type: 'int', value: 2, min: 1, max: 4 },
      { key: 'b', label: 'b', type: 'ints', value: [1, 0, 0, 1, 2, 1], min: 0, max: 9, maxLen: 12 }
    ],
    validate: function (inp) {
      needCount('a', inp.n1, inp.m1, inp.a);
      needCount('b', inp.n2, inp.m2, inp.b);
    },
    stdin: function (inp) { return matStdin(inp.n1, inp.m1, inp.a) + matStdin(inp.n2, inp.m2, inp.b); },
    tests: [
      { n1: 2, m1: 3, a: [1, 2, 3, 4, 5, 6], n2: 2, m2: 2, b: [1, 0, 0, 1] },
      { n1: 1, m1: 1, a: [7], n2: 1, m2: 1, b: [-3] },
      { n1: 1, m1: 3, a: [1, 2, 3], n2: 3, m2: 1, b: [4, 5, 6] },
      { n1: 3, m1: 1, a: [1, 2, 3], n2: 1, m2: 3, b: [4, 5, 6] },
      { n1: 2, m1: 2, a: [1, -2, 3, 4], n2: 2, m2: 2, b: [0, 1, -1, 2] },
      { n1: 3, m1: 3, a: [1, 0, 0, 0, 1, 0, 0, 0, 1], n2: 3, m2: 4, b: [1, 2, 3, 4, 5, 6, 7, 8, 9, 9, 9, 9] },
      { n1: 3, m1: 2, a: [1, 2, 3, 4, 5, 6], n2: 3, m2: 2, b: [1, 2, 3, 4, 5, 6] }
    ],
    run: function (inp, t) {
      var n1 = inp.n1, m1 = inp.m1, n2 = inp.n2, m2 = inp.m2, i, j, k, r, c;
      var a = toRows(n1, m1, inp.a), b = toRows(n2, m2, inp.b), prd = [];
      t.vars.n1 = n1; t.vars.m1 = m1;
      var ga = t.view('a', { type: 'grid', label: 'a (' + n1 + ' \u00D7 ' + m1 + ')', rows: a, cls: {} });
      t.snap(11, 'Pehli matrix a padh li: n1 = ' + n1 + ' rows, m1 = ' + m1 + ' columns.');
      t.vars.n2 = n2; t.vars.m2 = m2;
      var gb = t.view('b', { type: 'grid', label: 'b (' + n2 + ' \u00D7 ' + m2 + ')', rows: b, cls: {} });
      t.snap(20, 'Doosri matrix b padh li: n2 = ' + n2 + ' rows, m2 = ' + m2 + ' columns.');
      if (m1 !== n2) {
        t.snap(24, 'm1 != n2? ' + m1 + ' != ' + n2 + ': haan. a ki har row mein ' + m1 + ' numbers hain, par b ke har column mein ' + n2 + '. Jodiyan poori nahi banti, isliye guna ho hi nahi sakta.');
        t.print('Invalid input\n');
        t.snap(25, '"Invalid input" print hua.');
        t.snap(26, 'return 0: program yahin khatam. Neeche ka guna wala code chalta hi nahi.');
        return;
      }
      t.snap(24, 'm1 != n2? ' + m1 + ' != ' + n2 + ': nahi, dono barabar hain. a ki har row mein ' + m1 + ' numbers aur b ke har column mein bhi ' + n2 + ': har number ko uska saathi mil jayega.');
      for (i = 0; i < n1; i++) { prd.push([]); for (j = 0; j < m2; j++) prd[i].push(0); }
      var gp = t.view('prd', { type: 'grid', label: 'prd (' + n1 + ' \u00D7 ' + m2 + ')', rows: prd, cls: {} });
      for (r = 0; r < n1; r++) for (c = 0; c < m2; c++) gp.cls[r + ',' + c] = 'dim';
      t.snap(29, 'prd bani: n1 \u00D7 m2 = ' + n1 + ' \u00D7 ' + m2 + '. Rows a se aati hain, columns b se. vector ne sab dabbe 0 se bhar diye, isliye seedha += kar sakte hain.');
      for (i = 0; i < n1; i++) {
        for (j = 0; j < m2; j++) {
          delete t.vars.k;
          t.vars.i = i; t.vars.j = j;
          ga.cls = {}; gb.cls = {};
          for (r = 0; r < n1; r++) for (c = 0; c < m1; c++) if (r !== i) ga.cls[r + ',' + c] = 'dim';
          for (r = 0; r < n2; r++) for (c = 0; c < m2; c++) if (c !== j) gb.cls[r + ',' + c] = 'dim';
          ga.label = 'a (' + n1 + ' \u00D7 ' + m1 + '): row ' + i;
          gb.label = 'b (' + n2 + ' \u00D7 ' + m2 + '): column ' + j;
          gp.cls[i + ',' + j] = 'hl';
          t.snap(31, 'i = ' + i + ', j = ' + j + ': prd[' + i + '][' + j + '] banana hai. Iske liye a ki ROW ' + i + ' aur b ka COLUMN ' + j + ' chahiye. Baaki sab halka kar diya hai.');
          for (k = 0; k < m1; k++) {
            t.vars.k = k;
            for (c = 0; c < m1; c++) delete ga.cls[i + ',' + c];
            for (r = 0; r < n2; r++) delete gb.cls[r + ',' + j];
            ga.cls[i + ',' + k] = 'hl'; gb.cls[k + ',' + j] = 'hl';
            var old = prd[i][j];
            prd[i][j] += a[i][k] * b[k][j];
            t.snap(33, 'k = ' + k + ': a[' + i + '][' + k + '] \u00D7 b[' + k + '][' + j + '] = ' + a[i][k] + ' \u00D7 ' + b[k][j] + ' = ' + (a[i][k] * b[k][j]) + '. prd[' + i + '][' + j + '] = ' + old + ' + ' + (a[i][k] * b[k][j]) + ' = ' + prd[i][j] + '. k row mein daayein chalta hai aur column mein neeche.');
          }
          delete t.vars.k;
          for (c = 0; c < m1; c++) delete ga.cls[i + ',' + c];
          for (r = 0; r < n2; r++) delete gb.cls[r + ',' + j];
          gp.cls[i + ',' + j] = 'ok';
          t.snap(32, 'k = ' + m1 + ' ho gaya: row aur column dono khatam. prd[' + i + '][' + j + '] = ' + prd[i][j] + ' pakka ho gaya.');
        }
      }
      delete t.vars.i; delete t.vars.j;
      ga.cls = {}; gb.cls = {};
      ga.label = 'a (' + n1 + ' \u00D7 ' + m1 + ')';
      gb.label = 'b (' + n2 + ' \u00D7 ' + m2 + ')';
      t.snap(30, 'i = ' + n1 + ' ho gaya. prd ke saare ' + (n1 * m2) + ' dabbe bhar gaye. Ab print.');
      for (i = 0; i < n1; i++) {
        for (j = 0; j < m2; j++) t.print(prd[i][j] + ' ');
        t.print('\n');
        t.snap(42, 'prd ki row ' + i + ' print hui: ' + prd[i].join(' ') + '.');
      }
      t.snap(44, 'Program khatam. Kul ' + (n1 * m2 * m1) + ' guna hue: n1 \u00D7 m2 \u00D7 m1 = ' + n1 + ' \u00D7 ' + m2 + ' \u00D7 ' + m1 + '.');
    }
  });

  /* ---------------------------------------------------------------- wave traversal */
  Viz.register('d06-wave-traversal', {
    title: 'Wave Traversal: even column neeche, odd column upar',
    code: 'wave-traversal', file: 'day06/wave-traversal.cpp',
    inputs: [
      { key: 'n', label: 'n (rows)', type: 'int', value: 3, min: 1, max: 4 },
      { key: 'm', label: 'm (columns)', type: 'int', value: 4, min: 1, max: 5 },
      { key: 'vals', label: 'numbers (row by row)', type: 'ints', value: [11, 12, 13, 14, 21, 22, 23, 24, 31, 32, 33, 34], min: -9, max: 99, maxLen: 20 }
    ],
    validate: function (inp) { needCount('numbers', inp.n, inp.m, inp.vals); },
    stdin: function (inp) { return matStdin(inp.n, inp.m, inp.vals); },
    tests: [
      { n: 1, m: 1, vals: [5] },
      { n: 1, m: 4, vals: [1, 2, 3, 4] },
      { n: 4, m: 1, vals: [1, 2, 3, 4] },
      { n: 2, m: 2, vals: [1, 2, 3, 4] },
      { n: 3, m: 3, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
      { n: 4, m: 5, vals: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20] }
    ],
    run: function (inp, t) {
      var n = inp.n, m = inp.m, arr = toRows(n, m, inp.vals), i, j, seq = [];
      var base = 'arr (' + n + ' \u00D7 ' + m + ')';
      t.vars.n = n; t.vars.m = m;
      var g = t.view('arr', { type: 'grid', label: base, rows: arr, cls: {} });
      var o = t.view('seq', { type: 'array', label: 'Ab tak print hue numbers', idx: false, data: seq, cls: {} });
      t.snap(11, 'n = ' + n + ', m = ' + m + ' aur matrix padh li. Ab column by column chalna hai, isliye is baar BAHAR wala loop column ka hoga.');
      function visit(line) {
        t.vars.i = i;
        g.cls[i + ',' + j] = 'hl';
        seq.push(arr[i][j]);
        o.cls = {}; o.cls[seq.length - 1] = 'hl';
        t.print(arr[i][j] + '\n');
        t.snap(line, 'i = ' + i + ': arr[' + i + '][' + j + '] = ' + arr[i][j] + ' print hua. Column wahi hai (j = ' + j + '), sirf row badal rahi hai.');
        g.cls[i + ',' + j] = 'ok';
      }
      for (j = 0; j < m; j++) {
        delete t.vars.i;
        t.vars.j = j;
        g.label = base + ': column ' + j;
        t.snap(15, 'Bahar ka loop COLUMN chunta hai: j = ' + j + '.');
        if (j % 2 === 0) {
          g.label = base + ': column ' + j + ' (even), upar se neeche \u2193';
          t.snap(16, 'j % 2 == 0? ' + j + ' % 2 = 0: haan, even column. Isme upar se neeche chalna hai: i = 0 se ' + (n - 1) + ' tak.');
          for (i = 0; i < n; i++) visit(18);
        } else {
          g.label = base + ': column ' + j + ' (odd), neeche se upar \u2191';
          t.snap(16, 'j % 2 == 0? ' + j + ' % 2 = 1: nahi, odd column. Isme neeche se upar chalna hai: i = ' + (n - 1) + ' se 0 tak.');
          for (i = n - 1; i >= 0; i--) visit(22);
        }
      }
      delete t.vars.i;
      t.vars.j = m;
      g.label = base; o.cls = {};
      t.snap(15, 'j = ' + m + ' ho gaya. Saare columns ho gaye.');
      delete t.vars.j;
      t.snap(26, 'Program khatam. Har dabba theek ek baar print hua: kul ' + (n * m) + ' numbers.');
    }
  });
})(typeof window !== 'undefined' ? window.Viz : globalThis.Viz);

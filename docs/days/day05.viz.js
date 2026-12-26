/* Day 5 animations. Each run() executes the same steps as the C++ file and records frames.
 * Line numbers point into code/day05/<file>.cpp. Checked by: node tools/check.js 5 */
(function (Viz) {
  'use strict';

  var NB = '\u00A0';

  function list(a) { return '[' + a.join(', ') + ']'; }

  /* "n padha, array bhar gaya" ke do frames. Array view lauta deta hai. */
  function readArr(t, name, src, lineN, lineFill, label) {
    t.vars.n = src.length;
    t.snap(lineN, 'n = ' + src.length + ' padha. Itne hi numbers aage aayenge.');
    var v = t.view(name, { type: 'array', label: label || name, data: src.slice(), ptrs: {}, cls: {}, tags: {} });
    t.snap(lineFill, 'vector<int> ' + name + '(n) ne ' + src.length + ' dabbe banaye aur loop ne unhe input se bhar diya: ' + list(src) + '.');
    return v;
  }

  /* ---------------------------------------------------------------- lesson 1: array basics */
  Viz.register('d05-array-basics', {
    title: 'Array: n numbers padho, phir print karo',
    code: 'array-basics', file: 'day05/array-basics.cpp',
    inputs: [{ key: 'arr', label: 'numbers', type: 'ints', value: [10, 20, 30, 40, 50], min: -99, max: 999, maxLen: 8 }],
    stdin: function (inp) { return inp.arr.length + '\n' + inp.arr.join('\n') + '\n'; },
    tests: [{ arr: [7] }, { arr: [-5, 0, 5, 999, -99, 1, 2, 3] }],
    run: function (inp, t) {
      var src = inp.arr, n = src.length, i, arr = [], addr = {};
      var inV = t.view('in', {
        type: 'array', label: 'Keyboard se aaya input (pehle n, phir n numbers)', idx: false,
        data: [n].concat(src), ptrs: { cin: 0 }, cls: {}
      });
      t.vars.n = '?';
      t.snap(6, 'n naam ka dabba bana. Yeh batayega ki array mein kitne numbers honge.');
      t.vars.n = n; inV.cls[0] = 'dim'; inV.ptrs.cin = 1;
      t.snap(7, 'cin ne n = ' + n + ' padha.');
      for (i = 0; i < n; i++) { arr.push(0); addr[i] = '@' + (1000 + 4 * i); }
      var v = t.view('arr', {
        type: 'array', label: 'arr: ' + n + ' dabbe, memory mein ek ke baad ek (neeche index, phir address)',
        data: arr, ptrs: {}, cls: {}, tags: addr
      });
      t.snap(9, 'vector<int> arr(n): ek hi naam ke ' + n + ' dabbe ek saath ban gaye. vector unhe 0 se bhar deta hai. Maan lo pehla dabba address 1000 par hai. Har int 4 bytes ka hai, isliye agla 1004 par, phir 1008 par.');
      for (i = 0; i < n; i++) {
        t.vars.i = i; v.ptrs = { i: i };
        t.snap(10, 'i = ' + i + '. ' + i + ' < ' + n + ' sach hai. Is chakkar mein arr[' + i + '] bharna hai.');
        arr[i] = src[i]; v.cls[i] = 'hl';
        inV.cls[i + 1] = 'dim'; inV.ptrs.cin = i + 2;
        t.snap(11, 'cin >> arr[' + i + ']: ' + src[i] + ' index ' + i + ' wale dabbe mein gaya. Dabba dhoondhna nahi pada: address = 1000 + ' + i + ' \u00D7 4 = ' + (1000 + 4 * i) + '. Ek hi hisaab, isliye O(1).');
        delete v.cls[i];
      }
      t.vars.i = n; v.ptrs = {};
      t.snap(10, 'i = ' + n + '. ' + n + ' < ' + n + ' jhooth hai, loop khatam. Aakhri index ' + (n - 1) + ' hai. arr[' + n + '] naam ka koi dabba nahi hai.');
      delete t.vars.i;
      t.drop('in');
      for (i = 0; i < n; i++) {
        t.vars.i = i; v.ptrs = { i: i }; v.cls = {}; v.cls[i] = 'hl';
        t.snap(14, 'Print wala loop: i = ' + i + '. arr.size() = ' + n + ' hai, toh ' + i + ' < ' + n + ' sach hai.');
        t.print(arr[i] + '\n');
        t.snap(15, 'arr[' + i + '] = ' + arr[i] + ' print hua.');
      }
      t.vars.i = n; v.ptrs = {}; v.cls = {};
      t.snap(14, 'i = ' + n + ' ho gaya, jo arr.size() ke barabar hai. Loop khatam.');
      delete t.vars.i;
      t.snap(17, 'Program khatam. main() khatam hote hi vector apni memory khud wapas kar deta hai.');
    }
  });

  /* ---------------------------------------------------------------- lesson 2: memory, by value vs by reference */
  Viz.register('d05-array-memory', {
    title: 'By value ya by reference: kaunsa array badla?',
    code: 'array-memory', file: 'day05/array-memory.cpp',
    inputs: [{ key: 'marks', label: 'marks', type: 'ints', value: [10, 20, 30], min: -99, max: 999, maxLen: 5 }],
    stdin: function (inp) { return inp.marks.length + '\n' + inp.marks.join(' ') + '\n'; },
    tests: [{ marks: [5] }, { marks: [99, 1, 2, 3, 4] }],
    run: function (inp, t) {
      var src = inp.marks, n = src.length, i, A = [], B;
      var frames = [{ name: 'main()', vars: {}, note: '' }];
      t.view('cs', { type: 'stack', label: 'Stack (function ke frames)', frames: frames });
      t.snap(20, 'Program main() se shuru hua. Stack par main ka frame bana. Function ke local variables isi frame mein rehte hain.');
      frames[0].vars.n = n;
      t.snap(22, 'n = ' + n + ' padha. n ek chhota int hai, woh seedha main ke frame mein rakha hai.');
      for (i = 0; i < n; i++) A.push(0);
      var vA = t.view('A', { type: 'array', label: 'Heap: array A (main ka marks isi ko pakde hai)', data: A, ptrs: {}, cls: {}, tags: {} });
      frames[0].vars.marks = '\u2192 array A (size ' + n + ')';
      t.snap(23, 'vector<int> marks(n): frame mein sirf ek chhota vector object bana (size aur ek pointer). ' + n + ' dabbe heap par bane. marks unhe pakde hue hai.');
      for (i = 0; i < n; i++) A[i] = src[i];
      t.vars['marks[0]'] = A[0];
      t.snap(25, 'Loop ne input se array A bhar diya: ' + list(A) + '.');

      /* by value */
      frames[0].note = 'line 28 par ruka hai';
      t.snap(28, 'changeCopy(marks) call hua. Parameter "vector<int> arr" hai, yaani by value. Ab poore array ki copy banegi.');
      B = A.slice();
      frames.push({ name: 'changeCopy(arr)', vars: { arr: '\u2192 array B (copy)' }, note: 'by value' });
      var vB = t.view('B', { type: 'array', label: 'Heap: array B (changeCopy ke arr ki apni copy)', data: B, ptrs: {}, cls: {}, tags: {} });
      t.vars['arr[0]'] = B[0];
      t.snap(12, 'Naya frame bana aur heap par naya array B bana. A ke ' + n + ' elements ek ek karke B mein copy hue. Yeh O(n) time aur O(n) memory ka kharcha hai.');
      B[0] = 99; vB.cls[0] = 'hl'; vB.tags[0] = 'badla';
      t.vars['arr[0]'] = 99;
      t.snap(13, 'arr[0] = 99: yeh change array B mein hua. Array A ko dekho: marks[0] ab bhi ' + A[0] + ' hai.');
      frames.pop(); t.drop('B'); delete t.vars['arr[0]'];
      frames[0].note = '';
      t.snap(14, 'changeCopy khatam. Uska frame hata, aur array B bhi mit gaya. 99 usi ke saath chala gaya. main ke array A ko kisi ne chhua hi nahi.');

      function display(line) {
        frames[0].note = 'line ' + line + ' par ruka hai';
        frames.push({ name: 'display(arr)', vars: { arr: 'marks ka doosra naam \u2192 array A' }, note: 'const reference: sirf padh sakta hai' });
        t.snap(5, 'display(marks) call hua. Parameter "const vector<int>&" hai. Koi copy nahi bani, arr seedha array A ko dekh raha hai. const ki wajah se yeh use badal nahi sakta.');
        t.print(A.join(' ') + ' ');
        t.snap(7, 'Loop ne array A ke saare elements space ke saath print kiye.');
        t.print('\n');
        frames.pop(); frames[0].note = '';
        t.snap(9, 'Nayi line print hui aur display khatam.');
      }
      display(29);

      /* by reference */
      frames[0].note = 'line 31 par ruka hai';
      t.snap(31, 'Ab changeOriginal(marks) call hua. Parameter "vector<int>& arr" hai. & ka matlab: by reference.');
      frames.push({ name: 'changeOriginal(arr)', vars: { arr: 'marks ka doosra naam \u2192 array A' }, note: 'by reference' });
      t.vars['arr[0]'] = A[0];
      t.snap(16, 'Naya frame bana, par heap par koi naya array nahi bana. arr koi alag vector nahi hai, woh main ke marks ka hi doosra naam hai. Kharcha O(1).');
      A[0] = 99; vA.cls[0] = 'hl'; vA.tags[0] = 'badla';
      t.vars['arr[0]'] = 99; t.vars['marks[0]'] = 99;
      t.snap(17, 'arr[0] = 99: is baar change seedha array A mein hua. arr[0] aur marks[0] ek hi dabba hain.');
      frames.pop(); delete t.vars['arr[0]'];
      frames[0].note = '';
      t.snap(18, 'changeOriginal khatam. Frame hata, par array A wahin hai aur 99 bhi wahin hai. main ko change dikhega.');
      delete vA.cls[0];
      display(32);
      t.snap(33, 'Program khatam. Pehli line mein purana array chhapa (by value ne kuch nahi badla). Doosri line mein 99 dikha (by reference ne asli array badla).');
    }
  });

  /* ---------------------------------------------------------------- span */
  Viz.register('d05-span', {
    title: 'Span: ek hi chakkar mein largest aur smallest',
    code: 'span', file: 'day05/span.cpp',
    inputs: [{ key: 'arr', label: 'array', type: 'ints', value: [15, 30, 40, 4, 11, 9], min: -99, max: 999, maxLen: 8 }],
    stdin: function (inp) { return inp.arr.length + '\n' + inp.arr.join('\n') + '\n'; },
    inConstraints: function (inp) { return inp.arr.every(function (x) { return x >= 0; }); },
    tests: [{ arr: [5] }, { arr: [1, 2, 3, 4] }, { arr: [9, 7, 3] }, { arr: [-5, -2, -9] }, { arr: [4, 4, 4] }],
    run: function (inp, t) {
      var arr = inp.arr, n = arr.length, i, largest, smallest, li = 0, si = 0;
      var v = readArr(t, 'arr', arr, 21, 24, 'arr');
      function tags() {
        v.tags = {};
        if (li === si) v.tags[li] = 'largest, smallest';
        else { v.tags[li] = 'largest'; v.tags[si] = 'smallest'; }
      }
      t.snap(27, 'findSpan(arr) call hua. arr const reference se gaya hai: koi copy nahi, aur function use badal nahi sakta.');
      delete t.vars.n;
      largest = arr[0]; t.vars.largest = largest; v.cls[0] = 'hl';
      v.tags[0] = 'largest';
      t.snap(6, 'largest = arr[0] = ' + largest + '. Ab tak sirf ek element dekha hai, toh wahi sabse bada hai.');
      smallest = arr[0]; t.vars.smallest = smallest; tags();
      t.snap(7, 'smallest = arr[0] = ' + smallest + '. Wahi sabse chhota bhi hai.');
      delete v.cls[0];
      for (i = 1; i < n; i++) {
        t.vars.i = i; v.ptrs = { i: i }; v.cls = {}; v.cls[i] = 'hl';
        t.snap(8, 'i = ' + i + '. arr[' + i + '] = ' + arr[i] + ' ko ab tak ke largest aur smallest se milao.');
        if (arr[i] > largest) {
          t.snap(9, 'Kya ' + arr[i] + ' > largest (' + largest + ')? Haan. Naya sabse bada mila.');
          largest = arr[i]; li = i; t.vars.largest = largest; tags();
          t.snap(10, 'largest = ' + largest + '.');
        } else {
          t.snap(9, 'Kya ' + arr[i] + ' > largest (' + largest + ')? Nahi. largest wahi rahega.');
        }
        if (arr[i] < smallest) {
          t.snap(12, 'Kya ' + arr[i] + ' < smallest (' + smallest + ')? Haan. Naya sabse chhota mila.');
          smallest = arr[i]; si = i; t.vars.smallest = smallest; tags();
          t.snap(13, 'smallest = ' + smallest + '.');
        } else {
          t.snap(12, 'Kya ' + arr[i] + ' < smallest (' + smallest + ')? Nahi. smallest wahi rahega.');
        }
      }
      t.vars.i = n; v.ptrs = {}; v.cls = {};
      v.cls[li] = 'ok'; if (si !== li) v.cls[si] = 'ok';
      t.snap(8, 'i = ' + n + '. ' + n + ' < ' + n + ' jhooth hai. Poora array ek baar dekh liya.');
      delete t.vars.i;
      t.snap(16, 'span = largest - smallest = ' + largest + ' - ' + smallest + ' = ' + (largest - smallest) + '. Yahi return hoga.');
      t.print((largest - smallest) + '\n');
      t.snap(27, 'main ne ' + (largest - smallest) + ' print kiya.');
      t.snap(28, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- find element */
  Viz.register('d05-find-element', {
    title: 'Find Element: baayein se daayein, pehla match',
    code: 'find-element', file: 'day05/find-element.cpp',
    inputs: [
      { key: 'arr', label: 'array', type: 'ints', value: [15, 30, 40, 4, 11, 9], min: -99, max: 999, maxLen: 8 },
      { key: 'd', label: 'd', type: 'int', value: 40, min: -99, max: 999 }
    ],
    stdin: function (inp) { return inp.arr.length + '\n' + inp.arr.join('\n') + '\n' + inp.d + '\n'; },
    tests: [
      { arr: [15, 30, 40, 4, 11, 9], d: 100 }, { arr: [15, 30, 40, 4, 11, 9], d: 15 },
      { arr: [15, 30, 40, 4, 11, 9], d: 9 }, { arr: [7, 3, 7, 7], d: 7 }, { arr: [5], d: 5 }, { arr: [5], d: 6 }
    ],
    run: function (inp, t) {
      var arr = inp.arr, n = arr.length, d = inp.d, i, ans = -1;
      var v = readArr(t, 'arr', arr, 16, 19, 'arr');
      t.vars.d = d;
      t.snap(22, 'd = ' + d + ' padha. Isi ko array mein dhoondhna hai.');
      t.snap(24, 'findElement(arr, d) call hua. arr const reference se gaya, d by value (ek chhota int copy karna sasta hai).');
      delete t.vars.n;
      for (i = 0; i < n; i++) {
        t.vars.i = i; v.ptrs = { i: i }; v.cls[i] = 'hl';
        t.snap(6, 'i = ' + i + '. ' + i + ' < ' + n + ' sach hai. arr[' + i + '] ko dekho.');
        if (arr[i] === d) {
          v.cls[i] = 'ok'; v.tags[i] = 'mil gaya';
          t.snap(7, 'Kya arr[' + i + '] = ' + arr[i] + ' barabar hai d = ' + d + ' ke? Haan.');
          ans = i;
          t.snap(8, 'return ' + i + ': index lauta diya. return function ko turant khatam kar deta hai, isliye aage ke elements dekhe hi nahi jayenge. Isi wajah se pehla index milta hai.');
          break;
        }
        v.cls[i] = 'dim';
        t.snap(7, 'Kya arr[' + i + '] = ' + arr[i] + ' barabar hai d = ' + d + ' ke? Nahi. Aage badho.');
      }
      if (ans < 0) {
        t.vars.i = n; v.ptrs = {};
        t.snap(6, 'i = ' + n + '. ' + n + ' < ' + n + ' jhooth hai. Poora array dekh liya, ' + d + ' kahin nahi mila.');
        delete t.vars.i;
        t.snap(11, 'Loop poora chal gaya aur return nahi hua. Matlab d array mein hai hi nahi. return -1.');
      }
      delete t.vars.i; v.ptrs = {};
      t.print(ans + '\n');
      t.snap(24, 'main ne ' + ans + ' print kiya.');
      t.snap(25, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- bar chart */
  Viz.register('d05-bar-chart', {
    title: 'Bar Chart: upar ki manzil se neeche tak',
    code: 'bar-chart', file: 'day05/bar-chart.cpp',
    inputs: [{ key: 'arr', label: 'array', type: 'ints', value: [3, 1, 0, 7, 5], min: 0, max: 8, maxLen: 7 }],
    stdin: function (inp) { return inp.arr.length + '\n' + inp.arr.join('\n') + '\n'; },
    tests: [{ arr: [0] }, { arr: [0, 0, 0] }, { arr: [1] }, { arr: [8, 1, 8] }, { arr: [1, 2, 3, 4, 5, 6, 7] }, { arr: [2, 2] }],
    run: function (inp, t) {
      var arr = inp.arr, n = arr.length, i, level, tallest, r, c, rows = [];
      var v = readArr(t, 'arr', arr, 7, 10, 'arr (har element = ek bar ki oonchai)');
      tallest = arr[0]; t.vars.tallest = tallest; v.tags[0] = 'tallest'; v.cls[0] = 'hl';
      t.snap(13, 'Pehle sabse ooncha bar chahiye, kyunki chart utni hi lines ka hoga. Shuruaat: tallest = arr[0] = ' + tallest + '.');
      for (i = 1; i < n; i++) {
        t.vars.i = i; v.ptrs = { i: i }; v.cls = {}; v.cls[i] = 'hl';
        if (arr[i] > tallest) {
          t.snap(15, 'Kya arr[' + i + '] = ' + arr[i] + ' > tallest (' + tallest + ')? Haan.');
          tallest = arr[i]; t.vars.tallest = tallest; v.tags = {}; v.tags[i] = 'tallest';
          t.snap(16, 'tallest = ' + tallest + '.');
        } else {
          t.snap(15, 'Kya arr[' + i + '] = ' + arr[i] + ' > tallest (' + tallest + ')? Nahi.');
        }
      }
      delete t.vars.i; v.ptrs = {}; v.cls = {};
      t.snap(18, 'Sabse ooncha bar ' + tallest + ' ka hai. Chart mein ' + tallest + ' lines hongi.');
      v.tags = {};

      var g = null;
      if (tallest >= 1) {
        for (r = 0; r < tallest; r++) {
          rows.push([tallest - r]);
          for (c = 0; c < n; c++) rows[r].push('');
        }
        g = t.view('chart', {
          type: 'grid', label: 'Screen. Pehla column level ka number hai (woh print nahi hota). Dot = khaali jagah, sirf tab',
          rows: rows, cls: {}
        });
        for (r = 0; r < tallest; r++) g.cls[r + ',0'] = 'dim';
      }
      for (level = tallest; level >= 1; level--) {
        r = tallest - level;
        t.vars.level = level; delete t.vars.i; v.ptrs = {}; v.cls = {};
        t.snap(20, 'level = ' + level + '. Is line mein unhi bars ka star aayega jo kam se kam ' + level + ' oonche hain.');
        for (i = 0; i < n; i++) {
          t.vars.i = i; v.ptrs = { i: i }; v.cls = {}; v.cls[i] = 'hl';
          if (arr[i] >= level) {
            rows[r][i + 1] = '*'; g.cls[r + ',' + (i + 1)] = 'ok';
            t.print('*\t');
            t.snap(23, 'arr[' + i + '] = ' + arr[i] + ' >= ' + level + '? Haan. Yeh bar is level tak pahunchta hai: star aur ek tab.');
          } else {
            rows[r][i + 1] = ' ';
            t.print('\t');
            t.snap(25, 'arr[' + i + '] = ' + arr[i] + ' >= ' + level + '? Nahi. Yeh bar itna ooncha nahi hai: sirf tab, taaki agla bar apne column mein rahe.');
          }
        }
        delete t.vars.i; v.ptrs = {}; v.cls = {};
        t.print('\n');
        t.snap(28, 'Level ' + level + ' ki line poori hui. Nayi line.');
      }
      t.vars.level = 0;
      t.snap(20, tallest >= 1
        ? 'level = 0. 0 >= 1 jhooth hai, loop khatam. Level 0 print nahi hota, isliye 0 oonchai wale bar ka koi star nahi hai.'
        : 'tallest 0 hai, toh level = 0 se shuru hua aur 0 >= 1 pehle hi jhooth hai. Kuch print nahi hoga.');
      delete t.vars.level;
      t.snap(30, 'Program khatam. Chart upar se neeche print hua, par bars neeche se upar khade dikhte hain.');
    }
  });

  /* ---------------------------------------------------------------- sum of two arrays */
  function padded(arr, w) {
    var data = [], idx = [], p = w - arr.length, i;
    for (i = 0; i < p; i++) { data.push(NB); idx.push(NB); }
    for (i = 0; i < arr.length; i++) { data.push(arr[i]); idx.push(i); }
    return { data: data, idx: idx, pad: p };
  }
  function dimPad(v, p) { for (var i = 0; i < p; i++) v.cls[i] = 'dim'; }
  function at(pad, i) { return i >= 0 ? pad + i : -1; }

  Viz.register('d05-sum-of-two-arrays', {
    title: 'Sum of Two Arrays: daayein se baayein, carry ke saath',
    code: 'sum-of-two-arrays', file: 'day05/sum-of-two-arrays.cpp',
    inputs: [
      { key: 'a1', label: 'a1', type: 'ints', value: [3, 1, 0, 7, 5], min: 0, max: 9, maxLen: 6 },
      { key: 'a2', label: 'a2', type: 'ints', value: [1, 1, 1, 1, 1, 1], min: 0, max: 9, maxLen: 6 }
    ],
    stdin: function (inp) { return inp.a1.length + '\n' + inp.a1.join('\n') + '\n' + inp.a2.length + '\n' + inp.a2.join('\n') + '\n'; },
    tests: [
      { a1: [9, 9, 9], a2: [1] }, { a1: [1], a2: [9, 9, 9] }, { a1: [0], a2: [0] }, { a1: [5], a2: [5] },
      { a1: [1, 2, 3], a2: [4, 5, 6] }, { a1: [9, 9, 9, 9, 9, 9], a2: [9, 9, 9, 9, 9, 9] }, { a1: [2, 8], a2: [1, 0, 7, 2] }
    ],
    run: function (inp, t) {
      var a1 = inp.a1, a2 = inp.a2, n1 = a1.length, n2 = a2.length;
      var m = n1 > n2 ? n1 : n2, W = m + 1, i, j, k, d, carry, p, sum = [];
      for (p = 0; p < m; p++) sum.push(0);
      var p1 = padded(a1, W), p2 = padded(a2, W), ps = padded(sum, W);

      t.vars.n1 = n1;
      var v1 = t.view('a1', { type: 'array', label: 'a1 (daayein kinaare se seedh mein rakha hai, jaise copy mein jodte hain)', data: p1.data, idx: p1.idx, ptrs: {}, cls: {}, tags: {} });
      dimPad(v1, p1.pad);
      t.snap(15, 'n1 = ' + n1 + ' padha. readArray(a1) ne a1 bhara: ' + list(a1) + '. readArray ka parameter vector<int>& hai, isliye usne main ka hi array bhara.');
      t.vars.n2 = n2;
      var v2 = t.view('a2', { type: 'array', label: 'a2', data: p2.data, idx: p2.idx, ptrs: {}, cls: {}, tags: {} });
      dimPad(v2, p2.pad);
      t.snap(20, 'n2 = ' + n2 + ' padha aur a2 bhara: ' + list(a2) + '. Dono mein sabse bada digit index 0 par hai, ikai ka digit aakhri index par.');
      var vs = t.view('sum', { type: 'array', label: 'sum (size = max(n1, n2) = ' + m + ')', data: ps.data, idx: ps.idx, ptrs: {}, cls: {}, tags: {} });
      for (p = 0; p < W; p++) vs.cls[p] = 'dim';
      t.snap(22, 'Jawaab ke liye sum array bana. Size = dono mein se bade wala = ' + m + '. Abhi sab 0 hai.');
      carry = 0; t.vars.carry = carry;
      t.snap(23, 'carry = 0. Shuru mein haath mein kuch nahi hai.');
      i = n1 - 1; j = n2 - 1; k = m - 1;
      t.vars.i = i; t.vars.j = j; t.vars.k = k;
      function place() {
        v1.ptrs = {}; v2.ptrs = {}; vs.ptrs = {};
        if (i >= 0) v1.ptrs.i = at(p1.pad, i);
        if (j >= 0) v2.ptrs.j = at(p2.pad, j);
        if (k >= 0) { vs.ptrs.k = at(ps.pad, k); delete vs.cls[at(ps.pad, k)]; }
      }
      place();
      t.snap(27, 'Teen pointer, teeno apne array ke aakhri index par: i = ' + i + ', j = ' + j + ', k = ' + k + '. Jod hamesha ikai (daayein) se shuru hota hai.');
      while (k >= 0) {
        delete t.vars.d;
        t.snap(28, 'k = ' + k + ' >= 0? Haan. sum[' + k + '] ka digit nikalna hai.');
        d = carry; t.vars.d = d;
        t.snap(29, 'd = carry = ' + carry + '. Pichhle column se jo haath mein aaya tha, usse shuru karo.');
        if (i >= 0) {
          v1.cls[at(p1.pad, i)] = 'hl';
          t.snap(30, 'i = ' + i + ' >= 0? Haan. a1 mein is column ka digit hai.');
          d += a1[i]; t.vars.d = d;
          t.snap(31, 'd += a1[' + i + '] (' + a1[i] + '). d ab ' + d + ' hai.');
        } else {
          t.snap(30, 'i = ' + i + ' >= 0? Nahi. a1 ke digits khatam ho chuke hain. a1[' + i + '] padhna galat hoga, isliye kuch nahi jodte (0 maan lo).');
        }
        if (j >= 0) {
          v2.cls[at(p2.pad, j)] = 'hl';
          t.snap(33, 'j = ' + j + ' >= 0? Haan. a2 mein is column ka digit hai.');
          d += a2[j]; t.vars.d = d;
          t.snap(34, 'd += a2[' + j + '] (' + a2[j] + '). d ab ' + d + ' hai.');
        } else {
          t.snap(33, 'j = ' + j + ' >= 0? Nahi. a2 ke digits khatam ho chuke hain, kuch nahi jodte.');
        }
        carry = Math.floor(d / 10); t.vars.carry = carry;
        t.snap(37, 'carry = d / 10 = ' + d + ' / 10 = ' + carry + '. ' + (carry ? 'Yeh agle column mein jayega.' : 'Agle column ke liye kuch nahi bacha.'));
        sum[k] = d % 10; ps.data[at(ps.pad, k)] = sum[k]; vs.cls[at(ps.pad, k)] = 'hl';
        t.snap(38, 'sum[' + k + '] = d % 10 = ' + d + ' % 10 = ' + sum[k] + '. Is column ka digit likh diya.');
        if (i >= 0) v1.cls[at(p1.pad, i)] = 'dim';
        if (j >= 0) v2.cls[at(p2.pad, j)] = 'dim';
        delete vs.cls[at(ps.pad, k)];
        i--; j--; k--;
        t.vars.i = i; t.vars.j = j; t.vars.k = k; place();
        t.snap(42, 'i--, j--, k--: teeno pointer ek column baayein khiske. i = ' + i + ', j = ' + j + ', k = ' + k + '.');
      }
      delete t.vars.d;
      t.snap(28, 'k = -1 >= 0? Nahi. sum ke saare dabbe bhar gaye, loop khatam.');
      if (carry !== 0) {
        t.snap(45, 'carry = ' + carry + ' bacha hua hai. Uske liye sum mein jagah nahi hai, isliye use sabse pehle alag se print karna hoga.');
        ps.data[0] = carry; vs.cls[0] = 'hl'; vs.tags[0] = 'carry';
        t.print(carry + '\n');
        t.snap(46, 'Bacha hua carry ' + carry + ' sabse pehle print hua. Yeh jawaab ka sabse bada digit hai.');
      } else {
        t.snap(45, 'carry = 0 hai. Koi extra digit nahi hai.');
      }
      delete t.vars.i; delete t.vars.j; delete t.vars.k;
      for (p = 0; p < m; p++) {
        t.vars.p = p; vs.ptrs = { p: at(ps.pad, p) };
        t.print(sum[p] + '\n');
        t.snap(49, 'sum[' + p + '] = ' + sum[p] + ' print hua.');
      }
      delete t.vars.p; vs.ptrs = {};
      t.snap(51, 'Program khatam. Jawaab upar se neeche padho: ' + (carry ? carry : '') + sum.join('') + '.');
    }
  });

  /* ---------------------------------------------------------------- difference of two arrays */
  function cmpDigits(a, b) {           /* a aur b ko numbers ki tarah compare karo */
    var w = Math.max(a.length, b.length), i, x, y;
    for (i = 0; i < w; i++) {
      x = i - (w - a.length) >= 0 ? a[i - (w - a.length)] : 0;
      y = i - (w - b.length) >= 0 ? b[i - (w - b.length)] : 0;
      if (x !== y) return x - y;
    }
    return 0;
  }

  Viz.register('d05-difference-of-two-arrays', {
    title: 'Difference of Two Arrays: a2 - a1, borrow ke saath',
    code: 'difference-of-two-arrays', file: 'day05/difference-of-two-arrays.cpp',
    inputs: [
      { key: 'a1', label: 'a1 (chhota)', type: 'ints', value: [2, 6, 7], min: 0, max: 9, maxLen: 6 },
      { key: 'a2', label: 'a2 (bada)', type: 'ints', value: [1, 0, 0, 0], min: 0, max: 9, maxLen: 6 }
    ],
    validate: function (inp) {
      if (inp.a1.length > inp.a2.length || cmpDigits(inp.a2, inp.a1) < 0) throw new Error('a2 wala number a1 se bada ya barabar hona chahiye (aur a2 ki length a1 se kam nahi).');
    },
    stdin: function (inp) { return inp.a1.length + '\n' + inp.a1.join('\n') + '\n' + inp.a2.length + '\n' + inp.a2.join('\n') + '\n'; },
    tests: [
      { a1: [4, 2], a2: [4, 2] }, { a1: [1], a2: [1, 0, 0, 0] }, { a1: [1, 2, 3], a2: [9, 8, 7] },
      { a1: [4, 9, 9], a2: [5, 0, 0] }, { a1: [3], a2: [8] }, { a1: [0], a2: [0] }, { a1: [9, 9], a2: [1, 0, 0, 0, 0, 0] }
    ],
    run: function (inp, t) {
      var a1 = inp.a1, a2 = inp.a2, n1 = a1.length, n2 = a2.length;
      var i, j, k, c, d, a1v, idx, diff = [];
      for (k = 0; k < n2; k++) diff.push(0);
      var p1 = padded(a1, n2);

      t.vars.n1 = n1;
      var v1 = t.view('a1', { type: 'array', label: 'a1 (jo ghatana hai)', data: p1.data, idx: p1.idx, ptrs: {}, cls: {}, tags: {} });
      dimPad(v1, p1.pad);
      t.snap(15, 'n1 = ' + n1 + ' padha aur readArray ne a1 bhara: ' + list(a1) + '.');
      t.vars.n2 = n2;
      var v2 = t.view('a2', { type: 'array', label: 'a2 (bada number, isme se ghatana hai)', data: a2.slice(), ptrs: {}, cls: {}, tags: {} });
      t.snap(20, 'n2 = ' + n2 + ' padha aur a2 bhara: ' + list(a2) + '. Humein a2 - a1 nikalna hai. a2 hi bada hai, yeh sawaal ne bataya hai.');
      var vd = t.view('diff', { type: 'array', label: 'diff (size = n2 = ' + n2 + ')', data: diff, ptrs: {}, cls: {}, tags: {} });
      for (k = 0; k < n2; k++) vd.cls[k] = 'dim';
      t.snap(22, 'Jawaab bade number se lamba nahi ho sakta, isliye diff ka size n2 = ' + n2 + ' rakha.');
      c = 0; t.vars.c = c;
      t.snap(23, 'c = 0. c borrow (udhaar) yaad rakhta hai: 0 matlab koi udhaar nahi, -1 matlab pichhle column ne is column se 1 udhaar liya tha.');
      i = n1 - 1; j = n2 - 1; k = n2 - 1;
      t.vars.i = i; t.vars.j = j; t.vars.k = k;
      function place() {
        v1.ptrs = {}; v2.ptrs = {}; vd.ptrs = {};
        if (i >= 0) v1.ptrs.i = p1.pad + i;
        if (j >= 0) v2.ptrs.j = j;
        if (k >= 0) { vd.ptrs.k = k; delete vd.cls[k]; }
      }
      place();
      t.snap(27, 'Teeno pointer daayein kinaare par: i = ' + i + ', j = ' + j + ', k = ' + k + '. Ghatana bhi ikai se shuru hota hai.');
      while (k >= 0) {
        delete t.vars.d; delete t.vars.a1v;
        t.snap(28, 'k = ' + k + ' >= 0? Haan. diff[' + k + '] nikalna hai.');
        a1v = i >= 0 ? a1[i] : 0; t.vars.a1v = a1v;
        if (i >= 0) v1.cls[p1.pad + i] = 'hl';
        v2.cls[j] = 'hl';
        t.snap(29, i >= 0
          ? 'i = ' + i + ' >= 0 hai, toh a1v = a1[' + i + '] = ' + a1v + '.'
          : 'i = ' + i + ' hai, a1 ke digits khatam. a1v = 0 maan lo.');
        d = a2[j] + c - a1v; t.vars.d = d;
        t.snap(30, 'd = a2[' + j + '] + c - a1v = ' + a2[j] + ' + (' + c + ') - ' + a1v + ' = ' + d + '.');
        if (d < 0) {
          t.snap(32, 'Kya d = ' + d + ' < 0? Haan. Upar wala digit chhota pad gaya, baayein wale column se 1 udhaar lena padega.');
          d += 10; t.vars.d = d;
          t.snap(33, 'd += 10. Udhaar ka 1 is column mein 10 ke barabar hai. d ab ' + d + ' hai.');
          c = -1; t.vars.c = c;
          t.snap(34, 'c = -1. Yaad rakho ki agle column ko 1 kam milega.');
        } else {
          t.snap(32, 'Kya d = ' + d + ' < 0? Nahi. Udhaar ki zaroorat nahi.');
          c = 0; t.vars.c = c;
          t.snap(36, 'c = 0. Agla column poora milega.');
        }
        diff[k] = d; vd.cls[k] = 'hl';
        t.snap(38, 'diff[' + k + '] = ' + d + ' likh diya.');
        if (i >= 0) v1.cls[p1.pad + i] = 'dim';
        v2.cls[j] = 'dim';
        delete vd.cls[k];
        i--; j--; k--;
        t.vars.i = i; t.vars.j = j; t.vars.k = k; place();
        t.snap(42, 'i--, j--, k--: ek column baayein. i = ' + i + ', j = ' + j + ', k = ' + k + '.');
      }
      delete t.vars.d; delete t.vars.a1v;
      t.snap(28, 'k = -1 >= 0? Nahi. Saare columns ho gaye. diff = ' + list(diff) + '.');
      delete t.vars.i; delete t.vars.j; delete t.vars.k; delete t.vars.c;
      idx = 0; t.vars.idx = idx; vd.ptrs = { idx: 0 };
      t.snap(45, 'Ab print karna hai, par aage ke 0 nahi chhapne chahiye (0733 nahi, 733). idx = 0 se shuru.');
      while (idx < n2 - 1 && diff[idx] === 0) {
        vd.cls[idx] = 'dim';
        t.snap(46, 'idx = ' + idx + ' aakhri index nahi hai aur diff[' + idx + '] = 0 hai. Yeh aage wala bekaar 0 hai.');
        idx++; t.vars.idx = idx; vd.ptrs = { idx: idx };
        t.snap(47, 'idx++: is 0 ko chhod diya. idx = ' + idx + '.');
      }
      t.snap(46, idx < n2 - 1
        ? 'diff[' + idx + '] = ' + diff[idx] + ' zero nahi hai. Yahin se asli number shuru hota hai.'
        : (diff[idx] === 0
          ? 'idx = ' + idx + ' aakhri index hai. Aakhri digit ko kabhi nahi chhodte, warna jawaab 0 hone par kuch print hi nahi hota.'
          : 'idx = ' + idx + ' aakhri index hai aur diff[' + idx + '] = ' + diff[idx] + '. Yahin se print shuru hoga.'));
      while (idx < n2) {
        vd.ptrs = { idx: idx }; vd.cls[idx] = 'hl';
        t.print(diff[idx] + '\n');
        t.snap(50, 'diff[' + idx + '] = ' + diff[idx] + ' print hua.');
        delete vd.cls[idx];
        idx++; t.vars.idx = idx;
      }
      vd.ptrs = {};
      t.snap(49, 'idx = ' + n2 + '. ' + n2 + ' < ' + n2 + ' jhooth hai. Print khatam.');
      delete t.vars.idx;
      t.snap(53, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- reverse an array */
  Viz.register('d05-reverse-array', {
    title: 'Reverse: do pointer, dono kinaaron se andar ki taraf',
    code: 'reverse-array', file: 'day05/reverse-array.cpp',
    inputs: [{ key: 'arr', label: 'array', type: 'ints', value: [10, 20, 30, 40, 50], min: -99, max: 999, maxLen: 8 }],
    stdin: function (inp) { return inp.arr.length + '\n' + inp.arr.join('\n') + '\n'; },
    tests: [{ arr: [1, 2, 3, 4] }, { arr: [7] }, { arr: [1, 2] }, { arr: [5, 5, 5] }, { arr: [1, 2, 3, 4, 5, 6, 7, 8] }],
    run: function (inp, t) {
      var arr = inp.arr.slice(), n = arr.length, i, j, temp;
      var v = readArr(t, 'arr', arr, 27, 30, 'arr');
      v.data = arr;
      t.snap(33, 'reverseArray(arr) call hua. Parameter vector<int>& hai (by reference), kyunki function ko main ka asli array badalna hai.');
      delete t.vars.n;
      i = 0; t.vars.i = i; v.ptrs = { i: i };
      t.snap(13, 'i = 0. Yeh baayein kinaare par khada hai.');
      j = n - 1; t.vars.j = j; v.ptrs = { i: i, j: j };
      t.snap(14, 'j = arr.size() - 1 = ' + j + '. Yeh daayein kinaare par khada hai.');
      while (i < j) {
        v.cls[i] = 'hl'; v.cls[j] = 'hl';
        t.snap(15, 'Kya i (' + i + ') < j (' + j + ')? Haan. arr[' + i + '] = ' + arr[i] + ' aur arr[' + j + '] = ' + arr[j] + ' ki jagah badalni hai.');
        temp = arr[i]; t.vars.temp = temp;
        t.snap(16, 'temp = arr[' + i + '] = ' + temp + '. Pehle baayein wali value bacha li, kyunki agli line use mita degi.');
        arr[i] = arr[j];
        t.snap(17, 'arr[' + i + '] = arr[' + j + '] = ' + arr[j] + '. Abhi dono dabbon mein ' + arr[j] + ' hai. Purani value sirf temp mein hai.');
        arr[j] = temp;
        v.cls[i] = 'ok'; v.cls[j] = 'ok';
        t.snap(18, 'arr[' + j + '] = temp = ' + temp + '. Swap poora hua. Yeh dono apni sahi jagah pahunch gaye.');
        delete t.vars.temp;
        i++; j--; t.vars.i = i; t.vars.j = j; v.ptrs = { i: i, j: j };
        t.snap(21, 'i++ aur j--: dono ek kadam andar aaye. i = ' + i + ', j = ' + j + '.');
      }
      if (i === j) v.cls[i] = 'ok';
      t.snap(15, 'Kya i (' + i + ') < j (' + j + ')? Nahi. ' + (i === j
        ? 'Dono ek hi dabbe par hain. Beech wala element apni jagah par hi rehta hai, use swap karne ki zaroorat nahi.'
        : 'Dono ek doosre ko paar kar gaye. Saari jodiyan swap ho chuki hain.'));
      delete t.vars.i; delete t.vars.j; v.ptrs = {};
      t.snap(23, 'reverseArray khatam. Koi naya array nahi bana, kaam usi array ke andar hua (in-place).');
      t.print(arr.join(' ') + ' \n');
      t.snap(34, 'display(arr) ne ulta hua array print kiya. main ko change dikha kyunki array by reference gaya tha.');
      t.snap(35, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- rotate an array */
  Viz.register('d05-rotate-array', {
    title: 'Rotate: teen reversal',
    code: 'rotate-array', file: 'day05/rotate-array.cpp',
    inputs: [
      { key: 'arr', label: 'array', type: 'ints', value: [1, 2, 3, 4, 5], min: -99, max: 999, maxLen: 8 },
      { key: 'k', label: 'k', type: 'int', value: 3, min: -50, max: 50 }
    ],
    stdin: function (inp) { return inp.arr.length + '\n' + inp.arr.join('\n') + '\n' + inp.k + '\n'; },
    tests: [
      { arr: [1, 2, 3, 4, 5], k: -1 }, { arr: [1, 2, 3, 4, 5], k: 8 }, { arr: [1, 2, 3, 4, 5], k: 0 },
      { arr: [1, 2, 3, 4, 5], k: 5 }, { arr: [1, 2, 3, 4, 5], k: 1 }, { arr: [1, 2, 3, 4, 5], k: -7 },
      { arr: [9], k: 3 }, { arr: [1, 2], k: 1 }, { arr: [1, 2, 3, 4, 5, 6, 7, 8], k: -50 }, { arr: [1, 2, 3, 4, 5, 6], k: 4 }
    ],
    run: function (inp, t) {
      var arr = inp.arr.slice(), n = arr.length, k0 = inp.k, k = inp.k, org = [], rows = [], p;
      var v = readArr(t, 'arr', arr, 35, 38, 'arr');
      v.data = arr;
      t.vars.k = k;
      t.snap(41, 'k = ' + k + ' padha. Array ko ' + (k >= 0 ? k + ' kadam daayein' : (-k) + ' kadam baayein') + ' ghumana hai.');
      t.snap(43, 'rotateArray(arr, k) call hua. arr by reference gaya (asli array badlega). k by value gaya: function apni copy badlega, main ka k = ' + k0 + ' waisa hi rahega.');
      t.snap(22, 'n = arr.size() = ' + n + '.');
      k = k0 % n; t.vars.k = k;
      t.snap(23, 'k = k % n = ' + k0 + ' % ' + n + ' = ' + k + '. ' + (k0 === k
        ? 'k pehle se 0 aur n - 1 ke beech tha, kuch nahi badla.'
        : 'n baar ghumane se array wapas waisa hi ho jaata hai, isliye poore chakkar hata diye.' + (k < 0 ? ' C++ mein % ka sign pehle number jaisa hota hai, isliye jawaab abhi negative hai.' : '')));
      if (k < 0) {
        t.snap(24, 'Kya k = ' + k + ' < 0? Haan. Negative k matlab baayein ghumana.');
        k += n; t.vars.k = k;
        t.snap(25, 'k += n. k = ' + k + '. ' + (n - k) + ' kadam baayein ghumana aur ' + k + ' kadam daayein ghumana ek hi baat hai.');
      } else {
        t.snap(24, 'Kya k = ' + k + ' < 0? Nahi.');
      }

      for (p = 0; p < n; p++) org.push(p < n - k ? 'A' : 'B');
      function paint() { v.tags = {}; for (var q = 0; q < n; q++) v.tags[q] = org[q]; }
      function row(name, cut) {
        var s = arr.slice(0, cut).join(' ') + (cut > 0 && cut < n ? '  |  ' : '') + arr.slice(cut).join(' ');
        rows.push([name, s]); tb.hl = rows.length - 1;
      }
      paint();
      v.label = 'arr. A = pehle n - k = ' + (n - k) + ' elements, B = aakhri k = ' + k + ' elements';
      var tb = t.view('steps', { type: 'table', label: 'Teen reversal ka hisaab', head: ['Kadam', 'Array'], rows: rows, hl: -1 });
      row('Shuru (A | B)', n - k);
      t.snap(28, 'Array ko do hisson mein dekho: A = pehle ' + (n - k) + ' elements, B = aakhri ' + k + ' elements. Rotate ke baad humein "B phir A" chahiye. Yeh teen reversal se banega.');

      function rev(line, i, j, what) {
        var sw;
        t.vars.i = i; t.vars.j = j; v.ptrs = { i: i, j: j }; v.cls = {};
        if (i >= 0 && i < n) v.ptrs.i = i; else delete v.ptrs.i;
        if (j >= 0 && j < n) v.ptrs.j = j; else delete v.ptrs.j;
        t.snap(line, 'reverseRange(arr, ' + i + ', ' + j + '): ' + what);
        while (i < j) {
          v.cls = {}; v.cls[i] = 'hl'; v.cls[j] = 'hl';
          t.snap(14, 'Kya i (' + i + ') < j (' + j + ')? Haan. arr[' + i + '] = ' + arr[i] + ' aur arr[' + j + '] = ' + arr[j] + ' swap honge.');
          sw = arr[i]; arr[i] = arr[j]; arr[j] = sw;
          sw = org[i]; org[i] = org[j]; org[j] = sw;
          paint();
          t.snap(15, 'swap(arr[' + i + '], arr[' + j + ']): ab arr[' + i + '] = ' + arr[i] + ' aur arr[' + j + '] = ' + arr[j] + '.');
          i++; j--; t.vars.i = i; t.vars.j = j; v.ptrs = { i: i, j: j };
          t.snap(17, 'i++ aur j--. i = ' + i + ', j = ' + j + '.');
        }
        v.cls = {};
        t.snap(14, 'Kya i (' + i + ') < j (' + j + ')? Nahi. ' + (i === j ? 'Beech wala element apni jagah rahega.' : 'Is hisse mein swap karne ko kuch nahi bacha.') + ' Yeh reversal khatam.');
        delete t.vars.i; delete t.vars.j; v.ptrs = {};
      }

      rev(28, 0, n - k - 1, 'pehla kadam. Hissa A (index 0 se ' + (n - k - 1) + ') ko ulta karo.');
      row('1. A ulta', n - k);
      t.snap(19, 'Pehla reversal ho gaya: A ab ulta hai. B ko chheda nahi.');
      rev(29, n - k, n - 1, k > 0
        ? 'doosra kadam. Hissa B (index ' + (n - k) + ' se ' + (n - 1) + ') ko ulta karo.'
        : 'doosra kadam. k = 0 hai, toh B khaali hai (i = ' + n + ', j = ' + (n - 1) + ').');
      row('2. B ulta', n - k);
      t.snap(19, 'Doosra reversal ho gaya: ab A bhi ulta hai aur B bhi. Dono apni purani jagah par hi hain.');
      rev(30, 0, n - 1, 'teesra kadam. Ab poora array (index 0 se ' + (n - 1) + ') ulta karo.');
      row('3. Poora ulta (B | A)', k);
      t.snap(19, 'Teesra reversal ho gaya. Poora ulta karne se B aage aa gaya aur A peeche chala gaya. Saath hi dono ke andar ka order dobara seedha ho gaya, kyunki do baar ulta = seedha.');
      delete t.vars.k;
      t.snap(31, 'rotateArray khatam. Har element zyada se zyada do baar hila: O(n) time. Koi extra array nahi: O(1) space.');
      t.print(arr.join(' ') + ' \n');
      t.snap(44, 'display(arr) ne ghooma hua array print kiya.');
      t.snap(45, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- inverse of an array */
  Viz.register('d05-inverse-array', {
    title: 'Inverse: index aur value ki jagah badlo',
    code: 'inverse-array', file: 'day05/inverse-array.cpp',
    inputs: [{ key: 'arr', label: 'array (0 se n-1, har ek ek baar)', type: 'ints', value: [4, 0, 2, 3, 1], min: 0, max: 7, maxLen: 8 }],
    validate: function (inp) {
      var seen = {}, i;
      for (i = 0; i < inp.arr.length; i++) {
        if (inp.arr[i] >= inp.arr.length || seen[inp.arr[i]]) throw new Error('Array mein 0 se ' + (inp.arr.length - 1) + ' tak ka har number theek ek baar hona chahiye.');
        seen[inp.arr[i]] = true;
      }
    },
    stdin: function (inp) { return inp.arr.length + '\n' + inp.arr.join('\n') + '\n'; },
    tests: [{ arr: [0] }, { arr: [0, 1, 2] }, { arr: [1, 0] }, { arr: [2, 0, 1] }, { arr: [3, 2, 1, 0] }, { arr: [1, 2, 3, 4, 5, 6, 7, 0] }],
    run: function (inp, t) {
      var arr = inp.arr, n = arr.length, i, val, inv = [];
      var v = readArr(t, 'arr', arr, 16, 19, 'arr');
      t.snap(22, 'inverse(arr) call hua. arr const reference se gaya: hum use sirf padhenge, jawaab naye array mein banega.');
      for (i = 0; i < n; i++) inv.push(0);
      var w = t.view('inv', { type: 'array', label: 'inv (naya array, same size)', data: inv, ptrs: {}, cls: {}, tags: {} });
      for (i = 0; i < n; i++) w.cls[i] = 'dim';
      t.snap(6, 'inv naam ka naya array bana, size ' + n + '. Abhi sab 0 hai (halke dabbe = abhi bhare nahi gaye).');
      for (i = 0; i < n; i++) {
        delete t.vars.v;
        t.vars.i = i; v.ptrs = { i: i }; v.cls = {}; v.cls[i] = 'hl'; w.ptrs = {};
        t.snap(7, 'i = ' + i + '. ' + i + ' < ' + n + ' sach hai.');
        val = arr[i]; t.vars.v = val;
        t.snap(8, 'v = arr[' + i + '] = ' + val + '. Matlab: index ' + i + ' par value ' + val + ' rakhi hai.');
        inv[val] = i; w.cls[val] = 'ok'; w.ptrs = { v: val };
        t.snap(9, 'inv[v] = i, yaani inv[' + val + '] = ' + i + '. Ulta kar diya: ab index ' + val + ' par value ' + i + ' hai.');
      }
      delete t.vars.v;
      t.vars.i = n; v.ptrs = {}; v.cls = {}; w.ptrs = {};
      t.snap(7, 'i = ' + n + '. Loop khatam. inv ka har dabba theek ek baar bhara, kyunki arr mein 0 se ' + (n - 1) + ' tak har number ek hi baar tha.');
      delete t.vars.i;
      t.snap(11, 'return inv: naya array main ko wapas mila. Local vector return karna sasta hai, compiler copy nahi banata (move karta hai).');
      for (i = 0; i < n; i++) {
        t.vars.i = i; w.ptrs = { i: i };
        t.print(inv[i] + '\n');
        t.snap(24, 'inv[' + i + '] = ' + inv[i] + ' print hua.');
      }
      delete t.vars.i; w.ptrs = {};
      t.snap(26, 'Program khatam.');
    }
  });
})(typeof window !== 'undefined' ? window.Viz : globalThis.Viz);

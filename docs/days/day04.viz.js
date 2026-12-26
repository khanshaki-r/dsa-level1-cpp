/* Day 4 animations. Each run() executes the same steps as the C++ file and records frames.
 * Line numbers point into code/day04/<file>.cpp. Checked by: node tools/check.js 4 */
(function (Viz) {
  'use strict';

  /* ---------------------------------------------------------------- helpers */
  function fl(a, b) { return Math.floor(a / b); }
  function digitsOf(n) { return String(n).split('').map(Number); }

  function checkDigits(label, n, b) {
    var ds = digitsOf(n), i;
    for (i = 0; i < ds.length; i++) {
      if (ds[i] >= b) {
        throw new Error(label + ' mein digit ' + ds[i] + ' hai, jo base ' + b + ' mein hota hi nahi. Base ' + b + ' ke digits 0 se ' + (b - 1) + ' tak hote hain.');
      }
    }
  }
  function valueOf(n, b) {             /* only for input validation */
    var ds = digitsOf(n), v = 0, i;
    for (i = 0; i < ds.length; i++) v = v * b + ds[i];
    return v;
  }
  function lenInBase(v, b) { var c = 0; do { c++; v = fl(v, b); } while (v > 0); return c; }

  /* The call stack. Each frame owns its variables. Three ways to draw it:
   *   Stack(t)           every frame shows its variables; the Variables panel mirrors the top frame.
   *   Stack(t, 'lean')   the top frame is drawn without variables (they are in the Variables panel).
   *   Stack(t, 'focus')  every frame shows all its variables; the Variables panel shows only the
   *                      few named in push(name, vars, focus). Used where the picture is tall. */
  function Stack(t, mode) {
    var view = { type: 'stack', label: 'Call stack', frames: [] }, list = [], record = t.snap;
    t.view('stack', view);
    function top() { return list[list.length - 1]; }
    function sync() {
      view.frames = list.map(function (f, i) {
        if (mode === 'lean' && i === list.length - 1 && list.length > 1) {
          return { name: f.name, vars: {}, note: 'iske dabbe neeche Variables panel mein hain' };
        }
        return { name: f.name, vars: f.vars, note: f.note };
      });
    }
    if (mode === 'focus') {
      t.snap = function (line, note) {
        var f = top(), shown = {};
        if (f) (f.focus || Object.keys(f.vars)).forEach(function (k) { if (k in f.vars) shown[k] = f.vars[k]; });
        t.vars = shown;
        return record.call(t, line, note);
      };
    }
    return {
      push: function (name, vars, focus) {
        var f = { name: name, vars: vars || {}, note: '', focus: focus };
        list.push(f);
        t.vars = f.vars;
        sync();
        return f.vars;
      },
      pop: function () {
        list.pop();
        if (top()) { top().note = ''; t.vars = top().vars; } else { t.vars = {}; }
        sync();
      },
      wait: function (note) { top().note = note; sync(); },
      toBottom: function () { t.drop('stack'); t.view('stack', view); }
    };
  }

  /* ---------------------------------------------------------------- functions: main -> nCr -> factorial */
  Viz.register('d04-functions', {
    title: 'Call stack: main → nCr → factorial',
    code: 'functions', file: 'day04/functions.cpp',
    inputs: [
      { key: 'n', label: 'n', type: 'int', value: 5, min: 0, max: 8 },
      { key: 'r', label: 'r', type: 'int', value: 2, min: 0, max: 8 }
    ],
    validate: function (inp) {
      if (inp.r > inp.n) throw new Error('r ko n se chhota ya barabar rakho. n cheezon mein se n se zyada nahi chuni ja sakti.');
    },
    stdin: function (inp) { return inp.n + ' ' + inp.r + '\n'; },
    tests: [{ n: 5, r: 0 }, { n: 6, r: 6 }, { n: 8, r: 3 }, { n: 0, r: 0 }, { n: 1, r: 1 }],
    run: function (inp, t) {
      var n = inp.n, r = inp.r, st = Stack(t), calls = 0, m, c, res;

      function factorial(x, waitLine) {
        var i, f, out;
        st.wait('line ' + waitLine + ' par ruka hai, factorial(' + x + ') ke jawaab ka intezaar');
        f = st.push('factorial(' + x + ')', { n: x });
        calls++;
        t.snap(4, calls === 1
          ? 'nCr ne factorial(' + x + ') call kiya. Stack par teesra frame aaya aur nCr line ' + waitLine + ' par ruk gaya. factorial ka n uska apna dabba hai. Usme ' + x + ' copy hokar aaya hai.'
          : 'factorial phir call hua, is baar ' + x + ' ke saath. Yeh bilkul naya frame hai. Pichhli call ke fact aur i ka ab koi nishaan nahi.');
        f.fact = 1;
        t.snap(5, 'fact = 1 se shuru. Isme guna jama hota jayega.');
        for (i = 1; i <= x; i++) {
          f.i = i;
          t.snap(6, 'i = ' + i + ': ' + i + ' <= ' + x + '? Haan. Andar jao.');
          f.fact = f.fact * i;
          t.snap(7, 'fact = fact \u00D7 i = ' + (f.fact / i) + ' \u00D7 ' + i + ' = ' + f.fact + '.');
        }
        f.i = x + 1;
        t.snap(6, 'i = ' + (x + 1) + ': ' + (x + 1) + ' <= ' + x + '? Nahi. Loop khatam.' +
          (x === 0 ? ' 0 ke liye loop ek baar bhi nahi chala, isliye fact 1 hi raha. 0! = 1 hi hota hai.' : ''));
        delete f.i;
        out = f.fact;
        t.snap(9, 'return fact: ' + x + '! = ' + out + ' wapas bheja ja raha hai. Is line ke baad yeh frame stack se hat jayega (pop) aur iske saare dabbe khatam.');
        st.pop();
        return out;
      }

      m = st.push('main()', {});
      t.snap(19, 'Program hamesha main() se shuru hota hai. Call stack mein sabse neeche main ka frame bana. Frame matlab us function ki apni memory.');
      m.n = '?'; m.r = '?';
      t.snap(20, 'n aur r ke dabbe main ke frame ke andar bane.');
      m.n = n; m.r = r;
      t.snap(21, 'cin ne n = ' + n + ' aur r = ' + r + ' padhe.');
      m.ans = '?';
      st.wait('line 22 par ruka hai, nCr(' + n + ', ' + r + ') ke jawaab ka intezaar');
      c = st.push('nCr(' + n + ', ' + r + ')', { n: n, r: r });
      t.snap(12, 'main ne nCr(' + n + ', ' + r + ') call kiya. main line 22 par ruk gaya aur uske upar nCr ka naya frame aa gaya. nCr ke n aur r, main ke n aur r ki copy hain.');
      c.nFact = factorial(n, 13);
      t.snap(13, 'factorial ka frame hat gaya. Uska jawaab ' + c.nFact + ' nCr ke nFact mein aa gaya. nCr wahin se aage badha jahan ruka tha.');
      c.rFact = factorial(r, 14);
      t.snap(14, 'rFact = ' + c.rFact + '. Wahi function, doosra input. Factorial ka loop humne sirf ek baar likha hai.');
      c.nmrFact = factorial(n - r, 15);
      t.snap(15, 'nmrFact = (n \u2212 r)! = ' + c.nmrFact + '. Teeno factorial mil gaye.');
      res = c.nFact / (c.rFact * c.nmrFact);
      t.snap(16, 'return nFact / (rFact \u00D7 nmrFact) = ' + c.nFact + ' / (' + c.rFact + ' \u00D7 ' + c.nmrFact + ') = ' + res + '. nCr ka kaam khatam, ab iska frame bhi hatega.');
      st.pop();
      m.ans = res;
      t.snap(22, 'nCr ka frame hat gaya aur main jaag gaya. Return hui value ' + res + ' main ke ans mein rakhi gayi.');
      t.print(res + '\n');
      t.snap(23, 'ans print hua.');
      t.snap(24, 'return 0: ab main bhi khatam ho raha hai.');
      st.pop();
      t.snap(25, 'main ka frame bhi hat gaya. Stack khaali hai, program khatam. Jo frame sabse baad mein aaya tha, woh sabse pehle gaya.');
    }
  });

  /* ---------------------------------------------------------------- pass by value */
  Viz.register('d04-pass-by-value', {
    title: 'Pass by value: function ko copy milti hai',
    code: 'pass-by-value', file: 'day04/pass-by-value.cpp',
    inputs: [{ key: 'a', label: 'a', type: 'int', value: 5, min: -100, max: 100 }],
    stdin: function (inp) { return inp.a + '\n'; },
    tests: [{ a: -10 }, { a: 0 }],
    run: function (inp, t) {
      var a = inp.a, st = Stack(t), m, f;
      m = st.push('main()', {});
      t.snap(9, 'main() shuru. Stack par main ka frame bana.');
      m.a = '?';
      t.snap(10, 'a ka dabba main ke frame mein bana.');
      m.a = a;
      t.snap(11, 'cin ne a mein ' + a + ' rakha.');
      st.wait('line 12 par ruka hai');
      f = st.push('addTen(' + a + ')', { x: a });
      t.snap(4, 'addTen(a) call hua. Dhyan se dekho: function ko a ka dabba nahi mila. a ki value ' + a + ' copy hokar ek naye dabbe x mein gayi. Ab memory mein do alag dabbe hain: main ka a aur addTen ka x.');
      f.x = a + 10;
      t.snap(5, 'x = x + 10: addTen ne apna dabba badla. x ab ' + f.x + ' hai. Neeche main ke frame mein a dekho: woh ab bhi ' + a + ' hai.');
      t.print('andar x = ' + f.x + '\n');
      t.snap(6, 'Function ke andar x = ' + f.x + ' print hua.');
      t.snap(7, 'Function ka closing bracket. void function kuch return nahi karta, bas khatam ho jaata hai. Ab iska frame hatega aur x hamesha ke liye gaya.');
      st.pop();
      t.snap(12, 'Wapas main mein. Line 12 poori hui. addTen ka frame ja chuka hai aur uske saath badla hua x bhi.');
      t.print('bahar a = ' + a + '\n');
      t.snap(13, 'a ab bhi ' + a + ' hai. Function ne sirf copy badli thi, asli dabbe ko chhua bhi nahi. Isi ko pass by value kehte hain.');
      t.snap(14, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- digit frequency */
  Viz.register('d04-digit-frequency', {
    title: 'Digit Frequency: har digit ko d se milao',
    code: 'digit-frequency', file: 'day04/digit-frequency.cpp',
    inputs: [
      { key: 'n', label: 'n', type: 'int', value: 994543234, min: 0, max: 999999999 },
      { key: 'd', label: 'd', type: 'int', value: 4, min: 0, max: 9 }
    ],
    stdin: function (inp) { return inp.n + ' ' + inp.d + '\n'; },
    inConstraints: function (inp) { return inp.n > 0; },
    tests: [{ n: 7, d: 7 }, { n: 12345, d: 9 }, { n: 100200, d: 0 }, { n: 4444, d: 4 }, { n: 0, d: 0 }],
    run: function (inp, t) {
      var n = inp.n, d = inp.d, st = Stack(t, 'lean'), ds = digitsOf(n), pos = ds.length - 1, m, f, v, res;
      m = st.push('main()', { n: '?', d: '?' });
      t.snap(17, 'main shuru. n aur d ke dabbe bane.');
      m.n = n; m.d = d;
      t.snap(18, 'n = ' + n + ' aur d = ' + d + ' padhe. Hume ginna hai ki n mein digit ' + d + ' kitni baar aata hai.');
      m.f = '?';
      st.wait('line 19 par ruka hai');
      v = t.view('digits', { type: 'array', idx: false, label: 'n ke digits (right se left padhe jayenge)', data: ds, ptrs: {}, cls: {}, tags: {} });
      st.toBottom();
      f = st.push('digitFrequency(' + n + ', ' + d + ')', { n: n, d: d });
      t.snap(4, 'main ne digitFrequency call kiya. Naya frame bana jisme n aur d ki copy aayi. Function apne n ko kaat-ta jayega. main ka n waisa hi rahega.');
      f.count = 0;
      t.snap(5, 'count = 0. Jitni baar d milega, utni baar ise badhayenge.');
      while (true) {
        delete f.digit;
        if (!(f.n > 0)) {
          v.ptrs = {};
          t.snap(6, n === 0
            ? 'n = 0 hai, toh n > 0 jhooth hai. Loop ek baar bhi nahi chala. Dhyan do: 0 mein ek zero hai, par yeh function 0 hi lautayega.'
            : 'n = 0 ho gaya. Saare digits dekh liye. Loop khatam.');
          break;
        }
        v.ptrs = { digit: pos }; v.cls[pos] = 'hl';
        t.snap(6, 'n = ' + f.n + ' > 0? Haan. Abhi digits bache hain.');
        f.digit = f.n % 10;
        t.snap(7, 'digit = n % 10 = ' + f.digit + '. % 10 hamesha aakhri digit deta hai.');
        if (f.digit === d) {
          t.snap(8, 'Kya ' + f.digit + ' == ' + d + '? Haan. Yeh wahi digit hai.');
          f.count++;
          v.cls[pos] = 'ok';
          t.snap(9, 'count++: count ab ' + f.count + ' hai.');
        } else {
          v.cls[pos] = 'dim';
          t.snap(8, 'Kya ' + f.digit + ' == ' + d + '? Nahi. count waisa hi rahega.');
        }
        f.n = fl(f.n, 10);
        pos--;
        v.ptrs = pos >= 0 ? { digit: pos } : {};
        t.snap(11, 'n = n / 10 = ' + f.n + '. Aakhri digit kat gaya. Agla digit ab aakhri ban gaya.');
      }
      res = f.count;
      t.snap(13, 'return count: jawaab ' + res + ' wapas main ko jayega aur yeh frame hat jayega.');
      st.pop();
      m.f = res;
      t.snap(19, 'Function ka frame hat gaya. Jawaab ' + res + ' main ke f mein aaya. main ka n ab bhi ' + n + ' hai, function ne apni copy kaati thi.');
      t.print(res + '\n');
      t.snap(20, 'f print hua: digit ' + d + ' kul ' + res + ' baar aaya.');
      t.snap(21, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- counting in base b */
  Viz.register('d04-counting', {
    title: 'Base b mein ginti: teen jagah wala meter',
    code: 'counting', file: 'day04/counting.cpp',
    inputs: [
      { key: 'b', label: 'base b', type: 'int', value: 2, min: 2, max: 10 },
      { key: 'n', label: 'n', type: 'int', value: 7, min: 0, max: 30 }
    ],
    validate: function (inp) {
      var most = inp.b * inp.b * inp.b - 1;
      if (inp.n > most) throw new Error('Base ' + inp.b + ' mein teen jagah se sirf ' + most + ' tak gin sakte hain. n ko ' + most + ' ya usse chhota rakho.');
    },
    stdin: function (inp) { return inp.b + ' ' + inp.n + '\n'; },
    tests: [{ b: 8, n: 20 }, { b: 3, n: 26 }, { b: 10, n: 12 }, { b: 2, n: 0 }, { b: 2, n: 4 }],
    run: function (inp, t) {
      var b = inp.b, n = inp.n, i, d2 = 0, d1 = 0, d0 = 0, v;
      t.vars.b = '?'; t.vars.n = '?';
      t.snap(5, 'b base hai. n batayega ki kahan tak ginna hai.');
      t.vars.b = b; t.vars.n = n;
      t.snap(6, 'b = ' + b + ', n = ' + n + ' padhe. Hum 0 se ' + n + ' tak base ' + b + ' mein ginenge.');
      v = t.view('meter', {
        type: 'array', label: 'Base ' + b + ' ka meter (har jagah ke neeche uski keemat)',
        data: [0, 0, 0], idx: ['\u00D7' + b * b, '\u00D7' + b, '\u00D71'], cls: {}
      });
      t.vars.d2 = 0; t.vars.d1 = 0; t.vars.d0 = 0;
      t.snap(9, 'Teen jagah wala meter, gaadi ke meter jaisa. Sabse daayein jagah ki keemat 1 hai, uske baayein ' + b + ', aur uske baayein ' + b + ' \u00D7 ' + b + ' = ' + b * b + '. Har jagah par digit 0 se ' + (b - 1) + ' tak hi aa sakta hai.');
      for (i = 0; i <= n; i++) {
        t.vars.i = i;
        v.cls = {};
        t.print(i + ' = ' + d2 + d1 + d0 + '\n');
        t.snap(11, i + ' ko base ' + b + ' mein ' + d2 + d1 + d0 + ' likhte hain. Jaanch: ' + d2 + ' \u00D7 ' + b * b + ' + ' + d1 + ' \u00D7 ' + b + ' + ' + d0 + ' \u00D7 1 = ' + i + '.');
        d0++;
        t.vars.d0 = d0; v.data[2] = d0; v.cls = { 2: 'hl' };
        t.snap(13, d0 === b
          ? 'd0++ kiya toh d0 = ' + d0 + ' ho gaya. Par base ' + b + ' mein digit ' + b + ' hota hi nahi. Yeh jagah bhar chuki hai.'
          : 'd0++: sabse daayein wali jagah ek aage badhi. d0 = ' + d0 + '.');
        if (d0 === b) {
          t.snap(15, 'd0 == b? Haan. Is jagah ko wapas 0 karna hai aur baayein wali jagah ko 1 dena hai.');
          d0 = 0;
          t.vars.d0 = 0; v.data[2] = 0;
          t.snap(16, 'd0 wapas 0.');
          d1++;
          t.vars.d1 = d1; v.data[1] = d1; v.cls = { 1: 'hl' };
          t.snap(17, 'd1++: carry baayein gaya. \u00D71 wali jagah ke ' + b + ' = \u00D7' + b + ' wali jagah ka 1. Isiliye har jagah apne daayein wali se ' + b + ' guna keemat ki hai.');
        }
        if (d1 === b) {
          t.snap(19, 'd1 bhi ' + b + ' ho gaya. Wahi niyam: yeh jagah bhi bhar gayi.');
          d1 = 0;
          t.vars.d1 = 0; v.data[1] = 0;
          t.snap(20, 'd1 wapas 0.');
          d2++;
          t.vars.d2 = d2; v.data[0] = d2; v.cls = { 0: 'hl' };
          t.snap(21, d2 === b
            ? 'd2 = ' + d2 + ' ho gaya, jo base ' + b + ' ka digit nahi hai. Teen jagah yahin tak gin sakti hain. Aage ginne ke liye chauthi jagah chahiye (keemat ' + b * b * b + '). Loop ab khatam hone wala hai, isliye yeh print nahi hoga.'
            : 'd2++: carry ek jagah aur baayein gaya. d2 = ' + d2 + '.');
        }
      }
      v.cls = {};
      t.vars.i = n + 1;
      t.snap(10, 'i = ' + (n + 1) + '. ' + (n + 1) + ' <= ' + n + ' jhooth hai. Loop khatam.');
      t.snap(24, 'Program khatam. Output mein dekho: sabse daayein wala digit har baar badalta hai, baaki tabhi jab unke daayein wali jagah bhar jaye.');
    }
  });

  /* ---------------------------------------------------------------- decimal -> base b
   * L = line of the function's signature in the file being shown. */
  function fromDecimal(t, st, n, b, L, waitNote, brief) {
    var rows = [], data = [], idx = [], pv = 1, f, before, digit, res, tb = null, av;
    if (!brief) {
      tb = t.view('div', { type: 'table', label: 'Baar baar ' + b + ' se bhaag', head: ['n', 'n % ' + b + ' (digit)', 'n / ' + b, 'ans'], rows: rows, hl: -1 });
    }
    av = t.view('ansd', { type: 'array', label: 'Jawaab ke digits (naya digit hamesha baayein judta hai)', data: data, idx: idx, cls: {} });
    st.toBottom();
    st.wait(waitNote);
    f = st.push('decimalToAnyBase(' + n + ', ' + b + ')', { n: n, b: b });
    t.snap(L, 'decimalToAnyBase(' + n + ', ' + b + ') call hua. Naya frame, n aur b ki apni copy. Kaam: decimal ' + n + ' ko base ' + b + ' mein likhna.');
    f.ans = 0;
    t.snap(L + 1, 'ans = 0. Jawaab isi mein digit digit karke banega.');
    f.power = 1;
    t.snap(L + 2, 'power = 1. power batata hai ki agla digit ans mein kis jagah baithega: pehle 1, phir 10, phir 100.');
    while (true) {
      delete f.digit;
      av.cls = {};
      if (!(f.n > 0)) {
        if (tb) tb.hl = -1;
        t.snap(L + 3, n === 0
          ? 'n = 0 hai, toh loop ek baar bhi nahi chala. ans 0 hi rahega, aur 0 har base mein 0 hi hai.'
          : 'n = 0 ho gaya. Kaatne ko kuch nahi bacha. Loop khatam.');
        break;
      }
      before = f.n;
      if (!brief) t.snap(L + 3, 'n = ' + before + ' > 0? Haan. Abhi aur digits nikalne hain.');
      digit = before % b;
      f.digit = digit;
      rows.push([before, digit, '', '']);
      if (tb) tb.hl = rows.length - 1;
      if (!brief) {
        t.snap(L + 4, pv === 1
          ? 'digit = n % b = ' + before + ' % ' + b + ' = ' + digit + '. ' + before + ' cheezon ke ' + b + '-' + b + ' ke group banao: ' + fl(before, b) + ' group bante hain aur ' + digit + ' akeli bachti hain. Yeh akeli bachi cheezein hi \u00D71 wali (sabse daayein) jagah ka digit hain.'
          : 'digit = ' + before + ' % ' + b + ' = ' + digit + '. Pichhle groups ke phir ' + b + '-' + b + ' ke bade group banaye. Jo ' + digit + ' bache, woh \u00D7' + pv + ' wali jagah ka digit hain.');
      }
      f.n = fl(before, b);
      rows[rows.length - 1][2] = f.n;
      if (!brief) t.snap(L + 5, 'n = n / b = ' + before + ' / ' + b + ' = ' + f.n + '. Jo digit mil gaya uska hissa hata diya. Ab baaki ' + f.n + ' par wahi kaam.');
      f.ans = f.ans + digit * f.power;
      rows[rows.length - 1][3] = f.ans;
      data.unshift(digit); idx.unshift('\u00D7' + pv);
      av.cls = { 0: 'hl' };
      if (!brief) t.snap(L + 6, 'ans = ans + digit \u00D7 power = ' + (f.ans - digit * f.power) + ' + ' + digit + ' \u00D7 ' + f.power + ' = ' + f.ans + '. Naya digit purane digits ke baayein baitha.');
      f.power = f.power * 10;
      t.snap(L + 7, brief
        ? before + ' % ' + b + ' = ' + digit + ' (digit), ' + before + ' / ' + b + ' = ' + f.n + ' (naya n). ans = ' + f.ans + '. Wahi loop jo Decimal to Any Base mein dekha tha.'
        : 'power = ' + f.power + '. Agla digit ek jagah aur baayein baithega.');
      pv = pv * b;
    }
    res = f.ans;
    t.snap(L + 9, 'return ans = ' + res + '. Remainders right se left nikle the, aur power ne har ek ko uski sahi jagah par rakha.');
    st.pop();
    return res;
  }

  Viz.register('d04-decimal-to-any-base', {
    title: 'Decimal to Any Base: baar baar b se bhaag',
    code: 'decimal-to-any-base', file: 'day04/decimal-to-any-base.cpp',
    inputs: [
      { key: 'n', label: 'n (decimal)', type: 'int', value: 634, min: 0, max: 5000 },
      { key: 'b', label: 'base b', type: 'int', value: 8, min: 2, max: 10 }
    ],
    validate: function (inp) {
      if (lenInBase(inp.n, inp.b) > 9) throw new Error('Base ' + inp.b + ' mein yeh number 9 digits se lamba ho jayega aur int mein nahi aayega. Chhota n do.');
    },
    stdin: function (inp) { return inp.n + ' ' + inp.b + '\n'; },
    tests: [{ n: 57, b: 2 }, { n: 0, b: 2 }, { n: 7, b: 8 }, { n: 8, b: 8 }, { n: 511, b: 2 }, { n: 999, b: 10 }, { n: 5000, b: 3 }],
    run: function (inp, t) {
      var n = inp.n, b = inp.b, st = Stack(t, 'lean'), m, res;
      m = st.push('main()', { n: '?', b: '?' });
      t.snap(17, 'main shuru. n aur b ke dabbe bane.');
      m.n = n; m.b = b;
      t.snap(18, 'n = ' + n + ' (decimal) aur b = ' + b + ' padhe.');
      m.ans = '?';
      res = fromDecimal(t, st, n, b, 4, 'line 19 par ruka hai', false);
      m.ans = res;
      t.snap(19, 'Function ka frame hat gaya. Jawaab ' + res + ' main ke ans mein aaya. main ka n ab bhi ' + n + ' hai.');
      t.print(res + '\n');
      t.snap(20, 'Decimal ' + n + ' = base ' + b + ' mein ' + res + '.');
      t.snap(21, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- base b -> decimal */
  function toDecimal(t, st, n, b, L, waitNote, brief) {
    var ds = digitsOf(n), idx = [], pv = 1, pos = ds.length - 1, i, f, v, digit, before, res;
    for (i = ds.length - 1; i >= 0; i--) { idx[i] = '\u00D7' + pv; pv = pv * b; }
    v = t.view('src', { type: 'array', label: 'Base ' + b + ' ka number (har digit ke neeche uski jagah ki keemat)', data: ds, idx: idx, ptrs: {}, cls: {}, tags: {} });
    st.toBottom();
    st.wait(waitNote);
    f = st.push('anyBaseToDecimal(' + n + ', ' + b + ')', { n: n, b: b });
    t.snap(L, 'anyBaseToDecimal(' + n + ', ' + b + ') call hua. Kaam: base ' + b + ' ke number ' + n + ' ki asli (decimal) value nikalna.');
    f.ans = 0;
    t.snap(L + 1, 'ans = 0. Har digit ka hissa isme judta jayega.');
    f.power = 1;
    t.snap(L + 2, 'power = 1: sabse daayein wali jagah ki keemat. Har chakkar ke baad yeh ' + b + ' guna hogi.');
    while (true) {
      delete f.digit;
      if (!(f.n > 0)) {
        v.ptrs = {};
        t.snap(L + 3, n === 0
          ? 'n = 0 hai, toh loop ek baar bhi nahi chala. ans 0 hi rahega.'
          : 'n = 0 ho gaya. Saare digits ka hissa jud chuka hai. Loop khatam.');
        break;
      }
      before = f.n;
      v.ptrs = { digit: pos }; v.cls[pos] = 'hl';
      if (!brief) t.snap(L + 3, 'n = ' + before + ' > 0? Haan. Abhi digits bache hain.');
      digit = before % 10;
      f.digit = digit;
      if (!brief) {
        t.snap(L + 4, 'digit = n % 10 = ' + digit + '.' + (pos === ds.length - 1
          ? ' Dhyan do: yahan % 10 hai, % b nahi. Number int mein aise rakha hai ki uske decimal digits hi base ' + b + ' ke digits hain. Digit alag karne ke liye hamesha 10 lagta hai.'
          : ''));
      }
      f.n = fl(before, 10);
      if (!brief) t.snap(L + 5, 'n = n / 10 = ' + f.n + '. Aakhri digit kat gaya.');
      f.ans = f.ans + digit * f.power;
      v.tags[pos] = '+' + digit * f.power;
      v.cls[pos] = digit ? 'ok' : 'dim';
      if (!brief) {
        t.snap(L + 6, 'ans = ans + digit \u00D7 power = ' + (f.ans - digit * f.power) + ' + ' + digit + ' \u00D7 ' + f.power + ' = ' + f.ans + '.' +
          (digit === 0 ? ' Digit 0 hai, toh is jagah se kuch nahi juda.' : ''));
      }
      f.power = f.power * b;
      t.snap(L + 7, brief
        ? 'digit ' + digit + ' \u00D7 ' + fl(f.power, b) + ' juda: ans = ' + f.ans + '. Agli jagah ki keemat ' + f.power + '. Wahi loop jo Any Base to Decimal mein dekha tha.'
        : 'power = power \u00D7 b = ' + f.power + '. Agla digit is keemat wali jagah par hai.');
      pos--;
      v.ptrs = {};
    }
    res = f.ans;
    t.snap(L + 9, 'return ans = ' + res + '. Yeh har digit \u00D7 uski jagah ki keemat ka jod hai.');
    st.pop();
    return res;
  }

  Viz.register('d04-any-base-to-decimal', {
    title: 'Any Base to Decimal: digit × jagah ki keemat',
    code: 'any-base-to-decimal', file: 'day04/any-base-to-decimal.cpp',
    inputs: [
      { key: 'n', label: 'n (base b mein)', type: 'int', value: 111001, min: 0, max: 99999999 },
      { key: 'b', label: 'base b', type: 'int', value: 2, min: 2, max: 10 }
    ],
    validate: function (inp) { checkDigits('n', inp.n, inp.b); },
    stdin: function (inp) { return inp.n + ' ' + inp.b + '\n'; },
    tests: [{ n: 1172, b: 8 }, { n: 0, b: 5 }, { n: 7, b: 8 }, { n: 777, b: 10 }, { n: 1000, b: 2 }, { n: 11111111, b: 2 }, { n: 99999999, b: 10 }],
    run: function (inp, t) {
      var n = inp.n, b = inp.b, st = Stack(t, 'lean'), m, res;
      m = st.push('main()', { n: '?', b: '?' });
      t.snap(17, 'main shuru. n aur b ke dabbe bane.');
      m.n = n; m.b = b;
      t.snap(18, 'n = ' + n + ' padha, jo base ' + b + ' mein likha hai. b = ' + b + '.');
      m.ans = '?';
      res = toDecimal(t, st, n, b, 4, 'line 19 par ruka hai', false);
      m.ans = res;
      t.snap(19, 'Function ka frame hat gaya. Jawaab ' + res + ' main ke ans mein aaya.');
      t.print(res + '\n');
      t.snap(20, 'Base ' + b + ' ka ' + n + ' = decimal ' + res + '.');
      t.snap(21, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- base b1 -> base b2 */
  Viz.register('d04-any-base-to-any-base', {
    title: 'Any Base to Any Base: decimal ke raaste se',
    code: 'any-base-to-any-base', file: 'day04/any-base-to-any-base.cpp',
    inputs: [
      { key: 'n', label: 'n (base b1 mein)', type: 'int', value: 111001, min: 0, max: 999999 },
      { key: 'b1', label: 'b1', type: 'int', value: 2, min: 2, max: 10 },
      { key: 'b2', label: 'b2', type: 'int', value: 3, min: 2, max: 10 }
    ],
    validate: function (inp) {
      checkDigits('n', inp.n, inp.b1);
      if (lenInBase(valueOf(inp.n, inp.b1), inp.b2) > 9) throw new Error('Base ' + inp.b2 + ' mein jawaab 9 digits se lamba ho jayega aur int mein nahi aayega. Chhota n do.');
    },
    stdin: function (inp) { return inp.n + ' ' + inp.b1 + ' ' + inp.b2 + '\n'; },
    tests: [{ n: 172, b1: 8, b2: 2 }, { n: 0, b1: 2, b2: 9 }, { n: 57, b1: 10, b2: 2 }, { n: 2010, b1: 3, b2: 10 }, { n: 444, b1: 5, b2: 5 }, { n: 999999, b1: 10, b2: 7 }],
    run: function (inp, t) {
      var n = inp.n, b1 = inp.b1, b2 = inp.b2, st = Stack(t, 'lean'), m, f, dec, res;
      m = st.push('main()', { n: '?', b1: '?', b2: '?' });
      t.snap(35, 'main shuru. Teen dabbe: number, uska base (b1) aur jis base mein chahiye (b2).');
      m.n = n; m.b1 = b1; m.b2 = b2;
      t.snap(36, 'n = ' + n + ' (base ' + b1 + ' mein), b1 = ' + b1 + ', b2 = ' + b2 + ' padhe.');
      m.ans = '?';
      st.wait('line 37 par ruka hai');
      f = st.push('anyBaseToAnyBase(' + n + ', ' + b1 + ', ' + b2 + ')', { n: n, b1: b1, b2: b2 });
      t.snap(28, 'anyBaseToAnyBase call hua. Yeh function khud koi hisaab nahi karega. Yeh bas do purane functions ko baari baari kaam dega.');
      f.dec = '?';
      dec = toDecimal(t, st, n, b1, 4, 'line 29 par ruka hai', true);
      f.dec = dec;
      t.snap(29, 'Pehla kadam poora: base ' + b1 + ' ka ' + n + ' = decimal ' + dec + '. anyBaseToDecimal ka frame hat gaya. Ab stack par phir do hi frame hain.');
      t.drop('src');
      f.ans = '?';
      res = fromDecimal(t, st, dec, b2, 16, 'line 30 par ruka hai', true);
      f.ans = res;
      t.snap(30, 'Doosra kadam poora: decimal ' + dec + ' = base ' + b2 + ' mein ' + res + '. Dono functions pehle se likhe aur jaanche hue the. Humne unhe bas joda.');
      t.snap(31, 'return ans = ' + res + '.');
      st.pop();
      m.ans = res;
      t.snap(37, 'Wapas main mein. ans = ' + res + '.');
      t.print(res + '\n');
      t.snap(38, 'Base ' + b1 + ' ka ' + n + ' = base ' + b2 + ' ka ' + res + '.');
      t.snap(39, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- getSum (shared by addition and multiplication)
   * ui.col(k, has1, has2): column k (0 = rightmost) is being read.
   * ui.wrote(k, digit, carry): the digit of column k was written. */
  function runSum(t, st, b, a1, a2, L, ui, waitNote, brief, focus) {
    var f, k = 0, had1, had2, old, res, onlyCarry;
    st.wait(waitNote);
    f = st.push('getSum(' + b + ', ' + a1 + ', ' + a2 + ')', { b: b, n1: a1, n2: a2 }, focus);
    t.snap(L, brief
      ? 'getSum(' + b + ', ' + a1 + ', ' + a2 + ') call hua. Yeh wahi Any Base Addition wala function hai. Yeh purane ans (' + a1 + ') mein naya partial product (' + a2 + ') jodega.'
      : 'getSum call hua. Naya frame, b, n1 aur n2 ki apni copy. Hum daayein column se shuru karke baayein jayenge, jaise school mein jodte the.');
    f.ans = 0; f.carry = 0; f.power = 1;
    if (ui.init) ui.init();
    t.snap(L + 3, 'ans = 0, carry = 0, power = 1. Pehle column mein peeche se koi carry nahi aata, isliye carry 0 se shuru.');
    while (true) {
      delete f.d1; delete f.d2; delete f.sum; delete f.digit;
      if (!(f.n1 > 0 || f.n2 > 0 || f.carry > 0)) {
        if (ui.rest) ui.rest();
        t.snap(L + 4, k === 0
          ? 'n1 = 0, n2 = 0, carry = 0. Jodne ko kuch hai hi nahi. Loop ek baar bhi nahi chala, ans 0 rahega.'
          : 'n1 = 0, n2 = 0 aur carry = 0. Teeno khatam, toh loop khatam.');
        break;
      }
      onlyCarry = f.n1 === 0 && f.n2 === 0;
      if (!brief && (k === 0 || onlyCarry)) {
        t.snap(L + 4, onlyCarry
          ? 'Dono numbers khatam ho gaye, par carry = ' + f.carry + ' abhi bacha hai. Isiliye condition mein carry > 0 bhi likha hai. Ek chakkar aur.'
          : 'Loop tab tak chalega jab tak n1, n2 ya carry mein se kuch bhi bacha hai. Abhi bacha hai, andar jao.');
      }
      had1 = f.n1 > 0; had2 = f.n2 > 0;
      f.d1 = f.n1 % 10; f.d2 = f.n2 % 10;
      ui.col(k, had1, had2);
      if (!brief) {
        t.snap(L + 6, 'Is column ke digits: d1 = ' + f.d1 + ', d2 = ' + f.d2 + '.' +
          (onlyCarry ? ' Dono numbers khatam hain, isliye dono 0.' : !had1 ? ' n1 khatam ho chuka hai. 0 % 10 = 0, toh chhota number apne aap 0 se bhar jaata hai.' : !had2 ? ' n2 khatam ho chuka hai. 0 % 10 = 0, toh chhota number apne aap 0 se bhar jaata hai.' : ''));
      }
      f.n1 = fl(f.n1, 10); f.n2 = fl(f.n2, 10);
      if (!brief) t.snap(L + 8, 'Dono numbers se aakhri digit kaat diya: n1 = ' + f.n1 + ', n2 = ' + f.n2 + '.');
      f.sum = f.d1 + f.d2 + f.carry;
      t.snap(L + 10, 'sum = d1 + d2 + carry = ' + f.d1 + ' + ' + f.d2 + ' + ' + f.carry + ' = ' + f.sum + '.' + (k === 0 ? ' Yeh jod aam decimal ginti mein hota hai, base ka asar agli line par aayega.' : ''));
      f.digit = f.sum % b;
      if (!brief) t.snap(L + 11, 'digit = sum % b = ' + f.sum + ' % ' + b + ' = ' + f.digit + '. Is column mein ' + f.digit + ' likha jayega.');
      old = f.carry;
      f.carry = fl(f.sum, b);
      if (!brief) {
        t.snap(L + 12, 'carry = sum / b = ' + f.sum + ' / ' + b + ' = ' + f.carry + '.' + (f.carry
          ? ' ' + f.sum + ' base ' + b + ' ke ek digit mein nahi aata (digits 0 se ' + (b - 1) + ' tak). ' + f.sum + ' = ' + f.carry + ' \u00D7 ' + b + ' + ' + f.digit + ', toh ' + f.carry + ' agle column mein jayega.'
          : ' sum ' + b + ' se chhota tha, toh agle column ke liye kuch nahi bacha.'));
      }
      f.ans = f.ans + f.digit * f.power;
      ui.wrote(k, f.digit, f.carry);
      if (!brief) t.snap(L + 14, 'ans = ans + digit \u00D7 power = ' + (f.ans - f.digit * f.power) + ' + ' + f.digit + ' \u00D7 ' + f.power + ' = ' + f.ans + '.');
      f.power = f.power * 10;
      t.snap(L + 15, brief
        ? f.sum + ' = ' + f.carry + ' \u00D7 ' + b + ' + ' + f.digit + ': is column mein ' + f.digit + ' likha, carry ' + f.carry + '. ans = ' + f.ans + '.'
        : 'power = ' + f.power + '. Agla digit ek jagah baayein baithega.');
      k++;
    }
    res = f.ans;
    t.snap(L + 17, 'return ans = ' + res + '.');
    st.pop();
    return res;
  }

  Viz.register('d04-any-base-addition', {
    title: 'Any Base Addition: column, sum, carry',
    code: 'any-base-addition', file: 'day04/any-base-addition.cpp',
    inputs: [
      { key: 'b', label: 'base b', type: 'int', value: 8, min: 2, max: 10 },
      { key: 'n1', label: 'n1', type: 'int', value: 777, min: 0, max: 9999999 },
      { key: 'n2', label: 'n2', type: 'int', value: 1, min: 0, max: 9999999 }
    ],
    validate: function (inp) { checkDigits('n1', inp.n1, inp.b); checkDigits('n2', inp.n2, inp.b); },
    stdin: function (inp) { return inp.b + ' ' + inp.n1 + ' ' + inp.n2 + '\n'; },
    tests: [{ b: 2, n1: 1011, n2: 110 }, { b: 10, n1: 999, n2: 999 }, { b: 8, n1: 0, n2: 0 }, { b: 5, n1: 123, n2: 0 }, { b: 8, n1: 236, n2: 754 }, { b: 3, n1: 2, n2: 22222 }, { b: 10, n1: 9999999, n2: 9999999 }],
    run: function (inp, t) {
      var b = inp.b, n1 = inp.n1, n2 = inp.n2, st = Stack(t, 'lean'), m, res;
      var s1 = String(n1), s2 = String(n2), W = Math.max(s1.length, s2.length) + 1;
      var rows = [['c'], [''], ['+'], ['=']], base = {}, r, c, g;
      for (r = 0; r < 4; r++) { for (c = 1; c <= W; c++) rows[r][c] = ''; }
      for (c = 0; c < s1.length; c++) rows[1][W - c] = s1.charAt(s1.length - 1 - c);
      for (c = 0; c < s2.length; c++) rows[2][W - c] = s2.charAt(s2.length - 1 - c);

      function paint(col) {
        var key;
        g.cls = {};
        for (key in base) g.cls[key] = base[key];
        if (col != null) { for (r = 0; r < 3; r++) g.cls[r + ',' + col] = 'hl'; }
      }

      m = st.push('main()', { b: '?', n1: '?', n2: '?' });
      t.snap(25, 'main shuru. b, n1 aur n2 ke dabbe bane.');
      m.b = b; m.n1 = n1; m.n2 = n2;
      g = t.view('cols', { type: 'grid', label: 'Column addition, base ' + b + ' (c = carry, = jawaab)', rows: rows, cls: {} });
      st.toBottom();
      t.snap(26, 'b = ' + b + ', n1 = ' + n1 + ', n2 = ' + n2 + ' padhe. Dono numbers base ' + b + ' mein hain. Unhe ek ke neeche ek likha, daayein se milakar.');
      m.ans = '?';
      res = runSum(t, st, b, n1, n2, 4, {
        init: function () { rows[0][W] = '0'; paint(null); },
        col: function (k, had1, had2) {
          var col = W - k;
          if (!had1) { rows[1][col] = '0'; base['1,' + col] = 'dim'; }
          if (!had2) { rows[2][col] = '0'; base['2,' + col] = 'dim'; }
          paint(col);
        },
        wrote: function (k, digit, carry) {
          var col = W - k;
          rows[3][col] = String(digit);
          base['3,' + col] = 'ok';
          if (k + 1 < W) rows[0][col - 1] = String(carry);
          paint(col);
        },
        rest: function () { paint(null); }
      }, 'line 27 par ruka hai', false);
      m.ans = res;
      paint(null);
      t.snap(27, 'Function ka frame hat gaya. Jawaab ' + res + ' main ke ans mein aaya.');
      t.print(res + '\n');
      t.snap(28, 'Base ' + b + ' mein ' + n1 + ' + ' + n2 + ' = ' + res + '.');
      t.snap(29, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- subtraction */
  Viz.register('d04-any-base-subtraction', {
    title: 'Any Base Subtraction: column, borrow',
    code: 'any-base-subtraction', file: 'day04/any-base-subtraction.cpp',
    inputs: [
      { key: 'b', label: 'base b', type: 'int', value: 8, min: 2, max: 10 },
      { key: 'n1', label: 'n1 (chhota)', type: 'int', value: 1, min: 0, max: 9999999 },
      { key: 'n2', label: 'n2 (bada)', type: 'int', value: 100, min: 0, max: 9999999 }
    ],
    validate: function (inp) {
      checkDigits('n1', inp.n1, inp.b); checkDigits('n2', inp.n2, inp.b);
      if (inp.n2 < inp.n1) throw new Error('Sawaal mein n2 bada ya barabar hota hai. Hum n2 \u2212 n1 nikalte hain, isliye n2 ko n1 se chhota mat rakho.');
    },
    stdin: function (inp) { return inp.b + ' ' + inp.n1 + ' ' + inp.n2 + '\n'; },
    tests: [{ b: 8, n1: 256, n2: 1212 }, { b: 10, n1: 0, n2: 55 }, { b: 2, n1: 1, n2: 1000 }, { b: 5, n1: 444, n2: 444 }, { b: 8, n1: 0, n2: 0 }, { b: 10, n1: 19, n2: 100 }, { b: 3, n1: 12, n2: 2101 }],
    run: function (inp, t) {
      var b = inp.b, n1 = inp.n1, n2 = inp.n2, st = Stack(t, 'lean'), m, f, res, k = 0, col, had1, raw;
      var s1 = String(n1), s2 = String(n2), W = s2.length;
      var rows = [['br'], [''], ['\u2212'], ['=']], base = {}, r, c, g;
      for (r = 0; r < 4; r++) { for (c = 1; c <= W; c++) rows[r][c] = ''; }
      for (c = 0; c < s2.length; c++) rows[1][W - c] = s2.charAt(s2.length - 1 - c);
      for (c = 0; c < s1.length; c++) rows[2][W - c] = s1.charAt(s1.length - 1 - c);

      function paint(cl) {
        var key;
        g.cls = {};
        for (key in base) g.cls[key] = base[key];
        if (cl != null) { for (r = 0; r < 3; r++) g.cls[r + ',' + cl] = 'hl'; }
      }

      m = st.push('main()', { b: '?', n1: '?', n2: '?' });
      t.snap(30, 'main shuru. b, n1 aur n2 ke dabbe bane.');
      m.b = b; m.n1 = n1; m.n2 = n2;
      g = t.view('cols', { type: 'grid', label: 'Column subtraction, base ' + b + ' (br = borrow, upar n2, neeche n1)', rows: rows, cls: {} });
      st.toBottom();
      t.snap(31, 'b = ' + b + ', n1 = ' + n1 + ', n2 = ' + n2 + ' padhe. Hume n2 \u2212 n1 chahiye, isliye bada number n2 upar likha aur n1 uske neeche.');
      m.ans = '?';
      st.wait('line 32 par ruka hai');
      f = st.push('getDifference(' + b + ', ' + n1 + ', ' + n2 + ')', { b: b, n1: n1, n2: n2 });
      t.snap(5, 'getDifference call hua. Naya frame, apni copy. Daayein column se shuru karenge.');
      f.ans = 0; f.borrow = 0; f.power = 1;
      rows[0][W] = '0'; paint(null);
      t.snap(8, 'ans = 0, borrow = 0, power = 1. borrow batata hai ki pichhle column ne is column se udhaar liya hai ya nahi: 0 matlab nahi, \u22121 matlab haan.');
      while (true) {
        delete f.d1; delete f.d2; delete f.digit;
        if (!(f.n2 > 0)) {
          paint(null);
          t.snap(9, k === 0
            ? 'n2 = 0 hai, toh loop ek baar bhi nahi chala. n1 bhi 0 hi hoga (n2 bada ya barabar hai). ans 0 rahega.'
            : 'n2 = 0 ho gaya. Bade number ke saare digits ho gaye, toh loop khatam. Yahan carry jaisi koi teesri shart nahi chahiye, kyunki n2 bada hai aur aakhri column kabhi udhaar nahi maangta.');
          break;
        }
        col = W - k;
        if (k === 0) t.snap(9, 'Loop n2 > 0 tak chalega. n2 bada number hai, toh uske digits khatam hone tak n1 ke digits bhi khatam ho chuke honge.');
        had1 = f.n1 > 0;
        f.d1 = f.n1 % 10; f.d2 = f.n2 % 10;
        if (!had1) { rows[2][col] = '0'; base['2,' + col] = 'dim'; }
        paint(col);
        t.snap(11, 'Is column ke digits: d1 = ' + f.d1 + ' (neeche wala), d2 = ' + f.d2 + ' (upar wala).' + (!had1 ? ' n1 khatam ho chuka hai, isliye d1 = 0.' : ''));
        f.n1 = fl(f.n1, 10); f.n2 = fl(f.n2, 10);
        t.snap(13, 'Dono numbers se aakhri digit kaat diya: n1 = ' + f.n1 + ', n2 = ' + f.n2 + '.');
        raw = f.d2 + f.borrow - f.d1;
        f.digit = raw;
        t.snap(15, 'digit = d2 + borrow \u2212 d1 = ' + f.d2 + ' + (' + f.borrow + ') \u2212 ' + f.d1 + ' = ' + raw + '.' + (f.borrow === -1 ? ' Pichhle column ne yahan se 1 udhaar liya tha, isliye upar wala digit 1 kam gina gaya.' : ''));
        if (raw < 0) {
          t.snap(16, 'digit < 0? Haan. Upar wala digit chhota pad gaya. Baayein wale column se 1 udhaar lena padega.');
          f.digit = raw + b;
          t.snap(17, 'digit = digit + b = ' + raw + ' + ' + b + ' = ' + f.digit + '. Baayein column ka 1 yahan aakar ' + b + ' ban jaata hai, kyunki har jagah apne daayein wali se ' + b + ' guna keemat ki hai.');
          f.borrow = -1;
          if (k + 1 < W) rows[0][col - 1] = '-1';
          paint(col);
          t.snap(18, 'borrow = \u22121. Yaad rakh liya ki agle column ke upar wale digit mein se 1 kam karna hai.');
        } else {
          t.snap(16, 'digit < 0? Nahi. Upar wala digit kaafi tha, udhaar ki zaroorat nahi.');
          f.borrow = 0;
          if (k + 1 < W) rows[0][col - 1] = '0';
          paint(col);
          t.snap(20, 'borrow = 0. Yeh line zaroori hai. Ise bhoole toh pichhle column ka \u22121 aage bhi chalta rahega.');
        }
        f.ans = f.ans + f.digit * f.power;
        rows[3][col] = String(f.digit);
        base['3,' + col] = 'ok';
        paint(col);
        t.snap(23, 'ans = ans + digit \u00D7 power = ' + (f.ans - f.digit * f.power) + ' + ' + f.digit + ' \u00D7 ' + f.power + ' = ' + f.ans + '.');
        f.power = f.power * 10;
        t.snap(24, 'power = ' + f.power + '. Agla digit ek jagah baayein baithega.');
        k++;
      }
      res = f.ans;
      t.snap(26, 'return ans = ' + res + '.' + (String(res).length < W && W > 1 ? ' Aage ke 0 int mein dikhte nahi, isliye jawaab chhota dikh raha hai.' : ''));
      st.pop();
      m.ans = res;
      t.snap(32, 'Function ka frame hat gaya. Jawaab ' + res + ' main ke ans mein aaya.');
      t.print(res + '\n');
      t.snap(33, 'Base ' + b + ' mein ' + n2 + ' \u2212 ' + n1 + ' = ' + res + '.');
      t.snap(34, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- multiplication */
  Viz.register('d04-any-base-multiplication', {
    title: 'Any Base Multiplication: partial products aur unka jod',
    code: 'any-base-multiplication', file: 'day04/any-base-multiplication.cpp',
    inputs: [
      { key: 'b', label: 'base b', type: 'int', value: 5, min: 2, max: 10 },
      { key: 'n1', label: 'n1', type: 'int', value: 1220, min: 0, max: 9999 },
      { key: 'n2', label: 'n2', type: 'int', value: 31, min: 0, max: 999 }
    ],
    validate: function (inp) { checkDigits('n1', inp.n1, inp.b); checkDigits('n2', inp.n2, inp.b); },
    stdin: function (inp) { return inp.b + ' ' + inp.n1 + ' ' + inp.n2 + '\n'; },
    tests: [{ b: 10, n1: 99, n2: 99 }, { b: 2, n1: 101, n2: 11 }, { b: 8, n1: 7, n2: 7 }, { b: 5, n1: 1220, n2: 0 }, { b: 5, n1: 0, n2: 31 }, { b: 8, n1: 2156, n2: 74 }, { b: 3, n1: 2222, n2: 222 }, { b: 10, n1: 105, n2: 204 }, { b: 10, n1: 9999, n2: 999 }],
    run: function (inp, t) {
      var b = inp.b, n1 = inp.n1, n2 = inp.n2, st = Stack(t, 'focus'), m, p, res;
      var s1 = String(n1), s2 = String(n2), W = s1.length + s2.length;
      var rows = [], base = {}, g, j = 0, prevE = -1, pRow, eRow, single, shifted, sum;

      function blank(label) { var row = [label], c; for (c = 1; c <= W; c++) row.push(''); rows.push(row); return rows.length - 1; }
      function setRow(r, s) {
        var c;
        for (c = 1; c <= W; c++) rows[r][c] = '';
        for (c = 0; c < s.length; c++) rows[r][W - c] = s.charAt(s.length - 1 - c);
      }
      function mark(r, cls) { var c; for (c = 1; c <= W; c++) { if (rows[r][c] !== '') base[r + ',' + c] = cls; } }
      function paint(cells) {
        var key;
        g.cls = {};
        for (key in base) g.cls[key] = base[key];
        (cells || []).forEach(function (rc) {
          if (rc[0] >= 0 && rc[1] >= 1 && rows[rc[0]][rc[1]] !== '') g.cls[rc[0] + ',' + rc[1]] = 'hl';
        });
      }
      function wholeRow(r) { var out = [], c; for (c = 1; c <= W; c++) out.push([r, c]); return out; }

      function runSingle(d2) {
        var f, k = 0, out;
        st.wait('line 49 par ruka hai');
        f = st.push('getProductWithSingleDigit(' + b + ', ' + n1 + ', ' + d2 + ')', { b: b, n1: n1, d2: d2 }, ['d1', 'prod', 'digit', 'carry']);
        paint([[1, W - j]]);
        t.snap(24, 'getProductWithSingleDigit call hua. Stack par teesra frame. Kaam: poore n1 = ' + n1 + ' ko sirf ek digit ' + d2 + ' se guna karna, base ' + b + ' mein. Jawaab P wali line mein banega.');
        f.ans = 0; f.carry = 0; f.power = 1;
        t.snap(27, 'ans = 0, carry = 0, power = 1. Dhaancha addition jaisa hi hai, bas d1 + d2 ki jagah d1 \u00D7 d2 hoga.');
        while (true) {
          delete f.d1; delete f.prod; delete f.digit;
          if (!(f.n1 > 0 || f.carry > 0)) {
            paint([[1, W - j]]);
            t.snap(28, k === 0
              ? 'n1 = 0 aur carry = 0. Guna karne ko kuch nahi hai. Loop ek baar bhi nahi chala, ans 0 rahega.'
              : 'n1 = 0 aur carry = 0. Dono khatam, toh loop khatam.');
            break;
          }
          if (f.n1 === 0) t.snap(28, 'n1 khatam ho gaya, par carry = ' + f.carry + ' bacha hai. Use bhi likhna hai. Ek chakkar aur.');
          f.d1 = f.n1 % 10;
          f.n1 = fl(f.n1, 10);
          paint([[0, W - k], [1, W - j]]);
          t.snap(30, 'd1 = ' + f.d1 + ' (n1 ka agla digit, daayein se). n1 = ' + f.n1 + ' bacha.');
          f.prod = f.d1 * d2 + f.carry;
          t.snap(32, 'prod = d1 \u00D7 d2 + carry = ' + f.d1 + ' \u00D7 ' + d2 + ' + ' + f.carry + ' = ' + f.prod + '.' + (k === 0 ? ' Yeh hisaab aam decimal ginti mein hota hai, base ka asar agli line par aayega.' : ''));
          f.digit = f.prod % b;
          f.carry = fl(f.prod, b);
          t.snap(34, 'digit = prod % b = ' + f.digit + ', carry = prod / b = ' + f.carry + '. Matlab ' + f.prod + ' = ' + f.carry + ' \u00D7 ' + b + ' + ' + f.digit + '.');
          f.ans = f.ans + f.digit * f.power;
          rows[pRow][W - k] = String(f.digit);
          paint([[pRow, W - k]]);
          f.power = f.power * 10;
          t.snap(37, 'Digit ' + f.digit + ' P wali line mein apni jagah par likha. ans = ' + f.ans + ', power = ' + f.power + '.');
          k++;
        }
        out = f.ans;
        t.snap(39, 'return ans = ' + out + '. Yeh ' + n1 + ' \u00D7 ' + d2 + ' hai, base ' + b + ' mein.');
        st.pop();
        return out;
      }

      blank(''); blank('\u00D7');
      setRow(0, s1); setRow(1, s2);

      m = st.push('main()', { b: '?', n1: '?', n2: '?' });
      t.snap(57, 'main shuru. b, n1 aur n2 ke dabbe bane.');
      m.b = b; m.n1 = n1; m.n2 = n2;
      g = t.view('work', { type: 'grid', label: 'Base ' + b + ' guna (P = partial product, = ab tak ka jod)', rows: rows, cls: {} });
      st.toBottom();
      t.snap(58, 'b = ' + b + ', n1 = ' + n1 + ', n2 = ' + n2 + ' padhe. School wala tareeka: n2 ke har digit se n1 ko guna karo, khiska kar likho, aur jodte jao.');
      m.ans = '?';
      st.wait('line 59 par ruka hai');
      p = st.push('getProduct(' + b + ', ' + n1 + ', ' + n2 + ')', { b: b, n1: n1, n2: n2 }, ['d2', 'single', 'power', 'ans']);
      t.snap(42, 'getProduct call hua. Yeh manager function hai: digit nikalta hai aur do helpers se kaam karwata hai.');
      p.ans = 0; p.power = 1;
      t.snap(44, 'ans = 0: isme partial products judte jayenge. power = 1: yeh batata hai ki partial product ko kitna baayein khiskana hai.');
      while (true) {
        delete p.d2; delete p.single;
        if (!(p.n2 > 0)) {
          paint([]);
          t.snap(45, j === 0
            ? 'n2 = 0 hai, toh loop ek baar bhi nahi chala. Kisi bhi number ko 0 se guna karo, jawaab 0. ans 0 hi rahega.'
            : 'n2 = 0 ho gaya. n2 ke saare digits se guna ho chuka. Loop khatam.');
          break;
        }
        p.d2 = p.n2 % 10;
        paint([[1, W - j]]);
        t.snap(46, 'd2 = n2 % 10 = ' + p.d2 + '. n2 ka ' + (j === 0 ? 'sabse daayein wala' : 'agla') + ' digit uthaya.');
        p.n2 = fl(p.n2, 10);
        t.snap(47, 'n2 = n2 / 10 = ' + p.n2 + '. Yeh digit ab n2 se kat gaya.');
        pRow = blank('P');
        single = runSingle(p.d2);
        p.single = single;
        setRow(pRow, String(single));
        paint(wholeRow(pRow));
        t.snap(49, 'Helper ka frame hat gaya. single = ' + single + ': yeh ' + n1 + ' \u00D7 ' + p.d2 + ' hai. Abhi yeh khiska nahi hai.');
        shifted = single * p.power;
        setRow(pRow, String(shifted));
        paint(wholeRow(pRow));
        t.snap(50, 'Call se pehle argument banta hai: single \u00D7 power = ' + single + ' \u00D7 ' + p.power + ' = ' + shifted + '.' + (p.power === 1
          ? ' Pehla digit \u00D71 wali jagah ka tha, isliye koi khiskana nahi.'
          : ' Yeh digit \u00D7' + p.power + ' wali jagah ka tha, isliye partial product ' + (String(p.power).length - 1) + ' jagah baayein khiska aur khaali jagah mein 0 aaya.'));
        eRow = blank('=');
        sum = runSum(t, st, b, p.ans, shifted, 4, {
          col: function (k) { paint([[prevE, W - k], [pRow, W - k]]); },
          wrote: function (k, digit) { rows[eRow][W - k] = String(digit); paint([[eRow, W - k]]); },
          rest: function () { paint([]); }
        }, 'line 50 par ruka hai', true, ['sum', 'digit', 'carry', 'ans']);
        p.ans = sum;
        setRow(eRow, String(sum));
        if (prevE >= 0) mark(prevE, 'dim');
        mark(pRow, 'dim');
        paint(wholeRow(eRow));
        t.snap(50, 'getSum ka jawaab ans mein aaya: ans = ' + sum + '. Yeh ab tak ke saare partial products ka jod hai.');
        p.power = p.power * 10;
        t.snap(51, 'power = ' + p.power + '. Agla partial product ek jagah aur baayein khiskega.');
        prevE = eRow;
        j++;
      }
      res = p.ans;
      if (prevE >= 0) { mark(prevE, 'ok'); paint([]); }
      t.snap(53, 'return ans = ' + res + '.' + (prevE >= 0 ? ' Sabse neeche wali = line hi poora jawaab hai.' : ''));
      st.pop();
      m.ans = res;
      t.snap(59, 'getProduct ka frame hat gaya. Jawaab ' + res + ' main ke ans mein aaya.');
      t.print(res + '\n');
      t.snap(60, 'Base ' + b + ' mein ' + n1 + ' \u00D7 ' + n2 + ' = ' + res + '.');
      t.snap(61, 'Program khatam.');
    }
  });
})(typeof window !== 'undefined' ? window.Viz : globalThis.Viz);

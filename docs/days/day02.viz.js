/* Day 2 animations. Each run() executes the same steps as the C++ file and records frames.
 * Line numbers point into code/day02/<file>.cpp. Checked by: node tools/check.js 2 */
(function (Viz) {
  'use strict';

  function digitsOf(n) { return String(n).split('').map(Number); }
  function idiv(a, b) { return Math.trunc(a / b); }
  function len(n) { return n === 0 ? 0 : String(n).length; }

  /* ---------------------------------------------------------------- % 10 and / 10 */
  Viz.register('d02-peel', {
    title: '% 10 aur / 10: number ko peeche se todna',
    code: 'peel-digits', file: 'day02/peel-digits.cpp',
    inputs: [{ key: 'n', label: 'n', type: 'int', value: 5847, min: 0, max: 999999 }],
    stdin: function (inp) { return inp.n + '\n'; },
    tests: [{ n: 0 }, { n: 7 }, { n: 1000 }, { n: 999999 }],
    run: function (inp, t) {
      var n = inp.n, orig = digitsOf(n), left, last, rest;
      t.vars.n = '?';
      t.snap(5, 'n naam ka dabba bana.');
      t.vars.n = n;
      var v = t.view('num', { type: 'array', idx: false, data: orig, ptrs: {}, cls: {}, label: 'n ke digits (halke dabbe n se hat chuke hain)' });
      t.snap(6, 'n = ' + n + ' padha. Computer ke liye yeh ek hi number hai. Digits alag karne ka kaam hume % aur / se karna hai.');
      while (true) {
        delete t.vars.last; delete t.vars.rest;
        if (n === 0) {
          t.snap(8, 'Kya n != 0? Nahi, n ab 0 hai. Todne ko kuch bacha nahi. Loop khatam.');
          break;
        }
        left = len(n);
        t.snap(8, 'Kya n != 0? Haan, n = ' + n + ' hai. Abhi digits bache hain, andar jao.');
        last = n % 10; t.vars.last = last;
        v.ptrs = { 'n % 10': left - 1 }; v.cls[left - 1] = 'hl';
        t.snap(9, n + ' % 10 = ' + last + '. 10 se bhaag dene par jo bachta hai, wahi aakhri digit hai.');
        rest = idiv(n, 10); t.vars.rest = rest;
        t.snap(10, n + ' / 10 = ' + rest + '. int division mein point ke baad ka hissa kat jaata hai, isliye aakhri digit gir gaya.');
        t.print(n + ' = ' + rest + ' * 10 + ' + last + '\n');
        t.snap(11, 'Dono tukde milkar wapas wahi number banate hain: ' + rest + ' \u00D7 10 + ' + last + ' = ' + n + '.');
        n = rest; t.vars.n = n;
        v.cls[left - 1] = 'dim'; v.ptrs = {};
        t.snap(12, 'n = rest. n ab ' + n + ' hai, ek digit chhota. ' + (n === 0 ? 'Saare digits nikal chuke hain.' : 'Ab yahi kaam is chhote number par hoga.'));
      }
      t.snap(14, 'Program khatam. Loop utni hi baar chala jitne digits the: ' + (inp.n === 0 ? 0 : orig.length) + ' baar.');
    }
  });

  /* ---------------------------------------------------------------- count digits */
  Viz.register('d02-count-digits', {
    title: 'Count Digits: har chakkar mein ek digit giro, ek ginti badhao',
    code: 'count-digits', file: 'day02/count-digits.cpp',
    inputs: [{ key: 'n', label: 'n', type: 'int', value: 65784383, min: 0, max: 999999999 }],
    stdin: function (inp) { return inp.n + '\n'; },
    inConstraints: function (inp) { return inp.n >= 1; },
    tests: [{ n: 7 }, { n: 10 }, { n: 1000 }, { n: 999999999 }, { n: 0 }],
    run: function (inp, t) {
      var n = inp.n, orig = digitsOf(n), count, left;
      t.vars.n = '?';
      t.snap(5, 'n naam ka dabba bana.');
      t.vars.n = n;
      var v = t.view('num', { type: 'array', idx: false, data: orig, ptrs: {}, cls: {}, label: 'n ke digits (halke dabbe gir chuke hain)' });
      t.snap(6, 'n = ' + n + ' padha.');
      count = 0; t.vars.count = count;
      t.snap(8, 'count = 0. Abhi tak ek bhi digit nahi gina.');
      while (true) {
        if (n === 0) {
          t.snap(9, 'Kya n != 0? Nahi. Saare digits gir chuke hain. Loop khatam.');
          break;
        }
        left = len(n);
        v.cls[left - 1] = 'hl';
        t.snap(9, 'Kya n != 0? Haan, n = ' + n + '. Ek digit abhi bhi hai.');
        n = idiv(n, 10); t.vars.n = n;
        v.cls[left - 1] = 'dim'; v.ptrs = {};
        t.snap(10, 'n = n / 10. Aakhri digit gir gaya. n ab ' + n + ' hai.');
        count++; t.vars.count = count;
        t.snap(11, 'Ek digit gira, toh count ek badha. count = ' + count + '.');
      }
      t.print(count + '\n');
      t.snap(13, 'count = ' + count + ' print hua. Yahi digits ki ginti hai.');
      t.snap(14, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- digits of a number */
  Viz.register('d02-digits', {
    title: 'Digits of a Number: div baayein se daayein chalta hai',
    code: 'digits-of-number', file: 'day02/digits-of-number.cpp',
    inputs: [{ key: 'n', label: 'n', type: 'int', value: 65784383, min: 0, max: 999999999 }],
    stdin: function (inp) { return inp.n + '\n'; },
    inConstraints: function (inp) { return inp.n >= 1; },
    tests: [{ n: 1000 }, { n: 7 }, { n: 10 }, { n: 5040 }, { n: 999999999 }, { n: 0 }],
    run: function (inp, t) {
      var n = inp.n, orig = digitsOf(n), L = orig.length, div, digit, at;
      t.vars.n = '?';
      t.snap(5, 'n naam ka dabba bana.');
      t.vars.n = n;
      var v = t.view('num', { type: 'array', idx: false, data: orig, ptrs: {}, cls: {}, label: 'n ke digits. div jis digit ki jagah par hai, wahan teer hai' });
      t.snap(6, 'n = ' + n + ' padha. Hume pehla digit sabse pehle chahiye, par % 10 toh aakhri digit deta hai.');
      div = 1; t.vars.div = div; at = L - 1;
      v.ptrs = { div: at };
      t.snap(8, 'div = 1 se shuru. div ko 10 ki woh power banana hai jo n ke pehle digit ki jagah par baithe.');
      while (true) {
        if (!(idiv(n, div) >= 10)) {
          t.snap(9, 'n / div = ' + n + ' / ' + div + ' = ' + idiv(n, div) + '. Yeh 10 se chhota hai, matlab sirf pehla digit bacha. div = ' + div + ' sahi jagah pahunch gaya.');
          break;
        }
        t.snap(9, 'n / div = ' + n + ' / ' + div + ' = ' + idiv(n, div) + '. Yeh 10 ya usse bada hai, matlab div abhi chhota hai.');
        div = div * 10; t.vars.div = div; at--;
        v.ptrs = { div: at };
        t.snap(10, 'div ko 10 se guna kiya. div = ' + div + '. Teer ek jagah baayein khiska.');
      }
      while (true) {
        delete t.vars.digit;
        if (div === 0) {
          v.ptrs = {};
          t.snap(13, 'Kya div != 0? Nahi. 1 / 10 = 0 ho gaya, matlab ikai wala digit bhi print ho chuka. Loop khatam.');
          break;
        }
        v.ptrs = { div: at };
        t.snap(13, 'Kya div != 0? Haan, div = ' + div + '. Dhyan do: loop div par chal raha hai, n par nahi.');
        digit = idiv(n, div); t.vars.digit = digit;
        v.cls[at] = 'hl';
        t.snap(14, 'digit = n / div = ' + n + ' / ' + div + ' = ' + digit + '. Yeh sabse baayein wala bacha hua digit hai.');
        t.print(digit + '\n');
        t.snap(15, digit + ' print hua.');
        n = n % div; t.vars.n = n;
        v.cls[at] = 'dim';
        t.snap(16, 'n = n % div. Baayein wala digit hat gaya. n ab ' + n + ' hai.' + (n === 0 && div > 1 ? ' n zero ho gaya, par div abhi ' + div + ' hai, isliye bache hue zero bhi print honge.' : ''));
        div = idiv(div, 10); t.vars.div = div; at++;
        v.ptrs = div === 0 ? {} : { div: at };
        t.snap(17, 'div = div / 10. div ab ' + div + ' hai.' + (div === 0 ? '' : ' Teer agle digit par aa gaya.'));
      }
      t.snap(19, 'Program khatam. ' + L + ' digits baayein se daayein print hue.');
    }
  });

  /* ---------------------------------------------------------------- reverse a number */
  Viz.register('d02-reverse', {
    title: 'Reverse a Number: aakhri digit pehle',
    code: 'reverse-number', file: 'day02/reverse-number.cpp',
    inputs: [{ key: 'n', label: 'n', type: 'int', value: 65784383, min: 0, max: 999999999 }],
    stdin: function (inp) { return inp.n + '\n'; },
    inConstraints: function (inp) { return inp.n >= 1; },
    tests: [{ n: 7 }, { n: 1200 }, { n: 1001 }, { n: 999999999 }, { n: 0 }],
    run: function (inp, t) {
      var n = inp.n, orig = digitsOf(n), digit, left;
      t.vars.n = '?';
      t.snap(5, 'n naam ka dabba bana.');
      t.vars.n = n;
      var v = t.view('num', { type: 'array', idx: false, data: orig, ptrs: {}, cls: {}, label: 'n ke digits (halke dabbe print ho chuke hain)' });
      t.snap(6, 'n = ' + n + ' padha. Digits ulte order mein chahiye, yaani aakhri digit sabse pehle.');
      while (true) {
        delete t.vars.digit;
        if (n === 0) {
          t.snap(8, 'Kya n != 0? Nahi. Saare digits print ho chuke hain. Loop khatam.');
          break;
        }
        left = len(n);
        t.snap(8, 'Kya n != 0? Haan, n = ' + n + '.');
        digit = n % 10; t.vars.digit = digit;
        v.cls[left - 1] = 'hl';
        t.snap(9, 'digit = ' + n + ' % 10 = ' + digit + '. Aakhri digit mil gaya.');
        t.print(digit + '\n');
        t.snap(10, digit + ' print hua.' + (digit === 0 ? ' Zero bhi ek digit hai, woh bhi apni line mein chhapta hai.' : ''));
        n = idiv(n, 10); t.vars.n = n;
        v.cls[left - 1] = 'dim'; v.ptrs = {};
        t.snap(11, 'n = n / 10. Print hua digit gira diya. n ab ' + n + ' hai.');
      }
      t.snap(13, 'Program khatam. Digits daayein se baayein print hue.');
    }
  });

  /* ---------------------------------------------------------------- inverse of a number */
  Viz.register('d02-inverse', {
    title: 'Inverse of a Number: digit aur position ki adla-badli',
    code: 'inverse-number', file: 'day02/inverse-number.cpp',
    inputs: [{ key: 'n', label: 'n', type: 'int', value: 28346751, min: 1, max: 987654321 }],
    validate: function (inp) {
      var d = digitsOf(inp.n).sort(), i;
      for (i = 0; i < d.length; i++) {
        if (d[i] !== i + 1) throw new Error(d.length + ' digit ke number mein 1 se ' + d.length + ' tak ka har digit theek ek baar hona chahiye. Jaise 21453.');
      }
    },
    stdin: function (inp) { return inp.n + '\n'; },
    tests: [{ n: 1 }, { n: 12 }, { n: 21 }, { n: 132 }, { n: 426135 }, { n: 123456789 }, { n: 234567891 }],
    run: function (inp, t) {
      var n = inp.n, orig = digitsOf(n), K = orig.length, idx = [], blank = [], i;
      var inv, pos, digit, place;
      for (i = 0; i < K; i++) { idx.push(K - i); blank.push('_'); }
      t.vars.n = '?';
      t.snap(5, 'n naam ka dabba bana.');
      t.vars.n = n;
      var a = t.view('num', { type: 'array', idx: idx, data: orig, ptrs: {}, cls: {}, label: 'Asli number (neeche likha chhota number = position, right se ginti)' });
      var b = t.view('inv', { type: 'array', idx: idx, data: blank, ptrs: {}, cls: {}, label: 'Inverse (ban raha hai)' });
      t.snap(6, 'n = ' + n + ' padha. Har digit ke neeche uski position likhi hai. Ginti right se, 1 se shuru.');
      inv = 0; t.vars.inv = inv;
      t.snap(8, 'inv = 0. Isme hum inverse ko tukda tukda jod kar banayenge.');
      pos = 1; t.vars.pos = pos;
      t.snap(9, 'pos = 1. Hum number ko right se padhenge, isliye pehla digit position 1 par hai.');
      while (true) {
        delete t.vars.digit; delete t.vars.place;
        a.ptrs = {}; b.ptrs = {}; b.cls = {};
        if (n === 0) {
          t.snap(10, 'Kya n != 0? Nahi. Saare digits apni nayi jagah pahunch gaye. Loop khatam.');
          break;
        }
        t.snap(10, 'Kya n != 0? Haan, n = ' + n + '.');
        digit = n % 10; t.vars.digit = digit;
        a.cls[K - pos] = 'hl';
        t.snap(11, 'digit = ' + n + ' % 10 = ' + digit + '. Matlab position ' + pos + ' par digit ' + digit + ' baitha hai. Inverse mein ulta hoga: position ' + digit + ' par digit ' + pos + '.');
        place = 1; t.vars.place = place;
        t.snap(13, 'Digit ' + pos + ' ko position ' + digit + ' par rakhne ke liye use 10 ki power (' + digit + ' \u2212 1) se guna karna hai. place = 1 se shuru.');
        for (i = 1; i < digit; i++) { place = place * 10; }
        t.vars.place = place;
        t.snap(15, digit === 1
          ? 'Loop ek baar bhi nahi chala, kyunki position 1 ki keemat 1 hi hoti hai. place = 1.'
          : 'Loop ' + (digit - 1) + ' baar chala, har baar place 10 guna hua. place = ' + place + '. Yahi position ' + digit + ' ki keemat hai.');
        inv = inv + pos * place; t.vars.inv = inv;
        b.data[K - digit] = pos; b.cls = {}; b.cls[K - digit] = 'hl';
        t.snap(17, 'inv = inv + pos \u00D7 place = ' + (inv - pos * place) + ' + ' + pos + ' \u00D7 ' + place + ' = ' + inv + '. Inverse ki position ' + digit + ' par ' + pos + ' baith gaya.');
        n = idiv(n, 10); t.vars.n = n;
        a.cls[K - pos] = 'dim'; a.ptrs = {};
        t.snap(19, 'n = n / 10. Is digit ka kaam ho gaya, use gira do. n ab ' + n + ' hai.');
        pos++; t.vars.pos = pos;
        t.snap(20, 'pos++. Agla digit position ' + pos + ' ka hoga.');
      }
      t.print(inv + '\n');
      t.snap(22, 'inv = ' + inv + ' print hua.');
      t.snap(23, 'Program khatam. Jaanch lo: inverse ka inverse wapas ' + inp.n + ' deta hai.');
    }
  });

  /* ---------------------------------------------------------------- rotate a number */
  Viz.register('d02-rotate', {
    title: 'Rotate a Number: ek jagah kaato, tukde adal-badal karo',
    code: 'rotate-number', file: 'day02/rotate-number.cpp',
    inputs: [
      { key: 'n', label: 'n', type: 'int', value: 562984, min: 1, max: 999999999 },
      { key: 'k', label: 'k', type: 'int', value: 2, min: -99, max: 99 }
    ],
    stdin: function (inp) { return inp.n + ' ' + inp.k + '\n'; },
    inConstraints: function (inp) { return String(inp.n).indexOf('0') < 0; },   /* a 0 rotated to the front is ambiguous: 0123 or 123 */
    tests: [
      { n: 562984, k: -2 }, { n: 562984, k: 8 }, { n: 562984, k: -8 }, { n: 562984, k: 0 }, { n: 562984, k: 6 },
      { n: 562984, k: -6 }, { n: 7, k: 3 }, { n: 1230, k: 1 }, { n: 12345, k: -1 }, { n: 999999999, k: 4 }, { n: 100200, k: -3 }
    ],
    run: function (inp, t) {
      var n = inp.n, k = inp.k, orig = digitsOf(n), digits, temp, div, mult, i, q, r, ans, was;
      t.vars.n = '?'; t.vars.k = '?';
      t.snap(5, 'n aur k bane.');
      t.vars.n = n; t.vars.k = k;
      var v = t.view('num', { type: 'array', idx: false, data: orig, ptrs: {}, cls: {}, tags: {}, label: 'n ke digits' });
      t.snap(6, 'n = ' + n + ', k = ' + k + ' padhe. ' + (k > 0 ? 'k positive hai: aakhri digits ko aage lana hai.' : k < 0 ? 'k negative hai: shuru ke digits ko peeche bhejna hai.' : 'k zero hai: number waisa hi rehna chahiye.'));
      digits = 0; t.vars.digits = digits;
      t.snap(8, 'Pehle digits ginne hain. Bina ginti ke pata nahi chalega ki kahan kaatna hai.');
      temp = n; t.vars.temp = temp;
      t.snap(9, 'temp = n. Ginte waqt number zero ho jaata hai, isliye n ki copy par ginti karenge. n aage chahiye.');
      while (temp !== 0) {
        temp = idiv(temp, 10); digits++;
        t.vars.temp = temp; t.vars.digits = digits;
        t.snap(12, 'Ek digit gira, ginti badhi. temp = ' + temp + ', digits = ' + digits + '.');
      }
      t.snap(10, 'temp 0 ho gaya. Loop khatam. n mein ' + digits + ' digits hain.');
      delete t.vars.temp;
      was = k;
      k = k % digits; t.vars.k = k;
      t.snap(15, 'k = k % digits = ' + was + ' % ' + digits + ' = ' + k + '. ' + digits + ' baar ghumane par number wapas wahi ho jaata hai, isliye poore chakkar hata diye.' + (was < 0 && k < 0 ? ' Negative ka remainder C++ mein negative hi rehta hai.' : ''));
      if (k < 0) {
        t.snap(16, 'Kya k < 0? Haan, k = ' + k + '.');
        was = k;
        k = k + digits; t.vars.k = k;
        t.snap(17, 'k = k + digits = ' + was + ' + ' + digits + ' = ' + k + '. Left mein ' + (-was) + ' ghumana aur right mein ' + k + ' ghumana ek hi baat hai.');
      } else {
        t.snap(16, 'Kya k < 0? Nahi. k = ' + k + ' pehle se 0 aur ' + (digits - 1) + ' ke beech hai.');
      }
      for (i = 0; i < digits; i++) {
        if (i >= digits - k) { v.cls[i] = 'hl'; v.tags[i] = 'r'; } else { v.tags[i] = 'q'; }
      }
      v.label = 'n ke digits: aakhri ' + k + ' digit (r) aage jayenge, baaki ' + (digits - k) + ' (q) peeche';
      div = 1; t.vars.div = div;
      t.snap(20, 'Ab number ko do tukdon mein kaatna hai. div aakhri ' + k + ' digits ko alag karega. div = 1 se shuru.');
      mult = 1; t.vars.mult = mult;
      t.snap(21, 'mult un ' + k + ' digits ko aage dhakelega. mult = 1 se shuru.');
      for (i = 1; i <= digits; i++) {
        t.vars.i = i;
        if (i <= k) {
          div = div * 10; t.vars.div = div;
          t.snap(24, 'i = ' + i + ' <= k (' + k + '). div 10 guna hua: div = ' + div + '.');
        } else {
          mult = mult * 10; t.vars.mult = mult;
          t.snap(26, 'i = ' + i + ' > k (' + k + '). mult 10 guna hua: mult = ' + mult + '.');
        }
      }
      delete t.vars.i;
      t.snap(22, 'Loop khatam. div = ' + div + ' mein ' + k + ' zero hain aur mult = ' + mult + ' mein ' + (digits - k) + ' zero. Dono ke zero milkar ' + digits + ' hain.');
      q = idiv(n, div); t.vars.q = q;
      t.snap(30, 'q = n / div = ' + n + ' / ' + div + ' = ' + q + '. Yeh aage wala tukda hai (shuru ke ' + (digits - k) + ' digits).');
      r = n % div; t.vars.r = r;
      t.snap(31, 'r = n % div = ' + n + ' % ' + div + ' = ' + r + '. Yeh peeche wala tukda hai (aakhri ' + k + ' digits).');
      ans = r * mult + q; t.vars.ans = ans;
      var rs = k > 0 ? digitsOf(n).slice(digits - k) : [];
      var qs = digitsOf(n).slice(0, digits - k);
      var cls2 = {};
      for (i = 0; i < rs.length; i++) cls2[i] = 'ok';
      t.view('ans', { type: 'array', idx: false, data: rs.concat(qs), cls: cls2, ptrs: {}, label: 'Ghumane ke baad: pehle r, phir q' });
      t.snap(32, 'ans = r \u00D7 mult + q = ' + r + ' \u00D7 ' + mult + ' + ' + q + ' = ' + ans + '. mult ne r ko aage dhakela, q uske peeche jud gaya.');
      t.print(ans + '\n');
      t.snap(33, ans + ' print hua.' + (String(ans).length < digits ? ' Dhyan do: aage aaya 0 int mein tikta nahi, isliye ' + digits + ' ki jagah ' + String(ans).length + ' digits chhape.' : ''));
      t.snap(34, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- gcd and lcm */
  Viz.register('d02-gcd-lcm', {
    title: 'GCD: bhaag do, remainder ko naya divisor banao',
    code: 'gcd-lcm', file: 'day02/gcd-lcm.cpp',
    inputs: [
      { key: 'a', label: 'a', type: 'int', value: 36, min: 1, max: 100000 },
      { key: 'b', label: 'b', type: 'int', value: 24, min: 1, max: 100000 }
    ],
    stdin: function (inp) { return inp.a + ' ' + inp.b + '\n'; },
    tests: [{ a: 24, b: 36 }, { a: 7, b: 13 }, { a: 12, b: 12 }, { a: 1, b: 9 }, { a: 100, b: 10 }, { a: 1071, b: 462 }, { a: 99991, b: 99989 }, { a: 100000, b: 99999 }],
    run: function (inp, t) {
      var a = inp.a, b = inp.b, dividend, divisor, rem, gcd, lcm, rows = [];
      t.vars.a = '?'; t.vars.b = '?';
      t.snap(5, 'a aur b bane.');
      t.vars.a = a; t.vars.b = b;
      t.snap(6, 'a = ' + a + ', b = ' + b + ' padhe.');
      dividend = a; t.vars.dividend = dividend;
      t.snap(8, 'dividend = a. Hum a aur b ko chhedenge nahi, kyunki LCM ke liye asli values chahiye. Kaam copies par hoga.');
      divisor = b; t.vars.divisor = divisor;
      t.snap(9, 'divisor = b. Ab baar baar dividend ko divisor se bhaag denge.');
      var tb = t.view('steps', { type: 'table', label: 'Bhaag ke chakkar', head: ['dividend', 'divisor', 'remainder', 'faisla'], rows: rows, hl: -1 });
      while (true) {
        delete t.vars.rem;
        rows.push([dividend, divisor, dividend % divisor, dividend % divisor !== 0 ? 'aage badho' : 'ruko']);
        tb.hl = rows.length - 1;
        if (dividend % divisor === 0) {
          t.snap(10, dividend + ' % ' + divisor + ' = 0. ' + divisor + ' ne ' + dividend + ' ko poora kaat diya. Loop khatam.');
          break;
        }
        t.snap(10, dividend + ' % ' + divisor + ' = ' + (dividend % divisor) + '. Zero nahi hai, toh ' + divisor + ' abhi jawaab nahi hai. Andar jao.');
        rem = dividend % divisor; t.vars.rem = rem;
        t.snap(11, 'rem = ' + rem + '. Jo bhi number ' + dividend + ' aur ' + divisor + ' dono ko kaat-ta hai, woh is remainder ko bhi kaat-ta hai.');
        dividend = divisor; t.vars.dividend = dividend;
        t.snap(12, 'dividend = divisor. Purana divisor ' + dividend + ' ab naya dividend hai.');
        divisor = rem; t.vars.divisor = divisor;
        t.snap(13, 'divisor = rem. Remainder ' + divisor + ' ab naya divisor hai. Sawaal chhota ho gaya: ab (' + dividend + ', ' + divisor + ') ka GCD dhoondhna hai, jawaab wahi rahega.');
      }
      gcd = divisor; t.vars.gcd = gcd;
      t.snap(15, 'gcd = divisor = ' + gcd + '. Jo divisor remainder 0 de, wahi GCD hai.');
      lcm = a * b / gcd; t.vars.lcm = lcm;
      t.snap(16, 'lcm = a \u00D7 b / gcd = ' + a + ' \u00D7 ' + b + ' / ' + gcd + ' = ' + lcm + '. a \u00D7 b = ' + a * b + (a * b > 2147483647 ? ' int mein nahi aata, isiliye pehle long long banaya, phir guna kiya.' : '. Guna long long mein hua, taaki bade inputs par overflow na ho.'));
      t.print(gcd + '\n');
      t.snap(18, 'GCD ' + gcd + ' print hua.');
      t.print(lcm + '\n');
      t.snap(19, 'LCM ' + lcm + ' print hua.');
      t.snap(20, 'Program khatam. Loop sirf ' + rows.length + ' baar check hua.');
    }
  });

  /* ---------------------------------------------------------------- prime factorization */
  Viz.register('d02-prime-factors', {
    title: 'Prime Factorization: chhote se chhota factor baar baar nikalo',
    code: 'prime-factorization', file: 'day02/prime-factorization.cpp',
    inputs: [{ key: 'n', label: 'n', type: 'int', value: 1440, min: 1, max: 10000 }],
    stdin: function (inp) { return inp.n + '\n'; },
    inConstraints: function (inp) { return inp.n >= 2; },
    tests: [{ n: 1 }, { n: 2 }, { n: 46 }, { n: 49 }, { n: 97 }, { n: 360 }, { n: 1001 }, { n: 1024 }, { n: 9973 }, { n: 10000 }],
    run: function (inp, t) {
      var n = inp.n, div, found = [];
      t.vars.n = '?';
      t.snap(5, 'n naam ka dabba bana.');
      t.vars.n = n;
      var v = t.view('f', { type: 'array', idx: false, data: found, cls: {}, label: 'Ab tak nikle prime factors' });
      t.snap(6, 'n = ' + n + ' padha. Isko primes ke guna mein todna hai.');
      for (div = 2; ; div++) {
        t.vars.div = div;
        if (!(div * div <= n)) {
          t.snap(8, 'div = ' + div + ': ' + div + ' \u00D7 ' + div + ' = ' + div * div + ' <= ' + n + '? Nahi. Ab n ka koi factor ' + div + ' se chhota nahi bacha aur ' + div + ' \u00D7 ' + div + ' n se bada hai. Loop khatam.');
          break;
        }
        t.snap(8, 'div = ' + div + ': ' + div + ' \u00D7 ' + div + ' = ' + div * div + ' <= ' + n + '? Haan. ' + div + ' ko try karo.');
        while (true) {
          if (n % div !== 0) {
            t.snap(9, n + ' % ' + div + ' = ' + (n % div) + '. Zero nahi hai. ' + (found.length && found[found.length - 1] === div ? div + ' ab poora nikal chuka hai.' : div + ' factor nahi hai.') + ' Agle div par jao.');
            break;
          }
          t.snap(9, n + ' % ' + div + ' = 0. ' + div + ' ek factor hai.');
          t.print(div + ' ');
          found.push(div); v.cls = {}; v.cls[found.length - 1] = 'hl';
          t.snap(10, div + ' print hua.');
          n = idiv(n, div); t.vars.n = n;
          t.snap(11, 'n = n / ' + div + ' = ' + n + '. Is factor ko n se nikaal diya. while hai, if nahi, isliye ' + div + ' ko dobara try karenge.');
        }
      }
      v.cls = {};
      delete t.vars.div;
      if (n !== 1) {
        t.snap(14, 'Kya n != 1? Haan, n = ' + n + ' bacha hai. Iska koi factor \u221A' + n + ' tak nahi mila, isliye yeh khud prime hai.');
        t.print(String(n));
        found.push(n); v.cls[found.length - 1] = 'ok';
        t.snap(15, 'Bacha hua ' + n + ' aakhri prime factor hai. Print hua.');
      } else {
        t.snap(14, 'Kya n != 1? Nahi, n = 1 hai. Saare factors nikal chuke hain, kuch nahi bacha.');
      }
      t.print('\n');
      t.snap(17, 'Nayi line. ' + (found.length ? inp.n + ' = ' + found.join(' \u00D7 ') + '.' : '1 ka koi prime factor nahi hota, isliye line khaali hai.'));
      t.snap(18, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- pythagorean triplet */
  Viz.register('d02-pythagorean', {
    title: 'Pythagorean Triplet: sabse badi side dhoondho, phir squares milao',
    code: 'pythagorean-triplet', file: 'day02/pythagorean-triplet.cpp',
    inputs: [
      { key: 'a', label: 'a', type: 'int', value: 5, min: 1, max: 10000 },
      { key: 'b', label: 'b', type: 'int', value: 3, min: 1, max: 10000 },
      { key: 'c', label: 'c', type: 'int', value: 4, min: 1, max: 10000 }
    ],
    stdin: function (inp) { return inp.a + ' ' + inp.b + ' ' + inp.c + '\n'; },
    tests: [
      { a: 3, b: 5, c: 4 }, { a: 3, b: 4, c: 5 }, { a: 1, b: 2, c: 3 }, { a: 5, b: 5, c: 5 }, { a: 6, b: 4, c: 5 },
      { a: 2, b: 7, c: 3 }, { a: 5, b: 12, c: 13 }, { a: 5, b: 5, c: 3 }, { a: 6000, b: 10000, c: 8000 }
    ],
    run: function (inp, t) {
      var a = inp.a, b = inp.b, c = inp.c, largest, isTriplet, lhs, rhs;
      t.vars.a = '?'; t.vars.b = '?'; t.vars.c = '?';
      t.snap(5, 'a, b, c bane.');
      t.vars.a = a; t.vars.b = b; t.vars.c = c;
      var v = t.view('sides', { type: 'array', idx: ['a', 'b', 'c'], data: [a, b, c], ptrs: {}, cls: {}, tags: {}, label: 'Teen sides' });
      t.snap(6, 'a = ' + a + ', b = ' + b + ', c = ' + c + ' padhe. Right triangle mein sabse badi side hypotenuse hoti hai. Pehle use dhoondhna hai.');
      largest = a; t.vars.largest = largest; v.ptrs = { largest: 0 };
      t.snap(8, 'Maan lo a hi sabse bada hai. largest = ' + a + '. Ab baaki do se muqabla karao.');
      if (b >= largest) {
        t.snap(9, 'Kya b >= largest? ' + b + ' >= ' + largest + ' sach hai.');
        largest = b; t.vars.largest = largest; v.ptrs = { largest: 1 };
        t.snap(10, 'largest = b = ' + b + '.');
      } else {
        t.snap(9, 'Kya b >= largest? ' + b + ' >= ' + largest + ' jhooth hai. largest wahi raha.');
      }
      if (c >= largest) {
        t.snap(12, 'Kya c >= largest? ' + c + ' >= ' + largest + ' sach hai.');
        largest = c; t.vars.largest = largest; v.ptrs = { largest: 2 };
        t.snap(13, 'largest = c = ' + c + '.');
      } else {
        t.snap(12, 'Kya c >= largest? ' + c + ' >= ' + largest + ' jhooth hai. largest = ' + largest + ' hi sabse bada hai.');
      }
      t.vars.isTriplet = '?';
      t.snap(16, 'isTriplet mein jawaab rakhenge. Abhi value nahi di, kyunki neeche ki ladder ki har branch use value deti hai.');
      var rows = [];
      var tb = t.view('chk', { type: 'table', label: 'Squares ki jaanch', head: ['chhoti\u00B2 + chhoti\u00B2', 'badi\u00B2', 'barabar?'], rows: rows, hl: 0 });
      function check(line, x, y, z, nx, ny, nz, pos) {
        lhs = x * x + y * y; rhs = z * z;
        isTriplet = lhs === rhs; t.vars.isTriplet = isTriplet;
        v.ptrs = { largest: pos }; v.cls = {}; v.cls[pos] = 'hl'; v.tags = {}; v.tags[pos] = 'hypotenuse';
        rows.push([x + '\u00B2 + ' + y + '\u00B2 = ' + lhs, z + '\u00B2 = ' + rhs, isTriplet ? 'haan' : 'nahi']);
        t.snap(line, nx + '\u00B2 + ' + ny + '\u00B2 = ' + x * x + ' + ' + y * y + ' = ' + lhs + '. ' + nz + '\u00B2 = ' + rhs + '. ' + (isTriplet ? 'Dono barabar hain. isTriplet = true.' : 'Barabar nahi hain. isTriplet = false.'));
      }
      if (largest === a) {
        t.snap(17, 'Kya largest == a? Haan. Toh a hypotenuse hai aur b, c chhoti sides hain.');
        check(18, b, c, a, 'b', 'c', 'a', 0);
      } else {
        t.snap(17, 'Kya largest == a? Nahi.');
        if (largest === b) {
          t.snap(19, 'Kya largest == b? Haan. Toh b hypotenuse hai aur a, c chhoti sides hain.');
          check(20, a, c, b, 'a', 'c', 'b', 1);
        } else {
          t.snap(19, 'Kya largest == b? Nahi. Bacha sirf c.');
          t.snap(21, 'else: c hypotenuse hai aur a, b chhoti sides hain.');
          check(22, a, b, c, 'a', 'b', 'c', 2);
        }
      }
      t.print((isTriplet ? 'true' : 'false') + '\n');
      t.snap(25, 'boolalpha ki wajah se bool 1 / 0 ki jagah true / false chhapta hai. "' + (isTriplet ? 'true' : 'false') + '" print hua.');
      t.snap(26, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- bulbs: simulate */
  Viz.register('d02-bulbs-simulate', {
    title: 'Benjamin Bulbs (seedha tareeka): har bulb ko kaun kaun sa pass chhuta hai',
    code: 'bulbs-simulate', file: 'day02/bulbs-simulate.cpp',
    inputs: [{ key: 'n', label: 'n', type: 'int', value: 6, min: 1, max: 10 }],
    stdin: function (inp) { return inp.n + '\n'; },
    tests: [{ n: 1 }, { n: 2 }, { n: 4 }, { n: 9 }, { n: 10 }],
    run: function (inp, t) {
      var n = inp.n, bulb, pass, on, touches, r, c, rows = [], row, cls = {}, list;
      row = [''];
      for (c = 1; c <= n; c++) { row.push(c); cls['0,' + c] = 'dim'; }
      rows.push(row);
      for (r = 1; r <= n; r++) {
        row = [r]; cls[r + ',0'] = 'dim';
        for (c = 1; c <= n; c++) row.push('');
        rows.push(row);
      }
      row = ['='];
      cls[(n + 1) + ',0'] = 'dim';
      for (c = 1; c <= n; c++) row.push('');
      rows.push(row);
      t.vars.n = '?';
      t.snap(5, 'n naam ka dabba bana.');
      t.vars.n = n;
      var g = t.view('g', {
        type: 'grid', rows: rows, cls: cls,
        label: 'Upar: bulb number. Baayein: pass number. \u25CF = on hua, \u25CB = off hua, khaali = chhua nahi. Aakhri row (=): end ki haalat'
      });
      t.snap(6, 'n = ' + n + ' padha. ' + n + ' bulb hain, sab off, aur ' + n + ' pass honge. Hum ek ek bulb ko pakad kar dekhenge ki use kaun kaun sa pass chhuta hai.');
      for (bulb = 1; bulb <= n; bulb++) {
        delete t.vars.on; delete t.vars.pass;
        t.vars.bulb = bulb;
        cls['0,' + bulb] = 'hl';
        t.snap(8, 'Bahar ka loop: bulb = ' + bulb + '. Ab is ek bulb ki poori kahani dekho (grid ka column ' + bulb + ').');
        on = false; t.vars.on = on; touches = 0; list = [];
        t.snap(9, 'on = false. Shuru mein har bulb off hai.');
        for (pass = 1; pass <= n; pass++) {
          t.vars.pass = pass;
          if (bulb % pass === 0) {
            cls[pass + ',' + bulb] = 'hl';
            t.snap(11, 'pass = ' + pass + ': ' + bulb + ' % ' + pass + ' = 0. Pass ' + pass + ' un bulbs ko chhuta hai jinka number ' + pass + ' ka multiple hai. ' + bulb + ' unme se ek hai, yaani ' + pass + ' is bulb ka divisor hai.');
            on = !on; t.vars.on = on; touches++; list.push(pass);
            rows[pass][bulb] = on ? '\u25CF' : '\u25CB';
            t.snap(12, 'on = !on. Switch palta: bulb ' + bulb + ' ab ' + (on ? 'ON' : 'OFF') + ' hai. Ab tak ' + touches + ' baar palta.');
            delete cls[pass + ',' + bulb];
          } else {
            t.snap(11, 'pass = ' + pass + ': ' + bulb + ' % ' + pass + ' = ' + (bulb % pass) + '. ' + pass + ' is bulb ka divisor nahi hai, isliye pass ' + pass + ' ise nahi chhuta.');
          }
        }
        delete t.vars.pass;
        rows[n + 1][bulb] = on ? '\u25CF' : '\u25CB';
        if (on) cls[(n + 1) + ',' + bulb] = 'ok';
        cls['0,' + bulb] = on ? 'ok' : 'dim';
        if (on) {
          t.snap(15, 'Bulb ' + bulb + ' ko ' + touches + ' pass ne chhua (' + list.join(', ') + '). ' + touches + ' odd hai, isliye bulb ON bacha.');
          t.print(bulb + '\n');
          t.snap(16, bulb + ' print hua. Dhyan do: ' + bulb + ' = ' + Math.round(Math.sqrt(bulb)) + ' \u00D7 ' + Math.round(Math.sqrt(bulb)) + ', ek perfect square.');
        } else {
          t.snap(15, 'Bulb ' + bulb + ' ko ' + touches + ' pass ne chhua (' + list.join(', ') + '). ' + touches + ' even hai: jitni baar on hua, utni baar off. Bulb OFF bacha, print nahi hoga.');
        }
      }
      delete t.vars.on;
      t.vars.bulb = n + 1;
      t.snap(8, 'bulb = ' + (n + 1) + ', jo n se bada hai. Loop khatam. Grid ko row se padho toh ek pass dikhta hai, column se padho toh ek bulb ke divisors.');
      t.snap(19, 'Program khatam. ON sirf woh bulb bache jinke divisors ki ginti odd hai, aur woh sab perfect squares hain.');
    }
  });

  /* ---------------------------------------------------------------- bulbs: squares */
  Viz.register('d02-bulbs', {
    title: 'Benjamin Bulbs: sirf perfect squares print karo',
    code: 'benjamin-bulbs', file: 'day02/benjamin-bulbs.cpp',
    inputs: [{ key: 'n', label: 'n', type: 'int', value: 6, min: 1, max: 40 }],
    stdin: function (inp) { return inp.n + '\n'; },
    tests: [{ n: 1 }, { n: 3 }, { n: 4 }, { n: 25 }, { n: 40 }],
    run: function (inp, t) {
      var n = inp.n, i, data = [], k;
      for (k = 1; k <= n; k++) data.push(k);
      t.vars.n = '?';
      t.snap(5, 'n naam ka dabba bana.');
      t.vars.n = n;
      var v = t.view('b', { type: 'array', idx: false, data: data, ptrs: {}, cls: {}, tags: {}, label: n + ' bulb. Hare (\u2713) wale end mein ON rahenge' });
      t.snap(6, 'n = ' + n + ' padha. Ab koi toggling nahi karni. Hume pata hai ki sirf perfect squares ON bachte hain.');
      for (i = 1; ; i++) {
        t.vars.i = i;
        if (!(i * i <= n)) {
          v.ptrs = {};
          t.snap(8, 'i = ' + i + ': ' + i + ' \u00D7 ' + i + ' = ' + i * i + ' <= ' + n + '? Nahi. Agla square n ke bahar hai. Loop khatam.');
          break;
        }
        v.ptrs = { 'i * i': i * i - 1 };
        t.snap(8, 'i = ' + i + ': ' + i + ' \u00D7 ' + i + ' = ' + i * i + ' <= ' + n + '? Haan. Bulb ' + i * i + ' ek perfect square hai.');
        t.print(i * i + '\n');
        v.cls[i * i - 1] = 'ok'; v.tags[i * i - 1] = i + ' \u00D7 ' + i;
        t.snap(9, i * i + ' print hua. Is bulb ke divisors mein ' + i + ' ki jodi khud ' + i + ' hi hai, isliye ginti odd hai.');
      }
      t.snap(11, 'Program khatam. Loop ki body sirf ' + (i - 1) + ' baar chali, ' + n + ' baar nahi.');
    }
  });
})(typeof window !== 'undefined' ? window.Viz : globalThis.Viz);

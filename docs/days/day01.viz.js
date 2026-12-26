/* Day 1 animations. Each run() executes the same steps as the C++ file and records frames.
 * Line numbers point into code/day01/<file>.cpp. Checked by: node tools/check.js 1 */
(function (Viz) {
  'use strict';

  /* ---------------------------------------------------------------- hello */
  Viz.register('d01-hello', {
    title: 'cout screen par kaise likhta hai',
    code: 'hello', file: 'day01/hello.cpp',
    stdin: function () { return ''; },
    run: function (inp, t) {
      t.snap(4, 'Har C++ program main() se shuru hota hai. Computer yahin se padhna shuru karta hai, upar se neeche, ek line ek baar.');
      t.print('Hello World\n');
      t.snap(5, 'cout ne "Hello World" screen par bheja. Phir endl ne cursor ko agli line par bhej diya.');
      t.print('DSA seekhna shuru!\n');
      t.snap(6, 'Doosri line print hui. Yahan nayi line ke liye "\\n" use hua. Kaam wahi hai, bas yeh tez hai.');
      t.print('30\n');
      t.snap(7, 'Yahan quotes nahi hain. Isliye pehle 10 + 20 ka hisaab hua, phir 30 print hua. Quotes ke andar hota toh "10 + 20" hi chhap jaata.');
      t.snap(8, 'return 0 ka matlab hai: program bina galti ke khatam hua.');
    }
  });

  /* ---------------------------------------------------------------- print Z */
  Viz.register('d01-print-z', {
    title: 'Print Z: line by line',
    code: 'print-z', file: 'day01/print-z.cpp',
    stdin: function () { return ''; },
    run: function (inp, t) {
      var lines = ['*****', '   *', '  *', ' *', '*****'];
      var notes = [
        'Pehli line: 5 stars. Z ki upar wali lakeer.',
        'Doosri line: pehle 3 spaces, phir 1 star. Space bhi ek character hai, woh bhi print hota hai (yahan dot se dikhaya hai).',
        'Teesri line: 2 spaces, phir star. Har line mein ek space kam ho raha hai, isliye star baayein khisak raha hai.',
        'Chauthi line: 1 space, phir star.',
        'Paanchvi line: phir se 5 stars. Z ki neeche wali lakeer. Z ban gaya.'
      ];
      var rows = [], r, c;
      for (r = 0; r < 5; r++) { rows.push(['', '', '', '', '']); }
      var g = t.view('z', { type: 'grid', label: 'Screen (har dabba = ek character)', rows: rows, cls: {} });
      t.snap(4, 'Screen abhi khaali hai. Hume 5 line print karni hain. Har cout ek line banayega.');
      for (r = 0; r < 5; r++) {
        g.cls = {};
        for (c = 0; c < lines[r].length; c++) { rows[r][c] = lines[r][c]; g.cls[r + ',' + c] = 'hl'; }
        t.print(lines[r] + '\n');
        t.snap(5 + r, notes[r]);
      }
      g.cls = {};
      t.snap(10, 'Program khatam. Dhyan do: star ke baad wale spaces print karne ki zaroorat nahi padi.');
    }
  });

  /* ---------------------------------------------------------------- variables */
  Viz.register('d01-variables', {
    title: 'Variables: memory ke dabbe',
    code: 'variables', file: 'day01/variables.cpp',
    stdin: function () { return ''; },
    run: function (inp, t) {
      t.snap(5, 'main() shuru hua. Abhi memory mein hamara koi dabba nahi hai.');
      t.vars.age = 21;
      t.snap(6, 'int age = 21: "age" naam ka ek dabba bana jo poora number rakh sakta hai. Usme 21 rakha gaya.');
      t.vars.age = 22;
      t.snap(7, 'Pehle right side ka hisaab: age + 1 = 22. Phir 22 wapas age mein gaya. Purana 21 mit gaya. Ek dabbe mein ek hi value rehti hai.');
      t.vars.price = 99.5;
      t.snap(8, 'double point wale number rakhta hai. price = 99.5.');
      t.vars.grade = "'A'";
      t.snap(9, 'char sirf ek character rakhta hai. Single quotes mein likhte hain.');
      t.vars.passed = true;
      t.snap(10, 'bool mein sirf do cheezein aati hain: true ya false.');
      t.vars.name = '"Riya"';
      t.snap(11, 'string mein poora text aata hai. Double quotes mein likhte hain.');
      t.vars.big = 2000000000;
      t.snap(12, 'int mein lagbhag 2.1 billion (2147483647) tak ka number aata hai. 2 billion abhi fit hai.');
      t.vars.sum = 4000000000;
      t.snap(13, 'big + big = 4 billion, jo int mein nahi aata. Isliye pehle big ko long long banaya, phir joda. long long bahut bada dabba hai (lagbhag 9 × 10^18 tak).');
      t.print('Riya 22 99.5 A 1\n');
      t.snap(14, 'Sab print hua. Dhyan do: bool true screen par 1 dikhta hai, aur false 0.');
      t.print('4000000000\n');
      t.snap(15, 'sum sahi print hua kyunki humne long long use kiya.');
      t.snap(16, 'Program khatam. main() ke saath saare dabbe bhi khatam.');
    }
  });

  /* ---------------------------------------------------------------- if / else */
  Viz.register('d01-if-else', {
    title: 'if / else if / else: sirf ek raasta chalta hai',
    code: 'if-else', file: 'day01/if-else.cpp',
    inputs: [{ key: 'n', label: 'n', type: 'int', value: 7, min: -1000, max: 1000 }],
    stdin: function (inp) { return inp.n + '\n'; },
    tests: [{ n: 0 }, { n: -3 }],
    run: function (inp, t) {
      var n = inp.n;
      t.vars.n = '?';
      t.snap(5, 'n naam ka dabba bana. Humne isme kuch rakha nahi, isliye isme kachra value hai (?).');
      t.vars.n = n;
      t.snap(6, 'cin ne keyboard se ' + n + ' padha aur n mein rakh diya.');
      if (n > 0) {
        t.snap(8, 'Pehla sawaal: kya ' + n + ' > 0? Haan. Is block ke andar jao.');
        t.print('positive\n');
        t.snap(9, '"positive" print hua. Ek branch chal gayi, ab baaki saari branches chhod di jayengi.');
      } else {
        t.snap(8, 'Pehla sawaal: kya ' + n + ' > 0? Nahi. Yeh block chhodo, agla else if dekho.');
        if (n < 0) {
          t.snap(10, 'Doosra sawaal: kya ' + n + ' < 0? Haan. Is block ke andar jao.');
          t.print('negative\n');
          t.snap(11, '"negative" print hua. Ab else nahi chalega.');
        } else {
          t.snap(10, 'Doosra sawaal: kya ' + n + ' < 0? Nahi.');
          t.snap(12, 'Upar ki koi condition sach nahi nikli. Isliye else chalega. else koi sawaal nahi poochta.');
          t.print('zero\n');
          t.snap(13, '"zero" print hua.');
        }
      }
      t.snap(15, 'Ladder khatam. Poori ladder mein se hamesha sirf ek hi block chalta hai.');
    }
  });

  /* ---------------------------------------------------------------- grading */
  Viz.register('d01-grading', {
    title: 'Grading System: ladder upar se neeche',
    code: 'grading', file: 'day01/grading.cpp',
    inputs: [{ key: 'marks', label: 'marks', type: 'int', value: 78, min: 0, max: 100 }],
    stdin: function (inp) { return inp.marks + '\n'; },
    tests: [{ marks: 95 }, { marks: 90 }, { marks: 85 }, { marks: 65 }, { marks: 60 }, { marks: 12 }],
    run: function (inp, t) {
      var m = inp.marks;
      var steps = [[90, 8, 'excellent'], [80, 10, 'good'], [70, 12, 'fair'], [60, 14, 'meets expectations']];
      var rows = steps.map(function (s) { return ['marks > ' + s[0], '', s[2]]; });
      rows.push(['else', '', 'below par']);
      var tb = t.view('ladder', { type: 'table', label: 'Ladder', head: ['Sawaal', 'Jawaab', 'Print'], rows: rows, hl: -1 });
      t.vars.marks = '?';
      t.snap(5, 'marks naam ka dabba bana.');
      t.vars.marks = m;
      t.snap(6, 'cin ne ' + m + ' padha.');
      var i, hit = false;
      for (i = 0; i < steps.length; i++) {
        tb.hl = i;
        if (m > steps[i][0]) {
          rows[i][1] = 'haan';
          t.snap(steps[i][1], 'Kya ' + m + ' > ' + steps[i][0] + '? Haan. Yahi block chalega.');
          t.print(steps[i][2] + '\n');
          t.snap(steps[i][1] + 1, '"' + steps[i][2] + '" print hua. Neeche ke sawaal ab pooche hi nahi jayenge.');
          hit = true;
          break;
        }
        rows[i][1] = 'nahi';
        t.snap(steps[i][1], 'Kya ' + m + ' > ' + steps[i][0] + '? Nahi. Agle sawaal par jao. Ab hume pata hai ki marks ' + steps[i][0] + ' ya usse kam hain.');
      }
      if (!hit) {
        tb.hl = 4; rows[4][1] = 'chalega';
        t.snap(16, 'Chaaron sawaalon ka jawaab nahi tha. Matlab marks 60 ya usse kam hain. else chalega.');
        t.print('below par\n');
        t.snap(17, '"below par" print hua.');
      }
      t.snap(19, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- loops */
  Viz.register('d01-loops', {
    title: 'for aur while: chakkar kaise lagta hai',
    code: 'loops', file: 'day01/loops.cpp',
    inputs: [{ key: 'n', label: 'n', type: 'int', value: 5, min: 1, max: 10 }],
    stdin: function (inp) { return inp.n + '\n'; },
    tests: [{ n: 1 }, { n: 10 }],
    run: function (inp, t) {
      var n = inp.n, i, k, sum;
      t.vars.n = '?';
      t.snap(5, 'n naam ka dabba bana.');
      t.vars.n = n;
      t.snap(6, 'cin ne ' + n + ' padha.');

      var rows = [];
      var tb = t.view('for', { type: 'table', label: 'for loop ke chakkar', head: ['i', 'i <= n ?', 'kya hua'], rows: rows, hl: -1 });
      i = 1;
      t.vars.i = i;
      t.snap(8, 'for ka pehla hissa: int i = 1. Yeh sirf ek baar chalta hai, loop shuru hone se pehle.');
      while (true) {
        rows.push([i, i <= n ? 'haan' : 'nahi', '']);
        tb.hl = rows.length - 1;
        if (!(i <= n)) {
          rows[rows.length - 1][2] = 'loop khatam';
          t.snap(8, 'Condition: ' + i + ' <= ' + n + '? Nahi. Loop yahin ruk gaya. Body ek baar bhi aur nahi chalegi.');
          break;
        }
        t.snap(8, 'Condition: ' + i + ' <= ' + n + '? Haan. Body ke andar jao.');
        t.print(i + ' ');
        rows[rows.length - 1][2] = 'print ' + i;
        t.snap(9, i + ' print hua, uske baad ek space.');
        i++;
        t.vars.i = i;
        t.snap(8, 'Body khatam. Ab for ka teesra hissa: i++. i ab ' + i + ' hai. Iske baad phir condition check hogi.');
      }
      delete t.vars.i;
      t.print('\n');
      t.snap(11, 'Nayi line print hui. Dhyan do: i ab nahi hai. Woh for ke andar bana tha, for ke saath khatam ho gaya.');

      t.drop('for');
      sum = 0; t.vars.sum = sum;
      t.snap(13, 'Ab wahi kaam while se. sum = 0 se shuru. Isme hum 1 se n tak sab jodenge.');
      k = 1; t.vars.k = k;
      t.snap(14, 'k = 1. while mein counter hume khud banana padta hai.');
      var rows2 = [];
      var tb2 = t.view('while', { type: 'table', label: 'while loop ke chakkar', head: ['k', 'k <= n ?', 'sum'], rows: rows2, hl: -1 });
      while (true) {
        rows2.push([k, k <= n ? 'haan' : 'nahi', sum]);
        tb2.hl = rows2.length - 1;
        if (!(k <= n)) {
          t.snap(15, 'Condition: ' + k + ' <= ' + n + '? Nahi. while khatam.');
          break;
        }
        t.snap(15, 'Condition: ' + k + ' <= ' + n + '? Haan. Andar jao.');
        sum = sum + k; t.vars.sum = sum;
        rows2[rows2.length - 1][2] = sum;
        t.snap(16, 'sum = sum + k. sum ab ' + sum + ' hai.');
        k++; t.vars.k = k;
        t.snap(17, 'k++ khud likhna zaroori hai. Bhool gaye toh k kabhi nahi badhega aur loop kabhi nahi rukega (infinite loop).');
      }
      t.print(sum + '\n');
      t.snap(19, '1 se ' + n + ' tak ka jod ' + sum + ' print hua.');
      t.snap(20, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- input */
  Viz.register('d01-input', {
    title: 'cin input ko kaise padhta hai',
    code: 'input', file: 'day01/input.cpp',
    inputs: [
      { key: 'name', label: 'name', type: 'text', value: 'Aman', maxLen: 10 },
      { key: 'a', label: 'a', type: 'int', value: 12, min: -1000, max: 1000 },
      { key: 'b', label: 'b', type: 'int', value: 30, min: -1000, max: 1000 }
    ],
    stdin: function (inp) { return inp.name + '\n' + inp.a + ' ' + inp.b + '\n'; },
    tests: [{ name: 'Zoya', a: -5, b: 5 }],
    run: function (inp, t) {
      var v = t.view('in', {
        type: 'array', label: 'Keyboard se aaya input (ek lambi line ki tarah)', idx: false,
        data: [inp.name, inp.a, inp.b], ptrs: { cin: 0 }, cls: {}
      });
      t.snap(5, 'User ne teen cheezein type ki hain. Space ya Enter unhe alag karta hai. cin inhe baayein se daayein, ek ek karke padhega.');
      t.vars.name = '""';
      t.snap(6, 'string name bana. string apne aap khaali ("") banta hai.');
      t.vars.a = '?'; t.vars.b = '?';
      t.snap(7, 'a aur b bane. int apne aap 0 nahi banta, isme kachra hota hai (?).');
      t.vars.name = '"' + inp.name + '"'; v.cls[0] = 'dim'; v.ptrs.cin = 1;
      t.snap(8, 'cin >> name: cin ne pehla tukda "' + inp.name + '" uthaya aur name mein rakha. Woh space ya Enter par ruk jaata hai.');
      t.vars.a = inp.a; v.cls[1] = 'dim'; v.ptrs.cin = 2;
      t.snap(9, 'cin >> a: agla tukda ' + inp.a + ' hai. a int hai, isliye cin ne use number bana kar rakha.');
      t.vars.b = inp.b; v.cls[2] = 'dim'; v.ptrs.cin = 3;
      t.snap(9, '>> b: ek hi line mein doosra >> laga sakte hain. b mein ' + inp.b + ' aa gaya. Ab input khatam.');
      t.print('Hello ' + inp.name + '\n');
      t.snap(10, 'cout mein << se text aur variable jod kar print kiya.');
      t.print(inp.a + ' + ' + inp.b + ' = ' + (inp.a + inp.b) + '\n');
      t.snap(11, 'a + b bina quotes ke hai, isliye uska hisaab hua: ' + (inp.a + inp.b) + '. " + " quotes mein hai, isliye waise hi chhapa.');
      t.snap(12, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- is prime */
  function divisorList(n) {
    var out = [], d;
    for (d = 2; d * d <= n; d++) out.push(d);
    return out;
  }

  Viz.register('d01-is-prime', {
    title: 'Is Prime: sirf √n tak check',
    code: 'is-prime', file: 'day01/is-prime.cpp',
    inputs: [{ key: 'nums', label: 'numbers', type: 'ints', value: [13, 49, 2], min: 1, max: 500, maxLen: 4 }],
    stdin: function (inp) { return inp.nums.length + '\n' + inp.nums.join('\n') + '\n'; },
    inConstraints: function (inp) { return inp.nums.every(function (x) { return x >= 2; }); },
    tests: [{ nums: [1] }, { nums: [2, 3, 4] }, { nums: [97, 100, 121, 499] }],
    run: function (inp, t) {
      var nums = inp.nums, T = nums.length, i, n, div, isPrime, cand, v;
      t.vars.t = '?';
      t.snap(5, 't batayega ki kitne numbers check karne hain.');
      t.vars.t = T;
      t.snap(6, 't = ' + T + ' padha. Ab ' + T + ' baar wahi kaam hoga.');
      for (i = 0; i < T; i++) {
        t.drop('divs');
        delete t.vars.n; delete t.vars.isPrime; delete t.vars.div;
        t.vars.i = i;
        t.snap(8, 'Bahar ka loop: i = ' + i + '. ' + i + ' < ' + T + ' sach hai, toh ek aur number padho.');
        n = nums[i];
        t.vars.n = n;
        cand = divisorList(n);
        v = t.view('divs', {
          type: 'array', idx: false, data: cand, ptrs: {}, cls: {}, tags: {},
          label: 'n = ' + n + ' ke liye jin numbers se bhaag dekar dekhna hai (2 se \u221A' + n + ' tak)'
        });
        t.snap(10, 'n = ' + n + ' padha. ' + (cand.length
          ? 'Sirf ' + cand[0] + ' se ' + cand[cand.length - 1] + ' tak check karna kaafi hai, kyunki ' + (cand[cand.length - 1] + 1) + ' \u00D7 ' + (cand[cand.length - 1] + 1) + ' = ' + (cand[cand.length - 1] + 1) * (cand[cand.length - 1] + 1) + ' toh ' + n + ' se bada hai.'
          : '2 \u00D7 2 = 4 hi ' + n + ' se bada hai, isliye check karne ko koi number nahi hai.'));
        isPrime = n >= 2;
        t.vars.isPrime = isPrime;
        t.snap(12, isPrime
          ? 'Maan lo ki ' + n + ' prime hai (isPrime = true). Agar koi divisor mil gaya toh ise false kar denge.'
          : n + ' toh 2 se chhota hai. Prime 2 se shuru hote hain, isliye isPrime seedha false.');
        for (div = 2; ; div++) {
          t.vars.div = div;
          if (!(div * div <= n)) {
            v.ptrs = {};
            t.snap(13, 'div = ' + div + '. Check: ' + div + ' \u00D7 ' + div + ' = ' + div * div + ' <= ' + n + '? Nahi. Loop khatam.' + (isPrime ? ' Koi divisor nahi mila.' : ''));
            break;
          }
          v.ptrs = { div: div - 2 };
          v.cls[div - 2] = 'hl';
          t.snap(13, 'div = ' + div + '. Check: ' + div + ' \u00D7 ' + div + ' = ' + div * div + ' <= ' + n + '? Haan. Andar jao.');
          if (n % div === 0) {
            v.cls[div - 2] = 'bad';
            v.tags[div - 2] = 'bacha 0';
            t.snap(14, n + ' % ' + div + ' = 0. Matlab ' + div + ' ne ' + n + ' ko poora kaat diya (' + div + ' \u00D7 ' + n / div + ' = ' + n + '). Divisor mil gaya.');
            isPrime = false;
            t.vars.isPrime = false;
            t.snap(15, 'isPrime = false. ' + n + ' prime nahi hai.');
            t.snap(16, 'break: jawaab mil gaya, aage ke numbers check karna bekaar hai. Loop se bahar.');
            break;
          }
          v.cls[div - 2] = 'dim';
          v.tags[div - 2] = 'bacha ' + (n % div);
          t.snap(14, n + ' % ' + div + ' = ' + (n % div) + '. Zero nahi hai, toh ' + div + ' divisor nahi hai. Agla div dekho.');
        }
        delete t.vars.div;
        v.ptrs = {};
        t.snap(20, 'Loop ke baad flag dekho: isPrime = ' + isPrime + '.');
        if (isPrime) {
          t.print('prime\n');
          t.snap(21, n + ' ke liye "prime" print hua.');
        } else {
          t.print('not prime\n');
          t.snap(23, n + ' ke liye "not prime" print hua.');
        }
      }
      t.drop('divs');
      delete t.vars.n; delete t.vars.isPrime;
      t.vars.i = T;
      t.snap(8, 'i = ' + T + '. ' + T + ' < ' + T + ' jhooth hai. Saare numbers ho gaye.');
      t.snap(26, 'Program khatam.');
    }
  });

  /* ---------------------------------------------------------------- primes till N */
  Viz.register('d01-primes-range', {
    title: 'Primes till N: bahar ka loop number chunta hai, andar ka test karta hai',
    code: 'primes-till-n', file: 'day01/primes-till-n.cpp',
    inputs: [
      { key: 'low', label: 'low', type: 'int', value: 6, min: 1, max: 200 },
      { key: 'high', label: 'high', type: 'int', value: 24, min: 1, max: 200 }
    ],
    validate: function (inp) {
      if (inp.high < inp.low) throw new Error('high ko low se bada ya barabar rakho.');
      if (inp.high - inp.low > 30) throw new Error('Animation ke liye low aur high ke beech 30 se zyada ka fark mat rakho.');
    },
    stdin: function (inp) { return inp.low + ' ' + inp.high + '\n'; },
    inConstraints: function (inp) { return inp.low >= 2 && inp.low < inp.high; },
    tests: [{ low: 1, high: 10 }, { low: 90, high: 120 }, { low: 7, high: 7 }],
    run: function (inp, t) {
      var low = inp.low, high = inp.high, n, div, isPrime, data = [], pos;
      for (n = low; n <= high; n++) data.push(n);
      t.vars.low = '?'; t.vars.high = '?';
      t.snap(5, 'low aur high bane.');
      t.vars.low = low; t.vars.high = high;
      var v = t.view('range', { type: 'array', idx: false, data: data, ptrs: {}, cls: {}, tags: {}, label: low + ' se ' + high + ' tak ke numbers' });
      t.snap(6, 'low = ' + low + ', high = ' + high + ' padhe. Ab is range ke har number ko ek ek karke test karna hai.');
      for (n = low; n <= high; n++) {
        pos = n - low;
        delete t.vars.isPrime; delete t.vars.div;
        t.vars.n = n;
        v.ptrs = { n: pos };
        v.cls[pos] = 'hl';
        t.snap(8, 'Bahar ka loop: n = ' + n + '. Ab andar wala loop is ek number ka prime test karega.');
        isPrime = n >= 2;
        t.vars.isPrime = isPrime;
        t.snap(9, isPrime ? 'Naye number ke liye flag phir se true. Har number ka apna naya flag hota hai.' : n + ' toh 2 se chhota hai, isliye flag seedha false.');
        for (div = 2; ; div++) {
          t.vars.div = div;
          if (!(div * div <= n)) {
            t.snap(10, div + ' \u00D7 ' + div + ' = ' + div * div + ' <= ' + n + '? Nahi. Andar ka loop khatam.');
            break;
          }
          t.snap(10, 'div = ' + div + ': ' + div + ' \u00D7 ' + div + ' = ' + div * div + ' <= ' + n + '? Haan.');
          if (n % div === 0) {
            t.snap(11, n + ' % ' + div + ' = 0. ' + div + ' divisor hai.');
            isPrime = false;
            t.vars.isPrime = false;
            v.tags[pos] = '\u00F7 ' + div;
            t.snap(12, 'isPrime = false.');
            t.snap(13, 'break sirf andar wale loop ko todta hai. Bahar wala loop chalta rahega.');
            break;
          }
          t.snap(11, n + ' % ' + div + ' = ' + (n % div) + '. Divisor nahi hai.');
        }
        delete t.vars.div;
        if (isPrime) {
          v.cls[pos] = 'ok';
          t.snap(17, 'isPrime true bacha. ' + n + ' prime hai.');
          t.print(n + '\n');
          t.snap(18, n + ' print hua.');
        } else {
          v.cls[pos] = 'bad';
          t.snap(17, 'isPrime false hai. ' + n + ' print nahi hoga.');
        }
      }
      delete t.vars.isPrime;
      v.ptrs = {};
      t.vars.n = high + 1;
      t.snap(8, 'n = ' + (high + 1) + ' ho gaya, jo high se bada hai. Bahar ka loop khatam.');
      t.snap(21, 'Program khatam. Hare dabbe (\u2713) prime hain.');
    }
  });

  /* ---------------------------------------------------------------- fibonacci */
  Viz.register('d01-fibonacci', {
    title: 'Fibonacci: do dabbe aage khisakte hain',
    code: 'fibonacci', file: 'day01/fibonacci.cpp',
    inputs: [{ key: 'n', label: 'n', type: 'int', value: 10, min: 1, max: 20 }],
    stdin: function (inp) { return inp.n + '\n'; },
    tests: [{ n: 1 }, { n: 2 }, { n: 20 }],
    run: function (inp, t) {
      var n = inp.n, a, b, c, i, seq = [];
      t.vars.n = '?';
      t.snap(5, 'n batayega ki kitne Fibonacci numbers print karne hain.');
      t.vars.n = n;
      t.snap(6, 'n = ' + n + ' padha.');
      a = 0; t.vars.a = a;
      t.snap(8, 'a = 0. Yeh series ka pehla number hai. a hamesha woh number rakhega jo ab print hona hai.');
      b = 1; t.vars.b = b;
      t.snap(9, 'b = 1. Yeh a ke baad wala number hai.');
      var v = t.view('seq', { type: 'array', idx: false, data: seq, cls: {}, label: 'Ab tak print hue numbers' });
      for (i = 0; i < n; i++) {
        delete t.vars.c;
        t.vars.i = i;
        t.snap(10, 'i = ' + i + '. ' + i + ' < ' + n + ' sach hai. Ek aur number print karo.');
        t.print(a + '\n');
        seq.push(a);
        v.cls = {}; v.cls[seq.length - 1] = 'hl';
        t.snap(11, 'a = ' + a + ' print hua.');
        c = a + b; t.vars.c = c;
        t.snap(12, 'c = a + b = ' + a + ' + ' + b + ' = ' + c + '. Agla number bana kar side mein rakh liya. Abhi a aur b ko chheda nahi.');
        a = b; t.vars.a = a;
        t.snap(13, 'a = b. a ek kadam aage khiska. a ab ' + a + ' hai.');
        b = c; t.vars.b = b;
        t.snap(14, 'b = c. b bhi ek kadam aage. b ab ' + b + ' hai. c isi liye bachaya tha, warna purana b kho chuka hota.');
      }
      delete t.vars.c;
      v.cls = {};
      t.vars.i = n;
      t.snap(10, 'i = ' + n + '. ' + n + ' < ' + n + ' jhooth hai. Loop khatam.');
      delete t.vars.i;
      t.snap(16, 'Program khatam. ' + n + ' numbers print hue.');
    }
  });
})(typeof window !== 'undefined' ? window.Viz : globalThis.Viz);

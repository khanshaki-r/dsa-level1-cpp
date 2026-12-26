# DSA Level 1 in C++ — 45-Day Course (Learning Website Build Prompt)

> This file is the master prompt. Keep it at the root of the repo.
> Every Claude session starts with the short message in Section 9 and reads this file for the rules.

---

## 1. Goal

Build a static learning website that teaches the full **Pepcoding "DSA - Level 1"** course
(YouTube playlist `PL-Jc9J83PIiFj7YSPl2ulcpwy-mwj1SSk`, 554 entries, 505 unique videos, about
69 hours, taught in Java by Sumeet Malik) **in C++**.

- Same syllabus, same problems, same depth, same teaching method. Only the language changes.
- Every problem gets a step-by-step **animation** of its dry run.
- **The site works like LeetCode: learn first, then solve on the site.** Each day page teaches
  the concepts; every problem then opens in a workspace (statement, hints, solution on the
  left; C++ editor, test case, Run and Submit on the right) and is judged against hidden
  tests. There is a Problems page that lists every problem with status and difficulty.
- The course takes **45 days** of hard study: about 5 to 6 hours a day
  (2 to 2.5 h learning, 2.5 to 3 h solving, 30 min revision).
- **Everything the learner reads is in Hinglish** (Hindi written in Roman script). See
  Section 12. This file, code comments in tools, commit messages and `PROGRESS.md` stay in
  English.
- Each Claude session builds **exactly one day**, unless the user asks for more in that
  session.

The learner is a working C/C++ developer who wants interview-level DSA. Explain as to a
beginner in DSA, not a beginner in programming, but skip nothing the videos cover.

---

## 2. Source rules

- `PLAYLIST.tsv` lists every video: playlist position, video id, length, title. The syllabus in
  Section 11 points at playlist positions. A video link is
  `https://www.youtube.com/watch?v=<video_id>&list=PL-Jc9J83PIiFj7YSPl2ulcpwy-mwj1SSk`.
- The index was built from video **titles and lengths only**. Nobody watched the videos or read
  transcripts. Never claim "in the video he says…". Teach the problem the title names.
- The playlist has duplicates and is out of dependency order (2-D arrays and recursion appear
  after trees). Section 11 puts the topics back in dependency order. Follow Section 11.
- Some titles have a question video but no solution video (for example Spiral Traversal).
  Teach those fully anyway.
- Where a title is ambiguous, use the well-known Pepcoding version of the problem. If the
  session has web search, check the problem statement before writing. If it still cannot be
  pinned down, say so on the page in one line and teach the standard version.
- Write every explanation, problem statement and example **in original words**. Do not copy
  Pepcoding's text. Credit the course and link each day's source videos.
- Video length is the guide to depth: a 30-minute solution video needs a long, careful
  walkthrough; a 3-minute one needs a short one.

---

## 3. The teaching method to keep (this is what "same level of explanation" means)

1. **Question first, then solution.** Every problem shows the statement, constraints and a
   sample input/output, then asks the learner to try. Hints and the solution stay collapsed.
2. **Dry run before code.** Walk the sample input by hand (the animation does this), then
   derive the code from the walk.
3. **Recursion: Expectation, Faith, Link.** State what the function is expected to do for `n`.
   Trust that it works for the smaller input. Link the two with the work done at this level.
   Then verify with the call stack and the **Euler tree** (pre-area, in-area, post-area on the
   edges). For choice problems use **levels and options**.
4. **Dynamic programming: memoization first** (recursion plus a table), then **tabulation in
   three steps**: storage and meaning of a cell, direction of the smallest problem, travel and
   solve.
5. **Stacks:** show the "pop, answer, push" loop for next-greater-style problems.
6. **Trees:** Euler traversal with pre/in/post positions; "travel and change" (state kept
   outside the recursion) versus "return a pair/struct".
7. **Graphs:** DFS with a visited array; BFS as "remove, mark, work, add".
8. **High-level thinking, then low-level thinking.** First the idea in two or three sentences,
   then the details and edge cases.
9. Every solution ends with **time and space complexity and why**, plus the common mistakes.

---

## 4. Repository layout (built in Session 0, keep stable)

```
dsa-level1-cpp/                # its own git repo
├── COURSE_PROMPT.md           # this file
├── PLAYLIST.tsv               # video index (do not edit)
├── PROGRESS.md                # which days are done, date, notes for the next session
├── README.md                  # what this is + live site link + credit to Pepcoding
├── code/
│   └── dayNN/                 # one .cpp per program, the single source of the code
├── tools/
│   ├── sync.js                # copies code/dayNN/*.cpp and the video list into the page
│   ├── tests.js               # builds dayNN.tests.js (judge tests) and assets/problems.js
│   ├── check.js               # the checks of Section 8
│   └── shot.js                # screenshots animations at a given step (headless Chrome)
└── docs/                      # GitHub Pages site (plain HTML/CSS/JS, no build step)
    ├── index.html             # home: progress bar, solved counts, day cards (from course.js)
    ├── problems.html          # the list of all problems: status, difficulty, filters, search
    ├── .nojekyll
    ├── assets/
    │   ├── style.css          # one shared stylesheet, light and dark, colours as tokens
    │   ├── site.js            # theme, table of contents, progress (localStorage), copy
    │   ├── course.js          # the 45-day map; set ready:true and items:N when a day is built
    │   ├── viz.js             # the shared animation engine (Section 6)
    │   ├── judge.js           # the solve workspace: editor, Run, Submit, verdicts
    │   └── problems.js        # generated by tools/tests.js: every problem on the site
    └── days/
        ├── dayNN.html         # the lesson page
        ├── dayNN.viz.js       # that day's animations
        └── dayNN.tests.js     # generated by tools/tests.js: that day's judge tests
```

- Static only. No frameworks, no npm, no bundler. Syntax highlighting from a pinned
  highlight.js and the code editor from a pinned CodeMirror 5, both on cdnjs. Everything
  else is local. Learner code is compiled and run by Compiler Explorer's public API
  (godbolt.org), with Wandbox as the fallback; there is no server of our own.
- **`docs/days/day01.html` and `day01.viz.js` are the template.** Copy their structure,
  class names and tone exactly. Do not invent new page furniture.
- `docs/assets/course.js` and `PROGRESS.md` are updated every session.

---

## 5. What every day page contains, in this order

1. **Header:** day number, module, title, estimated hours, list of today's problems with
   checkboxes (saved in localStorage; they feed the progress bar on the home page).
2. **Source videos:** today's playlist positions with titles, lengths and links.
3. **Warm-up (15 to 30 min):** three earlier problems to re-solve from memory, taken from
   about 1, 3 and 7 days back. Titles and links only. Skip on Day 1.
4. **Concept lesson(s):** for each "Introduction" video of the day: why the structure or
   technique exists, how it sits in memory, its operations and their costs, and the C++ tool
   for it (Section 7). One animation per concept.
5. **Problems, one block each, in syllabus order:**
   - Statement in original words, constraints, sample input and output.
   - "Try it first" note with a suggested time limit.
   - Hint 1 and Hint 2 (collapsed).
   - Approach: high-level idea, then low-level details.
   - **Animation** of the dry run on the sample input (Section 6).
   - C++ code, complete and runnable, with a copy button.
   - Line-by-line explanation of the parts that matter.
   - Time and space complexity with the reasoning.
   - Common mistakes and edge cases.
   - For problems the playlist teaches with more than one approach ("Alternative Solution",
     "More Approaches", "Efficient Approach"), teach every approach and compare them.
6. **Java to C++ note:** only on days where the Java lesson has no direct C++ twin (Section 7).
7. **Practice set (the "rigorous" part):** 4 to 6 extra problems on the same ideas, easy to
   hard, not solved on the page. Name each by its exact title on LeetCode or GeeksforGeeks.
   Give a link or problem number only when certain it is right. Give a one-line hint
   (collapsed) and the target complexity.
8. **Quiz:** 5 questions on why and when, not trivia. Answers collapsed.
9. **Summary:** patterns learned today in a small table (pattern, when to use it, problems).
10. **Nav:** previous day, home, next day.

The last day of each module adds a **module checkpoint**: 5 mixed problems from the module to
solve under a 90-minute timer, with solutions linked back to their day pages.

No padding. A day page is as long as its problems need.

**Page conventions (see `day01.html`)**

- Each lesson or problem is a `<section class="lesson|problem" id="x" data-id="dNN-x"
  data-title="…">` with a `.sec-head`. `data-title` puts it in the table of contents;
  `data-id` makes it trackable (tick box, progress). The practice set and the quiz are
  trackable too.
- A problem's solution sits inside `<details class="solution">`; hints are plain `<details>`.
- Code is never typed into the page. Write `<!--code:NAME--><!--/code-->` and run
  `node tools/sync.js N`; it inserts `code/dayNN/NAME.cpp`. Same for the video list:
  `<!--videos:1-16,360-365--><!--/videos-->`.
- An animation is `<div class="vz" data-viz="dNN-name"></div>`, placed before its code block.
- In hand-written snippets (`<pre class="snip">`) escape `<` as `&lt;`.
- When the next day is built, turn the previous page's "next" nav link into a real link.

**Solving on the site (the LeetCode-style layer)**

- Every `<section class="problem">` carries `data-level="easy|medium|hard"`. Judge the
  level by the course so far, not by LeetCode's scale.
- Inside a problem section keep this order, because the workspace sorts the pieces into tabs
  by it: statement, constraints, `<div class="io">` samples and any explanation of the sample
  (all of this becomes the **Sawaal** tab), the "Pehle khud try karo" callout, the hints
  (plain `<details>`, the **Hints** tab), and last `<details class="solution">` (the
  **Solution** tab, locked until the learner has submitted once or asks for it). Nothing that
  gives the answer away may sit outside the solution.
- The statement must be complete on its own: exact input format, exact output format
  (separators, line breaks), constraints. The learner writes a full program that reads
  `cin` and writes `cout`, and the judge compares output text (spaces at line ends and
  blank lines at the end are ignored, nothing else).
- The reference program is the animation's `.cpp`. If a section has more than one animation,
  name the one to judge with `data-judge="dNN-name"` on the section; otherwise the last
  animation in the section is used.
- Tests come from `node tools/tests.js N`: the samples in the section's `.io` blocks first,
  then the animation's default input and its `tests`, then extra cases from an optional
  `code/dayNN/NAME.in.txt` (cases separated by a line with only `---`). Expected outputs
  are what the compiled reference program prints. At most 10 tests per problem, at least 3
  unless the program reads no input. Put the edge cases in the animation's `tests`.
- **A correct solution must never fail on an input the statement rules out.** An animation
  may still be run on such inputs (n = 0, negative values) to show a branch. Then give the
  spec `inConstraints: function (inp) { return inp.n >= 1; }`; inputs that fail it are not
  judged. Do the same for an input whose right answer the statement leaves open. After
  `tools/tests.js`, read each problem's test list once against its constraints.
- If the output layout is not obvious from the sample (tabs, a space after every element),
  say it in the statement itself, not only in the lesson: the learner may open the problem
  from the Problems page.
- The day page needs the CodeMirror tags, `judge.js` and `dayNN.tests.js` exactly as in
  `day01.html`, and the topbar links Roadmap and Problems.
- The practice set stays as links to LeetCode or GeeksforGeeks (not judged on the site).

---

## 6. Animation rules

The engine is `docs/assets/viz.js`. Its header comment documents the API: a day file calls
`Viz.register(id, spec)`; `spec.run(inp, t)` runs the algorithm and records frames with
`t.vars`, `t.print()`, `t.view()` and `t.snap(line, caption)`. Views that exist today:
`array`, `grid`, `table`, `stack` (call stack), plus the variables and output panels.
Options: `noOut: true` and `noVars: true` hide a panel; `validate(inp)` may throw a Hinglish
message for a bad input.
`spec.file` names the C++ file, `spec.stdin(inp)` builds what that program reads, and
`spec.tests` lists extra inputs; `tools/check.js` uses them to compare every animation with
the real program. Captions are in Hinglish.

- **Trace player:** takes a list of frames and shows them with Play, Pause, Step forward,
  Step back, Restart and a speed slider. Each frame holds the state to draw, the C++ line to
  highlight, and a one-sentence caption that says what just happened and why.
- **Frames come from really running the algorithm.** Each animation has a JavaScript function
  that runs the same algorithm as the C++ code on the input and records a frame at each step.
  Never hand-write frames. This keeps the animation truthful.
- **Editable input** where it makes sense: the learner changes the array or `n` and replays.
  Validate the input and cap its size so the picture stays readable.
- **Drawing primitives** (SVG or DOM, no libraries): array row with index labels and named
  pointers, 2-D grid (matrices and DP tables), stack, queue, call stack with local variables,
  recursion/Euler tree that grows as calls happen, linked list with pointers that re-wire,
  tree, heap as tree plus array side by side, graph with visited colouring, hash buckets,
  variables panel, output panel.
- The code pane beside the animation shows the C++ solution and highlights the active line.
- Every problem gets an animation. Trivial ones (print a pattern, count digits) get a small
  one; core algorithms get the full treatment.
- Colour is never the only signal: use labels and shapes too. Honour
  `prefers-reduced-motion` (no auto-play, steps only). Works on a phone screen.
- Add a primitive to `viz.js` only when a day first needs it. Do not rewrite existing ones.

---

## 7. C++ rules and the Java to C++ mapping

**Code rules**

- Write **C++14** so it compiles on the learner's machine (MinGW g++ 6.3.0). No structured
  bindings, no `std::optional`, no `if` with initialiser. Explicit standard headers, not
  `<bits/stdc++.h>`.
- Each problem is one complete program: reads the sample input from `cin`, prints with `cout`.
  The same file is saved as `code/dayNN/<problem-name>.cpp` and shown on the page.
- Clear names, short functions, comments only where the logic is not obvious. No placeholder
  code, no pseudo-code in solutions.
- Data-structure days write the structure by hand first (as the videos do), then show the
  STL container that does the same job and when to use it in an interview.
- Own every allocation: a hand-written linked list or tree frees its nodes (destructor).
  Mention it once per module, do not repeat it on every problem.

**Mapping for Java-specific lessons**

| Pepcoding lesson (Java) | Teach in C++ |
|---|---|
| Print output, take input (`Scanner`) | `cout`, `cin`, `getline`, fast I/O |
| Variables, conditionals, loops | Same, plus integer sizes and overflow (`int` vs `long long`) |
| Arrays and "Arrays - Memory" | Raw arrays and `std::vector`; stack vs heap; passing by value, reference, pointer |
| Strings, StringBuilder | `std::string` (mutable); building strings; `+=` cost; `std::ostringstream` |
| String interning and immutability | C++ has neither: value semantics, copies vs references, `const std::string&`, small-string optimisation |
| ArrayList | `std::vector`: size vs capacity, growth, `push_back`, erase while iterating |
| "Arraylists, Stacks and Queues in Java" | STL tour: `vector`, `stack`, `queue`, `deque` |
| OOP: classes, objects, Swap Game 1 to 3 | Classes and objects in C++; the swap games redone with by-value, by-pointer and by-reference parameters, showing exactly what each call changes |
| Constructors and `this` | Constructors, initialiser lists, `this` pointer, destructor |
| Iterable and Iterator | C++ iterators: `begin()`/`end()`, writing an iterator for the generic tree so range-`for` works |
| Comparable vs Comparator | `operator<`, comparator functors and lambdas, templates for a generic heap |
| HashMap, implement HashMap | `std::unordered_map` (and `std::map`), then a hand-written chained hash map with rehashing |
| PriorityQueue | `std::priority_queue` (max-heap by default; min-heap with `std::greater`), then a hand-written heap |
| Garbage collection (implicit) | `new`/`delete`, leaks, dangling pointers; when smart pointers are the better tool |

---

## 8. Checks before a day is called done

1. `node tools/sync.js N`, then `node tools/tests.js N`, then `node tools/check.js N`. It
   must end with "All checks passed". It compiles every file in `code/dayNN/` with `g++ -std=c++14 -Wall -Wextra`
   (a warning is a failure), runs every animation on its default input and its `tests`,
   compares the animation's final output with the real program's output, checks that the
   page's code, animations and links are all real, and checks the judge data: every problem
   has a level and tests, the reference program passes every test, and every sample
   Input/Output written in a statement is exactly what the program prints.
2. Make the page's sample input the animation's default input, so the sample, the animation
   and the first test are the same case.
3. Every animation needs `tests` that reach each branch of the code (edge cases included).
4. Look at the result: `node tools/shot.js N <step> <out.png> <sectionId>…` screenshots
   animations mid-run. Check at least the two most complex ones of the day. Open one
   problem's workspace (`dayNN.html#/solve/<section id>`) and Submit its reference program
   once to see Accepted, when a browser and the network are available.
5. Read the page once against today's syllabus row: every topic is present.
6. If any check cannot be run, say so in the final message and in `PROGRESS.md`. Do not
   report a day as verified when it was not.

---

## 9. Per-session workflow

**The per-session message is just:**

```
Read dsa-level1-cpp/COURSE_PROMPT.md and PROGRESS.md. Build the next day.
```

(or simply `NEXT` when the session already knows this course.)

Then:

1. Read this file and `PROGRESS.md`. Open the previous day's page so structure and style stay
   the same. Do not re-read all earlier days.
2. Read today's rows from `PLAYLIST.tsv` (positions are in Section 11).
3. Build `code/dayNN/*.cpp`, `docs/days/dayNN.viz.js` and `docs/days/dayNN.html`, then
   generate `docs/days/dayNN.tests.js` with `node tools/tests.js N`. Extend `viz.js` only if
   a new primitive is needed.
4. Run the checks in Section 8.
5. Update `docs/assets/course.js` (`ready: true`, `items`), the previous day's nav link and
   `PROGRESS.md` (day done, date, anything the next session should know).
6. Commit as `Day NN: <topic>` and push to `origin main`.
7. Final message: what was built, what was checked, anything skipped and why, what is next.

Never build more than one day per session. Never regenerate a finished day unless asked.

---

## 10. Session 0 (one-time setup) — DONE on 2026-12-26, kept for reference

```
Read dsa-level1-cpp/COURSE_PROMPT.md. Do Session 0 only: create the layout, the home page with
the full 45-day table (all days "not started"), style.css, site.js, the viz.js engine with the
trace player and the array, variables and output primitives, a day page template, README.md
and PROGRESS.md. Then git init (branch main), commit and push. Do not build any day yet.
```

- GitHub user `khanshaki-r`, repo `dsa-level1-cpp`. The `gh` CLI is not installed: after the
  local commit, add the remote `https://github.com/khanshaki-r/dsa-level1-cpp.git` and push.
  If the repo does not exist, ask the user to create an empty one with that name at
  https://github.com/new and stop.
- GitHub Pages: Settings, Pages, "Deploy from a branch", branch `main`, folder `/docs`.
  Live site: `https://khanshaki-r.github.io/dsa-level1-cpp/`.
- Look: clean, calm, code-first. Readable type, generous spacing, one accent colour, a
  monospace face for code and animations.

---

## 11. The 45-day syllabus

"Pos" is the position in `PLAYLIST.tsv`. Duplicated positions are the same video listed twice.

### Module 1 — Basics of programming (Days 1 to 8)

| Day | Pos | Topics and problems |
|----:|-----|---------------------|
| 1 | 1–16 | Course intro. Printing output. Print Z. Variables. Conditionals (if / else if / else). Grading System. Loops. Taking input. Is a number prime. Print all primes till N. Print Fibonacci numbers till N. |
| 2 | 17–34 | Count digits. Digits of a number. Reverse a number. Inverse of a number. Rotate a number. GCD and LCM. Prime factorization. Pythagorean triplets. Benjamin Bulbs. |
| 3 | 35–74 | Patterns 1 to 20. Teach the method (rows, spaces, stars, how each count changes per row), then all twenty. |
| 4 | 75–90 | Functions (call stack, parameters, return). Digits Frequency. Number systems. Decimal to any base. Any base to decimal. Any base to any base. Any-base addition, subtraction, multiplication. |
| 5 | 91–102, 360–365 | Arrays and array memory. Span of an array. Find element. Bar chart. Sum of two arrays. Difference of two arrays. Reverse an array. Rotate an array. Inverse of an array. |
| 6 | 366–374, 342–346 | Subarrays of an array. Subsets of an array. Binary search. Ceil and floor (broken economy). First and last index. 2-D arrays introduction. Matrix multiplication. Wave traversal. |
| 7 | 347–359 | Spiral traversal. Exit point of a matrix. Rotate by 90 degrees. Shell rotate. Diagonal traversal. Saddle point. Search in a sorted 2-D array. |
| 8 | 544–554 | Strings, string building and vectors (see the mapping in Section 7). Print all palindromic substrings. String compression. Toggle case. String with ASCII differences. Permutations of a string (iterative). Remove primes from a list. STL tour: vector, stack, queue. **Module checkpoint.** |

### Module 2 — Recursion and backtracking (Days 9 to 13)

| Day | Pos | Topics and problems |
|----:|-----|---------------------|
| 9 | 375–385 | How recursion works. Print decreasing. Print increasing. Print decreasing-increasing. Factorial. Power (linear). Power (logarithmic). Print zig-zag. Tower of Hanoi. |
| 10 | 386–397 | Recursion in arrays: display array, display in reverse, maximum, first index, last index, all indices. |
| 11 | 398–406 | Recursion that returns lists ("get"): get subsequence, get keypad combinations, get stair paths, get maze paths, get maze paths with jumps. |
| 12 | 407–418 | Recursion on the way up ("print"): print subsequence, print keypad combinations, print stair paths, print maze paths, print maze paths with jumps, print permutations, print encodings. |
| 13 | 419–426 | Backtracking: flood fill, target sum subsets, N queens, knight's tour. **Module checkpoint.** |

### Module 3 — Time and space complexity, sorting (Days 14 to 16)

| Day | Pos | Topics and problems |
|----:|-----|---------------------|
| 14 | 494–496, 502–503 | Measuring time and space (Big-O, how to count, recursion cost). Bubble sort. Selection sort. Insertion sort. Merge two sorted arrays. Merge sort. |
| 15 | 504–506, 508–509 | Partitioning an array. Sort 01. Sort 012. Quick sort. Quick select. |
| 16 | 507, 513, 541, 511, 512 | Count sort. Radix sort. Sort dates. Target sum pair. Pivot of a sorted rotated array. **Module checkpoint.** |

### Module 4 — Dynamic programming (Days 17 to 22)

| Day | Pos | Topics and problems |
|----:|-----|---------------------|
| 17 | 427–431 | Introduction to DP: Fibonacci with memoization, then tabulation. Climb stairs. Climb stairs with variable jumps. Climb stairs with minimum moves. |
| 18 | 440–443, 479–480 | Minimum cost path in a grid. Goldmine. Target sum subsets (DP). |
| 19 | 481–486 | Coin change combinations. Coin change permutations. Why the loop order differs (the 322 vs 518 analysis). 0-1 knapsack. Unbounded knapsack. |
| 20 | 487–490, 497 | Count binary strings with no consecutive zeros. Arrange buildings. Count encodings (decode ways). Count a+b+c+ subsequences. Maximum sum of non-adjacent elements. |
| 21 | 498–499, 510, 514–517 | Paint house. Paint house with many colours. Paint fence. Tiling with 2×1 tiles. Tiling with M×1 tiles. Friends pairing. Partition into k subsets. |
| 22 | 518–523 | Buy and sell stocks: one transaction, infinite transactions, with transaction fee, with cooldown, two transactions, k transactions. **Module checkpoint.** |

### Module 5 — Stacks and queues (Days 23 to 27)

| Day | Pos | Topics and problems |
|----:|-----|---------------------|
| 23 | 103–112 | Stacks and their uses. Duplicate brackets. Balanced brackets. Next greater element to the right (both approaches). Stock span. |
| 24 | 113–116, 125–130 | Largest area histogram. Sliding window maximum. Celebrity problem. Merge overlapping intervals. Smallest number following a pattern. |
| 25 | 117–124 | Infix evaluation. Infix conversions (to postfix and prefix). Postfix evaluation and conversions. Prefix evaluation and conversions. |
| 26 | 131–144 | Classes and objects. Swap games 1, 2, 3. Constructors and `this`. Build a normal stack. Build a dynamic stack. Minimum stack 1 (extra space). Minimum stack 2 (constant space). |
| 27 | 145–149, 193–202 | Queues and their uses. Build a normal queue (circular array). Build a dynamic queue. Queue-to-stack adapter (pop efficient, push efficient). Stack-to-queue adapter (remove efficient, add efficient). Two stacks in one array. **Module checkpoint.** |

### Module 6 — Linked lists (Days 28 to 30)

| Day | Pos | Topics and problems |
|----:|-----|---------------------|
| 28 | 150–166 | Linked list idea and data members. Add last. Display and size. Remove first. Get value (first, last, at index). Add first. Add at index. Remove last. Remove at index. |
| 29 | 167–186, 543 | Reverse (data, iterative). Reverse (pointers, iterative). Linked-list-to-stack adapter. Linked-list-to-queue adapter. Kth element from the end. Middle of the list. Merge two sorted lists. Merge sort a list. Remove duplicates from a sorted list. Odd-even list. |
| 30 | 187–192, 203–213, 217–223 | K-reverse. Display reverse (recursive). Reverse pointers (recursive). Reverse data (recursive). Is the list a palindrome. Fold a list. Add two lists. Intersection point of two lists. **Module checkpoint.** |

### Module 7 — Generic trees (Days 31 to 33)

| Day | Pos | Topics and problems |
|----:|-----|---------------------|
| 31 | 214–216, 224–251 | Generic tree idea and data members. Constructing from an Euler array. Display. Size. Maximum. Height. Traversals (pre, post, Euler). Level order. Level order line by line. Level order zig-zag. Level order: more approaches. |
| 32 | 252–287 | Mirror. Remove leaves. Linearize (simple and efficient). Find an element. Node-to-root path. Lowest common ancestor. Distance between nodes. Are two trees similar in shape. Are two trees mirrors in shape. Is a tree symmetric. |
| 33 | 288–310 | Multisolver (size, min, max, height in one pass). Predecessor and successor. Ceil and floor. Kth largest. Node with maximum subtree sum. Diameter. Iterative pre-order and post-order. Iterators for the tree. **Module checkpoint.** |

### Module 8 — Binary trees and BST (Days 34 to 37)

| Day | Pos | Topics and problems |
|----:|-----|---------------------|
| 34 | 311–325 | Binary tree idea. Constructor. Display. Size, sum, max, height. Traversals. Level order. Iterative pre, in and post order. Node-to-root path. |
| 35 | 326–339 | Print k levels down. Print nodes k distance away. Root-to-leaf paths with sum in a range. Transform to left-cloned tree. Transform back from left-cloned tree. Print single-child nodes. Remove leaves. |
| 36 | 340–341, 432–439 | Diameter of a binary tree. Tilt of a binary tree. Is the tree a BST. Is the tree balanced. Largest BST subtree. |
| 37 | 444–459, 467, 542 | Binary search tree idea. Constructor from a sorted array. Size, sum, max, min, find. Add a node. Remove a node. Replace with sum of larger. LCA in a BST. Print in range. Target sum pair (all three approaches). **Module checkpoint.** |

### Module 9 — Hash maps and heaps (Days 38 to 40)

| Day | Pos | Topics and problems |
|----:|-----|---------------------|
| 38 | 460–466, 500–501, 491 | Hash map idea and use. Highest frequency character. Get common elements 1. Get common elements 2. Longest consecutive sequence. Write your own hash map. |
| 39 | 468–476 | Heaps and priority queues. K largest elements. Sort a nearly sorted (k-sorted) array. Median priority queue. Merge k sorted lists. |
| 40 | 477–478, 492–493 | Write a priority queue with a heap (upheapify, downheapify). Build a heap in linear time. A generic heap with a comparator. **Module checkpoint.** |

### Module 10 — Graphs (Days 41 to 44)

| Day | Pos | Topics and problems |
|----:|-----|---------------------|
| 41 | 524–527 | Graphs and their representation (adjacency list of edges). Has path. Print all paths. Multisolver (smallest, longest, ceil, floor, kth largest path). |
| 42 | 528–531, 539 | Get connected components. Is the graph connected. Number of islands. Perfect friends. Hamiltonian paths and cycles. |
| 43 | 532–535 | Breadth-first traversal. Is the graph cyclic. Is the graph bipartite. Spread of infection. |
| 44 | 536–538, 540 | Dijkstra's shortest paths. Prim's minimum spanning tree. Iterative depth-first traversal. Topological sort (order of compilation). **Module checkpoint.** |

### Day 45 — Finish

| Day | Pos | Topics and problems |
|----:|-----|---------------------|
| 45 | — | Pattern map of the whole course (every problem grouped by the idea that solves it). How to recognise the pattern from a problem statement. Two timed mock sets of 4 problems each, mixed from all modules. A weak-spot list built from the learner's unchecked boxes. What to study next (Level 2 topics). |

---

## 12. Writing style: Hinglish

Everything the learner reads on the site is **Hinglish**: Hindi in Roman script, the way a
friendly senior explains at a whiteboard. This covers lessons, problem statements, hints,
animation captions, quiz, buttons and labels.

- Keep technical words in English exactly as an interviewer says them: array, loop, pointer,
  stack, recursion, time complexity, overflow, base case, `int`, `break`. Do not translate
  them. Problem titles stay in English as in the playlist.
- Everyday words in simple Hindi: hai, karo, dekho, socho, maan lo, kyunki, isliye, pehle,
  baad mein, sawaal, jawaab, galti, tareeka, dabba (for a variable), chakkar (for one loop
  iteration).
- Address the learner as "tum". Short sentences, one idea each. No em dashes, no slogans, no
  hype, no "dosto".
- Spell consistently: nahi, hai / hain, kyun, yeh, woh, mein (in), toh, bahut, zaroori.
- Start from the problem and a small example, not from theory.
- Program output required by a problem (for example `prime`, `not prime`) stays exactly as
  the problem defines it.
- Code identifiers and code comments are in English. Output strings a program prints may
  not be changed to Hinglish when the problem fixes them.
- The learner should finish each problem able to say: what the idea is, why it is correct,
  what it costs, and which other problems the same idea solves.

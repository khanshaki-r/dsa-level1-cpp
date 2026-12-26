# Progress

Next to build: **Day 8** (Strings and vectors, plus the Module 1 checkpoint).

| Day | Topic | Status | Date | Programs | Animations | Trackable sections |
|----:|-------|--------|------|---------:|-----------:|-------------------:|
| 0 | Site skeleton, animation engine, tools | done | 2026-12-26 | | | |
| 1 | Pehla program se loops tak | done, checked | 2026-12-26 | 10 | 10 | 13 |
| 2 | Digits ke saath khel | done, checked | 2026-12-26 | 11 | 11 | 12 |
| 3 | Patterns 1 se 20 | done, checked | 2026-12-26 | 20 | 21 | 23 |
| 4 | Functions aur Number System | done, checked | 2026-12-26 | 10 | 10 | 12 |
| 5 | Arrays: shuruaat | done, checked | 2026-12-26 | 10 | 10 | 12 |
| 6 | Subarrays, Binary Search, 2-D Arrays | done, checked | 2026-12-26 | 8 | 8 | 10 |
| 7 | 2-D Arrays ke sawaal | done, checked | 2026-12-26 | 8 | 8 | 10 |
| – | LeetCode-style layer: solve workspace, judge, Problems page (Days 1 to 7: 62 problems) | done, checked | 2026-12-26 | | | |

"checked" means `node tools/check.js N` ends with "All checks passed": every program compiles
clean, every animation's output equals the real program's output on its default input and
its extra tests, every link (including links into other days) points at something real, every
problem has a difficulty and judge tests that its reference program passes, and every sample
written in a statement is what the program really prints.

## Notes for the next session

- Day 1 is the template for page structure, tone and animation style.
- Every problem must be solvable on the site: `data-level` on the section, a complete
  statement, then `node tools/tests.js N` (COURSE_PROMPT.md Section 5, "Solving on the
  site"). Copy the CodeMirror / `judge.js` / `dayNN.tests.js` script tags and the topbar links
  from `day01.html`.
- The learner's compiler is MinGW g++ 6.3.0: write C++14.
- Section ids are the kebab-case problem title (`rotate-array`, `pattern-13`,
  `any-base-addition`); the warm-up section is always `id="warmup"`. Warm-up links should
  point at the exact section, e.g. `day05.html#rotate-array`.
- When Day 8 is built: turn Day 7's disabled "Day 08" nav link into `day08.html`, and set
  Day 8 `ready: true, items: N` in `docs/assets/course.js`.
- Day 8 closes Module 1, so it needs the module checkpoint (COURSE_PROMPT.md Section 5).
- Conventions the earlier days settled on: vectors are passed by `const vector<int>&` when
  only read and `vector<int>&` when changed (taught on Day 5); avoid names that clash with
  `std` under `using namespace std` (`span`, `reverse`, `rotate`, `floor`, `ceil`, `div` as a
  global); build powers with a loop, not `pow`.
- Matrices in animations are drawn with a dimmed header row and column (`c0…`, `r0…`), as on
  Day 7.

## Not verified

- Problem statements follow the well-known Pepcoding versions from memory; none was compared
  with the original site or the videos.
- Pages were looked at as headless Chrome screenshots: home, Problems, a day page and the
  workspace at desktop width; the workspace and Problems at phone width (390 px); the
  workspace in dark theme. All nine pages were measured at 390 px for sideways overflow
  (none). Lesson content at phone width and in dark theme was not read screen by screen.
- The judge was exercised in a real headless browser against the live compile service on one
  problem (Compile Error, Wrong Answer, Runtime Error, Accepted, progress saved). All 62
  reference programs were run on the live service on their first and last test: 123 runs,
  all accepted. Not tried: Time Limit Exceeded in the browser, the service being down or
  rate-limiting, Safari and Firefox.
- The judge checks correctness only. No test is sized to fail a slow but correct solution.
- GitHub Pages was not enabled on the repository when last looked at (the site returned 404).
- Days 2 to 7 were built in parallel by sub-agents and then checked and spot-read, not read
  line by line.

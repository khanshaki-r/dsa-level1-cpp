# DSA Level 1 in C++ (45 din, Hinglish)

Live site: https://khanshaki-r.github.io/dsa-level1-cpp/

A 45-day Data Structures and Algorithms course in C++, written in Hinglish, with a
step-by-step animation for every problem.

The syllabus and the order of problems follow Pepcoding's "DSA - Level 1" YouTube playlist by
Sumeet Malik (taught in Java):
https://www.youtube.com/playlist?list=PL-Jc9J83PIiFj7YSPl2ulcpwy-mwj1SSk

All explanations, code and animations here are written from scratch. This is a personal study
project and is not affiliated with Pepcoding.

## Layout

- `docs/` the website (plain HTML, CSS and JavaScript, served by GitHub Pages)
- `code/dayNN/` every C++ program shown on the site (C++14)
- `tools/` scripts that copy the code into the pages and check each day
- `COURSE_PROMPT.md` the rules every day is built by
- `PROGRESS.md` which days are done

## Run a program

    g++ -std=c++14 -Wall -Wextra code/day01/is-prime.cpp -o is-prime
    ./is-prime

## Check a day

    node tools/sync.js 1
    node tools/check.js 1

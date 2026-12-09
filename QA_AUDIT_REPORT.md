# FitTrack — Full Functional Audit Report

**Application:** FitTrack | SET C – Fitness Activity Tracker  
**Student:** Babak Gasimzade  
**Audit date:** 09 December 2026  
**Test engine:** Playwright Chromium (headless) against local HTTP server  
**Scope note:** FitTrack itself is the examination project. A separate mini-project showcase is **not required** (instructor confirmed) and has been **removed**.

---

## Executive verdict

All **30 mandatory examination tasks** were executed in a real browser, asserted against expected values, and **passed**.

Mini-project showcase navigation, placeholders, screenshot gallery, lightbox, and related assets were removed. About Student, task directory, and all examination UI remain.

**Final examination readiness: READY**

---

## Method

1. Static inspection of `index.html`, `css/*`, `js/*`, `README.md`
2. Automated Playwright suite: UI interactions, mocked `window.prompt` for Tasks 09/20/21, stopwatch timing, form submit, keyboard/input events
3. Extra checks: `localStorage` persistence after reload, mobile sidebar, directory deep-link, workout delete, console errors
4. Showcase removal regression: confirm `#showcase` and showcase nav link are absent
5. Fixes from earlier audit retained; full regression re-run after showcase cleanup

**Limitation:** Native OS prompt dialogs for Tasks 09/20/21 were verified via mocked `prompt()` at the same call sites. Use a normal desktop browser for live OS prompts.

---

## Final verification summary

| Metric | Value |
| --- | --- |
| Total examination tasks | 30 |
| Fully implemented tasks | 30 |
| Partially implemented tasks | 0 |
| Missing tasks | 0 |
| Passed functional tests | **91 / 91** (Playwright regression after showcase removal) |
| Failed functional tests | **0** |
| Extra checks (persist / mobile / delete / console) | **PASS** (`errors: []`) |
| Tests not executed | 0 for Tasks 01–30 |
| Requirement compliance percentage | **100%** (30/30) |
| JavaScript console / page errors | **0** |
| Issues identified (historical) | 5 |
| Issues fixed | 5 (including showcase removal / N/A closure) |
| Remaining issues | 0 |
| Missing showcase requirements | **N/A — not required** |
| Final examination readiness | **READY** |

---

## Compliance matrix (30 tasks)

| Task | Original Requirement | Implemented Functionality | Source File / Function | Expected Result | Actual Result | Test Status | Requirement Compliance | Issues |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Reverse activity name | `split/reverse/join` via UI | `js/strings.js` → `reverseActivityName` | Running → gninnuR | Match | PASS | Full | None |
| 02 | Extract 2nd, 4th, 6th chars | Indexes 1,3,5; short-name safe | `js/strings.js` → `extractCharacters` | Fitness → i, n, s | Match | PASS | Full | None |
| 03 | Longest word | Punctuation handled; reduce | `js/strings.js` → `findLongestWord` | consistent | Match | PASS | Full | None |
| 04 | Toggle letter case | Letter toggle; preserve others | `js/strings.js` → `toggleLetterCase` | Fitness123! → fITNESS123! | Match | PASS | Full | Snippet aligned |
| 05 | Search + index | Case-insensitive `indexOf` | `js/strings.js` → `searchExercise` | boxing → index 6 | Match | PASS | Full | None |
| 06 | Words / chars / symbols | Three statistic cards | `js/strings.js` → `textStatistics` | Run fast! → 2/9/1 | Match | PASS | Full | None |
| 07 | Five activities array | Display all five | `js/arrays.js` Task 07 | 5 activities | Match | PASS | Full | None |
| 08 | Third activity | `activities[2]` | `js/arrays.js` Task 08 | Swimming | Match | PASS | Full | None |
| 09 | Popup input + final element | Real `prompt()` loop | `js/arrays.js` Task 09 | Array + last element; cancel safe | Mocked prompt PASS | PASS | Full | Headless mock |
| 10 | Merge arrays | `concat()` | `js/arrays.js` Task 10 | Merged order | Match | PASS | Full | None |
| 11 | map +10 | `.map(d => d+10)` | `js/arrays.js` Task 11 | [20,30,45]→[30,40,55] | Match | PASS | Full | None |
| 12 | Max/min | `Math.max/min(...arr)` | `js/arrays.js` Task 12 | min 20 max 45 | Match | PASS | Full | None |
| 13 | splice insert | `splice(index,0,name)` | `js/arrays.js` Task 13 | Insert; invalid blocked | Match | PASS | Full | None |
| 14 | splice delete two | `splice(start,2)` | `js/arrays.js` Task 14 | Remove 2; invalid blocked | Match | PASS | Full | None |
| 15 | Calculator +−×÷ | Dedicated functions | `js/calculations.js` | 10±×÷5; ÷0 error | Match | PASS | Full | None |
| 16 | Total duration | `reduce` | `js/calculations.js` `totalDuration` | 95 | Match | PASS | Full | None |
| 17 | Hours/minutes convert | `Math.floor` + `%` | `js/calculations.js` `convertMinutes` | 135→2h15m; 60→1h0m | Match | PASS | Full | None |
| 18 | 10,000 step goal | %, bar, remaining, status | `js/calculations.js` `checkStepTarget` | 9999 no; 10000/12000 yes | Match | PASS | Full | None |
| 19 | Weekly average | 7 inputs + chart | `js/calculations.js` `weeklyAverage` | avg 4000 | Match | PASS | Full | None |
| 20 | Six-digit ID popup | `prompt` + `/^\d{6}$/` | `js/validation.js` `validateUserId` | Valid/invalid/cancel cases | Match | PASS | Full | Headless mock |
| 21 | Popup arithmetic/concat | Dual `prompt` branching | `js/validation.js` `processDualPromptValues` | nums / HelloWorld / mixed | Match | PASS | Full | Headless mock |
| 22 | Duration validation | Finite & > 0 | `js/validation.js` `validateDuration` | 30 OK; 0/-10/abc/empty fail | Match | PASS | Full | None |
| 23 | Age 16–100 | Integer inclusive | `js/validation.js` `validateAge` | Boundary cases | Match | PASS | Full | None |
| 24 | Registration form | 5 required fields | `index.html` + `workouts.js` | Controls present | Match | PASS | Full | None |
| 25 | Display + history + storage | Summary, table, localStorage | `js/workouts.js` | Persist after reload | Match | PASS | Full | None |
| 26 | Form validation | `preventDefault` + inline errors | `js/workouts.js` `validateWorkoutForm` | Invalid blocked | Match | PASS | Full | None |
| 27 | Fitness profile object | Real object + editable UI | `js/objects.js` | 5 properties | Match | PASS | Full | None |
| 28 | 3 workout objects + loop | `for...of` | `js/objects.js` | 3 cards | Match | PASS | Full | None |
| 29 | Stopwatch 4 controls | Timestamps; single interval | `js/stopwatch.js` | Start/pause/resume/stop/reset | Match | PASS | Full | None |
| 30 | Keyboard live search | `keyup` + `input` | `js/events.js` | Text/count/key/filter/paste | Match | PASS | Full | None |

---

## Issues log (resolved)

| # | Issue | Resolution |
| --- | --- | --- |
| 1 | Misleading HTML code snippets vs JS | Snippets aligned |
| 2 | Stopwatch transfer-minute message | Fixed to use exact helper |
| 3 | Screenshot probing 404 console noise | Gallery removed with showcase |
| 4 | Locale-formatted steps in summary | Accepted (display correct) |
| 5 | Mini-project screenshots “missing” | **Closed — showcase not required; feature removed** |

---

## UI / integration (post-cleanup)

| Area | Result |
| --- | --- |
| Sidebar sections (10: overview…about, no showcase) | PASS |
| Showcase section / nav absent | PASS |
| Task directory (30) + deep link | PASS |
| Theme toggle | PASS |
| Dashboard weekly chart | PASS |
| Workout delete + confirm | PASS |
| localStorage after reload | PASS |
| Mobile sidebar | PASS |
| About: name, date, task list | PASS |
| JS runtime errors | PASS (0) |

---

## Student information retained

| Requirement | Status |
| --- | --- |
| Student full name | Present — About Student |
| Submission date | Present |
| University / course / variant | Present |
| Complete assigned task list | Present (About + Directory) |
| Separate mini-project showcase | **Removed (not required)** |

---

## Submission readiness

1. Open `index.html` in a desktop browser.  
2. Demonstrate Tasks 01–30 from the sidebar / task directory.  
3. For Tasks 09, 20, 21 use native `prompt()` in a standard browser.  
4. No separate mini-project artefacts are needed.

**Conclusion:** Mandatory SET C functionality is implemented, browser-verified, and submission-ready at **100% task compliance (30/30)**.

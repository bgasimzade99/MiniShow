# FitTrack — Fitness Activity Tracker

**SET C · Web Technologies Practical Examination 2026/2027**

| Field | Value |
| --- | --- |
| Student | Babak Gasimzade |
| University | Riga Nordic University of Applied Sciences |
| Course | Web Technologies |
| Date | 09 December 2026 |
| Location | Riga, Latvia |
| Variant | SET C – Fitness Activity Tracker |
| Language | English |

## Project overview

FitTrack is the examination project: a complete, browser-ready fitness tracking web application. Users can register workouts, calculate performance indicators, complete all 30 mandatory examination tasks, and monitor daily progress. All dashboard statistics are derived from real application data stored in `localStorage`.

## Features

- Responsive sidebar + top bar dashboard (dark/light themes)
- Live workout search and workout history with delete
- Daily step progress ring and weekly activity chart
- Fully functional stopwatch (Start / Pause / Stop / Reset)
- All **30 examination tasks** with interactive UI and code explanations
- Examination task directory with search and category filters
- About Student section with personal and course details
- Toast notifications, confirm dialogs, back-to-top, mobile navigation

## Technology stack

- HTML5
- CSS3 (custom properties, Flexbox, Grid)
- Vanilla JavaScript (ES6+)
- Google Fonts (Plus Jakarta Sans, JetBrains Mono)
- Inline SVG icons
- `localStorage` persistence

**No** React, Next.js, TypeScript, Tailwind, npm, backend, or database.

## How to run

1. Open the project folder `Fitness10`.
2. Double-click `index.html`, or open it in any modern browser.
3. No installation or build step is required (`file://` compatible).

## Project structure

```text
Fitness10/
├── index.html
├── css/
│   ├── styles.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── strings.js
│   ├── arrays.js
│   ├── calculations.js
│   ├── validation.js
│   ├── workouts.js
│   ├── objects.js
│   ├── stopwatch.js
│   └── events.js
├── assets/
│   ├── images/
│   └── icons/
├── QA_AUDIT_REPORT.md
└── README.md
```

## Examination tasks (30)

### Section A — String Manipulation (`js/strings.js`)

| Task | Title | Concept |
| --- | --- | --- |
| 01 | Reverse Activity Name | `split`, `reverse`, `join` |
| 02 | Extract Characters | indexing / `charAt` |
| 03 | Longest Word | `split`, `reduce`, regex |
| 04 | Toggle Letter Case | `toUpperCase` / `toLowerCase` |
| 05 | Search Exercise | case-insensitive `indexOf` |
| 06 | Text Statistics | `length`, `split`, regex |

### Section B — Arrays (`js/arrays.js`)

| Task | Title | Concept |
| --- | --- | --- |
| 07 | Workout Activities Array | array literal |
| 08 | Third Activity | indexing |
| 09 | Popup Activity Input | `prompt()`, `push` |
| 10 | Merge Activity Arrays | `concat` / spread |
| 11 | Increase Workout Duration | `map()` |
| 12 | Maximum and Minimum Duration | `Math.max` / `Math.min` + spread |
| 13 | Insert Workout | `splice()` |
| 14 | Delete Consecutive Activities | `splice()` |

### Section C — Functions (`js/calculations.js`)

| Task | Title | Concept |
| --- | --- | --- |
| 15 | Fitness Calculator | dedicated functions |
| 16 | Total Exercise Duration | `reduce()` |
| 17 | Duration Converter | `Math.floor`, `%` |
| 18 | Daily Step Target | percentage + progress UI |
| 19 | Weekly Average Steps | average + chart |

### Section D — Validation (`js/validation.js`)

| Task | Title | Concept |
| --- | --- | --- |
| 20 | Six-Digit User ID | `/^\d{6}$/`, `prompt` |
| 21 | Popup Arithmetic or Concatenation | type checks |
| 22 | Workout Duration Validation | `Number.isFinite` |
| 23 | Age Validation | integer range 16–100 |

### Section E — Forms (`js/workouts.js`)

| Task | Title | Concept |
| --- | --- | --- |
| 24 | Workout Registration Form | HTML form controls |
| 25 | Display Submitted Workout | DOM + `localStorage` |
| 26 | Form Validation | `preventDefault`, inline errors |

### Section F — Objects, Time & Events

| Task | Title | File | Concept |
| --- | --- | --- | --- |
| 27 | Fitness Profile Object | `objects.js` | object literal |
| 28 | Workout Objects Array | `objects.js` | `for...of` |
| 29 | Workout Stopwatch | `stopwatch.js` | `setInterval`, timestamps |
| 30 | Keyboard Event & Live Search | `events.js` | `keyup`, `input` |

## JavaScript concepts demonstrated

String/array methods, `map` / `reduce` / `splice` / `concat`, `Math` helpers, dedicated functions, regular expressions, `prompt()`, form validation with `preventDefault()`, object literals, `for...of`, `setInterval` / `clearInterval`, keyboard and input events, `localStorage`, DOM APIs, and `addEventListener`.

## Testing checklist

Legend: **[V]** verified by automated browser audit · **[M]** also confirm in a normal desktop browser

### Tasks 01–06

- [V] Task 01 reverses activity names
- [V] Task 02 handles short names (&lt; 6 chars)
- [V] Task 03 handles punctuation / empty / multi-space
- [V] Task 04 preserves numbers/spaces/punctuation
- [V] Task 05 case-insensitive search; not-found path
- [V] Task 06 separate word/char/symbol cards

### Tasks 07–14

- [V] Task 07 displays five activities
- [V] Task 08 shows third element (index 2)
- [M] Task 09 prompt cancel / empty / multiple entries
- [V] Task 10 merges morning + evening arrays
- [V] Task 11 map +10 durations side-by-side
- [V] Task 12 Math.max/min with spread
- [V] Task 13 splice insert with position validation
- [V] Task 14 splice delete two; invalid position blocked

### Tasks 15–19

- [V] Task 15 four operations; invalid numbers
- [V] Task 15 division by zero handled
- [V] Task 16 reduce total
- [V] Task 17 135 → 2h 15m
- [V] Task 18 progress bar + remaining + status
- [V] Task 19 seven inputs + chart + average

### Tasks 20–23

- [M] Task 20 six digits; leading zeros; cancel; letters rejected
- [M] Task 21 numeric / string / mixed / cancel / ÷0
- [V] Task 22 rejects empty, nonnumeric, ≤0, non-finite
- [V] Task 23 rejects 15, 101, decimals, empty, nonnumeric; accepts 16 & 100

### Tasks 24–26

- [V] Task 24 form fields and exercise options
- [V] Task 25 summary + history + localStorage
- [V] Task 26 preventDefault + inline errors; invalid not saved

### Tasks 27–30

- [V] Task 27 demo profile + editable update
- [V] Task 28 for...of workout cards
- [V] Task 29 start/pause/resume/stop/reset; no multi-interval
- [V] Task 30 keyup + input (paste) live filter

### App-level

- [V] Dashboard stats computed from workout data
- [V] Theme toggle persists
- [V] Responsive sidebar collapse
- [V] localStorage persistence after refresh
- [V] XSS-safe rendering via `textContent` / `escapeHtml`

See `QA_AUDIT_REPORT.md` for the full functional audit.

## Known limitations

- Native `prompt()` dialogs (Tasks 09, 20, 21) are blocked in some embedded browsers; use a standard desktop browser for those tasks.
- Charts are CSS/HTML bar charts (no external charting library), which satisfies the brief.

## Author

Babak Gasimzade · Riga Nordic University of Applied Sciences · Web Technologies · 09 December 2026

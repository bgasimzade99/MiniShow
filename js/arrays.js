const FitTrackArrays = (function () {
  "use strict";

  const INITIAL_ACTIVITIES = [
    "Running",
    "Boxing",
    "Swimming",
    "Cycling",
    "Weightlifting",
  ];

  let schedule13 = [...INITIAL_ACTIVITIES];
  let schedule14 = [...INITIAL_ACTIVITIES];

  function parseDurationList(raw) {
    if (typeof raw !== "string" || raw.trim() === "") {
      return { ok: false, message: "Please enter comma-separated durations." };
    }
    const parts = raw.split(",").map((s) => s.trim()).filter(Boolean);
    if (parts.length === 0) {
      return { ok: false, message: "No durations found." };
    }
    const nums = parts.map(Number);
    if (nums.some((n) => !Number.isFinite(n))) {
      return { ok: false, message: "All durations must be valid numbers." };
    }
    return { ok: true, value: nums };
  }

  function renderChips(items) {
    return items
      .map((item, i) => `<span class="chip">${i + 1}. ${FitTrackApp.escapeHtml(String(item))}</span>`)
      .join(" ");
  }

  function init() {
    // TASK 07
    const t07Run = document.getElementById("t07-run");
    const t07Reset = document.getElementById("t07-reset");
    const t07Result = document.getElementById("t07-result");

    if (t07Run) {
      t07Run.addEventListener("click", () => {
        const activities = [...INITIAL_ACTIVITIES];
        FitTrackApp.setResultHtml(
          t07Result,
          "success",
          `<div class="result-label">Array (${activities.length} elements)</div>
           <div class="chip-list">${renderChips(activities)}</div>
           <p class="mt-8 text-muted text-mono">[${activities.map((a) => `"${a}"`).join(", ")}]</p>`
        );
      });
    }
    if (t07Reset) {
      t07Reset.addEventListener("click", () => FitTrackApp.resetResult(t07Result));
    }

    // TASK 08
    const t08Run = document.getElementById("t08-run");
    const t08Reset = document.getElementById("t08-reset");
    const t08Result = document.getElementById("t08-result");

    if (t08Run) {
      t08Run.addEventListener("click", () => {
        const activities = [...INITIAL_ACTIVITIES];
        const third = activities[2];
        FitTrackApp.setResult(t08Result, {
          ok: true,
          message: `Third activity (index 2): "${third}"`,
        });
      });
    }
    if (t08Reset) {
      t08Reset.addEventListener("click", () => FitTrackApp.resetResult(t08Result));
    }

    // TASK 09
    const t09Run = document.getElementById("t09-run");
    const t09Reset = document.getElementById("t09-reset");
    const t09Result = document.getElementById("t09-result");

    if (t09Run) {
      t09Run.addEventListener("click", () => {
        const list = [];
        while (true) {
          const value = window.prompt(
            "Enter an activity name.\nLeave empty or press Cancel to finish."
          );
          if (value === null) {
            break;
          }
          if (value.trim() === "") {
            break;
          }
          list.push(value.trim());
        }

        if (list.length === 0) {
          FitTrackApp.setResult(t09Result, {
            ok: false,
            empty: true,
            message: "No activities entered (cancelled or empty input).",
          });
          return;
        }

        const last = list[list.length - 1];
        FitTrackApp.setResultHtml(
          t09Result,
          "success",
          `<div class="result-label">Entered array</div>
           <div class="chip-list">${renderChips(list)}</div>
           <p class="mt-8">Final element: <strong>${FitTrackApp.escapeHtml(last)}</strong></p>`
        );
      });
    }
    if (t09Reset) {
      t09Reset.addEventListener("click", () => FitTrackApp.resetResult(t09Result));
    }

    // TASK 10
    const t10Run = document.getElementById("t10-run");
    const t10Reset = document.getElementById("t10-reset");
    const t10Result = document.getElementById("t10-result");

    if (t10Run) {
      t10Run.addEventListener("click", () => {
        const morning = ["Yoga", "Running", "Stretching"];
        const evening = ["Boxing", "Cycling", "Cool-down"];
        const merged = morning.concat(evening);
        FitTrackApp.setResultHtml(
          t10Result,
          "success",
          `<div class="result-label">Morning</div><div class="chip-list mb-12">${renderChips(morning)}</div>
           <div class="result-label">Evening</div><div class="chip-list mb-12">${renderChips(evening)}</div>
           <div class="result-label">Merged (concat)</div><div class="chip-list">${renderChips(merged)}</div>`
        );
      });
    }
    if (t10Reset) {
      t10Reset.addEventListener("click", () => FitTrackApp.resetResult(t10Result));
    }

    // TASK 11
    const t11Run = document.getElementById("t11-run");
    const t11Reset = document.getElementById("t11-reset");
    const t11Input = document.getElementById("t11-input");
    const t11Result = document.getElementById("t11-result");
    const t11Compare = document.getElementById("t11-compare");

    if (t11Run) {
      t11Run.addEventListener("click", () => {
        const parsed = parseDurationList(t11Input.value);
        if (!parsed.ok) {
          t11Compare.hidden = true;
          FitTrackApp.setResult(t11Result, parsed);
          return;
        }
        const original = parsed.value;
        const updated = original.map((d) => d + 10);
        t11Compare.hidden = false;
        t11Compare.innerHTML = `
          <div class="card" style="padding:14px;">
            <div class="result-label">Original</div>
            <div class="chip-list">${original.map((d) => `<span class="chip muted">${d} min</span>`).join("")}</div>
          </div>
          <div class="card" style="padding:14px;">
            <div class="result-label">+10 minutes (map)</div>
            <div class="chip-list">${updated.map((d) => `<span class="chip">${d} min</span>`).join("")}</div>
          </div>`;
        FitTrackApp.setResult(t11Result, {
          ok: true,
          message: `Updated ${updated.length} durations using map(+10).`,
        });
      });
    }
    if (t11Reset) {
      t11Reset.addEventListener("click", () => {
        t11Input.value = "30, 45, 20, 60";
        t11Compare.hidden = true;
        t11Compare.innerHTML = "";
        FitTrackApp.resetResult(t11Result);
      });
    }

    // TASK 12
    const t12Run = document.getElementById("t12-run");
    const t12Reset = document.getElementById("t12-reset");
    const t12Input = document.getElementById("t12-input");
    const t12Result = document.getElementById("t12-result");

    if (t12Run) {
      t12Run.addEventListener("click", () => {
        const parsed = parseDurationList(t12Input.value);
        if (!parsed.ok) {
          FitTrackApp.setResult(t12Result, parsed);
          return;
        }
        if (parsed.value.length === 0) {
          FitTrackApp.setResult(t12Result, {
            ok: false,
            empty: true,
            message: "Empty workout duration array.",
          });
          return;
        }
        const max = Math.max(...parsed.value);
        const min = Math.min(...parsed.value);
        FitTrackApp.setResult(t12Result, {
          ok: true,
          message: `Array: [${parsed.value.join(", ")}] · Maximum: ${max} min · Minimum: ${min} min`,
        });
      });
    }
    if (t12Reset) {
      t12Reset.addEventListener("click", () => {
        t12Input.value = "25, 40, 15, 90, 55";
        FitTrackApp.resetResult(t12Result);
      });
    }

    // TASK 13
    const t13Run = document.getElementById("t13-run");
    const t13Reset = document.getElementById("t13-reset");
    const t13Name = document.getElementById("t13-name");
    const t13Pos = document.getElementById("t13-pos");
    const t13Result = document.getElementById("t13-result");

    if (t13Run) {
      t13Run.addEventListener("click", () => {
        const name = t13Name.value.trim();
        const pos = Number(t13Pos.value);
        if (!name) {
          FitTrackApp.setResult(t13Result, { ok: false, message: "Enter a workout name." });
          return;
        }
        if (!Number.isInteger(pos) || pos < 1 || pos > schedule13.length + 1) {
          FitTrackApp.setResult(t13Result, {
            ok: false,
            message: `Invalid position. Use 1 to ${schedule13.length + 1}.`,
          });
          return;
        }
        const index = pos - 1;
        schedule13.splice(index, 0, name);
        FitTrackApp.setResultHtml(
          t13Result,
          "success",
          `<div class="result-label">Inserted "${FitTrackApp.escapeHtml(name)}" at position ${pos}</div>
           <div class="chip-list">${renderChips(schedule13)}</div>`
        );
      });
    }
    if (t13Reset) {
      t13Reset.addEventListener("click", () => {
        schedule13 = [...INITIAL_ACTIVITIES];
        t13Name.value = "";
        t13Pos.value = "3";
        FitTrackApp.setResultHtml(
          t13Result,
          "waiting",
          `<div class="result-label">Schedule reset</div>
           <div class="chip-list">${renderChips(schedule13)}</div>`
        );
      });
    }

    // TASK 14
    const t14Run = document.getElementById("t14-run");
    const t14Reset = document.getElementById("t14-reset");
    const t14Pos = document.getElementById("t14-pos");
    const t14Result = document.getElementById("t14-result");

    if (t14Run) {
      t14Run.addEventListener("click", () => {
        const pos = Number(t14Pos.value);
        if (!Number.isInteger(pos) || pos < 1) {
          FitTrackApp.setResult(t14Result, {
            ok: false,
            message: "Enter a valid starting position (1-based integer).",
          });
          return;
        }
        const index = pos - 1;
        if (index < 0 || index >= schedule14.length) {
          FitTrackApp.setResult(t14Result, {
            ok: false,
            message: `Invalid start position. Schedule has ${schedule14.length} items (positions 1–${schedule14.length}).`,
          });
          return;
        }
        if (index + 1 >= schedule14.length) {
          FitTrackApp.setResult(t14Result, {
            ok: false,
            message: `Cannot delete two consecutive items starting at position ${pos}. Not enough remaining activities.`,
          });
          return;
        }
        const removed = schedule14.splice(index, 2);
        FitTrackApp.setResultHtml(
          t14Result,
          "success",
          `<div class="result-label">Removed</div>
           <div class="chip-list mb-12">${renderChips(removed)}</div>
           <div class="result-label">Updated schedule</div>
           <div class="chip-list">${renderChips(schedule14.length ? schedule14 : ["(empty)"])}</div>`
        );
      });
    }
    if (t14Reset) {
      t14Reset.addEventListener("click", () => {
        schedule14 = [...INITIAL_ACTIVITIES];
        t14Pos.value = "2";
        FitTrackApp.setResultHtml(
          t14Result,
          "waiting",
          `<div class="result-label">Schedule reset</div>
           <div class="chip-list">${renderChips(schedule14)}</div>`
        );
      });
    }
  }

  return { init, INITIAL_ACTIVITIES };
})();

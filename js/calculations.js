const FitTrackCalculations = (function () {
  "use strict";

  const STEP_TARGET = 10000;

  // TASK 15
  function add(a, b) {
    return a + b;
  }
  function subtract(a, b) {
    return a - b;
  }
  function multiply(a, b) {
    return a * b;
  }
  function divide(a, b) {
    if (b === 0) {
      throw new Error("Division by zero is not allowed.");
    }
    return a / b;
  }

  function parseNumber(raw) {
    if (raw === null || raw === undefined || String(raw).trim() === "") {
      return NaN;
    }
    return Number(String(raw).trim());
  }

  // TASK 16
  function totalDuration(minutes) {
    return minutes.reduce((sum, n) => sum + n, 0);
  }

  // TASK 17
  function convertMinutes(totalMinutes) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return { hours, minutes };
  }

  // TASK 18
  function checkStepTarget(current, target = STEP_TARGET) {
    const remaining = Math.max(target - current, 0);
    const percent = target === 0 ? 0 : Math.min((current / target) * 100, 100);
    return {
      current,
      target,
      remaining,
      percent,
      achieved: current >= target,
    };
  }

  // TASK 19
  function weeklyAverage(days) {
    const total = days.reduce((sum, n) => sum + n, 0);
    return { total, average: total / days.length };
  }

  function parseDurationList(raw) {
    if (typeof raw !== "string" || raw.trim() === "") {
      return { ok: false, message: "Please enter comma-separated durations." };
    }
    const nums = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map(Number);
    if (nums.length === 0 || nums.some((n) => !Number.isFinite(n))) {
      return { ok: false, message: "All values must be valid numbers." };
    }
    return { ok: true, value: nums };
  }

  function renderWeekChart(container, labels, values) {
    const max = Math.max(...values, 1);
    container.innerHTML = labels
      .map((label, i) => {
        const height = Math.max(4, Math.round((values[i] / max) * 100));
        return `<div class="chart-bar-col">
          <span class="chart-bar-value">${values[i]}</span>
          <div class="chart-bar" style="height:${height}%"></div>
          <span class="chart-bar-label">${label}</span>
        </div>`;
      })
      .join("");
  }

  function init() {
    // TASK 15
    const t15A = document.getElementById("t15-a");
    const t15B = document.getElementById("t15-b");
    const t15Result = document.getElementById("t15-result");
    const t15Ops = document.getElementById("t15-ops");
    const t15Reset = document.getElementById("t15-reset");

    if (t15Ops) {
      t15Ops.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-op]");
        if (!btn) return;
        const op = btn.getAttribute("data-op");
        const a = parseNumber(t15A.value);
        const b = parseNumber(t15B.value);

        if (!Number.isFinite(a) || !Number.isFinite(b)) {
          FitTrackApp.setResult(t15Result, {
            ok: false,
            message: "Both values must be valid numbers.",
          });
          return;
        }

        const ops = { add, sub: subtract, mul: multiply, div: divide };
        const symbols = { add: "+", sub: "−", mul: "×", div: "÷" };
        try {
          const result = ops[op](a, b);
          FitTrackApp.setResult(t15Result, {
            ok: true,
            message: `${a} ${symbols[op]} ${b} = ${result}`,
          });
        } catch (err) {
          FitTrackApp.setResult(t15Result, {
            ok: false,
            message: err.message,
          });
        }
      });
    }
    if (t15Reset) {
      t15Reset.addEventListener("click", () => {
        t15A.value = "";
        t15B.value = "";
        FitTrackApp.resetResult(t15Result);
      });
    }

    // TASK 16
    const t16Run = document.getElementById("t16-run");
    const t16Reset = document.getElementById("t16-reset");
    const t16Input = document.getElementById("t16-input");
    const t16Result = document.getElementById("t16-result");

    if (t16Run) {
      t16Run.addEventListener("click", () => {
        const parsed = parseDurationList(t16Input.value);
        if (!parsed.ok) {
          FitTrackApp.setResult(t16Result, parsed);
          return;
        }
        const total = totalDuration(parsed.value);
        FitTrackApp.setResult(t16Result, {
          ok: true,
          message: `Durations [${parsed.value.join(", ")}] → Total: ${total} minutes (reduce)`,
        });
      });
    }
    if (t16Reset) {
      t16Reset.addEventListener("click", () => {
        t16Input.value = "30, 45, 20, 15";
        FitTrackApp.resetResult(t16Result);
      });
    }

    // TASK 17
    const t17Run = document.getElementById("t17-run");
    const t17Reset = document.getElementById("t17-reset");
    const t17Input = document.getElementById("t17-input");
    const t17Result = document.getElementById("t17-result");

    if (t17Run) {
      t17Run.addEventListener("click", () => {
        const n = Number(t17Input.value);
        if (!Number.isFinite(n) || n < 0) {
          FitTrackApp.setResult(t17Result, {
            ok: false,
            message: "Enter a non-negative finite number of minutes.",
          });
          return;
        }
        const whole = Math.floor(n);
        const { hours, minutes } = convertMinutes(whole);
        FitTrackApp.setResult(t17Result, {
          ok: true,
          message: `${whole} minutes → ${hours} hour${hours === 1 ? "" : "s"} ${minutes} minute${minutes === 1 ? "" : "s"}`,
        });
      });
    }
    if (t17Reset) {
      t17Reset.addEventListener("click", () => {
        t17Input.value = "135";
        FitTrackApp.resetResult(t17Result);
      });
    }

    // TASK 18
    const t18Run = document.getElementById("t18-run");
    const t18Reset = document.getElementById("t18-reset");
    const t18Steps = document.getElementById("t18-steps");
    const t18Result = document.getElementById("t18-result");
    const t18BarWrap = document.getElementById("t18-bar-wrap");
    const t18Bar = document.getElementById("t18-bar");

    if (t18Run) {
      t18Run.addEventListener("click", () => {
        const current = Number(t18Steps.value);
        if (!Number.isFinite(current) || current < 0) {
          t18BarWrap.hidden = true;
          FitTrackApp.setResult(t18Result, {
            ok: false,
            message: "Enter a valid non-negative step count.",
          });
          return;
        }
        const info = checkStepTarget(current);
        t18BarWrap.hidden = false;
        t18Bar.style.width = `${info.percent}%`;
        const status = info.achieved
          ? '<span class="status-pill ok">Goal achieved</span>'
          : '<span class="status-pill no">Goal not achieved</span>';
        FitTrackApp.setResultHtml(
          t18Result,
          "success",
          `<div class="result-label">Daily step target</div>
           <p>Current: <strong>${info.current.toLocaleString()}</strong></p>
           <p>Target: <strong>${info.target.toLocaleString()}</strong></p>
           <p>Remaining: <strong>${info.remaining.toLocaleString()}</strong></p>
           <p>Completion: <strong>${info.percent.toFixed(1)}%</strong></p>
           <p class="mt-8">${status}</p>`
        );
      });
    }
    if (t18Reset) {
      t18Reset.addEventListener("click", () => {
        t18Steps.value = "7500";
        t18BarWrap.hidden = true;
        t18Bar.style.width = "0%";
        FitTrackApp.resetResult(t18Result);
      });
    }

    // TASK 19
    const dayIds = [
      "t19-mon",
      "t19-tue",
      "t19-wed",
      "t19-thu",
      "t19-fri",
      "t19-sat",
      "t19-sun",
    ];
    const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const defaults = [8000, 9500, 7200, 11000, 6800, 12000, 5000];
    const t19Run = document.getElementById("t19-run");
    const t19Reset = document.getElementById("t19-reset");
    const t19Result = document.getElementById("t19-result");
    const t19Chart = document.getElementById("t19-chart");

    if (t19Run) {
      t19Run.addEventListener("click", () => {
        const days = dayIds.map((id) => Number(document.getElementById(id).value));
        if (days.some((n) => !Number.isFinite(n) || n < 0)) {
          t19Chart.hidden = true;
          FitTrackApp.setResult(t19Result, {
            ok: false,
            message: "All seven day fields must be non-negative numbers.",
          });
          return;
        }
        const { total, average } = weeklyAverage(days);
        t19Chart.hidden = false;
        renderWeekChart(t19Chart, dayLabels, days);
        FitTrackApp.setResult(t19Result, {
          ok: true,
          message: `Total steps: ${total.toLocaleString()} · Daily average: ${average.toFixed(1)}`,
        });
      });
    }
    if (t19Reset) {
      t19Reset.addEventListener("click", () => {
        dayIds.forEach((id, i) => {
          document.getElementById(id).value = String(defaults[i]);
        });
        t19Chart.hidden = true;
        t19Chart.innerHTML = "";
        FitTrackApp.resetResult(t19Result);
      });
    }
  }

  return {
    init,
    add,
    subtract,
    multiply,
    divide,
    totalDuration,
    convertMinutes,
    checkStepTarget,
    weeklyAverage,
    STEP_TARGET,
  };
})();

const FitTrackApp = (function () {
  "use strict";

  const TASK_DIRECTORY = [
    { num: "01", title: "Reverse Activity Name", category: "strings", section: "strings", concept: "split, reverse, join", requirement: "Accept a workout activity name and display it in reverse order." },
    { num: "02", title: "Extract Characters", category: "strings", section: "strings", concept: "charAt / indexing", requirement: "Extract the second, fourth, and sixth characters from an activity name." },
    { num: "03", title: "Longest Word", category: "strings", section: "strings", concept: "split, reduce, regex", requirement: "Find the longest word in a fitness motivation sentence." },
    { num: "04", title: "Toggle Letter Case", category: "strings", section: "strings", concept: "toUpperCase / toLowerCase", requirement: "Toggle all letters between uppercase and lowercase." },
    { num: "05", title: "Search Exercise", category: "strings", section: "strings", concept: "indexOf (case-insensitive)", requirement: "Search for an exercise name and display its index location." },
    { num: "06", title: "Text Statistics", category: "strings", section: "strings", concept: "length, split, regex match", requirement: "Count words, characters, and special symbols." },
    { num: "07", title: "Workout Activities Array", category: "arrays", section: "arrays", concept: "array literal", requirement: "Create and display an array of five workout activities." },
    { num: "08", title: "Third Activity", category: "arrays", section: "arrays", concept: "array indexing", requirement: "Display the activity at the third position." },
    { num: "09", title: "Popup Activity Input", category: "arrays", section: "arrays", concept: "prompt(), push", requirement: "Enter activities via prompt() and show the array plus final element." },
    { num: "10", title: "Merge Activity Arrays", category: "arrays", section: "arrays", concept: "concat / spread", requirement: "Merge morning and evening activity arrays." },
    { num: "11", title: "Increase Workout Duration", category: "arrays", section: "arrays", concept: "map()", requirement: "Increase every duration by 10 minutes using map()." },
    { num: "12", title: "Maximum and Minimum Duration", category: "arrays", section: "arrays", concept: "Math.max/min + spread", requirement: "Find max and min duration from an array." },
    { num: "13", title: "Insert Workout", category: "arrays", section: "arrays", concept: "splice()", requirement: "Insert a workout into the schedule with splice()." },
    { num: "14", title: "Delete Consecutive Activities", category: "arrays", section: "arrays", concept: "splice()", requirement: "Delete two consecutive activities with splice()." },
    { num: "15", title: "Fitness Calculator", category: "functions", section: "functions", concept: "dedicated functions", requirement: "Calculator with add, subtract, multiply, divide." },
    { num: "16", title: "Total Exercise Duration", category: "functions", section: "functions", concept: "reduce()", requirement: "Sum multiple durations with reduce()." },
    { num: "17", title: "Duration Converter", category: "functions", section: "functions", concept: "Math.floor, %", requirement: "Convert minutes into hours and minutes." },
    { num: "18", title: "Daily Step Target", category: "functions", section: "functions", concept: "percentage math", requirement: "Check 10,000-step daily target with progress UI." },
    { num: "19", title: "Weekly Average Steps", category: "functions", section: "functions", concept: "reduce / average", requirement: "Average steps over seven day inputs with chart." },
    { num: "20", title: "Six-Digit User ID", category: "validation", section: "validation", concept: "regex /^\\d{6}$/, prompt", requirement: "Validate six-digit user ID via prompt()." },
    { num: "21", title: "Popup Arithmetic or Concatenation", category: "validation", section: "validation", concept: "type checks, prompt", requirement: "Arithmetic for numbers or concatenate strings." },
    { num: "22", title: "Workout Duration Validation", category: "validation", section: "validation", concept: "Number.isFinite", requirement: "Validate duration is numeric, finite, > 0." },
    { num: "23", title: "Age Validation", category: "validation", section: "validation", concept: "range & integer checks", requirement: "Validate age between 16 and 100 inclusive." },
    { num: "24", title: "Workout Registration Form", category: "forms", section: "workouts", concept: "HTML form controls", requirement: "Registration form with name, exercise, duration, steps, date." },
    { num: "25", title: "Display Submitted Workout", category: "forms", section: "workouts", concept: "localStorage, DOM", requirement: "Show summary, history table, persist with localStorage." },
    { num: "26", title: "Form Validation", category: "forms", section: "workouts", concept: "preventDefault, inline errors", requirement: "Block invalid submissions with field-level feedback." },
    { num: "27", title: "Fitness Profile Object", category: "objects", section: "objects", concept: "object literals", requirement: "Editable fitness profile object with demo data." },
    { num: "28", title: "Workout Objects Array", category: "objects", section: "objects", concept: "for...of", requirement: "Array of three workout objects rendered via for...of." },
    { num: "29", title: "Workout Stopwatch", category: "objects", section: "stopwatch", concept: "setInterval, timestamps", requirement: "Start, Pause, Stop, Reset stopwatch in HH:MM:SS." },
    { num: "30", title: "Keyboard Event & Live Search", category: "objects", section: "objects", concept: "keyup, input", requirement: "Live search with keyup and paste-safe input event." },
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function setResult(panel, result) {
    if (!panel) return;
    let state = "waiting";
    if (result.cancelled) state = "empty";
    else if (result.empty) state = "empty";
    else if (result.ok) state = "success";
    else state = "error";
    panel.dataset.state = state;
    panel.innerHTML = `<div class="result-label">Result</div>${escapeHtml(result.message || "")}`;
  }

  function setResultHtml(panel, state, html) {
    if (!panel) return;
    panel.dataset.state = state;
    panel.innerHTML = html;
  }

  function resetResult(panel) {
    if (!panel) return;
    panel.dataset.state = "waiting";
    panel.innerHTML = `<div class="result-label">Result</div>Waiting for input`;
  }

  function toast(message, type) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = `toast ${type || "info"}`;
    el.setAttribute("role", "status");
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 200ms";
      setTimeout(() => el.remove(), 220);
    }, 3200);
  }

  let confirmCallback = null;

  function confirmDialog(title, message, onConfirm) {
    const modal = document.getElementById("confirmModal");
    document.getElementById("confirmTitle").textContent = title;
    document.getElementById("confirmMessage").textContent = message;
    confirmCallback = onConfirm;
    modal.hidden = false;
    modal.classList.add("open");
    document.getElementById("confirmOk").focus();
  }

  function closeConfirm() {
    const modal = document.getElementById("confirmModal");
    modal.classList.remove("open");
    modal.hidden = true;
    confirmCallback = null;
  }

  function navigateTo(sectionId, taskId) {
    const sections = document.querySelectorAll(".page-section");
    sections.forEach((s) => s.classList.remove("active"));
    const target = document.getElementById(sectionId);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.section === sectionId);
    });

    closeSidebar();

    if (taskId) {
      const taskEl = document.getElementById(taskId);
      if (taskEl) {
        setTimeout(() => taskEl.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    try {
      history.replaceState(null, "", `#${sectionId}`);
    } catch (err) {
      /* ignore */
    }
  }

  function openSidebar() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebarOverlay").classList.add("visible");
  }

  function closeSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarOverlay").classList.remove("visible");
  }

  function updateDate() {
    const el = document.getElementById("currentDate");
    if (!el) return;
    const now = new Date();
    el.textContent = now.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("fittrack_theme", theme);
    } catch (err) {
      /* ignore */
    }
    const icon = document.getElementById("themeIcon");
    if (icon) {
      if (theme === "light") {
        icon.innerHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`;
      } else {
        icon.innerHTML = `<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>`;
      }
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  }

  function updateDashboard() {
    const workouts = FitTrackWorkouts.getWorkouts();
    const total = workouts.length;
    const duration = FitTrackWorkouts.getTotalDuration();
    const steps = FitTrackWorkouts.getTodaySteps();
    const percent = Math.min((steps / 10000) * 100, 100);

    const elTotal = document.getElementById("statTotalWorkouts");
    const elDur = document.getElementById("statTotalDuration");
    const elSteps = document.getElementById("statDailySteps");
    const elGoal = document.getElementById("statGoalPercent");

    if (elTotal) elTotal.textContent = String(total);
    if (elDur) elDur.textContent = `${duration} min`;
    if (elSteps) elSteps.textContent = steps.toLocaleString();
    if (elGoal) elGoal.textContent = `${percent.toFixed(0)}%`;
    const circumference = 2 * Math.PI * 52;
    const offset = circumference - (percent / 100) * circumference;
    const ring = document.getElementById("dashRingFg");
    if (ring) {
      ring.setAttribute("stroke-dasharray", String(circumference));
      ring.setAttribute("stroke-dashoffset", String(offset));
    }
    const ringPct = document.getElementById("dashRingPercent");
    const ringCap = document.getElementById("dashRingCaption");
    if (ringPct) ringPct.textContent = `${percent.toFixed(0)}%`;
    if (ringCap) ringCap.textContent = `${steps.toLocaleString()} / 10,000 steps`;
    const week = FitTrackWorkouts.getWeeklySteps();
    const chart = document.getElementById("weeklyChart");
    if (chart) {
      const max = Math.max(...week.map((d) => d.steps), 1);
      chart.innerHTML = week
        .map((d) => {
          const h = Math.max(4, Math.round((d.steps / max) * 100));
          return `<div class="chart-bar-col">
            <span class="chart-bar-value">${d.steps || ""}</span>
            <div class="chart-bar" style="height:${h}%" title="${escapeHtml(d.iso)}: ${d.steps}"></div>
            <span class="chart-bar-label">${escapeHtml(d.label)}</span>
          </div>`;
        })
        .join("");
    }
    const list = document.getElementById("dashTaskList");
    if (list) {
      list.innerHTML = TASK_DIRECTORY.slice(0, 10)
        .map(
          (t) => `<button type="button" class="completion-item" data-goto-task="${t.num}" data-goto-section="${t.section}">
            <span class="completion-dot"></span> Task ${t.num}: ${escapeHtml(t.title)}
          </button>`
        )
        .join("");
    }

    FitTrackWorkouts.refreshAllTables();
  }

  function buildTaskDirectory() {
    const container = document.getElementById("taskDirectory");
    if (!container) return;

    function render(filterCat, query) {
      const q = (query || "").trim().toLowerCase();
      const items = TASK_DIRECTORY.filter((t) => {
        const catOk = filterCat === "all" || t.category === filterCat;
        const qOk =
          !q ||
          t.title.toLowerCase().includes(q) ||
          t.requirement.toLowerCase().includes(q) ||
          t.num.includes(q) ||
          t.concept.toLowerCase().includes(q);
        return catOk && qOk;
      });

      document.getElementById("dirTotalCount").textContent = String(TASK_DIRECTORY.length);

      if (items.length === 0) {
        container.innerHTML = `<div class="empty-state"><p>No tasks match your filter.</p></div>`;
        return;
      }

      container.innerHTML = items
        .map(
          (t) => `<article class="task-dir-item" data-cat="${t.category}">
            <div class="dir-num">T${t.num}</div>
            <div>
              <div class="dir-title">${escapeHtml(t.title)}</div>
              <div class="dir-meta">${escapeHtml(t.category)} · ${escapeHtml(t.requirement)}</div>
              <div class="dir-methods">${escapeHtml(t.concept)}</div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-goto-section="${t.section}" data-goto-task="${t.num}">Open</button>
          </article>`
        )
        .join("");
    }

    let activeCat = "all";
    render(activeCat, "");

    const search = document.getElementById("dirSearch");
    if (search) {
      search.addEventListener("input", () => render(activeCat, search.value));
    }

    document.getElementById("dirFilters")?.addEventListener("click", (e) => {
      const chip = e.target.closest(".filter-chip");
      if (!chip) return;
      document.querySelectorAll("#dirFilters .filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeCat = chip.dataset.cat;
      render(activeCat, search ? search.value : "");
    });
  }

  function bindNavigation() {
    document.getElementById("sidebarNav")?.addEventListener("click", (e) => {
      const link = e.target.closest(".nav-link");
      if (!link) return;
      e.preventDefault();
      navigateTo(link.dataset.section);
    });

    document.body.addEventListener("click", (e) => {
      const goto = e.target.closest("[data-goto]");
      if (goto) {
        navigateTo(goto.getAttribute("data-goto"));
        return;
      }
      const taskBtn = e.target.closest("[data-goto-task]");
      if (taskBtn) {
        const section = taskBtn.getAttribute("data-goto-section");
        const num = taskBtn.getAttribute("data-goto-task");
        navigateTo(section, `task-${num}`);
      }
    });

    document.getElementById("menuToggle")?.addEventListener("click", openSidebar);
    document.getElementById("sidebarOverlay")?.addEventListener("click", closeSidebar);
    document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);

    document.getElementById("confirmCancel")?.addEventListener("click", closeConfirm);
    document.getElementById("confirmOk")?.addEventListener("click", () => {
      const cb = confirmCallback;
      closeConfirm();
      if (typeof cb === "function") cb();
    });

    document.getElementById("resetDemoBtn")?.addEventListener("click", () => {
      confirmDialog(
        "Reset demonstration data",
        "This will delete all saved workouts from localStorage. Continue?",
        () => {
          FitTrackWorkouts.resetAllWorkouts();
          updateDashboard();
          toast("Workout data cleared.", "info");
        }
      );
    });

    const backBtn = document.getElementById("backToTop");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 400) backBtn.classList.add("visible");
      else backBtn.classList.remove("visible");
    });
    backBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    document.addEventListener("keydown", (e) => {
      const modal = document.getElementById("confirmModal");
      if (modal.classList.contains("open") && e.key === "Escape") {
        closeConfirm();
      }
    });
    const hash = (location.hash || "").replace("#", "");
    if (hash && document.getElementById(hash)) {
      navigateTo(hash);
    }
  }

  function init() {
    updateDate();

    let theme = "dark";
    try {
      theme = localStorage.getItem("fittrack_theme") || "dark";
    } catch (err) {
      theme = "dark";
    }
    applyTheme(theme);

    bindNavigation();
    buildTaskDirectory();

    FitTrackStrings.init();
    FitTrackArrays.init();
    FitTrackCalculations.init();
    FitTrackValidation.init();
    FitTrackWorkouts.init();
    FitTrackObjects.init();
    FitTrackStopwatch.init();
    FitTrackEvents.init();

    updateDashboard();
  }

  document.addEventListener("DOMContentLoaded", init);

  return {
    escapeHtml,
    todayISO,
    setResult,
    setResultHtml,
    resetResult,
    toast,
    confirmDialog,
    navigateTo,
    updateDashboard,
    TASK_DIRECTORY,
  };
})();

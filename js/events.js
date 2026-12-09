const FitTrackEvents = (function () {
  "use strict";

  const SAMPLE_CATALOG = [
    "Running",
    "Walking",
    "Boxing",
    "Cycling",
    "Swimming",
    "Weightlifting",
    "Yoga",
    "HIIT",
    "Pilates",
    "Stretching",
  ];

  let lastPressedKey = "—";

  function getSearchPool() {
    const fromHistory = FitTrackWorkouts.getWorkouts().map((w) => w.exerciseType);
    const pool = [...new Set([...SAMPLE_CATALOG, ...fromHistory])];
    return pool;
  }

  function updateLiveSearch(text) {
    const textEl = document.getElementById("t30-text");
    const countEl = document.getElementById("t30-count");
    const keyEl = document.getElementById("t30-key");
    const resultsEl = document.getElementById("t30-results");
    const resultPanel = document.getElementById("t30-result");

    if (textEl) textEl.textContent = text.length ? text : "—";
    if (countEl) countEl.textContent = String(text.length);
    if (keyEl) keyEl.textContent = lastPressedKey;

    const q = text.trim().toLowerCase();
    const pool = getSearchPool();
    const filtered = q
      ? pool.filter((item) => item.toLowerCase().includes(q))
      : pool;

    if (resultsEl) {
      if (filtered.length === 0) {
        resultsEl.innerHTML = `<span class="chip muted">No matching workouts</span>`;
      } else {
        resultsEl.innerHTML = filtered
          .map((item) => `<span class="chip">${FitTrackApp.escapeHtml(item)}</span>`)
          .join("");
      }
    }

    if (!resultPanel) return;
    if (!q) {
      FitTrackApp.setResult(resultPanel, {
        ok: true,
        message: "Showing full catalog. Type to filter in real time.",
      });
      return;
    }
    if (filtered.length === 0) {
      FitTrackApp.setResult(resultPanel, {
        ok: false,
        empty: true,
        message: `No results for "${text}".`,
      });
      return;
    }
    FitTrackApp.setResult(resultPanel, {
      ok: true,
      message: `${filtered.length} result(s) for "${text}". Last key: ${lastPressedKey}`,
    });
  }

  function syncGlobalSearch(text) {
    FitTrackWorkouts.refreshAllTables();
    const tbody = document.getElementById("historyBody");
    if (!tbody) return;
    if (document.getElementById("historySearch")?.value) return;

    const workouts = FitTrackWorkouts.getWorkouts();
    const q = text.trim().toLowerCase();
    const list = q
      ? workouts.filter(
          (w) =>
            w.userName.toLowerCase().includes(q) ||
            w.exerciseType.toLowerCase().includes(q)
        )
      : workouts;

    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><p>No workouts match your search.</p></div></td></tr>`;
      return;
    }

    tbody.innerHTML = list
      .map(
        (w) => `<tr>
          <td>${FitTrackApp.escapeHtml(w.userName)}</td>
          <td>${FitTrackApp.escapeHtml(w.exerciseType)}</td>
          <td>${w.duration} min</td>
          <td>${Number(w.steps).toLocaleString()}</td>
          <td>${FitTrackApp.escapeHtml(w.exerciseDate)}</td>
          <td><button type="button" class="btn btn-danger btn-sm" data-delete-id="${FitTrackApp.escapeHtml(w.id)}">Delete</button></td>
        </tr>`
      )
      .join("");
  }

  function init() {
    const t30 = document.getElementById("t30-search");
    if (t30) {
      // TASK 30
      t30.addEventListener("keyup", (event) => {
        lastPressedKey = event.key || "—";
        updateLiveSearch(t30.value);
      });

      t30.addEventListener("input", () => {
        updateLiveSearch(t30.value);
      });

      updateLiveSearch("");
    }

    const globalSearch = document.getElementById("globalSearch");
    if (globalSearch) {
      globalSearch.addEventListener("keyup", (event) => {
        lastPressedKey = event.key || "—";
        syncGlobalSearch(globalSearch.value);
      });
      globalSearch.addEventListener("input", () => {
        syncGlobalSearch(globalSearch.value);
      });
    }
  }

  return { init, updateLiveSearch, SAMPLE_CATALOG };
})();

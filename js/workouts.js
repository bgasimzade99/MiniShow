const FitTrackWorkouts = (function () {
  "use strict";

  const STORAGE_KEY = "fittrack_workouts_v1";

  function safeParse(json) {
    try {
      const data = JSON.parse(json);
      if (!Array.isArray(data)) return [];
      return data.filter(
        (w) =>
          w &&
          typeof w === "object" &&
          typeof w.id === "string" &&
          typeof w.userName === "string"
      );
    } catch (err) {
      return [];
    }
  }

  function loadWorkouts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      return safeParse(raw);
    } catch (err) {
      return [];
    }
  }

  function saveWorkouts(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      return true;
    } catch (err) {
      FitTrackApp.toast("Could not save to localStorage.", "error");
      return false;
    }
  }

  function getWorkouts() {
    return loadWorkouts();
  }

  function createId() {
    return `w_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function clearFieldError(input, errorEl) {
    input.classList.remove("is-invalid");
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.classList.remove("visible");
    }
  }

  function showFieldError(input, errorEl, message) {
    input.classList.add("is-invalid");
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add("visible");
    }
  }

  // TASK 26
  function validateWorkoutForm() {
    const nameInput = document.getElementById("wf-name");
    const exerciseInput = document.getElementById("wf-exercise");
    const durationInput = document.getElementById("wf-duration");
    const stepsInput = document.getElementById("wf-steps");
    const dateInput = document.getElementById("wf-date");

    const nameError = document.getElementById("wf-name-error");
    const exerciseError = document.getElementById("wf-exercise-error");
    const durationError = document.getElementById("wf-duration-error");
    const stepsError = document.getElementById("wf-steps-error");
    const dateError = document.getElementById("wf-date-error");

    let valid = true;

    clearFieldError(nameInput, nameError);
    clearFieldError(exerciseInput, exerciseError);
    clearFieldError(durationInput, durationError);
    clearFieldError(stepsInput, stepsError);
    clearFieldError(dateInput, dateError);

    if (!nameInput.value.trim()) {
      showFieldError(nameInput, nameError, "User name is required.");
      valid = false;
    }

    if (!exerciseInput.value) {
      showFieldError(exerciseInput, exerciseError, "Please select an exercise type.");
      valid = false;
    }

    const duration = Number(durationInput.value);
    if (
      durationInput.value.trim() === "" ||
      !Number.isFinite(duration) ||
      duration <= 0
    ) {
      showFieldError(
        durationInput,
        durationError,
        "Duration must be a positive finite number."
      );
      valid = false;
    }

    const stepsRaw = stepsInput.value.trim();
    const steps = Number(stepsRaw);
    if (
      stepsRaw === "" ||
      !Number.isFinite(steps) ||
      steps < 0 ||
      !Number.isInteger(steps)
    ) {
      showFieldError(
        stepsInput,
        stepsError,
        "Steps must be a non-negative integer."
      );
      valid = false;
    }

    if (!dateInput.value) {
      showFieldError(dateInput, dateError, "Please choose a valid exercise date.");
      valid = false;
    } else {
      const parsed = new Date(dateInput.value + "T00:00:00");
      if (Number.isNaN(parsed.getTime())) {
        showFieldError(dateInput, dateError, "Exercise date is not valid.");
        valid = false;
      }
    }

    return valid;
  }

  function buildWorkoutFromForm() {
    return {
      id: createId(),
      userName: document.getElementById("wf-name").value.trim(),
      exerciseType: document.getElementById("wf-exercise").value,
      duration: Number(document.getElementById("wf-duration").value),
      steps: Number(document.getElementById("wf-steps").value),
      exerciseDate: document.getElementById("wf-date").value,
      createdAt: new Date().toISOString(),
    };
  }

  function addWorkout(workout) {
    const list = loadWorkouts();
    list.unshift(workout);
    saveWorkouts(list);
    return list;
  }

  function deleteWorkout(id) {
    const list = loadWorkouts().filter((w) => w.id !== id);
    saveWorkouts(list);
    return list;
  }

  function resetAllWorkouts() {
    saveWorkouts([]);
  }

  // TASK 25
  function showSummary(workout) {
    const card = document.getElementById("workoutSummaryCard");
    const summary = document.getElementById("workoutSummary");
    if (!card || !summary) return;
    card.hidden = false;
    summary.innerHTML = `
      <dt>User name</dt><dd>${FitTrackApp.escapeHtml(workout.userName)}</dd>
      <dt>Exercise</dt><dd>${FitTrackApp.escapeHtml(workout.exerciseType)}</dd>
      <dt>Duration</dt><dd>${workout.duration} minutes</dd>
      <dt>Steps</dt><dd>${workout.steps.toLocaleString()}</dd>
      <dt>Date</dt><dd>${FitTrackApp.escapeHtml(workout.exerciseDate)}</dd>`;
  }

  function renderHistoryTable(tbodyId, filterText) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    let list = loadWorkouts();
    const q = (filterText || "").trim().toLowerCase();
    if (q) {
      list = list.filter(
        (w) =>
          w.userName.toLowerCase().includes(q) ||
          w.exerciseType.toLowerCase().includes(q)
      );
    }

    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><p>No workouts found.</p></div></td></tr>`;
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

  function refreshAllTables() {
    const filter = document.getElementById("historySearch");
    renderHistoryTable("historyBody", filter ? filter.value : "");
    renderHistoryTable("recentWorkoutsBody", "");
    const recentBody = document.getElementById("recentWorkoutsBody");
    if (recentBody) {
      const list = loadWorkouts().slice(0, 5);
      if (list.length === 0) {
        recentBody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><p>No workouts yet. Register your first session.</p></div></td></tr>`;
      } else {
        recentBody.innerHTML = list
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
    }
  }

  function getTodaySteps() {
    const today = FitTrackApp.todayISO();
    return loadWorkouts()
      .filter((w) => w.exerciseDate === today)
      .reduce((sum, w) => sum + Number(w.steps || 0), 0);
  }

  function getTotalDuration() {
    return loadWorkouts().reduce((sum, w) => sum + Number(w.duration || 0), 0);
  }

  function getWeeklySteps() {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - i);
      const iso = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString("en-GB", { weekday: "short" });
      const steps = loadWorkouts()
        .filter((w) => w.exerciseDate === iso)
        .reduce((sum, w) => sum + Number(w.steps || 0), 0);
      days.push({ label, iso, steps });
    }
    return days;
  }

  function bindLiveValidation() {
    const fields = [
      ["wf-name", "wf-name-error"],
      ["wf-exercise", "wf-exercise-error"],
      ["wf-duration", "wf-duration-error"],
      ["wf-steps", "wf-steps-error"],
      ["wf-date", "wf-date-error"],
    ];
    fields.forEach(([inputId, errorId]) => {
      const input = document.getElementById(inputId);
      const errorEl = document.getElementById(errorId);
      if (!input) return;
      input.addEventListener("input", () => {
        if (input.classList.contains("is-invalid")) {
          clearFieldError(input, errorEl);
        }
      });
      input.addEventListener("change", () => {
        if (input.classList.contains("is-invalid")) {
          clearFieldError(input, errorEl);
        }
      });
    });
  }

  function init() {
    const form = document.getElementById("workoutForm");
    const dateInput = document.getElementById("wf-date");
    if (dateInput && !dateInput.value) {
      dateInput.value = FitTrackApp.todayISO();
    }

    if (form) {
      form.addEventListener("submit", (event) => {
        // TASK 26
        event.preventDefault();
        if (!validateWorkoutForm()) {
          FitTrackApp.toast("Please fix the highlighted form errors.", "error");
          return;
        }
        const workout = buildWorkoutFromForm();
        addWorkout(workout);
        showSummary(workout);
        refreshAllTables();
        FitTrackApp.updateDashboard();
        FitTrackApp.toast("Workout registered and saved.", "success");
      });

      form.addEventListener("reset", () => {
        const ids = [
          ["wf-name", "wf-name-error"],
          ["wf-exercise", "wf-exercise-error"],
          ["wf-duration", "wf-duration-error"],
          ["wf-steps", "wf-steps-error"],
          ["wf-date", "wf-date-error"],
        ];
        setTimeout(() => {
          ids.forEach(([inputId, errorId]) => {
            clearFieldError(
              document.getElementById(inputId),
              document.getElementById(errorId)
            );
          });
          if (dateInput) dateInput.value = FitTrackApp.todayISO();
        }, 0);
      });
    }

    bindLiveValidation();

    const historySearch = document.getElementById("historySearch");
    if (historySearch) {
      historySearch.addEventListener("input", () => {
        renderHistoryTable("historyBody", historySearch.value);
      });
    }

    document.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-delete-id]");
      if (!btn) return;
      const id = btn.getAttribute("data-delete-id");
      FitTrackApp.confirmDialog(
        "Delete workout",
        "Delete this workout record permanently?",
        () => {
          deleteWorkout(id);
          refreshAllTables();
          FitTrackApp.updateDashboard();
          FitTrackApp.toast("Workout deleted.", "info");
        }
      );
    });
    const quickBtn = document.getElementById("quickRegisterBtn");
    if (quickBtn) {
      quickBtn.addEventListener("click", () => {
        const exercise = document.getElementById("quickExercise").value;
        const duration = Number(document.getElementById("quickDuration").value);
        const steps = Number(document.getElementById("quickSteps").value);
        if (!Number.isFinite(duration) || duration <= 0) {
          FitTrackApp.toast("Enter a positive duration.", "error");
          return;
        }
        if (!Number.isFinite(steps) || steps < 0 || !Number.isInteger(steps)) {
          FitTrackApp.toast("Enter a non-negative integer for steps.", "error");
          return;
        }
        const workout = {
          id: createId(),
          userName: "Babak Gasimzade",
          exerciseType: exercise,
          duration,
          steps,
          exerciseDate: FitTrackApp.todayISO(),
          createdAt: new Date().toISOString(),
        };
        addWorkout(workout);
        refreshAllTables();
        FitTrackApp.updateDashboard();
        FitTrackApp.toast("Quick workout added.", "success");
        document.getElementById("quickDuration").value = "";
        document.getElementById("quickSteps").value = "";
      });
    }
    const transferBtn = document.getElementById("transferStopwatchBtn");
    if (transferBtn) {
      transferBtn.addEventListener("click", () => {
        const minutes = FitTrackStopwatch.getDurationMinutes();
        if (minutes <= 0) {
          FitTrackApp.toast("Stopwatch has no recorded duration yet.", "error");
          return;
        }
        document.getElementById("wf-duration").value = String(minutes);
        FitTrackApp.toast(`Transferred ${minutes} minutes from stopwatch.`, "success");
      });
    }

    refreshAllTables();
  }

  return {
    init,
    getWorkouts,
    addWorkout,
    deleteWorkout,
    resetAllWorkouts,
    refreshAllTables,
    getTodaySteps,
    getTotalDuration,
    getWeeklySteps,
    validateWorkoutForm,
    STORAGE_KEY,
  };
})();

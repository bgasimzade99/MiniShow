const FitTrackObjects = (function () {
  "use strict";

  // TASK 27
  const DEMO_PROFILE = {
    name: "Babak Gasimzade",
    age: 21,
    height: 178,
    weight: 74,
    fitnessGoal: "Build endurance and consistency",
  };

  let fitnessProfile = { ...DEMO_PROFILE };

  function renderProfile() {
    const display = document.getElementById("profileDisplay");
    const initials = document.getElementById("profileInitials");
    if (!display) return;

    display.innerHTML = `
      <dt>Name</dt><dd>${FitTrackApp.escapeHtml(fitnessProfile.name)}</dd>
      <dt>Age</dt><dd>${fitnessProfile.age}</dd>
      <dt>Height</dt><dd>${fitnessProfile.height} cm</dd>
      <dt>Weight</dt><dd>${fitnessProfile.weight} kg</dd>
      <dt>Fitness goal</dt><dd>${FitTrackApp.escapeHtml(fitnessProfile.fitnessGoal)}</dd>`;

    if (initials) {
      const parts = String(fitnessProfile.name).trim().split(/\s+/);
      const letters =
        parts.length >= 2
          ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
          : String(fitnessProfile.name).slice(0, 2).toUpperCase();
      initials.textContent = letters || "BG";
    }

    document.getElementById("pf-name").value = fitnessProfile.name;
    document.getElementById("pf-age").value = fitnessProfile.age;
    document.getElementById("pf-height").value = fitnessProfile.height;
    document.getElementById("pf-weight").value = fitnessProfile.weight;
    document.getElementById("pf-goal").value = fitnessProfile.fitnessGoal;
  }

  // TASK 28
  const DEMO_WORKOUT_OBJECTS = [
    {
      activityName: "Morning Run",
      duration: 35,
      steps: 5200,
      exerciseDate: "2026-12-07",
    },
    {
      activityName: "Boxing Session",
      duration: 45,
      steps: 1800,
      exerciseDate: "2026-12-08",
    },
    {
      activityName: "Evening Swim",
      duration: 40,
      steps: 900,
      exerciseDate: "2026-12-09",
    },
  ];

  function renderWorkoutObjects() {
    const container = document.getElementById("t28-cards");
    const result = document.getElementById("t28-result");
    if (!container) return;

    container.innerHTML = "";
    let count = 0;

    for (const workout of DEMO_WORKOUT_OBJECTS) {
      count += 1;
      const card = document.createElement("div");
      card.className = "workout-obj-card";
      card.innerHTML = `
        <h4>${FitTrackApp.escapeHtml(workout.activityName)}</h4>
        <dl>
          <dt>Activity</dt><dd>${FitTrackApp.escapeHtml(workout.activityName)}</dd>
          <dt>Duration</dt><dd>${workout.duration} min</dd>
          <dt>Steps</dt><dd>${workout.steps.toLocaleString()}</dd>
          <dt>Date</dt><dd>${FitTrackApp.escapeHtml(workout.exerciseDate)}</dd>
        </dl>`;
      container.appendChild(card);
    }

    FitTrackApp.setResult(result, {
      ok: true,
      message: `Rendered ${count} workout objects using for...of.`,
    });
  }

  function init() {
    renderProfile();

    const updateBtn = document.getElementById("t27-update");
    const resetBtn = document.getElementById("t27-reset");
    const result = document.getElementById("t27-result");

    if (updateBtn) {
      updateBtn.addEventListener("click", () => {
        const name = document.getElementById("pf-name").value.trim();
        const age = Number(document.getElementById("pf-age").value);
        const height = Number(document.getElementById("pf-height").value);
        const weight = Number(document.getElementById("pf-weight").value);
        const goal = document.getElementById("pf-goal").value.trim();

        if (!name || !goal) {
          FitTrackApp.setResult(result, {
            ok: false,
            message: "Name and fitness goal are required.",
          });
          return;
        }
        if (!Number.isFinite(age) || age < 16 || age > 100) {
          FitTrackApp.setResult(result, {
            ok: false,
            message: "Age must be between 16 and 100.",
          });
          return;
        }
        if (!Number.isFinite(height) || height <= 0 || !Number.isFinite(weight) || weight <= 0) {
          FitTrackApp.setResult(result, {
            ok: false,
            message: "Height and weight must be positive numbers.",
          });
          return;
        }

        fitnessProfile = { name, age, height, weight, fitnessGoal: goal };
        renderProfile();
        FitTrackApp.setResult(result, {
          ok: true,
          message: "Fitness profile object updated successfully.",
        });
        FitTrackApp.toast("Profile updated.", "success");
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        fitnessProfile = { ...DEMO_PROFILE };
        renderProfile();
        FitTrackApp.setResult(result, {
          ok: true,
          message: "Demonstration profile restored.",
        });
      });
    }

    const t28Run = document.getElementById("t28-run");
    const t28Reset = document.getElementById("t28-reset");
    const t28Result = document.getElementById("t28-result");
    const t28Cards = document.getElementById("t28-cards");

    if (t28Run) {
      t28Run.addEventListener("click", renderWorkoutObjects);
    }
    if (t28Reset) {
      t28Reset.addEventListener("click", () => {
        if (t28Cards) t28Cards.innerHTML = "";
        FitTrackApp.resetResult(t28Result);
      });
    }
  }

  return {
    init,
    getProfile: () => ({ ...fitnessProfile }),
    DEMO_WORKOUT_OBJECTS,
  };
})();

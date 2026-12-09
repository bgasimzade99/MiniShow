const FitTrackStopwatch = (function () {
  "use strict";

  let intervalId = null;
  let startTimestamp = 0;
  let accumulatedMs = 0;
  let status = "ready";
  let lastRecordedMs = 0;

  function formatHMS(ms) {
    const totalSec = Math.floor(ms / 1000);
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
  }

  function getElapsedMs() {
    if (status === "running") {
      return accumulatedMs + (Date.now() - startTimestamp);
    }
    return accumulatedMs;
  }

  function updateDisplays() {
    const text = formatHMS(getElapsedMs());
    const main = document.getElementById("sw-display");
    const dash = document.getElementById("dashStopwatchDisplay");
    if (main) main.textContent = text;
    if (dash) dash.textContent = text;

    const statusEl = document.getElementById("sw-status");
    const dashStatus = document.getElementById("dashStopwatchStatus");
    const labels = {
      ready: "Ready",
      running: "Running…",
      paused: "Paused",
      stopped: "Stopped — duration preserved",
    };
    if (statusEl) statusEl.textContent = labels[status] || status;
    if (dashStatus) dashStatus.textContent = `Status: ${labels[status] || status}`;
  }

  function tick() {
    updateDisplays();
  }

  function clearTimer() {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  // TASK 29
  function start() {
    if (status === "running") {
      return;
    }
    clearTimer();
    startTimestamp = Date.now();
    status = "running";
    intervalId = setInterval(tick, 100);
    updateDisplays();
    FitTrackApp.setResult(document.getElementById("t29-result"), {
      ok: true,
      message: "Stopwatch running. Elapsed time uses Date.now() for accuracy.",
    });
  }

  function pause() {
    if (status !== "running") {
      FitTrackApp.toast("Stopwatch is not running.", "info");
      return;
    }
    accumulatedMs += Date.now() - startTimestamp;
    clearTimer();
    status = "paused";
    updateDisplays();
    FitTrackApp.setResult(document.getElementById("t29-result"), {
      ok: true,
      message: `Paused at ${formatHMS(accumulatedMs)}.`,
    });
  }

  function stop() {
    if (status === "running") {
      accumulatedMs += Date.now() - startTimestamp;
    }
    clearTimer();
    status = "stopped";
    lastRecordedMs = accumulatedMs;
    updateDisplays();
    const transferMinutes = getDurationMinutesExact();
    FitTrackApp.setResult(document.getElementById("t29-result"), {
      ok: true,
      message:
        transferMinutes > 0
          ? `Session stopped. Recorded duration: ${formatHMS(lastRecordedMs)} (${transferMinutes} min for form transfer).`
          : `Session stopped. Recorded duration: ${formatHMS(lastRecordedMs)}. Run longer to transfer whole minutes to the form.`,
    });
  }

  function reset() {
    clearTimer();
    startTimestamp = 0;
    accumulatedMs = 0;
    lastRecordedMs = 0;
    status = "ready";
    updateDisplays();
    FitTrackApp.resetResult(document.getElementById("t29-result"));
    FitTrackApp.setResult(document.getElementById("t29-result"), {
      ok: true,
      message: "Stopwatch reset.",
    });
  }

  function getDurationMinutesExact() {
    const ms =
      status === "running" ? getElapsedMs() : accumulatedMs || lastRecordedMs;
    if (ms <= 0) return 0;
    return Math.max(1, Math.round(ms / 60000));
  }

  function init() {
    const startBtn = document.getElementById("sw-start");
    const pauseBtn = document.getElementById("sw-pause");
    const stopBtn = document.getElementById("sw-stop");
    const resetBtn = document.getElementById("sw-reset");
    const transferBtn = document.getElementById("sw-transfer");

    if (startBtn) startBtn.addEventListener("click", start);
    if (pauseBtn) pauseBtn.addEventListener("click", pause);
    if (stopBtn) stopBtn.addEventListener("click", stop);
    if (resetBtn) resetBtn.addEventListener("click", reset);

    if (transferBtn) {
      transferBtn.addEventListener("click", () => {
        const minutes = getDurationMinutesExact();
        if (minutes <= 0) {
          FitTrackApp.toast("No duration to transfer. Start and stop a session first.", "error");
          return;
        }
        const durationInput = document.getElementById("wf-duration");
        if (durationInput) durationInput.value = String(minutes);
        FitTrackApp.navigateTo("workouts");
        FitTrackApp.toast(`Transferred ${minutes} minutes to the registration form.`, "success");
      });
    }

    updateDisplays();
  }

  return {
    init,
    start,
    pause,
    stop,
    reset,
    getDurationMinutes: getDurationMinutesExact,
    formatHMS,
  };
})();

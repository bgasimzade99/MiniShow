const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push("PAGE:" + e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push("CON:" + m.text());
  });

  await page.goto("http://127.0.0.1:8765/index.html", { waitUntil: "networkidle" });

  await page.evaluate(() => {
    localStorage.setItem(
      "fittrack_workouts_v1",
      JSON.stringify([
        {
          id: "t1",
          userName: "Persist User",
          exerciseType: "Cycling",
          duration: 20,
          steps: 1000,
          exerciseDate: "2026-12-09",
          createdAt: new Date().toISOString(),
        },
      ])
    );
  });

  await page.reload({ waitUntil: "networkidle" });

  const persisted = await page.evaluate(() => {
    FitTrackApp.updateDashboard();
    FitTrackWorkouts.refreshAllTables();
    return {
      count: FitTrackWorkouts.getWorkouts().length,
      name: FitTrackWorkouts.getWorkouts()[0]?.userName,
      dash: document.getElementById("statTotalWorkouts")?.textContent,
      hist: document.getElementById("historyBody")?.textContent || "",
    };
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.click("#menuToggle");
  const mobile = await page.evaluate(() => ({
    sidebarOpen: document.getElementById("sidebar").classList.contains("open"),
    overlay: document.getElementById("sidebarOverlay").classList.contains("visible"),
  }));
  await page.click("#sidebarOverlay");
  const closed = await page.evaluate(
    () => !document.getElementById("sidebar").classList.contains("open")
  );

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.evaluate(() => FitTrackApp.navigateTo("directory"));
  await page.click('.task-dir-item [data-goto-task="01"]');
  const jumped = await page.evaluate(() =>
    document.getElementById("strings")?.classList.contains("active")
  );

  // delete workout
  await page.evaluate(() => FitTrackApp.navigateTo("workouts"));
  await page.click("#historyBody [data-delete-id]");
  await page.click("#confirmOk");
  const afterDelete = await page.evaluate(() => FitTrackWorkouts.getWorkouts().length);

  console.log(
    JSON.stringify(
      { persisted, mobile, closed, jumped, afterDelete, errors },
      null,
      2
    )
  );

  await browser.close();
  const ok =
    persisted.count === 1 &&
    persisted.name === "Persist User" &&
    persisted.dash === "1" &&
    persisted.hist.includes("Persist User") &&
    mobile.sidebarOpen &&
    mobile.overlay &&
    closed &&
    jumped &&
    afterDelete === 0 &&
    errors.length === 0;
  process.exit(ok ? 0 : 1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

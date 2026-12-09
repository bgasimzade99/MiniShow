const FitTrackStrings = (function () {
  "use strict";

  // TASK 01
  function reverseActivityName(name) {
    if (typeof name !== "string" || name.length === 0) {
      return { ok: false, message: "Please enter an activity name." };
    }
    const reversed = name.split("").reverse().join("");
    return {
      ok: true,
      message: `"${name}" → "${reversed}"`,
      value: reversed,
    };
  }

  // TASK 02
  function extractCharacters(name) {
    if (typeof name !== "string" || name.length === 0) {
      return { ok: false, message: "Please enter an activity name." };
    }
    const positions = [1, 3, 5];
    const labels = ["2nd", "4th", "6th"];
    const parts = positions.map((index, i) => {
      const ch = name.charAt(index);
      if (!ch) {
        return `${labels[i]}: (missing — name too short)`;
      }
      return `${labels[i]}: "${ch}"`;
    });
    return {
      ok: true,
      message: `From "${name}": ${parts.join(" · ")}`,
      value: parts,
    };
  }

  // TASK 03
  function findLongestWord(sentence) {
    if (typeof sentence !== "string" || sentence.trim() === "") {
      return { ok: false, message: "Please enter a fitness motivation sentence." };
    }
    const cleaned = sentence.replace(/[^\w\s']/g, " ");
    const words = cleaned.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      return { ok: false, message: "No words found after removing punctuation." };
    }
    const longest = words.reduce((best, word) =>
      word.length > best.length ? word : best
    );
    return {
      ok: true,
      message: `Longest word: "${longest}" (${longest.length} characters)`,
      value: longest,
    };
  }

  // TASK 04
  function toggleLetterCase(text) {
    if (typeof text !== "string" || text.length === 0) {
      return { ok: false, message: "Please enter text to toggle." };
    }
    const toggled = [...text]
      .map((ch) => {
        if (/[A-Z]/.test(ch)) return ch.toLowerCase();
        if (/[a-z]/.test(ch)) return ch.toUpperCase();
        return ch;
      })
      .join("");
    return {
      ok: true,
      message: `"${text}" → "${toggled}"`,
      value: toggled,
    };
  }

  // TASK 05
  function searchExercise(description, exercise) {
    if (typeof description !== "string" || description.trim() === "") {
      return { ok: false, message: "Please enter a workout description." };
    }
    if (typeof exercise !== "string" || exercise.trim() === "") {
      return { ok: false, message: "Please enter an exercise name to search for." };
    }
    const haystack = description.toLowerCase();
    const needle = exercise.trim().toLowerCase();
    const index = haystack.indexOf(needle);
    if (index === -1) {
      return {
        ok: false,
        empty: true,
        message: `Exercise "${exercise.trim()}" was not found in the description. (indexOf returns -1)`,
      };
    }
    return {
      ok: true,
      message: `Found "${exercise.trim()}" at index ${index}. Indexes start at 0 (first character = 0).`,
      value: index,
    };
  }

  // TASK 06
  function textStatistics(text) {
    if (typeof text !== "string") {
      return { ok: false, message: "Invalid input." };
    }
    if (text.length === 0) {
      return { ok: false, message: "Please enter a workout description." };
    }
    const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
    const characters = text.length;
    const specialSymbols = (text.match(/[^a-zA-Z0-9\s]/g) || []).length;
    return {
      ok: true,
      message: `Words: ${words} · Characters: ${characters} · Special symbols: ${specialSymbols}`,
      value: { words, characters, specialSymbols },
    };
  }

  function init() {
    // TASK 01
    const t01Run = document.getElementById("t01-run");
    const t01Reset = document.getElementById("t01-reset");
    const t01Input = document.getElementById("t01-input");
    const t01Result = document.getElementById("t01-result");

    if (t01Run) {
      t01Run.addEventListener("click", () => {
        const result = reverseActivityName(t01Input.value);
        FitTrackApp.setResult(t01Result, result);
      });
    }
    if (t01Reset) {
      t01Reset.addEventListener("click", () => {
        t01Input.value = "";
        FitTrackApp.resetResult(t01Result);
      });
    }

    // TASK 02
    const t02Run = document.getElementById("t02-run");
    const t02Reset = document.getElementById("t02-reset");
    const t02Input = document.getElementById("t02-input");
    const t02Result = document.getElementById("t02-result");

    if (t02Run) {
      t02Run.addEventListener("click", () => {
        FitTrackApp.setResult(t02Result, extractCharacters(t02Input.value));
      });
    }
    if (t02Reset) {
      t02Reset.addEventListener("click", () => {
        t02Input.value = "";
        FitTrackApp.resetResult(t02Result);
      });
    }

    // TASK 03
    const t03Run = document.getElementById("t03-run");
    const t03Reset = document.getElementById("t03-reset");
    const t03Input = document.getElementById("t03-input");
    const t03Result = document.getElementById("t03-result");

    if (t03Run) {
      t03Run.addEventListener("click", () => {
        FitTrackApp.setResult(t03Result, findLongestWord(t03Input.value));
      });
    }
    if (t03Reset) {
      t03Reset.addEventListener("click", () => {
        t03Input.value = "";
        FitTrackApp.resetResult(t03Result);
      });
    }

    // TASK 04
    const t04Run = document.getElementById("t04-run");
    const t04Reset = document.getElementById("t04-reset");
    const t04Input = document.getElementById("t04-input");
    const t04Result = document.getElementById("t04-result");

    if (t04Run) {
      t04Run.addEventListener("click", () => {
        FitTrackApp.setResult(t04Result, toggleLetterCase(t04Input.value));
      });
    }
    if (t04Reset) {
      t04Reset.addEventListener("click", () => {
        t04Input.value = "";
        FitTrackApp.resetResult(t04Result);
      });
    }

    // TASK 05
    const t05Run = document.getElementById("t05-run");
    const t05Reset = document.getElementById("t05-reset");
    const t05Hay = document.getElementById("t05-haystack");
    const t05Needle = document.getElementById("t05-needle");
    const t05Result = document.getElementById("t05-result");

    if (t05Run) {
      t05Run.addEventListener("click", () => {
        FitTrackApp.setResult(t05Result, searchExercise(t05Hay.value, t05Needle.value));
      });
    }
    if (t05Reset) {
      t05Reset.addEventListener("click", () => {
        t05Hay.value = "";
        t05Needle.value = "";
        FitTrackApp.resetResult(t05Result);
      });
    }

    // TASK 06
    const t06Run = document.getElementById("t06-run");
    const t06Reset = document.getElementById("t06-reset");
    const t06Input = document.getElementById("t06-input");
    const t06Result = document.getElementById("t06-result");
    const t06Stats = document.getElementById("t06-stats");

    if (t06Run) {
      t06Run.addEventListener("click", () => {
        const result = textStatistics(t06Input.value);
        FitTrackApp.setResult(t06Result, result);
        if (result.ok && result.value) {
          document.getElementById("t06-words").textContent = String(result.value.words);
          document.getElementById("t06-chars").textContent = String(result.value.characters);
          document.getElementById("t06-symbols").textContent = String(result.value.specialSymbols);
          t06Stats.hidden = false;
        } else {
          t06Stats.hidden = true;
        }
      });
    }
    if (t06Reset) {
      t06Reset.addEventListener("click", () => {
        t06Input.value = "";
        t06Stats.hidden = true;
        FitTrackApp.resetResult(t06Result);
      });
    }
  }

  return {
    init,
    reverseActivityName,
    extractCharacters,
    findLongestWord,
    toggleLetterCase,
    searchExercise,
    textStatistics,
  };
})();

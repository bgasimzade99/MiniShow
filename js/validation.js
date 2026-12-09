const FitTrackValidation = (function () {
  "use strict";

  // TASK 20
  const USER_ID_PATTERN = /^\d{6}$/;

  function validateUserId(userId) {
    if (userId === null) {
      return { ok: false, cancelled: true, message: "Input cancelled. No user ID submitted." };
    }
    if (userId.trim() === "") {
      return { ok: false, message: "User ID cannot be empty." };
    }
    if (!USER_ID_PATTERN.test(userId)) {
      return {
        ok: false,
        message: `"${userId}" is invalid. User ID must contain exactly six numeric digits (e.g. 012345).`,
      };
    }
    return {
      ok: true,
      message: `Valid user ID accepted: "${userId}" (leading zeros preserved as string).`,
      value: userId,
    };
  }

  function isStrictNumericString(value) {
    if (typeof value !== "string") return false;
    const trimmed = value.trim();
    if (trimmed === "") return false;
    return /^-?\d+(\.\d+)?$/.test(trimmed) && Number.isFinite(Number(trimmed));
  }

  // TASK 21
  function processDualPromptValues(a, b) {
    if (a === null || b === null) {
      return { ok: false, cancelled: true, message: "Input cancelled." };
    }
    if (a.trim() === "" || b.trim() === "") {
      return { ok: false, message: "Empty values are not allowed." };
    }

    const aNum = isStrictNumericString(a);
    const bNum = isStrictNumericString(b);

    if (aNum && bNum) {
      const x = Number(a.trim());
      const y = Number(b.trim());
      let divisionNote = "";
      let divisionResult;
      try {
        if (y === 0) {
          divisionNote = "Division: error — division by zero";
        } else {
          divisionResult = x / y;
          divisionNote = `Division: ${x} ÷ ${y} = ${divisionResult}`;
        }
      } catch (err) {
        divisionNote = `Division: ${err.message}`;
      }

      return {
        ok: true,
        message:
          `Both values are numeric.\n` +
          `Addition: ${x} + ${y} = ${x + y}\n` +
          `Subtraction: ${x} − ${y} = ${x - y}\n` +
          `Multiplication: ${x} × ${y} = ${x * y}\n` +
          divisionNote,
      };
    }

    if (!aNum && !bNum) {
      const concat = a + b;
      return {
        ok: true,
        message: `Both values are nonnumeric strings. Concatenation: "${a}" + "${b}" = "${concat}"`,
      };
    }

    return {
      ok: false,
      message:
        "Mixed input detected: one value is numeric and the other is not. Please provide either two numbers or two nonnumeric strings.",
    };
  }

  // TASK 22
  function validateDuration(raw) {
    if (raw === null || raw === undefined || String(raw).trim() === "") {
      return { ok: false, message: "Duration cannot be empty." };
    }
    const n = Number(String(raw).trim());
    if (Number.isNaN(n)) {
      return { ok: false, message: "Duration must contain numeric data." };
    }
    if (!Number.isFinite(n)) {
      return { ok: false, message: "Duration must be a finite number." };
    }
    if (n <= 0) {
      return { ok: false, message: "Duration must be greater than zero." };
    }
    return {
      ok: true,
      message: `Valid duration: ${n} minutes.`,
      value: n,
    };
  }

  // TASK 23
  function validateAge(raw) {
    if (raw === null || raw === undefined || String(raw).trim() === "") {
      return { ok: false, message: "Age cannot be empty." };
    }
    const trimmed = String(raw).trim();
    if (!/^-?\d+$/.test(trimmed)) {
      if (/^-?\d+\.\d+$/.test(trimmed)) {
        return { ok: false, message: "Age must be a whole number (no decimals)." };
      }
      return { ok: false, message: "Age must be a numeric integer." };
    }
    const age = Number(trimmed);
    if (!Number.isInteger(age)) {
      return { ok: false, message: "Age must be an integer." };
    }
    if (age < 16 || age > 100) {
      return {
        ok: false,
        message: `Age ${age} is outside the permitted range (16–100 inclusive).`,
      };
    }
    return {
      ok: true,
      message: `Valid age: ${age}.`,
      value: age,
    };
  }

  function init() {
    // TASK 20
    const t20Run = document.getElementById("t20-run");
    const t20Reset = document.getElementById("t20-reset");
    const t20Result = document.getElementById("t20-result");

    if (t20Run) {
      t20Run.addEventListener("click", () => {
        const userId = window.prompt("Enter a six-digit user ID (digits only, leading zeros OK):");
        const result = validateUserId(userId);
        FitTrackApp.setResult(t20Result, result);
      });
    }
    if (t20Reset) {
      t20Reset.addEventListener("click", () => FitTrackApp.resetResult(t20Result));
    }

    // TASK 21
    const t21Run = document.getElementById("t21-run");
    const t21Reset = document.getElementById("t21-reset");
    const t21Result = document.getElementById("t21-result");

    if (t21Run) {
      t21Run.addEventListener("click", () => {
        const a = window.prompt("Enter first value:");
        if (a === null) {
          FitTrackApp.setResult(t21Result, {
            ok: false,
            cancelled: true,
            message: "Input cancelled.",
          });
          return;
        }
        const b = window.prompt("Enter second value:");
        const result = processDualPromptValues(a, b);
        if (result.ok && result.message.includes("\n")) {
          FitTrackApp.setResultHtml(
            t21Result,
            "success",
            `<div class="result-label">Result</div><pre style="white-space:pre-wrap;font-family:inherit;margin:0;">${FitTrackApp.escapeHtml(result.message)}</pre>`
          );
        } else {
          FitTrackApp.setResult(t21Result, result);
        }
      });
    }
    if (t21Reset) {
      t21Reset.addEventListener("click", () => FitTrackApp.resetResult(t21Result));
    }

    // TASK 22
    const t22Run = document.getElementById("t22-run");
    const t22Reset = document.getElementById("t22-reset");
    const t22Input = document.getElementById("t22-input");
    const t22Result = document.getElementById("t22-result");

    if (t22Run) {
      t22Run.addEventListener("click", () => {
        FitTrackApp.setResult(t22Result, validateDuration(t22Input.value));
      });
    }
    if (t22Reset) {
      t22Reset.addEventListener("click", () => {
        t22Input.value = "";
        FitTrackApp.resetResult(t22Result);
      });
    }

    // TASK 23
    const t23Run = document.getElementById("t23-run");
    const t23Reset = document.getElementById("t23-reset");
    const t23Input = document.getElementById("t23-input");
    const t23Result = document.getElementById("t23-result");

    if (t23Run) {
      t23Run.addEventListener("click", () => {
        FitTrackApp.setResult(t23Result, validateAge(t23Input.value));
      });
    }
    if (t23Reset) {
      t23Reset.addEventListener("click", () => {
        t23Input.value = "";
        FitTrackApp.resetResult(t23Result);
      });
    }
  }

  return {
    init,
    validateUserId,
    processDualPromptValues,
    validateDuration,
    validateAge,
    USER_ID_PATTERN,
  };
})();

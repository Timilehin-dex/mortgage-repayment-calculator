const form = document.getElementById("mortgageCal");
let firstSubmitAttempt = false;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  firstSubmitAttempt = true;
  validateForm();

  if (form.checkValidity()) {
    calculateMortgage();

    const normal = document.getElementById("normalState");
    const completed = document.getElementById("completedState");

    completed.classList.remove("hidden");
    normal.classList.add("hidden")

  }
});

// ===============================
// YOUR EXISTING VALIDATION CODE
// ===============================

function validateForm() {
  validateField("amount", "amountError", "amountDiv", "amountSpan");
  validateField("term", "termError", "termDiv", "termSpan");
  validateField("rate", "rateError", "rateDiv", "rateSpan");
  validateQuery();
}

function validateField(inputId, errorId, divId, spanId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  const div = document.getElementById(divId);
  const span = document.getElementById(spanId);

  if (!firstSubmitAttempt) return;

  if (input.value.trim() === "") {
    error.classList.remove("hidden");
    div.classList.add("border-[var(--color-Red)]");
    span.classList.add("bg-[var(--color-Red)]", "text-white");

  } else {
    error.classList.add("hidden");
    div.classList.remove("border-[var(--color-Red)]");
    span.classList.remove("bg-[var(--color-Red)]", "text-white");

  }
}

function validateQuery() {
  const radios = document.querySelectorAll("input[name='mortgage']");
  const error = document.getElementById("queryError");
  let selected = false;

  radios.forEach((r) => {
    if (r.checked) selected = true;
  });

  if (!firstSubmitAttempt) return;

  if (!selected) {
    error.classList.remove("hidden");
  } else {
    error.classList.add("hidden");
  }
}

// ===============================
// REAL-TIME VALIDATION (UNCHANGED)
// ===============================
const amount = document.getElementById("amount");
amount.addEventListener("input", () => {
  amount.dataset.invalid = amount.value.trim() === "" ? "true" : "false";
  validateField("amount", "amountError", "amountDiv", "amountSpan");
});

const term = document.getElementById("term");
term.addEventListener("input", () => {
  term.dataset.invalid = term.value.trim() === "" ? "true" : "false";
  validateField("term", "termError", "termDiv", "termSpan");
});

const rate = document.getElementById("rate");
rate.addEventListener("input", () => {
  rate.dataset.invalid = rate.value.trim() === "" ? "true" : "false";
  validateField("rate", "rateError", "rateDiv", "rateSpan");
});

const radios = document.querySelectorAll("input[name='mortgage']");
radios.forEach((radio) => {
  radio.addEventListener("change", () => {
    const anySelected = Array.from(radios).some((r) => r.checked);
    radios.forEach((r) => (r.dataset.invalid = anySelected ? "false" : "true"));
    validateQuery();
  });
});

  // ===============================
  // IF FORM IS VALID → CALCULATE ⭐
  // ===============================
function calculateMortgage() {
  // ⭐ GET VALUES BEFORE RESET
  const amount = Number(document.getElementById("amount").value);
  const term = Number(document.getElementById("term").value);
  const rate = Number(document.getElementById("rate").value);

  const type = document.querySelector("input[name='mortgage']:checked").value;

  // ⭐ STOP NEGATIVE VALUES
  if (amount <= 0 || term <= 0 || rate < 0) {
    return;
  }

  // ⭐ CONVERSIONS
  const months = term * 12;
  const monthlyRate = rate / 100 / 12;

  let monthlyPayment = 0;
  let totalRepayment = 0;

  // ⭐ ZERO INTEREST HANDLING
  if (monthlyRate === 0) {
    if (type === "repayment") {
      monthlyPayment = amount / months;
      totalRepayment = amount;
    }

    if (type === "interest-only") {
      monthlyPayment = 0;
      totalRepayment = amount;
    }
  } else {
    // ⭐ REPAYMENT MORTGAGE
    if (type === "repayment") {
      monthlyPayment =
        (amount * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
        (Math.pow(1 + monthlyRate, months) - 1);

      totalRepayment = monthlyPayment * months;
    }

    // ⭐ INTEREST ONLY
    if (type === "interest-only") {
      monthlyPayment = amount * monthlyRate;
      totalRepayment = monthlyPayment * months + amount;
    }
  }

  // ⭐ UPDATE RESULTS UI
  document.getElementById("monthly").textContent =
    monthlyPayment.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  document.getElementById("totally").textContent =
    totalRepayment.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
}

//REsET 
form.addEventListener("reset", () => {
  // wait for browser to reset inputs first
  setTimeout(() => {
    // reset result values
    document.getElementById("monthly").textContent = "0,000.00";
    document.getElementById("totally").textContent = "0.00";
  }, 0);
});
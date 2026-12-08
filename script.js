const expressionEl = document.getElementById("expression");
const outputEl = document.getElementById("output");
const keypadEl = document.querySelector(".keypad");

const OPERATOR_SYMBOLS = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷",
};

const OPERATIONS = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => (b === 0 ? null : a / b),
};

const state = {
  currentInput: "0",
  previousValue: null,
  operator: null,
  waitingForSecondOperand: false,
  expressionText: "",
  hasError: false,
};

function formatNumber(num) {
  if (!Number.isFinite(num)) {
    return "Error";
  }
  const rounded = Number(num.toPrecision(12));
  return Object.is(rounded, -0) ? "0" : String(rounded);
}

function updateDisplay() {
  outputEl.textContent = state.currentInput;
  expressionEl.textContent = state.expressionText;
}

function resetAll() {
  state.currentInput = "0";
  state.previousValue = null;
  state.operator = null;
  state.waitingForSecondOperand = false;
  state.expressionText = "";
  state.hasError = false;
  updateDisplay();
}

function inputDigit(digit) {
  if (state.hasError) {
    resetAll();
  }

  if (state.waitingForSecondOperand) {
    if (state.operator === null) {
      state.expressionText = "";
    }
    state.currentInput = digit;
    state.waitingForSecondOperand = false;
  } else {
    state.currentInput = state.currentInput === "0" ? digit : state.currentInput + digit;
  }
  updateDisplay();
}

function inputDecimal() {
  if (state.hasError) {
    resetAll();
  }

  if (state.waitingForSecondOperand) {
    if (state.operator === null) {
      state.expressionText = "";
    }
    state.currentInput = "0.";
    state.waitingForSecondOperand = false;
    updateDisplay();
    return;
  }

  if (!state.currentInput.includes(".")) {
    state.currentInput += ".";
    updateDisplay();
  }
}

function setError(message = "Error") {
  state.currentInput = message;
  state.previousValue = null;
  state.operator = null;
  state.waitingForSecondOperand = false;
  state.hasError = true;
  updateDisplay();
}

function handleOperator(nextOperator) {
  if (state.hasError) {
    return;
  }

  const inputValue = Number.parseFloat(state.currentInput);

  if (state.operator && state.waitingForSecondOperand) {
    state.operator = nextOperator;
    state.expressionText = `${formatNumber(state.previousValue)} ${OPERATOR_SYMBOLS[nextOperator]}`;
    updateDisplay();
    return;
  }

  if (state.previousValue === null) {
    state.previousValue = inputValue;
  } else if (state.operator) {
    const result = OPERATIONS[state.operator](state.previousValue, inputValue);
    if (result === null || !Number.isFinite(result)) {
      state.expressionText = `${formatNumber(state.previousValue)} ${OPERATOR_SYMBOLS[state.operator]} ${formatNumber(inputValue)}`;
      setError("Cannot divide by 0");
      return;
    }
    state.previousValue = result;
    state.currentInput = formatNumber(result);
  }

  state.operator = nextOperator;
  state.waitingForSecondOperand = true;
  state.expressionText = `${formatNumber(state.previousValue)} ${OPERATOR_SYMBOLS[nextOperator]}`;
  updateDisplay();
}

function handleEquals() {
  if (state.hasError || state.operator === null || state.previousValue === null) {
    return;
  }

  const secondValue = Number.parseFloat(state.currentInput);
  const symbol = OPERATOR_SYMBOLS[state.operator];
  state.expressionText = `${formatNumber(state.previousValue)} ${symbol} ${formatNumber(secondValue)} =`;

  const result = OPERATIONS[state.operator](state.previousValue, secondValue);
  if (result === null || !Number.isFinite(result)) {
    setError("Cannot divide by 0");
    return;
  }

  state.currentInput = formatNumber(result);
  state.previousValue = null;
  state.operator = null;
  state.waitingForSecondOperand = true;
  updateDisplay();
}

function handleBackspace() {
  if (state.hasError) {
    resetAll();
    return;
  }

  if (state.waitingForSecondOperand) {
    return;
  }

  if (state.currentInput.length <= 1 || (state.currentInput.length === 2 && state.currentInput.startsWith("-"))) {
    state.currentInput = "0";
  } else {
    state.currentInput = state.currentInput.slice(0, -1);
  }
  updateDisplay();
}

function handlePercent() {
  if (state.hasError) {
    return;
  }
  const value = Number.parseFloat(state.currentInput);
  state.currentInput = formatNumber(value / 100);
  updateDisplay();
}

function handleToggleSign() {
  if (state.hasError || state.currentInput === "0") {
    return;
  }
  state.currentInput = state.currentInput.startsWith("-")
    ? state.currentInput.slice(1)
    : `-${state.currentInput}`;
  updateDisplay();
}

keypadEl.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  const { digit, operator, action } = button.dataset;

  if (digit !== undefined) {
    inputDigit(digit);
  } else if (operator !== undefined) {
    handleOperator(operator);
  } else if (action === "decimal") {
    inputDecimal();
  } else if (action === "equals") {
    handleEquals();
  } else if (action === "clear") {
    resetAll();
  } else if (action === "backspace") {
    handleBackspace();
  } else if (action === "percent") {
    handlePercent();
  } else if (action === "toggle-sign") {
    handleToggleSign();
  }
});

document.addEventListener("keydown", (event) => {
  const { key } = event;

  if (key >= "0" && key <= "9") {
    inputDigit(key);
  } else if (key === ".") {
    inputDecimal();
  } else if (key in OPERATIONS) {
    event.preventDefault();
    handleOperator(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    handleEquals();
  } else if (key === "Backspace") {
    handleBackspace();
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    resetAll();
  } else if (key === "%") {
    handlePercent();
  }
});

updateDisplay();

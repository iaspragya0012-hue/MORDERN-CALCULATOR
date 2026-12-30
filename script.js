const display = document.querySelector("#result");
const expression = document.querySelector("#expression");
const keys = document.querySelector(".keys");

let current = "0";
let previous = null;
let operator = null;
let startNewNumber = false;

function show() {
  display.textContent = current;
}

function clear() {
  current = "0";
  previous = null;
  operator = null;
  startNewNumber = false;
  expression.textContent = "";
  show();
}

function enterDigit(digit) {
  if (startNewNumber) {
    current = digit;
    startNewNumber = false;
  } else if (current === "0") {
    current = digit;
  } else if (current.length < 15) {
    current += digit;
  }
  show();
}

function enterDecimal() {
  if (startNewNumber) {
    current = "0";
    startNewNumber = false;
  }
  if (!current.includes(".")) current += ".";
  show();
}

function calculate() {
  const a = Number(previous);
  const b = Number(current);
  let answer;

  if (operator === "+") answer = a + b;
  if (operator === "-") answer = a - b;
  if (operator === "*") answer = a * b;
  if (operator === "/") {
    if (b === 0) {
      current = "Cannot divide by 0";
      previous = null;
      operator = null;
      startNewNumber = true;
      expression.textContent = "";
      show();
      return;
    }
    answer = a / b;
  }

  if (!Number.isFinite(answer)) {
    current = "Error";
  } else {
    current = String(Number(answer.toPrecision(12)));
  }

  previous = null;
  operator = null;
  startNewNumber = true;
  expression.textContent = "";
  show();
}

function chooseOperator(nextOperator) {
  if (operator && !startNewNumber) calculate();

  previous = Number(current);
  operator = nextOperator;
  startNewNumber = true;

  const symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };
  expression.textContent = `${previous} ${symbols[operator]}`;
}

function press(action, value) {
  if (value !== undefined) {
    enterDigit(value);
  } else if (action === "decimal") {
    enterDecimal();
  } else if (action === "clear") {
    clear();
  } else if (action === "backspace") {
    current = current.length > 1 ? current.slice(0, -1) : "0";
    show();
  } else if (action === "sign") {
    if (current !== "0") {
      current = current.startsWith("-") ? current.slice(1) : `-${current}`;
      show();
    }
  } else if (action === "percent") {
    current = String(Number(current) / 100);
    show();
  } else if (action === "equals") {
    if (operator !== null) calculate();
  }
}

keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.digit !== undefined) {
    press(null, button.dataset.digit);
  } else if (button.dataset.operator) {
    chooseOperator(button.dataset.operator);
  } else {
    press(button.dataset.action);
  }
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9]$/.test(event.key)) {
    press(null, event.key);
  } else if (event.key === ".") {
    press("decimal");
  } else if (["+", "-", "*", "/"].includes(event.key)) {
    chooseOperator(event.key);
  } else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    press("equals");
  } else if (event.key === "Backspace") {
    press("backspace");
  } else if (event.key === "Escape") {
    clear();
  }
});

show();
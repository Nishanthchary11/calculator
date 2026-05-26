const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");

let current = "0";
let expression = "";
let shouldReset = false;

function updateDisplay() {
  resultEl.textContent = current;
  expressionEl.textContent = expression;
}

function inputNumber(value) {
  if (shouldReset) {
    current = value === "." ? "0." : value;
    shouldReset = false;
  } else if (value === "." && current.includes(".")) {
    return;
  } else if (current === "0" && value !== ".") {
    current = value;
  } else {
    current += value;
  }
  updateDisplay();
}

function inputOperator(op) {
  if (expression && !shouldReset) {
    calculate();
  }
  expression = current + " " + op;
  shouldReset = true;
  updateDisplay();
}

function calculate() {
  if (!expression) return;

  const parts = expression.trim().split(" ");
  const prev = parseFloat(parts[0]);
  const op = parts[1];
  const next = parseFloat(current);

  let result;
  switch (op) {
    case "+": result = prev + next; break;
    case "-": result = prev - next; break;
    case "*": result = prev * next; break;
    case "/": result = next === 0 ? "Error" : prev / next; break;
    case "%": result = prev % next; break;
    default: return;
  }

  if (result === "Error") {
    current = "Error";
  } else {
    current = String(Math.round(result * 1e10) / 1e10);
  }
  expression = "";
  shouldReset = true;
  updateDisplay();
}

function clear() {
  current = "0";
  expression = "";
  shouldReset = false;
  updateDisplay();
}

function deleteLast() {
  if (current.length <= 1 || current === "Error") {
    current = "0";
  } else {
    current = current.slice(0, -1);
  }
  updateDisplay();
}

document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.dataset.value;
    const action = btn.dataset.action;

    if (action === "clear") clear();
    else if (action === "delete") deleteLast();
    else if (action === "equals") calculate();
    else if (value && "+-*/%".includes(value)) inputOperator(value);
    else if (value) inputNumber(value);
  });
});

updateDisplay();

// Select input as displayEl
let displayEl = document.querySelector(".display");

// Select all calculator buttons
let buttonsEl = document.querySelectorAll("button");

// Adding event listeners to each button
buttonsEl.forEach((button) => {
  button.addEventListener("click", () => {
    calc(button);
  });
});

// main function to handle buttons actions
function calc(button) {
  const buttonValue = button.textContent;
  if (buttonValue === "C") {
    clear();
    return;
  } else if (buttonValue === "⌫") {
    backSpace();
    return;
  } else if (buttonValue === "=") {
    calculateValue();
    return;
  } else if (buttonValue === "**") {
    displayEl.value += "**";
    return;
  } else {
    appendValue(buttonValue);
    return;
  }
}

// clear function to clear the display
function clear() {
  displayEl.value = "";
}

// backspace function to remove the last character from the display
function backSpace() {
  displayEl.value = displayEl.value.slice(0, -1);
}

// square function
function squareValue() {
  let current = displayEl.value;

  if (current !== "") {
    displayEl.value = Number(Math.pow(current, 2));
  }
}

// Evaluate the mathematical expression manually without using eval() or Function constructor
function calculateValue() {
  let expression = displayEl.value;

  try {
    // Convert expression into tokens (numbers & operators)
    let tokens = expression.match(/(\d+\.?\d*|\*\*|[+\-*/%])/g);

    // Step 1: Handle high priority (*, /, %, **)
    for (let i = 0; i < tokens.length; i++) {
      if (
        tokens[i] === "*" ||
        tokens[i] === "/" ||
        tokens[i] === "%" ||
        tokens[i] === "**"
      ) {
        let num1 = parseFloat(tokens[i - 1]);
        let num2 = parseFloat(tokens[i + 1]);
        let result;

        if (tokens[i] === "*") result = num1 * num2;
        if (tokens[i] === "/") result = num1 / num2;
        if (tokens[i] === "%") result = num1 % num2;
        if (tokens[i] === "**") result = num1 ** num2;

        // Replace operation with result
        tokens.splice(i - 1, 3, result.toString());
        i -= 1; // move back to recheck
      }
    }

    // Step 2: Handle addition and subtraction
    let result = parseFloat(tokens[0]);

    for (let i = 1; i < tokens.length; i += 2) {
      let operator = tokens[i];
      let nextNum = parseFloat(tokens[i + 1]);

      if (operator === "+") result += nextNum;
      if (operator === "-") result -= nextNum;
    }

    // display final result
    displayEl.value = result;

  } catch {
    // handle invalid expression
    displayEl.value = "Error";
  }
}

function appendValue(buttonValue) {
  displayEl.value += buttonValue;
}

// keyboard support
document.addEventListener("keydown", function (event) {
  let key = event.key;

  if (!isNaN(key)) {
    appendValue(key);
  } else if (
    key === "+" ||
    key === "-" ||
    key === "*" ||
    key === "/" ||
    key === "%"
  ) {
    appendValue(key);
  } else if (key === "Enter") {
    calculateValue();
  } else if (key === "Backspace") {
    backSpace();
  } else if (key === "Escape") {
    clear();
  } else if (key === "s") {
    // squareValue();
    displayEl.value += "**";
  }
});

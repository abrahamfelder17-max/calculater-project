/* Stores the number currently being entered as a string. */
let currentInput = "";
/* Determines whether the next digit should replace the display. */
let shouldResetYourDisplay = false;

/* Stores the operands and the selected arithmetic operator. */
let firstNumber = null;
let operator = null;
let secondNumber = null;

/* Basic arithmetic functions. */
const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

const divide = function (a, b) {
  // Prevent division by zero.
  if (b === 0) {
    return "Error";
  } else {
    return a / b;
  }
};

/* Performs the calculation based on the selected operator. */
function operate(oper, firstN, secondN) {
  let result;

  if (oper === "+") {
    result = add(firstN, secondN);
  } else if (oper === "-") {
    result = subtract(firstN, secondN);
  } else if (oper === "×") {
    result = multiply(firstN, secondN);
  } else if (oper === "÷") {
    result = divide(firstN, secondN);
  }

  // Round numeric results to eight decimal places.
  // Non-numeric results, such as "Error", remain unchanged.
  if (typeof result === "number") {
    return Number(result.toFixed(8));
  }

  return result;
}

/* Select the calculator display and number buttons. */
const display = document.querySelector(".display");
const numberButtons = document.querySelectorAll(".number");

/* Handle number input and update the calculator display. */
numberButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Replace the display when starting a new number.
    if (display.textContent.trim() === "0" || shouldResetYourDisplay === true) {
      display.textContent = button.textContent;
      shouldResetYourDisplay = false;
    } else {
      // Append additional digits to the current number.
      display.textContent += button.textContent;
    }

    // Keep the stored input synchronized with the display.
    currentInput = display.textContent;
  });
});

/* Select the arithmetic operator buttons. */
const operatorButtons = document.querySelectorAll(".operator");

/* Handle operator selection and consecutive calculations. */
operatorButtons.forEach((operatorButton) => {
  operatorButton.addEventListener("click", () => {
    // Prevent calculations while an error is displayed.
    if (display.textContent === "Error") {
      return;
    }

    // Evaluate the previous operation if both operands are available.
    if (operator !== null && shouldResetYourDisplay === false) {
      secondNumber = Number(currentInput);
      firstNumber = operate(operator, firstNumber, secondNumber);
      display.textContent = firstNumber;
      currentInput = String(firstNumber);

      // Reset the calculator state if the calculation fails.
      // Keep the error message visible until new input is entered.
      if (firstNumber === "Error") {
        firstNumber = null;
        secondNumber = null;
        operator = null;
        currentInput = "";
        shouldResetYourDisplay = true;
        return;
      }
    } else {
      // Store the first operand when no calculation is ready.
      firstNumber = Number(currentInput);
    }

    // Store the selected operator and prepare for the next operand.
    operator = operatorButton.textContent;
    shouldResetYourDisplay = true;
  });
});

/* Select the equals button. */
const equalsButton = document.querySelector(".equals");

/* Evaluate the pending calculation and display the result. */
equalsButton.addEventListener("click", () => {
  // Prevent calculations when required input is missing.
  if (
    firstNumber === null ||
    operator === null ||
    shouldResetYourDisplay === true
  ) {
    return;
  }

  secondNumber = Number(currentInput);
  const result = operate(operator, firstNumber, secondNumber);
  display.textContent = result;

  // Preserve the result while clearing the previous operation.
  // Allow the user to continue calculating or enter a new number.
  currentInput = String(result);
  firstNumber = null;
  secondNumber = null;
  operator = null;
  shouldResetYourDisplay = true;
});

/* Select the AC (All Clear) button. */
const clearButton = document.querySelector(".clear");

/* Reset all calculator variables and restore the initial display. */
clearButton.addEventListener("click", () => {
  firstNumber = null;
  secondNumber = null;
  operator = null;
  currentInput = "";
  shouldResetYourDisplay = false;
  display.textContent = "0";
});

/* Selects the decimal button. */
const decimalButton = document.querySelector(".decimal");

/* Handle decimal input and prevent duplicate decimal points. */
decimalButton.addEventListener("click", () => {
  // Start a new decimal number when necessary.
  if (shouldResetYourDisplay === true || currentInput === "") {
    currentInput = "0";
    shouldResetYourDisplay = false;
  }

  // Prevent multiple decimal points in the same number.
  if (currentInput.includes(".")) {
    return;
  }

  currentInput += ".";
  display.textContent = currentInput;
});

/* Selects the backspace button. */
const backspaceButton = document.querySelector(".backspace");

/* Remove the last character from the current input. */
backspaceButton.addEventListener("click", () => {
  // Prevent backspace from modifying completed results or error messages.
  if (shouldResetYourDisplay === true || display.textContent === "Error") {
    return;
  }

  currentInput = currentInput.slice(0, -1);

  // Restore zero when all characters have been deleted.
  if (currentInput === "") {
    currentInput = "0";
  }
  display.textContent = currentInput;
});

/* Select the percentage button. */
const percentageButton = document.querySelector(".percentage");

/* Convert the current number into a percentage. */
percentageButton.addEventListener("click", () => {
  // Prevent percentage calculations during errors or while waiting for a new operand.
  if (
    display.textContent === "Error" ||
    (shouldResetYourDisplay === true && operator !== null)
  ) {
    return;
  }

  // Divide the current number by 100.
  currentInput = String(Number(currentInput) / 100);

  display.textContent = currentInput;
});

/* Selects the sign button. */
const signButton = document.querySelector(".sign");

/* Toggle the sign of the current number. */
signButton.addEventListener("click", () => {
  // Prevent sign changes during errors or while waiting for a new operand.
  if (
    display.textContent === "Error" ||
    (shouldResetYourDisplay === true && operator !== null)
  ) {
    return;
  }

  // Convert between positive and negative values.
  currentInput = String(Number(currentInput) * -1);

  display.textContent = currentInput;
});

/* Handle calculator input from the physical keyboard. */
document.addEventListener("keydown", (event) => {
  // Connect keyboard digits to number buttons.
  numberButtons.forEach((button) => {
    if (button.textContent === event.key) {
      button.click();
    }
  });

  // Map keyboard operators to their corresponding calculator symbols.
  operatorButtons.forEach((button) => {
    if (button.textContent === event.key) {
      button.click();
    } else if (event.key === "-" && button.textContent === "−") {
      button.click();
    } else if (event.key === "*" && button.textContent === "×") {
      button.click();
    } else if (event.key === "/" && button.textContent === "÷") {
      button.click();
    }
  });

  // Evaluate the calculation using Enter or the equals key.
  if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    equalsButton.click();
  } else if (event.key === ".") {
    // Insert a decimal point.
    decimalButton.click();
  } else if (event.key === "Backspace") {
    // Delete the last character from the current input.
    backspaceButton.click();
  } else if (event.key === "Escape") {
    // Reset the calculator using the Escape key.
    clearButton.click();
  } else if (event.key === "%") {
    // Convert the current number into a percentage.
    percentageButton.click();
  }
});

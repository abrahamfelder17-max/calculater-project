/* The number from the input would be stored here. */
let currentInput = "";
/* Resating after every time you click a number. */
let shouldResetYourDisplay = false;

/* Variables for storing calculator operands and operator. */
let firstNumber = null;
let operator = null;
let secondNumber = null;

/* The four methods for the calculater. */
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
  return a / b;
};

function operate(oper, firstN, secondN) {
  if (oper === "+") {
    return add(firstN, secondN);
  } else if (oper === "-") {
    return subtract(firstN, secondN);
  } else if (oper === "×") {
    return multiply(firstN, secondN);
  } else if (oper === "÷") {
    return divide(firstN, secondN);
  }
};

/* Conecting the numners. */
const display = document.querySelector(".display");
const numberButtons = document.querySelectorAll(".number");

/* Loops through the buttons and makes them reacte to click and display the number. And saves the number in the variable currentInput. */
numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (display.textContent.trim() === "0" || shouldResetYourDisplay === true) {
            display.textContent = button.textContent;
            shouldResetYourDisplay = false;
        } else {
           display.textContent += button.textContent;
        }
        currentInput = display.textContent;
    });
});

/* Selects the operating buttons. */
const operatorButtons = document.querySelectorAll(".operator");

/*  */
operatorButtons.forEach(operatorButton => {
    operatorButton.addEventListener("click", () => {
        if (operator!== null && shouldResetYourDisplay === false) {
            secondNumber = Number(currentInput);
            firstNumber = operate(operator, firstNumber, secondNumber);
            display.textContent = firstNumber;
            currentInput = String(firstNumber);
        } else {
            firstNumber = Number(currentInput);
        }; 
        operator = operatorButton.textContent;
        shouldResetYourDisplay = true; 
    });
});

const equalsButton = document.querySelector(".equals");

equalsButton.addEventListener("click", () => {
    secondNumber = Number(currentInput);
    const result = operate(operator, firstNumber, secondNumber);
    display.textContent = result;
});
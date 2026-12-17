/* The number from the input would be stored here. */
let currentInput = "";

/* Variables for storing calculator operands and operator. */
let firstNumber = null;
let operaror = null;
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
  } else if (oper === "*") {
    return multiply(firstN, secondN);
  } else if (oper === "/") {
    return divide(firstN, secondN);
  }
}
/* Conecting the numners. */
const display = document.querySelector(".display");
const numberButtons = document.querySelectorAll(".number");

/* Loops through the buttons and makes them reacte to click and display the number. */
numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (display.textContent.trim() === "0") {
            display.textContent = button.textContent;
        } else {
           display.textContent += button.textContent;
        }
        currentInput = display.textContent;
    });
});


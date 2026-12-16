/* Variables for storing calculator operands and operator */
let firstNumber = null;
let operaror = null;
let secondNumber = null;

/* The four methods for the calculater */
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
    if (oper === "+" ) {
        return add(firstN, secondN);
    } else if (oper === "-") {
        return subtract(firstN, secondN);
    } else if (oper === "*") {
        return multiply(firstN, secondN);
    } else if (oper === "/") {
        return divide(firstN, secondN);
    };
};
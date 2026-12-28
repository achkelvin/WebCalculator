const calculator = {
  displayNumber: '0',
  operator: null,
  firstNumber: null,
  waitingForSecondNumber: false,
  startNewNumber: false,
};

function clearCalculator() {
  calculator.displayNumber = '0';
  calculator.operator = null;
  calculator.firstNumber = null;
  calculator.waitingForSecondNumber = false;
  calculator.startNewNumber = false;
}

function inputDigit(digit) {
  if (calculator.startNewNumber || calculator.displayNumber === '0') {
    calculator.displayNumber = digit;
    calculator.startNewNumber = false;
  } else {
    calculator.displayNumber += digit;
  }
}

function inverseNumber() {
  if (calculator.displayNumber === '0') {
    return;
  }
  calculator.displayNumber = String(calculator.displayNumber * -1);

  // Right after an operator the screen still shows the first number, so flip that too.
  if (calculator.waitingForSecondNumber && calculator.startNewNumber) {
    calculator.firstNumber = calculator.displayNumber;
  }
}

function handleOperator(operator) {
  // A second number has been typed, so finish that sum first: 1 + 2 + gives 3 +.
  if (calculator.waitingForSecondNumber && !calculator.startNewNumber) {
    performCalculation();
  }

  // Pressing another operator before typing a number just swaps it.
  calculator.operator = operator;
  calculator.waitingForSecondNumber = true;
  calculator.firstNumber = calculator.displayNumber;
  calculator.startNewNumber = true;
}

function performCalculation() {
  // Nothing to calculate yet, so leave the display as it is.
  if (calculator.firstNumber == null || calculator.operator == null) {
    return;
  }

  let result = 0;
  if (calculator.operator === '+') {
    result = parseInt(calculator.firstNumber) + parseInt(calculator.displayNumber);
  } else {
    result = parseInt(calculator.firstNumber) - parseInt(calculator.displayNumber);
  }

  calculator.displayNumber = String(result);
  calculator.operator = null;
  calculator.firstNumber = null;
  calculator.waitingForSecondNumber = false;
  calculator.startNewNumber = true;
}

function applyInput(value) {
  switch (value) {
    case 'CE':
      clearCalculator();
      break;
    case '+/-':
      inverseNumber();
      break;
    case '=':
      performCalculation();
      break;
    case '+':
    case '-':
      handleOperator(value);
      break;
    default:
      inputDigit(value);
  }
}

// Lets the Node tests load this file; browsers just use the globals above.
if (typeof module !== 'undefined') {
  module.exports = { calculator, applyInput };
}

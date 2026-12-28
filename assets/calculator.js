const ERROR_TEXT = 'Error';
const MAX_SIGNIFICANT_DIGITS = 12;

const OPERATIONS = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '×': (a, b) => a * b,
  '÷': (a, b) => a / b,
};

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

// An error is not a number to continue from, so any key after it starts over.
function clearError() {
  if (calculator.displayNumber === ERROR_TEXT) {
    clearCalculator();
  }
}

function inputDigit(digit) {
  if (calculator.startNewNumber || calculator.displayNumber === '0') {
    calculator.displayNumber = digit;
    calculator.startNewNumber = false;
  } else {
    calculator.displayNumber += digit;
  }
}

function inputDecimalPoint() {
  if (calculator.startNewNumber) {
    calculator.displayNumber = '0';
    calculator.startNewNumber = false;
  }
  if (!calculator.displayNumber.includes('.')) {
    calculator.displayNumber += '.';
  }
}

function inverseNumber() {
  if (calculator.displayNumber === '0') {
    return;
  }

  // Edit the text rather than the number, so an unfinished "1." keeps its point.
  const isNegative = calculator.displayNumber.startsWith('-');
  calculator.displayNumber = isNegative
    ? calculator.displayNumber.slice(1)
    : `-${calculator.displayNumber}`;

  // Right after an operator the screen still shows the first number, so flip that too.
  if (calculator.waitingForSecondNumber && calculator.startNewNumber) {
    calculator.firstNumber = calculator.displayNumber;
  }
}

function handleOperator(operator) {
  // A second number has been typed, so finish that sum first: 1 + 2 + gives 3 +.
  if (calculator.waitingForSecondNumber && !calculator.startNewNumber) {
    performCalculation();
    if (calculator.displayNumber === ERROR_TEXT) {
      return;
    }
  }

  // Pressing another operator before typing a number just swaps it.
  calculator.operator = operator;
  calculator.waitingForSecondNumber = true;
  calculator.firstNumber = calculator.displayNumber;
  calculator.startNewNumber = true;
}

function formatResult(result) {
  // Dividing by zero gives Infinity or NaN, which are not useful on the display.
  if (!Number.isFinite(result)) {
    return ERROR_TEXT;
  }
  if (Number.isInteger(result)) {
    return String(result);
  }
  // Rounding hides binary fraction noise such as 0.1 + 0.2 = 0.30000000000000004.
  return String(Number(result.toPrecision(MAX_SIGNIFICANT_DIGITS)));
}

function performCalculation() {
  // Nothing to calculate yet, so leave the display as it is.
  if (calculator.firstNumber == null || calculator.operator == null) {
    return;
  }

  const calculate = OPERATIONS[calculator.operator];
  const result = calculate(Number(calculator.firstNumber), Number(calculator.displayNumber));

  calculator.displayNumber = formatResult(result);
  calculator.operator = null;
  calculator.firstNumber = null;
  calculator.waitingForSecondNumber = false;
  calculator.startNewNumber = true;
}

function applyInput(value) {
  clearError();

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
    case '×':
    case '÷':
      handleOperator(value);
      break;
    case '.':
      inputDecimalPoint();
      break;
    default:
      inputDigit(value);
  }
}

// Lets the Node tests load this file; browsers just use the globals above.
if (typeof module !== 'undefined') {
  module.exports = { calculator, applyInput };
}

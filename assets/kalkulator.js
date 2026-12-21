const calculator = {
  displayNumber: '0',
  operator: null,
  firstNumber: null,
  waitingForSecondNumber: false,
  startNewNumber: false,
};
 
function updateDisplay() {
  document.querySelector('#displayNumber').innerText = calculator.displayNumber;
}
 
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
}
 
function handleOperator(operator) {
  if (!calculator.waitingForSecondNumber) {
    calculator.operator = operator;
    calculator.waitingForSecondNumber = true;
    calculator.firstNumber = calculator.displayNumber;
    calculator.startNewNumber = true;
  } else {
    alert('Operator sudah ditetapkan');
  }
}
 
function performCalculation() {
  if (calculator.firstNumber == null || calculator.operator == null) {
    alert('Anda belum menetapkan operator');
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
 
 
function handleInput(value) {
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
  updateDisplay();
}

const buttons = document.querySelectorAll('.button');
for (const button of buttons) {
  button.addEventListener('click', function (event) {
    handleInput(event.currentTarget.innerText.trim());
  });
}

const KEY_TO_INPUT = {
  Enter: '=',
  '=': '=',
  Escape: 'CE',
  Delete: 'CE',
  '+': '+',
  '-': '-',
};

document.addEventListener('keydown', function (event) {
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }

  const input = /^[0-9]$/.test(event.key) ? event.key : KEY_TO_INPUT[event.key];
  if (input === undefined) {
    return;
  }

  // Stop Enter from also clicking whichever button currently has focus.
  event.preventDefault();
  handleInput(input);
});

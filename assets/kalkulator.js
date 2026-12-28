function updateDisplay() {
  document.querySelector('#displayNumber').innerText = calculator.displayNumber;
}

function handleInput(value) {
  applyInput(value);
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
  '*': '×',
  '/': '÷',
  '.': '.',
  ',': '.',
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

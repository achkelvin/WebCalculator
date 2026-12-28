# Web Calculator

A small calculator built with plain HTML, CSS and JavaScript, made while learning
DOM manipulation and event handling.

## Features

- Add, subtract, multiply and divide
- Type decimals with `.`; results are rounded so `0.1 + 0.2` gives `0.3`
- Chain operations from left to right: `2 + 3 × 4 =` gives `20`, as on a pocket calculator
- Dividing by zero shows `Error`; the next key starts over
- Typing after `=` starts a new number; `+`, `-`, `×` or `÷` keeps going from the result
- Flip the sign of the current number with `+/-`
- Clear everything with `CE`
- Keyboard support (see below)
- Responsive layout built with Flexbox

## Keyboard shortcuts

| Key                 | Action               |
| ------------------- | -------------------- |
| `0`–`9`             | enter a digit        |
| `.` or `,`          | enter a decimal point |
| `+` `-` `*` `/`     | pick an operator     |
| `Enter` or `=`      | calculate the result |
| `Escape` or `Delete`| clear everything     |

## Project layout

```
index.html              calculator markup
assets/style.css        layout and button styles
assets/calculator.js    calculator state and arithmetic, no DOM access
assets/kalkulator.js    button, keyboard and display handling
```

## How it works

All state lives in a single `calculator` object:

| Field                    | Meaning                                       |
| ------------------------ | --------------------------------------------- |
| `displayNumber`          | the text shown on the display                 |
| `operator`               | the chosen operator: `+`, `-`, `×` or `÷`     |
| `firstNumber`            | the number entered before the operator        |
| `waitingForSecondNumber` | `true` once an operator has been picked       |
| `startNewNumber`         | `true` when the next digit replaces the display |

Button clicks and key presses both go through `handleInput()`, which updates
this object with `applyInput()` and then redraws the display.

## Tests

The state logic is covered by Node's built-in test runner (Node 18 or newer),
with nothing to install:

```bash
npm test
```

## Running it

No build step is needed. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

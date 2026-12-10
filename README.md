# Web Calculator

A small calculator built with plain HTML, CSS and JavaScript, made while learning
DOM manipulation and event handling.

## Features

- Add and subtract whole numbers
- Flip the sign of the current number with `+/-`
- Clear everything with `CE`
- Responsive layout built with Flexbox

## Project layout

```
index.html           calculator markup
assets/style.css     layout and button styles
assets/kalkulator.js calculator state and button handlers
```

## How it works

All state lives in a single `calculator` object:

| Field                    | Meaning                                       |
| ------------------------ | --------------------------------------------- |
| `displayNumber`          | the text shown on the display                 |
| `operator`               | the chosen operator, `+` or `-`               |
| `firstNumber`            | the number entered before the operator        |
| `waitingForSecondNumber` | `true` once an operator has been picked       |

Each button click updates this object and then redraws the display.

## Running it

No build step is needed. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

const { test, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const { calculator, applyInput } = require('../assets/calculator.js');

// Presses the space-separated keys in order and returns what the display shows.
function press(keys) {
  keys.split(' ').forEach(applyInput);
  return calculator.displayNumber;
}

beforeEach(() => applyInput('CE'));

test('joins digits into one number without a leading zero', () => {
  assert.equal(press('0 1 2'), '12');
});

test('adds two numbers', () => {
  assert.equal(press('5 + 3 ='), '8');
});

test('subtracts two numbers', () => {
  assert.equal(press('3 - 5 ='), '-2');
});

test('chains operations', () => {
  assert.equal(press('1 + 2 + 4 ='), '7');
});

test('swaps the operator when no second number was typed', () => {
  assert.equal(press('5 + - 3 ='), '2');
});

test('starts a new number after a result', () => {
  assert.equal(press('5 + 3 = 2'), '2');
});

test('carries a result into the next operation', () => {
  assert.equal(press('5 + 3 = - 2 ='), '6');
});

test('ignores = when there is nothing to calculate', () => {
  assert.equal(press('7 ='), '7');
});

test('flips the first number right after an operator', () => {
  assert.equal(press('5 + +/- 3 ='), '-2');
});

test('CE clears a pending operation', () => {
  assert.equal(press('5 + 3 CE 4 ='), '4');
});

test('multiplies two numbers', () => {
  assert.equal(press('6 × 7 ='), '42');
});

test('divides two numbers', () => {
  assert.equal(press('8 ÷ 2 ='), '4');
});

test('works from left to right, without operator precedence', () => {
  assert.equal(press('2 + 3 × 4 ='), '20');
});

test('keeps the fraction of an uneven division in the next operation', () => {
  assert.equal(press('5 ÷ 2 = × 2 ='), '5');
});

test('shows Error when dividing by zero', () => {
  assert.equal(press('5 ÷ 0 ='), 'Error');
});

test('starts over from zero when an operator follows an error', () => {
  assert.equal(press('5 ÷ 0 = + 3 ='), '3');
});

test('flipping the sign of an error clears it', () => {
  assert.equal(press('5 ÷ 0 = +/-'), '0');
});

test('does not carry an operator over an error in a chain', () => {
  assert.equal(press('5 ÷ 0 + 3 ='), '3');
});

test('shows Error when a chained operation divides by zero', () => {
  assert.equal(press('5 ÷ 0 +'), 'Error');
});

test('types a decimal number', () => {
  assert.equal(press('1 . 5 + 2 . 2 5 ='), '3.75');
});

test('ignores a second decimal point', () => {
  assert.equal(press('1 . 5 . 2'), '1.52');
});

test('starts with 0. when the point comes first', () => {
  assert.equal(press('. 5'), '0.5');
});

test('starts a new decimal after an operator', () => {
  assert.equal(press('2 + . 5'), '0.5');
});

test('starts a new decimal after a result', () => {
  assert.equal(press('1 + 1 = . 5'), '0.5');
});

test('starts a new decimal after an error', () => {
  assert.equal(press('1 ÷ 0 = . 5'), '0.5');
});

test('keeps an unfinished decimal when flipping the sign', () => {
  assert.equal(press('1 . +/- 5'), '-1.5');
});

test('flips a negative number back to positive', () => {
  assert.equal(press('1 . 5 +/- +/-'), '1.5');
});

test('hides floating point rounding errors', () => {
  assert.equal(press('0 . 1 + 0 . 2 ='), '0.3');
});

test('keeps every digit of a large whole number', () => {
  assert.equal(press('1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 + 1 ='), '123456789012346');
});

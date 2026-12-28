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

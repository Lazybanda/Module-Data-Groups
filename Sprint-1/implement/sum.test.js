/* Sum the numbers in an array

In this kata, you will need to implement a function that sums the numerical elements of an array

E.g. sum([10, 20, 30]), target output: 60
E.g. sum(['hey', 10, 'hi', 60, 10]), target output: 80 (ignore any non-numerical elements)
*/

const sum = require("./sum.js");

// Acceptance Criteria:

test(`returns the sum for []`, () => expect(sum([])).toEqual(0));
// Given an empty array
// When passed to the sum function
// Then it should return 0

test(`returns the sum for [26]`, () => expect(sum([26])).toEqual(26));
// Given an array with just one number
// When passed to the sum function
// Then it should return that number

test(`returns the sum for [-26, -5, -26, -20]`, () =>
  expect(sum([-26, -5, -26, -20])).toEqual(-77));
// Given an array containing negative numbers
// When passed to the sum function
// Then it should still return the correct total sum

test(`returns the sum for [1.6, 3.5, 12.6, -2.1]`, () =>
  expect(sum([1.6, 3.5, 12.6, -2.1])).toEqual(15.6));
// Given an array with decimal/float numbers
// When passed to the sum function
// Then it should return the correct total sum

test(`returns the sum for [1.6, 3.5, 12.6, "jjjjjj"]`, () =>
  expect(sum([1.6, 3.5, 12.6, "jjjjjj"])).toEqual(17.7));
// Given an array containing non-number values
// When passed to the sum function
// Then it should ignore the non-numerical values and return the sum of the numerical elements

test(`returns the sum for ["kkkkkk", "jjjjjj"]`, () =>
  expect(sum(["kkkkkk", "jjjjjj"])).toEqual("No numbers in the current list"));
// Given an array with only non-number values
// When passed to the sum function
// Then it should return the least surprising value given how it behaves for all other inputs

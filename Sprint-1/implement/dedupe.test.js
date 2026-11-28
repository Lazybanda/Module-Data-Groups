const dedupe = require("./dedupe.js");
/*
Dedupe Array

📖 Dedupe means **deduplicate**

In this kata, you will need to deduplicate the elements of an array

E.g. dedupe(['a','a','a','b','b','c']) target output: ['a','b','c']
E.g. dedupe([5, 1, 1, 2, 3, 2, 5, 8]) target output: [5, 1, 2, 3, 8]
E.g. dedupe([1, 2, 1]) target output: [1, 2]
*/

// Acceptance Criteria:

test(`returns the dedupe for []`, () => expect(dedupe([])).toEqual([]));
// Given an empty array
// When passed to the dedupe function
// Then it should return an empty array

test(`returns the dedupe for ["a", 123, "MigraCode"]`, () =>
  expect(dedupe(["a", 123, "MigraCode"])).toEqual(["a", 123, "MigraCode"]));
// Given an array with no duplicates
// When passed to the dedupe function
// Then it should return a copy of the original array

test(`returns the dedupe for [5, 1, 1, 2, 3, 2, 5, 8]`, () =>
  expect(dedupe([5, 1, 1, 2, 3, 2, 5, 8])).toEqual([5, 1, 2, 3, 8]));
// Given an array with strings or numbers
// When passed to the dedupe function
// Then it should remove the duplicate values, preserving the first occurence of each element

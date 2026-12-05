// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key;
  }

  return invertedObj;
}

module.exports = invert;

// a) What is the current return value when invert is called with { a : 1 }

// b) What is the current return value when invert is called with { a: 1, b: 2 }

// c) What is the target return value when invert is called with {a : 1, b: 2}

// c) What does Object.entries return? Why is it needed in this program?
// It returns an array of arrays, and each array contains a key-value pair. This step helps us separate the properties before adding them into our new object in reverse.

// d) Explain why the current return value is different from the target output
// we can not use dot notation in this case because value is a variable else JS will read "value" or "key" as the key itself; so we use braket notation instead.

// e) Fix the implementation of invert (and write tests to prove it's fixed!)

// test are in invert.test.js

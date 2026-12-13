const invert = require("./invert.js");

// a) What is the current return value when invert is called with { "a" : 1 }

test("invert test 1", () => {
  const currentOutput = invert({ a: 1 });
  const targetOutput = { 1: "a" };

  expect(currentOutput).toEqual(targetOutput);
});

// b) What is the current return value when invert is called with { "a": 1, "b": 2 }

test("invert test 2", () => {
  const currentOutput = invert({ a: 1, b: 2 });
  const targetOutput = { 1: "a", 2: "b" };

  expect(currentOutput).toEqual(targetOutput);
});

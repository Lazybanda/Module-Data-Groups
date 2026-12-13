function sum(elements) {
  if (elements.length === 0) return 0;
  const numberArr = elements
    .filter((i) => typeof i === "number")
    .sort((a, b) => a - b);
  if (numberArr.length === 0) return "No numbers in the current list";
  return numberArr.reduce((x, y) => x + y, 0);
}

module.exports = sum;

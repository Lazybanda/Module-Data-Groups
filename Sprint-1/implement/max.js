function findMax(elements) {
  if (elements.length === 0) return -Infinity;
  const numberArr = elements
    .filter((i) => typeof i === "number")
    .sort((a, b) => a - b);
  if (numberArr.length === 0) return "No numbers in the current list";
  return numberArr[numberArr.length - 1];
}

module.exports = findMax;

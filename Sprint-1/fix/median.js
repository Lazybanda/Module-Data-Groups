// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  if (!Array.isArray(list)) return null;
  const sortedArr = list
    .filter((i) => typeof i === "number")
    .sort((a, b) => a - b);
  //console.log(sortedArr)
  if (sortedArr.length === 0) return null;
  if (sortedArr.length % 2 === 1)
    return sortedArr[Math.floor(sortedArr.length / 2)];
  //
  return (
    (sortedArr[Math.floor(sortedArr.length / 2)] +
      sortedArr[Math.floor(sortedArr.length / 2) - 1]) /
    2
  );
}

module.exports = calculateMedian;

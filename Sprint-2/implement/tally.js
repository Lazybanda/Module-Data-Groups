const ex = ["a", "a", "a", "b", "b"];

function tally(arr) {
  if (!Array.isArray(arr)) console.error("please submit an array");
  const tally = {};
  const noDuplicateArr = new Set(arr);
  //console.log(noDuplicateArr)
  noDuplicateArr.forEach(
    (item) => (tally[item] = arr.filter((i) => i === item).length)
  );

  return tally;
}

const zzz = tally(ex);

console.log(zzz);

module.exports = tally;

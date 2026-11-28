function dedupe(arr) {
  if (!Array.isArray(arr)) return null;
  let dedupArr = [];
  for (const item of arr) {
    if (!dedupArr.includes(item)) dedupArr.push(item);
  }
  return dedupArr;
}
module.exports = dedupe;

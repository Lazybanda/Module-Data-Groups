function contains(obj, x) {
  let value = false;

  for (const key in obj) {
    if (x === key) value = true;
  }
  return value;
}

module.exports = contains;

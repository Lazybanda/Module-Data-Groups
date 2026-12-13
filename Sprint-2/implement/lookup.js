//const ex = [['US', 'USD'], ['CA', 'CAD']];

function createLookup(arr) {
  const lookUp = {};

  arr.forEach((item) => (lookUp[item[0]] = item[1]));

  return lookUp;
}

//console.log(createLookup(ex));

module.exports = createLookup;

function parseQueryString(queryString) {
  const queryParams = {};
  if (queryString.length === 0) {
    return queryParams;
  }
  const indexOfEqual = queryString.indexOf("=");
  //console.log(indexOfEqual);
  const key = queryString.slice(0, indexOfEqual);
  const value = queryString.slice(indexOfEqual + 1);
  //console.log(key)
  //console.log(value)
  queryParams[key] = value;

  return queryParams;
}

module.exports = parseQueryString;

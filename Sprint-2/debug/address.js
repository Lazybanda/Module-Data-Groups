// in it's current state the code will show "undefined" for the second part of our console log, because we are trying to get the value inside an object using an index, this could work for an array but not for a object...

// This code should log out the houseNumber from the address object
// but it isn't working...
// Fix anything that isn't working

const address = {
  houseNumber: 42,
  street: "Imaginary Road",
  city: "Manchester",
  country: "England",
  postcode: "XYZ 123",
};

console.log(`My house number is ${address["houseNumber"]}`);
//console.log(`My house number is ${address.houseNumber}`);

// We have two methods to access the values of an object in this case: bracket notation or dot notation like the the ex in my comment.

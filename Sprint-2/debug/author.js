// This loop is suitable for an array, but for an object we would use a for/in loop; and then to access the values of all the properties by using bracket notation, as dot notation would not work for this case...

// This program attempts to log out all the property values in the object.
// But it isn't working. Explain why first and then fix the problem

const author = {
  firstName: "Zadie",
  lastName: "Smith",
  occupation: "writer",
  age: 40,
  alive: true,
};

for (const value in author) {
  console.log(author[value]);
}

// The code works for the first part, but it will not show the ingredients because we don't call the value of ingredients using dot notation for objects.

// This program should log out the title, how many it serves and the ingredients.
// Each ingredient should be logged on a new line
// How can you fix it?

const recipe = {
  title: "bruschetta",
  serves: 2,
  ingredients: ["olive oil", "tomatoes", "salt", "pepper"],
};

console.log(`${recipe.title} serves ${recipe.serves}
  ingredients:
  ${recipe.ingredients.map((i) => `${i} \n`)}`);

// Shared character-site browser script. Implementation pending for Week 8.
// Complete the specification, test plan, and build plan before implementing.

//Script for Name Greeting

console.log("Hello, World!");

const form = document.querySelector("#greeting-form");
const input = document.querySelector("#name");
const feedback = document.querySelector("#feedback");

function handleWelcomeSubmit(event) {
  event.preventDefault();
  const name = input.value.trim();
  if (name === "") {
    feedback.textContent = "Please enter your name.";
  } else {
    feedback.textContent =
      "Hoo-hoo! " + name + ", are you ready to bake with me?";
  }
}

form.addEventListener("submit", handleWelcomeSubmit);

//Script for Recipes

const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const recipeList = document.querySelector("#recipe-list");
const resultStatus = document.querySelector("#result-status");
const recipes = [
  { title: "Chicken Pot Pie", topic: "Main Course", minutes: 60 },
  { title: "Apple Pie", topic: "Dessert", minutes: 120 },
  { title: "Chicken and Dumplings", topic: "Appetizer", minutes: 45 },
];

function findRecipes(items, query) {
  const normalizedQuery = query.trim().toLowerCase();
  const matches = [];

  for (const recipe of items) {
    if (recipe.title.toLowerCase().includes(normalizedQuery)) {
      matches.push(recipe);
    }
  }

  return matches;
}

function renderRecipes(items) {
  recipeList.replaceChildren();

  for (const recipe of items) {
    const listItem = document.createElement("li");
    listItem.textContent =
      recipe.title + " — " + recipe.topic + ", " + recipe.minutes + " minutes";
    recipeList.append(listItem);
  }

  resultStatus.textContent = "Recipes found: " + items.length;
}

function handleSearchSubmit(event) {
  event.preventDefault();
  const matches = findRecipes(recipes, searchInput.value);
  renderRecipes(matches);
}

searchForm.addEventListener("submit", handleSearchSubmit);
renderRecipes(recipes);

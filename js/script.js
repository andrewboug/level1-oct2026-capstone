// Shared character-site browser script. Implementation pending for Week 8.
// Complete the specification, test plan, and build plan before implementing.
console.log("Hello, World!");

const form = document.querySelector("#greeting-form");
const input = document.querySelector("#name");
const feedback = document.querySelector("#feedback");

function handleSubmit(event) {
  event.preventDefault();
  const name = input.value.trim();
  if (name === "") {
    feedback.textContent = "Please enter your name.";
  } else {
    feedback.textContent =
      "Hoo-hoo! " + name + ", are you ready to bake with me?";
  }
}

form.addEventListener("submit", handleSubmit);

// ======== Step 1: Setting up the flashcard topic

// Select the `.topic-heading` element
const topicHeading = document.querySelector(".topic-heading");

// Create a function named `getHeading` that will `prompt()` the user for a topic
// heading and return it. If the user failed to enter a value (e.g. pressed enter
// without typing anything), then assign the default heading "My Flashcards"
function getHeading() {
  let heading = prompt("Enter a flashcard topic:");
  if (!heading || heading.trim() === "") {
    heading = "My Flashcards";
  }
  return heading;
}

// Use the function you just created to display the heading in the topic heading element
topicHeading.innerText = getHeading();

// ======== Step 2: Adding terms and definitions

const flashcardsContainer = document.querySelector(".flashcards");

// Repeatedly prompt the user for new terms and definitions for flashcards.
// If the user enters an empty term or definition, display an `alert()` with an
// error message and re-prompt them for the missing value. Use a `confirm()`
// to determine whether to continue prompting or to end the loop.
let keepGoing = true;
while (keepGoing) {
  let term = prompt("Enter a term for your flashcard:");
  if (!term || term.trim() === "") {
    alert("Term cannot be empty!");
    continue;
  }

  let definition = prompt("Enter the definition for this term:");
  if (!definition || definition.trim() === "") {
    alert("Definition cannot be empty!");
    continue;
  }

  // ======== Step 3: Displaying flashcards

  // Within the loop, once the user has entered both a term and a definition,
  // add a new flashcard to the `.flashcards` element.
  const card = document.createElement("section");
  card.classList.add("card");

  const h3 = document.createElement("h3");
  h3.classList.add("term");
  h3.textContent = term;

  const p = document.createElement("p");
  p.classList.add("definition");
  p.textContent = definition;

  card.appendChild(h3);
  card.appendChild(p);

  flashcardsContainer.appendChild(card);

  // Ask if they want to continue adding
  keepGoing = confirm("Would you like to add another flashcard?");
}

// ======== Step 4: Clearing flashcards

// Use a timer to give the user 15 seconds to look over their cards and
// decide if they would like to keep them or not.
setTimeout(() => {
  // At the end of the 15 second period, `confirm()` whether the user would like clear the cards and
  // start over, or leave the page as it is.
  if (confirm("Would you like to clear all flashcards and start over?")) {
    // If the user chooses to clear and start over, use the `location` to reload the page
    location.reload();
  }
}, 15000);
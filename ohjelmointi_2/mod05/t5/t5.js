"use strict";
const jokeForm = document.querySelector("#joke-form");
const queryInput = document.querySelector("#query");
const jokeContainer = document.querySelector("#jokes");

function showJoke(jokes) {
  jokeContainer.innerHTML = "";

  if (!Array.isArray(jokes) || jokes.length === 0) {
    jokeContainer.textContent = "Hakusanalla ei löytynyt vitsejä.";
    return;
  }

  for (const joke of jokes) {
    const article = document.createElement("article");
    const paragraph = document.createElement("p");
    paragraph.textContent = joke.value;

    article.appendChild(paragraph);
    jokeContainer.appendChild(article);
  }
}

jokeForm.addEventListener("submit", async function (evt) {
  //estää lomakkeen oletustoiminnon (sivun uudelleenlatauksen)
  evt.preventDefault();
  //haetaan input elementin arvo
  const value_from_input = queryInput.value.trim();
  if (!value_from_input) return;
  try {
    const response = await fetch(
      `https://api.chucknorris.io/jokes/search?query=${value_from_input}`,
    );
    if (!response.ok) {
      throw new Error(`${response.status}`);
    }
    const jsonData = await response.json();
    console.log(jsonData);
    showJoke(jsonData.result);
  } catch (error) {
    console.error("Virhe haettaessa tietoja", error);
  }
});

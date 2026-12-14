"use strict";
const tvShowForm = document.querySelector("form");
const queryInput = document.querySelector("#query");

tvShowForm.addEventListener("submit", async function (evt) {
  //estää lomakkeen oletustoiminnon (sivun uudelleenlatauksen)
  evt.preventDefault();
  //haetaan input elementin arvo
  const value_from_input = document.querySelector("input[name=query]").value;
  try {
    //virheenkäsittely try/catch/finally
    const response = await fetch(
      `https://api.tvmaze.com/search/shows?q=${value_from_input}`,
    );
    const jsonData = await response.json();
    console.log(jsonData);
  } catch (error) {
    console.error("Virhe haettaessa tietoja", error);
  }
});

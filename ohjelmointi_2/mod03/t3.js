"use strict";

const luettelo = document.getElementById("target");
const ul = document.createElement("ul");

const lkm = 6;
const koirat = [];

for (let i = 0; i < lkm; i++) {
  const syote = prompt(`Anna koiran ${i + 1} nimi:`);
  if (syote == null) {
    break;
  }
  const nimi = syote.trim();
  if (nimi !== "") {
    koirat.push(nimi);
  }
}

koirat.sort((a, b) => a.localeCompare(a, "fi"));

koirat.forEach((nimi) => {
  const li = document.createElement("li");
  li.textContent = nimi;
  ul.appendChild(li);
});

luettelo.replaceChildren(ul);

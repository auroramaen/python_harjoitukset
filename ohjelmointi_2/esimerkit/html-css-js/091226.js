// const student = {
//   firstName: "Matti",
//   lastName: "Meikalainen",
//   studentId: "012345",
//   credits: 160,
//   hasleft: function () {
//     return 240 - this.credits;
//   },
// };

// console.log(
//   "Opiskelijalta " +
//     student.firstName +
//     " puuttuu " +
//     student.hasleft() +
//     " opintopistettä",
// );

// const greeting = `Hei, nimeni on ${student.firstName}`;
// console.log(greeting);

// student.adress = "Koulutie";
// console.log(student);

// function greet(text, times) {
//   for (let i = 1; i <= times; i++) {
//     console.log(text + " " + i + ". kerran!");
//   }
//   return;
// }
// greet("Hei", 5);

// function laskeSumma(first, second) {
//   const result = first * second + second * first;
//   return result;
// }

// const num1 = prompt("Anna luku:");
// const num2 = prompt("Anna luku:");
// const summa = laskeSumma(num1, num2);
// console.log("Lukujen " + num1 + " ja " + num2 + " neliösumma on " + summa);

// const n1 = 3;

// function hello() {
//   var n2 = 5;

//   if (n2 > 0) {
//     var n4 = 9;
//   }
//   console.log(n1);
//   console.log(n2);
//   //console.log(n3);
//   console.log(n4);
// }

// hello();

// function grow(array) {
//   for (let i = 0; i < array.length; i++) {
//     array[i]++;
//   }
//   return;
// }

// const numbers = [5, 6, 7];
// grow(numbers);
// console.log(numbers[0] + " " + numbers[1] + " " + numbers[2]);

// const ageStr = "23";
// const moneyStr = "15.48";

// const age = parseInt(ageStr);
// const money = parseFloat(moneyStr);

// console.log(age + " " + money);

// function doLottery(numbers, num) {
//   const row = [];
//   let r;
//   for (let i = 0; i < num; i++) {
//     let ok = false;

//     while (!ok) {
//       ok = true;
//       r = Math.floor(Math.random() * numbers) + 1;
//       for (let j = 0; j < i + 1; j++) {
//         if (row[j] === r) {
//           ok = false;
//         }
//       }
//     }
//     row[i] = r;
//   }
//   return row;
// }

// const lottery = doLottery(40, 7);
// for (let i = 0; i < lottery.length; i++) {
//   console.log(lottery[i]);
// }

// const ikä = prompt("Anna ikäsi: ");
// if (ikä < 18) {
//   console.log("Olet alaikäinen");
// }

// setTimeout(function () {
//   console.log("Tämä viesti tulostetaan kerran 2,5 sekunnin kuluttua");
// }, 2500);

// async function fetchData() {
//   try {
//     const response = await fetch(
//       "https://api.tvmaze.com/search/shows?q=emmerdale",
//     );
//     if (!response.ok) {
//       // Tarkistetaan, onnistuiko pyyntö (tilakoodi 200–299)
//       throw new Error("HTTP-virhe! Tilakoodi: " + response.status);
//     }
//     const data = await response.json();
//     console.log("Haettu data:", data);
//     return data; // Palauttaa lupauksen, joka ratkeaa dataksi
//   } catch (error) {
//     console.error("Virhe datan haussa:", error);
//   }
// }
// fetchData();
// console.log("Tämä viesti tulostetaan ennen kuin data on haettu");

// async function main() {
//   const data = await fetchData(); // Odotetaan, että fetchData-funktion palauttama lupaus ratkeaa
//   console.log("Data fetchData-funktiolta:", data);
// }
// main();

"use strict";
const answer = confirm("Jokin kysymys");

// vastauksen tulostus konsoliin
console.log(answer);

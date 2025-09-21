function validateInput(e) {
  const allowedKeys = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
  const userInput = e.key;
  let inputElement = e.target;
  console.log(userInput);
  const regex = /^[0-9]$/;

  if (!regex.test(userInput) && !allowedKeys.includes(userInput)) {
    e.preventDefault();
  }

  if (parseInt(inputElement.value + userInput) > 100) {
    e.preventDefault();
    inputElement.value = 100;
  }
}

function calculateTokens(e) {
  const inputElement = document.getElementById("input");
  const outputElement = document.getElementById("output");

  let number = inputElement.value;
  const countryTokens = [20, 10, 5, 2, 1];

  if (number === "") {
    number = 0;
  }
  try {
    number = parseInt(number);
  } catch (error) {
    outputElement.innerHTML =
      "<br>Please enter a valid number.<br>(e.g. 45)<br>Also please let me know how you got past validation.";
    return;
  }

  if (parseInt(number) < 20) {
    outputElement.innerHTML = "<br>Please enter a number between 20 and 100.";
    return;
  }

  outputElement.innerHTML = "<br>";
  // Cycles through all token values
  for (let i = 0; i < countryTokens.length; i++) {
    const tokenValue = countryTokens[i];
    const tokenCount = Math.floor(number / tokenValue);
    if (tokenCount === 0) continue; // Skip if no tokens of this value
    outputElement.innerHTML += `${tokenCount} x ${tokenValue} Token${
      tokenCount > 1 ? "s" : "" // Adds an s if more than 1
    }<br>`;
    number = number % tokenValue;
  }
  outputElement.innerHTML += `<br>Makes a total of ${inputElement.value}`
}

// document.addEventListener("DOMContentLoaded", function () {});

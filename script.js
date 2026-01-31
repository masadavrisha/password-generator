const resultField = document.getElementById("result");
const copyButton = document.getElementById("copyBtn");
const slider = document.getElementById("lengthSlider");
const lengthText = document.getElementById("lengthValue");
const generateButton = document.getElementById("generateBtn");

const upperOpt = document.getElementById("upperOpt");
const lowerOpt = document.getElementById("lowerOpt");
const numberOpt = document.getElementById("numberOpt");
const symbolOpt = document.getElementById("symbolOpt");

const strengthBar = document.getElementById("strengthBar");

const SYMBOLS = "!@#$%^&*()_+=-{}[]<>?/";

// update slider display
lengthText.textContent = slider.value;

slider.addEventListener("input", () => {
  lengthText.textContent = slider.value;
});

// random generators
function randomUpper() {
  return String.fromCharCode(Math.floor(Math.random() * 26) + 65);
}

function randomLower() {
  return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
}

function randomNumber() {
  return Math.floor(Math.random() * 10).toString();
}

function randomSymbol() {
  return SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
}

// strength logic
function updateStrength(password) {
  let score = 0;

  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) strengthBar.style.background = "red";
  else if (score === 2 || score === 3) strengthBar.style.background = "orange";
  else strengthBar.style.background = "limegreen";
}

// password generation
generateButton.addEventListener("click", () => {

  let selectedFunctions = [];

  if (upperOpt.checked) selectedFunctions.push(randomUpper);
  if (lowerOpt.checked) selectedFunctions.push(randomLower);
  if (numberOpt.checked) selectedFunctions.push(randomNumber);
  if (symbolOpt.checked) selectedFunctions.push(randomSymbol);

  if (selectedFunctions.length === 0) {
    alert("Please select at least one option!");
    return;
  }

  let finalPassword = "";
  const length = parseInt(slider.value);

  for (let i = 0; i < length; i++) {
    const randomFunc = selectedFunctions[Math.floor(Math.random() * selectedFunctions.length)];
    finalPassword += randomFunc();
  }

  resultField.value = finalPassword;
  updateStrength(finalPassword);
});

// copy functionality
copyButton.addEventListener("click", () => {
  if (!resultField.value) return;

  navigator.clipboard.writeText(resultField.value);
  copyButton.textContent = "Copied!";
  setTimeout(() => {
    copyButton.textContent = "Copy";
  }, 1500);
});
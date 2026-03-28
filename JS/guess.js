// Setting Game Name
let gameName = "Guess The Word";
document.title = gameName;
document.querySelector("h1").textContent = gameName;
document.querySelector("footer").textContent =
  `${gameName} Created By El-Bssawy`;

// Manage Words
const words = [
  "play",
  "code",
  "game",
  "html",
  "java",
  "node",
  "data",
  "loop",
  "task",
  "edit",
  "grid",
  "flex",
  "time",
  "user",
  "form",
  "icon",
  "link",
  "list",
  "menu",
  "page",
  "font",
  "text",
  "bold",
  "card",
  "dark",
  "mode",
  "push",
  "pull",
  "repo",
  "team",
  "work",
  "goal",
  "test",
  "safe",
  "lock",
  "keys",
  "tabs",
  "head",
  "foot",
  "main",
  "side",
  "body",
  "wrap",
  "cols",
  "rows",
  "array",
  "scope",
  "event",
  "click",
  "input",
  "mouse",
  "hover",
  "color",
  "local",
  "slice",
  "maped",
  "filtr",
  "fetch",
  "class",
  "const",
  "arrow",
  "while",
  "break",
  "parse",
  "value",
  "index",
  "query",
  "style",
  "width",
  "align",
  "float",
  "clear",
  "shade",
  "image",
  "video",
  "audio",
  "model",
  "logic",
  "build",
  "debug",
  "stack",
  "queue",
  "token",
  "cache",
  "state",
  "react",
  "vuejs",
  "object",
  "string",
  "number",
  "random",
  "length",
  "concat",
  "repeat",
  "filter",
  "reduce",
  "maping",
  "asyncs",
  "import",
  "export",
  "module",
  "script",
  "server",
  "client",
  "layout",
  "margin",
  "radius",
  "shadow",
  "button",
  "select",
  "option",
  "submit",
  "scroll",
  "resize",
  "window",
  "screen",
  "global",
  "strict",
  "syntax",
  "method",
  "return",
  "switch",
  "throws",
  "errors",
  "handle",
  "listen",
  "attach",
  "detach",
  "render",
  "default",
  "closure",
  "declare",
  "iterate",
  "animate",
  "mouseup",
  "backend",
  "history",
  "request",
];

// Setting Game Option
let wordToGuess = "";
wordToGuess = words[Math.floor(Math.random() * words.length)].toLowerCase();
let wordArray = Array.from(wordToGuess).length;
let currentTry = 1;
let numbersOfTries = 6;
let numberOfHints = 2;
let numberOfLetters = wordArray;

console.log(wordToGuess);

let messageArea = document.querySelector(".message");

window.onload = generateInput;

function generateInput() {
  const inputsContainer = document.querySelector(".inputs");
  // Create Main Try Div
  for (let i = 1; i <= numbersOfTries; i++) {
    const tryDiv = document.createElement("div");
    tryDiv.classList.add(`try-${i}`);
    tryDiv.innerHTML = `<span>Try ${i}</span>`;
    const inputDiv = document.createElement("div");
    inputDiv.className = "input-div";
    tryDiv.appendChild(inputDiv);

    if (i !== 1) tryDiv.classList.add("disabled-inputs");

    // Create Inputs
    for (let j = 1; j <= numberOfLetters; j++) {
      const input = document.createElement("input");
      input.type = "text";
      input.id = `guess-${i}-letter-${j}`;
      input.setAttribute("maxlength", "1");
      inputDiv.append(input);
    }
    inputsContainer.appendChild(tryDiv);
  }
  // Focus On First Input In Frist Try
  inputsContainer.children[0].children[1].children[0].focus();
  // Disabled All Inputs Except First One
  const inputsInDisabeldDiv = document.querySelectorAll(
    ".disabled-inputs input",
  );
  inputsInDisabeldDiv.forEach((input) => (input.disabled = true));

  const inputs = document.querySelectorAll("input");
  inputs.forEach((input, index) => {
    // Convert Input To Uppercase
    input.addEventListener("input", function () {
      this.value = this.value.toUpperCase();
      const nextInupt = inputs[index + 1];
      if (nextInupt) nextInupt.focus();
    });

    input.addEventListener("keydown", function (e) {
      const currentIndex = Array.from(inputs).indexOf(e.target);
      if (e.key === "ArrowRight") {
        const nextInput = currentIndex + 1;
        if (nextInput < inputs.length) inputs[nextInput].focus();
      }

      if (e.key === "ArrowLeft") {
        const prevInput = currentIndex - 1;
        if (prevInput >= 0) inputs[prevInput].focus();
      }

      // Manage Enter
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          handleGuess();
        }
      });
    });
  });
}

// Manage Guess
const guessButton = document.querySelector(".check");

guessButton.addEventListener("click", handleGuess);
function handleGuess() {
  let successGuess = true;
  for (let i = 1; i <= numberOfLetters; i++) {
    const inputField = document.querySelector(
      `#guess-${currentTry}-letter-${i}`,
    );
    const letter = inputField.value.toLowerCase();
    const actualLetter = wordToGuess[i - 1];

    // Game Logic
    if (letter === actualLetter) {
      // Letter Is Correct And In Correct Place
      inputField.classList.add("yes-in-place");
    } else if (wordToGuess.includes(letter) && letter !== "") {
      // Letter Is Correct But Not In Correct Place
      inputField.classList.add("not-in-place");
      successGuess = false;
    } else {
      // Letter Is Wrong
      inputField.classList.add("no");
      successGuess = false;
    }
  }

  // Check If User Win Or Lose
  if (successGuess) {
    messageArea.innerHTML = `<p>You Win The Word Is <span>${wordToGuess}</span></p>`;
    if (numberOfHints === 2) {
      messageArea.innerHTML = `<p>Congratz You Didn't Use Hints</p>`;
    }
    // Add Disabled Class On All Divs
    let allTries = document.querySelectorAll(".inputs > div");
    allTries.forEach((tryDiv) => tryDiv.classList.add("disabled-inputs"));
    // Disabled Check Button
    guessButton.disabled = true;
    getHintButton.disabled = true;
  } else {
    document
      .querySelector(`.try-${currentTry}`)
      .classList.add("disabled-inputs");
    const currentTryInputs = document.querySelectorAll(
      `.try-${currentTry} input`,
    );
    currentTryInputs.forEach((input) => (input.disabled = true));

    currentTry++;

    const nextTryInputs = document.querySelectorAll(`.try-${currentTry} input`);
    nextTryInputs.forEach((input) => (input.disabled = false));

    let ele = document.querySelector(`.try-${currentTry}`);
    if (ele) {
      document
        .querySelector(`.try-${currentTry}`)
        .classList.remove("disabled-inputs");
      ele.children[1].children[0].focus();
    } else {
      // Disabled Check Button
      guessButton.disabled = true;
      getHintButton.disabled = true;
      messageArea.innerHTML = `<p>You Lose The Word Is <span>${wordToGuess}</span></p>`;
    }
  }
}

// Mangae Hints
document.querySelector(".hint span").innerHTML = numberOfHints;
const getHintButton = document.querySelector(".hint");

getHintButton.addEventListener("click", getHint);
function getHint() {
  if (numberOfHints > 0) {
    numberOfHints--;
    document.querySelector(".hint span").innerHTML = numberOfHints;
  }
  if (numberOfHints === 0) {
    getHintButton.disabled = true;
  }
  const enabledInputs = document.querySelectorAll("input:not([disabled])");
  const emptyEnabledInputs = Array.from(enabledInputs).filter(
    (input) => input.value === "",
  );
  if (emptyEnabledInputs.length > 0) {
    const randomIndex = Math.floor(Math.random() * emptyEnabledInputs.length);
    const randomInput = emptyEnabledInputs[randomIndex];
    const indexToFill = Array.from(enabledInputs).indexOf(randomInput);
    if (indexToFill !== -1) {
      randomInput.value = wordToGuess[indexToFill].toUpperCase();
    }
  }
}

// Manage Backspace
document.addEventListener("keydown", handleBackspace);
function handleBackspace(e) {
  if (e.key === "Backspace") {
    const inputs = document.querySelectorAll("input:not([disabled])");
    const currentIndex = Array.from(inputs).indexOf(document.activeElement);
    if (currentIndex > 0) {
      const currentInput = inputs[currentIndex];
      const prevInput = inputs[currentIndex - 1];
      currentInput.value = "";
      prevInput.value = "";
      prevInput.focus();
    }
  }
}

// Manage Another Word
const otherWord = document.querySelector(".another-one");
otherWord.addEventListener("click", () => {
  window.location.reload();
});

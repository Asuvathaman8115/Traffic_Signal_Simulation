let timerEl = document.getElementById("timer");
let resultEl = document.getElementById("result");
let quoteDisplayEl = document.getElementById("quoteDisplay");
let textAreaEl = document.getElementById("quoteInput");
let submitBtnEl = document.getElementById("submitBtn");
let resetBtnEl = document.getElementById("resetBtn");
let spinner = document.getElementById("spinner");
let wpmEl = document.getElementById("wpm");
let accuracyEl = document.getElementById("accuracy");
let charCountEl = document.getElementById("charCount");

let intervalId;
let countdown = 0;
let startTime = 0;
let quoteText = "";

function startTimer() {
  clearInterval(intervalId);
  startTime = Date.now();
  intervalId = setInterval(function () {
    countdown = Math.floor((Date.now() - startTime) / 1000);
    timerEl.textContent = countdown;
    updateStats();
  }, 1000);
}

function stopTimer() {
  clearInterval(intervalId);
  updateStats();
}

function updateStats() {
  // Calculate WPM (assuming 5 characters per word)
  const typedText = textAreaEl.value;
  const words = typedText
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);
  const wpm = countdown > 0 ? Math.round((words.length / countdown) * 60) : 0;
  wpmEl.textContent = wpm;

  // Calculate accuracy
  let correctChars = 0;
  for (let i = 0; i < Math.min(typedText.length, quoteText.length); i++) {
    if (typedText[i] === quoteText[i]) {
      correctChars++;
    }
  }
  const accuracy =
    typedText.length > 0
      ? Math.round((correctChars / typedText.length) * 100)
      : 0;
  accuracyEl.textContent = accuracy + "%";

  // Character count
  charCountEl.textContent = typedText.length;
}

function submitFormData() {
  spinner.classList.remove("d-none");
  let options = {
    method: "GET",
  };
  let url = "https://apis.ccbp.in/random-quote";
  fetch(url, options)
    .then(function (response) {
      spinner.classList.add("d-none");
      return response.json();
    })
    .then(function (jsonData) {
      quoteText = jsonData.content;
      quoteDisplayEl.textContent = quoteText;
      textAreaEl.value = "";
      resultEl.textContent = "";
      resultEl.classList.remove("success", "error");
      countdown = 0;
      timerEl.textContent = countdown;
      startTimer();
      updateStats();
    });
}

submitBtnEl.addEventListener("click", function (event) {
  event.preventDefault();
  if (textAreaEl.value === quoteDisplayEl.innerText) {
    stopTimer();
    resultEl.innerText = `Congratulations! You typed the text correctly in ${countdown} seconds`;
    resultEl.classList.add("success");
    resultEl.classList.remove("error");
  } else {
    resultEl.innerText = "You typed an incorrect sentence. Try again!";
    resultEl.classList.add("error");
    resultEl.classList.remove("success");
  }
});

resetBtnEl.addEventListener("click", function () {
  textAreaEl.value = "";
  resultEl.textContent = "";
  resultEl.classList.remove("success", "error");
  countdown = 0;
  timerEl.textContent = countdown;
  stopTimer();
  submitFormData();
});

textAreaEl.addEventListener("input", updateStats);

// Initialize the app
submitFormData();

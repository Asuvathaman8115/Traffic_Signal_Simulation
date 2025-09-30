let stopLightElement = document.getElementById("stopButton");
let stopButtonElement = document.getElementById("stopLight");

let readyLightElement = document.getElementById("readyButton");
let readyButtonElement = document.getElementById("readyLight");

let goLightElement = document.getElementById("goButton");
let goButtonElement = document.getElementById("goLight");

function stopLightClickButton() {
  stopLightElement.style.backgroundColor = "#cf1124";
  stopButtonElement.style.backgroundColor = "#cf1124";

  readyLightElement.style.backgroundColor = "#1f1d41";
  readyButtonElement.style.backgroundColor = "#4b5069";

  goLightElement.style.backgroundColor = "#1f1d41";
  goButtonElement.style.backgroundColor = "#4b5069";
}

function readyLightClickButton() {
  stopLightElement.style.backgroundColor = "#1f1d41";
  stopButtonElement.style.backgroundColor = "#4b5069";

  readyLightElement.style.backgroundColor = "#f7c948";
  readyButtonElement.style.backgroundColor = "#f7c948";

  goLightElement.style.backgroundColor = "#1f1d41";
  goButtonElement.style.backgroundColor = "#4b5069";
}

function goLightClickButton() {
  stopLightElement.style.backgroundColor = "#1f1d41";
  stopButtonElement.style.backgroundColor = "#4b5069";

  readyLightElement.style.backgroundColor = "#1f1d41";
  readyButtonElement.style.backgroundColor = "#4b5069";

  goLightElement.style.backgroundColor = "#199473";
  goButtonElement.style.backgroundColor = "#199473";
}

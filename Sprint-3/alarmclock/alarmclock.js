const timerDisplayEl = document.getElementById("timeRemaining");
const timerEl = document.getElementById("alarmSet");
let timer = null;

function setAlarm() {
  let time = timerEl.value;

  let min = String(Math.floor(time / 60)).padStart(2, "0");
  let seconds = String(time % 60).padStart(2, "0");
  timerDisplayEl.innerText = `Time Remaining: ${min}:${seconds}`;

  timer = setInterval(() => {
    if (time <= 0) {
      clearInterval(timer);
      playAlarm();
      return;
    }
    time--;

    let min = String(Math.floor(time / 60)).padStart(2, "0");
    let seconds = String(time % 60).padStart(2, "0");
    timerDisplayEl.innerText = `Time Remaining: ${min}:${seconds}`;
  }, 1000);
}

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;

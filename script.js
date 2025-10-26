const display = document.getElementById("display");
const controlBtn = document.getElementById("control");
const resetBtn = document.getElementById("reset");
const statusText = document.getElementById("status");

let timer = null;
let seconds = 0;
let running = false;

// Format time hh:mm:ss
function formatTime(sec) {
  const hrs = Math.floor(sec / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  const secs = sec % 60;
  return (
    (hrs < 10 ? "0" + hrs : hrs) +
    ":" +
    (mins < 10 ? "0" + mins : mins) +
    ":" +
    (secs < 10 ? "0" + secs : secs)
  );
}

// Start/Stop toggle
function toggleTimer() {
  if (!running) {
    running = true;
    statusText.textContent = "Running";
    controlBtn.textContent = "stop";
    timer = setInterval(() => {
      seconds++;
      display.textContent = formatTime(seconds);
    }, 1000);
  } else {
    running = false;
    statusText.textContent = "PAUSED";
    controlBtn.textContent = "start";
    clearInterval(timer);
  }
}

// Reset function
function resetTimer() {
  clearInterval(timer);
  running = false;
  seconds = 0;
  display.textContent = "00:00:00";
  statusText.textContent = "CLEAR";
  controlBtn.textContent = "start/stop";
}

// Button listeners
controlBtn.addEventListener("click", toggleTimer);
resetBtn.addEventListener("click", resetTimer);

let timer;
let totalSeconds = 0;
let isPaused = false;

function updateDisplay() {
  let hrs = Math.floor(totalSeconds / 3600);
  let mins = Math.floor((totalSeconds % 3600) / 60);
  let secs = totalSeconds % 60;
  document.getElementById("display").textContent =
    `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function startTimer() {
  if (timer) return;

  if (!isPaused) {
    const hours = parseInt(document.getElementById("hours").value) || 0;
    const minutes = parseInt(document.getElementById("minutes").value) || 0;
    const seconds = parseInt(document.getElementById("seconds").value) || 0;
    totalSeconds = hours * 3600 + minutes * 60 + seconds;
  }

  if (totalSeconds <= 0) return;

  timer = setInterval(() => {
    if (totalSeconds <= 0) {
      clearInterval(timer);
      timer = null;
      document.getElementById("alarm").play();
    } else {
      totalSeconds--;
      updateDisplay();
    }
  }, 1000);

  updateDisplay();
  isPaused = false;
}

function pauseTimer() {
  if (timer) {
    clearInterval(timer);
    timer = null;
    isPaused = true;
  }
}

function resetTimer() {
  clearInterval(timer);
  timer = null;
  isPaused = false;
  totalSeconds = 0;
  updateDisplay();
  document.getElementById("hours").value = "";
  document.getElementById("minutes").value = "";
  document.getElementById("seconds").value = "";
}

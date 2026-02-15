let focusTime = 25 * 60;
let breakTime = 5 * 60;

let timeLeft = focusTime;
let timerInterval = null;
let isRunning = false;

const timerDisplay = document.getElementById("timer");
const modeLabel = document.getElementById("mode-label");

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent =
        `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

function startTimer() {
    if (isRunning) return;
    isRunning = true;

    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            clearInterval(timerInterval);
            isRunning = false;
            alert("Session complete!");
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    isRunning = false;
}

function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;

    if (modeLabel.textContent === "Focus Session") {
        timeLeft = focusTime;
    } else {
        timeLeft = breakTime;
    }
    updateDisplay();
}

function setFocus() {
    pauseTimer();
    modeLabel.textContent = "Focus Session";
    timeLeft = focusTime;
    updateDisplay();
}

function setBreak() {
    pauseTimer();
    modeLabel.textContent = "Break Session";
    timeLeft = breakTime;
    updateDisplay();
}

updateDisplay();

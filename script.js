
const keyboardInput = document.getElementById("keyboardInput");

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const downloadBtn = document.getElementById("downloadBtn");
const clearBtn = document.getElementById("clearBtn");

const logDisplay = document.getElementById("logDisplay");
const keyCount = document.getElementById("keyCount");
const logStatus = document.getElementById("logStatus");

let logs = [];
let isLogging = false;

// Start logging
startBtn.addEventListener("click", function () {
    isLogging = true;
    logDisplay.textContent = "Logging started...";
    logStatus.textContent = "ACTIVE";
logStatus.style.color = "#22c55e";
    keyboardInput.focus();
});

// Stop logging
stopBtn.addEventListener("click", function () {
    isLogging = false;
    logDisplay.textContent += "\nLogging stopped.";
    logStatus.textContent = "STOPPED";
logStatus.style.color = "#ef4444";
});

// Record keys in the testing textbox
keyboardInput.addEventListener("keydown", function (event) {
    if (!isLogging) return;

    const entry = event.key === " " ? "SPACE" : event.key;

    const time = new Date().toLocaleTimeString();

logs.push(`${time} - ${entry}`);

    logDisplay.textContent = logs.join("\n");

    keyCount.textContent = logs.length;
});

// Download logs
downloadBtn.addEventListener("click", function () {
    if (logs.length === 0) {
        alert("No logs available!");
        return;
    }

    const content = logs.join("\n");

    const file = new Blob([content], {
        type: "text/plain"
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(file);
    link.download = "keyboard-logs.txt";

    link.click();

    URL.revokeObjectURL(link.href);
});

// Clear logs
clearBtn.addEventListener("click", function () {
    logs = [];
    logDisplay.textContent = "Logs cleared.";
    logStatus.textContent = "CLEARED";
logStatus.style.color = "#ef4444";
    keyCount.textContent = "0";
    keyboardInput.value = "";
});


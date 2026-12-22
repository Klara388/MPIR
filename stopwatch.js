

let seconds = 0;
let totalSeconds = 0;
let timer = null;


function formatTime(time) {
    let h = Math.floor(time / 3600);
    let m = Math.floor((time % 3600) / 60);
    let s = time % 60;

    return String(h).padStart(2, "0") + ":" +
           String(m).padStart(2, "0") + ":" +
           String(s).padStart(2, "0");
}


function updateDisplay() {
    document.getElementById("display").textContent =
        formatTime(seconds);

    document.getElementById("total").textContent =
        formatTime(totalSeconds);
}


function start() {
    if (timer === null) {
        timer = setInterval(function() {
            seconds++;
            totalSeconds++;
            updateDisplay();
        }, 1000);
    }
}


function pause() {
    clearInterval(timer);
    timer = null;
}


function reset() {
    pause();
    seconds = 0;
    updateDisplay();
}


let mili = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

let timer;

let miliDisplay = document.getElementById('mili');
let secondsDisplay = document.getElementById('seconds');
let minutesDisplay = document.getElementById('minutes');
let hoursDisplay = document.getElementById('hour');

function updateDisplay() {
    miliDisplay.innerHTML = mili;
    secondsDisplay.innerHTML = seconds;
    minutesDisplay.innerHTML = minutes;
    hoursDisplay.innerHTML = hours;
}

function start() {
    if (timer) return;

    timer = setInterval(() => {
        mili++;

        if (mili >= 100) {
            seconds++;
            mili = 0;
        }

        if (seconds >= 60) {
            minutes++;
            seconds = 0;
        }

        if (minutes >= 60) {
            hours++;
            minutes = 0;
        }

        updateDisplay();

    }, 10);
}

function stop() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    stop();

    seconds = 0;
    mili = 0;
    minutes = 0;
    hours = 0;

    updateDisplay()
}



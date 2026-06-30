let time = 10;
let timer = document.getElementById("timer");
let intervalId = setInterval(() => {
    timer.innerText = time;
    time--;
    if (time < 0) {
        clearInterval(intervalId);
    }
}, 1000);
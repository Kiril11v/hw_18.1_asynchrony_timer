let seconds = 25;
let minutes = 1;

function countDown() {
    const secondsEl = document.querySelector('#countSeconds');
    const minutesEl = document.querySelector('#countMinute');

    secondsEl.innerText = String(seconds).padStart(2, '0'); // if number < 2 symbols add 0
    minutesEl.innerText = String(minutes).padStart(2, '0');

    if (minutes === 0 && seconds === 0) {
        return;
        console.log('Time is up')
    }

    if (seconds === 0 && minutes > 0) {
        minutes--;
        seconds = 59;
    }
    else {
        seconds--;
    }
    
    setTimeout(countDown, 1000);
}

countDown();
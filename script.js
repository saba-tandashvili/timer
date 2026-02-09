let clockTick;
let remainingDuration = 1500;
let activeState = false;

const outputElement = document.querySelector('.time-readout');
const triggerBtn = document.getElementById('toggle-execution');
const presetControls = document.querySelectorAll('.period-selector');

const refreshVisuals = () => {
    const mins = Math.floor(remainingDuration / 60);
    const secs = remainingDuration % 60;
    outputElement.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
};

const initiateCountdown = () => {
    if (activeState) {
        clearInterval(clockTick);
        triggerBtn.textContent = "START";
    } else {
        clockTick = setInterval(() => {
            remainingDuration--;
            refreshVisuals();
            if (remainingDuration <= 0) {
                clearInterval(clockTick);
                alert("Time is up!");
            }
        }, 1000);
        triggerBtn.textContent = "PAUSE";
    }
    activeState = !activeState;
};

presetControls.forEach(control => {
    control.addEventListener('click', () => {
        presetControls.forEach(c => c.classList.remove('is-active'));
        control.classList.add('is-active');
        
        clearInterval(clockTick);
        activeState = false;
        triggerBtn.textContent = "START";
        
        remainingDuration = parseInt(control.getAttribute('data-limit'));
        refreshVisuals();
    });
});

triggerBtn.addEventListener('click', initiateCountdown);
var Skip = document.getElementById('skip');
var score = document.getElementById('score');
var totalScore = document.getElementById('totalScore');
var countdown = document.getElementById('countdown');
var count = 0;
var scoreCount = 0;
var duration = 10; // Start with 10 seconds
var qaSet = document.querySelectorAll('.qa_set');
var qaAnsRow = document.querySelectorAll('.qa_set .qa_ans_row input');

Skip.addEventListener('click', function () {
    step();
    resetTimer();
});

qaAnsRow.forEach(function (qaAnsRowSingle) {
    qaAnsRowSingle.addEventListener('click', function () {
        var valid = this.getAttribute("valid");

        if (valid === "valid") {
            scoreCount += 20;
        } else {
            scoreCount -= 20;
        }

        score.innerHTML = scoreCount;
        totalScore.innerHTML = scoreCount;

        setTimeout(function () {
            step();
            resetTimer();
        }, 500);
    });
});

function step() {
    if (count < qaSet.length - 1) {
        qaSet[count].classList.remove('active');
        count++;
        qaSet[count].classList.add('active');
    } else {
        endQuiz();
    }
}

function resetTimer() {
    duration = 10;
    countdown.innerHTML = duration;
}

function endQuiz() {
    Skip.style.display = 'none';
    clearInterval(durationTime);
    countdown.innerHTML = "0";
}

// Timer Function
var durationTime = setInterval(function () {
    if (duration > 0) {
        duration--;
        countdown.innerHTML = duration;
    } else {
        step();
        resetTimer();
    }
}, 1000);

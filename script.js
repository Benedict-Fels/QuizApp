let currentQuestion = 0;


function init() {
    document.getElementById('all-questions').innerHTML = questions.length;
    showQuestion();
}

function showQuestion() {
    if (currentQuestion >= questions.length) {
        document.getElementById('endscreen').style = "";
        document.getElementById('question-body').style = "display: none;";
    }
    document.getElementById('current-question').innerHTML = currentQuestion + 1;
    let question = questions[currentQuestion];
    document.getElementById('question-text').innerHTML = question.question;
    document.getElementById('answer-1').innerText = question.options[0];
    document.getElementById('answer-2').innerText = question.options[1];
    document.getElementById('answer-3').innerText = question.options[2];
    document.getElementById('answer-4').innerText = question.options[3];
}

function answer(number) {
    if (number == questions[currentQuestion].answer) {
        document.getElementById(`answer-${number + 1}`).parentNode.classList.add('bg-success');
    } else {
        document.getElementById(`answer-${number + 1}`).parentNode.classList.add('bg-danger');
        setTimeout(() => {
            document.getElementById(`answer-${questions[currentQuestion].answer + 1}`).parentNode.classList.add('bg-success');
        }, 400);
    }
    document.getElementById('next-button').disabled = false;
}

function nextQuestion() {
    currentQuestion += 1;
    for (let i = 0; i < 4; i++) {
        document.getElementById(`answer-${i + 1}`).parentNode.classList.remove('bg-danger');
        document.getElementById(`answer-${i + 1}`).parentNode.classList.remove('bg-success');
    }
    showQuestion();
    document.getElementById('next-button').disabled = true;
}
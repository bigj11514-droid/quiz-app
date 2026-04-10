const questions = [
  {
    question: "What is 2 + 2?🤔",
    answers: ["3", "4", "5", "6"],
    correct: 1
  },
  {
    question: "What color is the sky?🤔",
    answers: ["Blue", "Green", "Red", "Yellow"],
    correct: 0
  },
  {
    question: "Which is a fruit?🤔",
    answers: ["Carrot", "Potato", "Apple", "Onion"],
    correct: 2
  },
  {
    question: "What is the place value of 8 in 482?🤔",
    answers: ["ones", "tens", "hundreds"],
    correct: 1
  },
  {
    question: "Select the number name for 225🤔",
    answers: ["Two hundred and twenty and five", "Two hundred and twenty fives", "Two hundreds and twenty five", ],
    correct: 2
  },
  {
    question: "Arrange the folowing in descending order? 500,200,700,100🤔",
    answers: ["100,200,700,500", "700,500,200,100", "100,200,500,700"],
    correct: 1
  },
  {
    question: "What is the number name for 25?🤔",
    answers: ["Twenty-five", "fifty-two", "Twenty" ],
    correct: 0
  },
  {
    question: "Which of the following is a sentence?🤔",
    answers: ["Running fast", "The boy is running","Quickly" ],
    correct: 1
  },
  {
    question: "A sentence must have?🤔",
    answers: ["Only verbs", "Meanings", "Numbers","Colours" ],
    correct: 1
  },
  {
    question: "Which one is a statement?🤔",
    answers: [ "Are you ready?", "close the door", "I like mangoes"],
    correct: 1
  },
  {
    question: "In the sentence 'the dog barks loudly', the subject is🤔",
    answers: ["barks loudly","dog"," The dog" ],
    correct: 2
  },
  {
    question: "The predicate tells us:🤔",
    answers: ["Who is doing the action", "What the subject does","The nam of the place" ],
    correct: 0
  },
  {
    question: "The preicate in the sentence always contains a:🤔",
    answers: ["noun", "verb","pronoun" ],
    correct: 1
  },
  {
    question: "Which is a countable noun?🤔",
    answers: ["Water", "rice","book"],
    correct: 2
  },
  {
    question: "Which is an uncountable noun?🤔",
    answers: ["Chair","Milk","Apple" ],
    correct: 1
  },
  {
    question: "Which of these sentence is correct?🤔",
    answers: ["I have many water","I have much water","I have many rice" ],
    correct: 1
  },
  {
    question: "We use MANY for:🤔",
    answers: ["uncountable nouns","countable nouns","verbs" ],
    correct: 1
  },
  {
    question: "Which of these is correct🤔",
    answers: ["Many water","Much books","Many books" ],
    correct: 2
  },
  {
    question: "What is a apronoun?🤔",
    answers: ["a pronoun is a word used in place of a noun.","a pronoun is a word that describes a verb","a pronoun is a word that finds a noun" ],
    correct: 0
  },
  {
    question: "7 x 7 = 🤔",
    answers: [ "77", "45","49"],
    correct: 2
  },
  {
    question: "Choose the correct question🤔",
    answers: ["Are you coming.","Are you coming?","Are you coming," ],
    correct: 1
  },
  {
    question: "choose the correct question🤔",
    answers: ["Are you going!","Are you going.","Are you going?" ],
    correct: 2
  },
  {
    question: "Identify the pronoun: 'They are playing football.🤔",
    answers: ["playing","football","They" ],
    correct: 2
  },
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  answersEl.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.textContent = answer;

    btn.onclick = () => {
      if (index === q.correct) {
        score++;
        btn.style.background = "green";
      } else {
        btn.style.background = "red";
      }
      disableAnswers();
    };

    answersEl.appendChild(btn);
  });
}

function disableAnswers() {
  const buttons = answersEl.querySelectorAll("button");
  buttons.forEach(btn => btn.disabled = true);
}

nextBtn.onclick = () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showScore();
  }
};

function showScore() {
  questionEl.textContent = "Quiz Finished!";
  answersEl.innerHTML = "";
  nextBtn.style.display = "none";

  scoreEl.classList.remove("hidden");
  scoreEl.textContent = `Your Score:  ${score}/${questions.length} Well done!👏`;
}

loadQuestion();
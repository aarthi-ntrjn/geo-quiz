const statesAndCapitals = [
  ["Alabama", "Montgomery"], ["Alaska", "Juneau"], ["Arizona", "Phoenix"],
  ["Arkansas", "Little Rock"], ["California", "Sacramento"], ["Colorado", "Denver"],
  ["Connecticut", "Hartford"], ["Delaware", "Dover"], ["Florida", "Tallahassee"],
  ["Georgia", "Atlanta"], ["Hawaii", "Honolulu"], ["Idaho", "Boise"],
  ["Illinois", "Springfield"], ["Indiana", "Indianapolis"], ["Iowa", "Des Moines"],
  ["Kansas", "Topeka"], ["Kentucky", "Frankfort"], ["Louisiana", "Baton Rouge"],
  ["Maine", "Augusta"], ["Maryland", "Annapolis"], ["Massachusetts", "Boston"],
  ["Michigan", "Lansing"], ["Minnesota", "Saint Paul"], ["Mississippi", "Jackson"],
  ["Missouri", "Jefferson City"], ["Montana", "Helena"], ["Nebraska", "Lincoln"],
  ["Nevada", "Carson City"], ["New Hampshire", "Concord"], ["New Jersey", "Trenton"],
  ["New Mexico", "Santa Fe"], ["New York", "Albany"], ["North Carolina", "Raleigh"],
  ["North Dakota", "Bismarck"], ["Ohio", "Columbus"], ["Oklahoma", "Oklahoma City"],
  ["Oregon", "Salem"], ["Pennsylvania", "Harrisburg"], ["Rhode Island", "Providence"],
  ["South Carolina", "Columbia"], ["South Dakota", "Pierre"], ["Tennessee", "Nashville"],
  ["Texas", "Austin"], ["Utah", "Salt Lake City"], ["Vermont", "Montpelier"],
  ["Virginia", "Richmond"], ["Washington", "Olympia"], ["West Virginia", "Charleston"],
  ["Wisconsin", "Madison"], ["Wyoming", "Cheyenne"]
];

const questionsPerQuiz = 10;
const welcomeElement = document.querySelector("#welcome");
const gamesElement = document.querySelector("#games");
const learningElement = document.querySelector("#learning");
const quizElement = document.querySelector("#quiz");
const resultsElement = document.querySelector("#results");
const gamesButton = document.querySelector("#games-button");
const statesCapitalsButton = document.querySelector("#states-capitals-button");
const practicesButton = document.querySelector("#practices-button");
const learningButton = document.querySelector("#learning-button");
const capitalSearch = document.querySelector("#capital-search");
const capitalList = document.querySelector("#capital-list");
const questionNumberElement = document.querySelector("#question-number");
const scoreElement = document.querySelector("#score");
const progressElement = document.querySelector("#progress");
const questionElement = document.querySelector("#question");
const answersElement = document.querySelector("#answers");
const feedbackElement = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-button");
const restartButton = document.querySelector("#restart-button");
const finalScoreElement = document.querySelector("#final-score");
const resultsTitleElement = document.querySelector("#results-title");
const resultsMessageElement = document.querySelector("#results-message");

let questions = [];
let questionIndex = 0;
let score = 0;

function shuffle(items) {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }

  return copy;
}

function startQuiz() {
  questions = shuffle(statesAndCapitals).slice(0, questionsPerQuiz);
  questionIndex = 0;
  score = 0;

  welcomeElement.hidden = true;
  gamesElement.hidden = true;
  learningElement.hidden = true;
  resultsElement.hidden = true;
  quizElement.hidden = false;
  showQuestion();
}

function showHome() {
  welcomeElement.hidden = false;
  gamesElement.hidden = true;
  learningElement.hidden = true;
  quizElement.hidden = true;
  resultsElement.hidden = true;
  document.querySelector(".brand").scrollIntoView?.({ block: "start" });
}

function showGames() {
  welcomeElement.hidden = true;
  gamesElement.hidden = false;
  learningElement.hidden = true;
  quizElement.hidden = true;
  resultsElement.hidden = true;
  document.querySelector("#games-title").focus();
}

function renderLearning(query = "") {
  const normalizedQuery = query.trim().toLowerCase();
  const matches = statesAndCapitals.filter(([state, capital]) =>
    `${state} ${capital}`.toLowerCase().includes(normalizedQuery)
  );

  capitalList.replaceChildren();
  for (const [state, capital] of matches) {
    const card = document.createElement("div");
    card.className = "capital-card";

    const stateName = document.createElement("strong");
    stateName.textContent = state;

    const capitalName = document.createElement("span");
    capitalName.textContent = capital;

    card.append(stateName, capitalName);
    capitalList.append(card);
  }
}

function showLearning() {
  welcomeElement.hidden = true;
  gamesElement.hidden = true;
  learningElement.hidden = false;
  quizElement.hidden = true;
  resultsElement.hidden = true;
  capitalSearch.value = "";
  renderLearning();
  capitalSearch.focus();
}

function getChoices(correctCapital) {
  const capitals = statesAndCapitals
    .map(([, capital]) => capital)
    .filter((capital) => capital !== correctCapital);

  return shuffle([correctCapital, ...shuffle(capitals).slice(0, 3)]);
}

function showQuestion() {
  const [state, capital] = questions[questionIndex];

  questionNumberElement.textContent =
    `Question ${questionIndex + 1} of ${questionsPerQuiz}`;
  scoreElement.textContent = `Score: ${score}`;
  progressElement.style.width =
    `${((questionIndex + 1) / questionsPerQuiz) * 100}%`;
  questionElement.textContent = `What is the capital of ${state}?`;
  feedbackElement.textContent = "";
  feedbackElement.className = "feedback";
  nextButton.hidden = true;
  answersElement.replaceChildren();

  for (const choice of getChoices(capital)) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.textContent = choice;
    button.dataset.answer = choice;
    button.addEventListener("click", () =>
      chooseAnswer(button, choice, capital)
    );
    answersElement.append(button);
  }
}

function chooseAnswer(selectedButton, chosenCapital, correctCapital) {
  const answerButtons = answersElement.querySelectorAll(".answer-button");
  const isCorrect = chosenCapital === correctCapital;

  for (const button of answerButtons) {
    button.disabled = true;

    if (button.dataset.answer === correctCapital) {
      button.classList.add("correct");
    }
  }

  if (isCorrect) {
    score += 1;
    feedbackElement.textContent = "Correct!";
    feedbackElement.className = "feedback correct";
  } else {
    selectedButton.classList.add("incorrect");
    feedbackElement.textContent = `Not quite. The capital is ${correctCapital}.`;
    feedbackElement.className = "feedback incorrect";
  }

  scoreElement.textContent = `Score: ${score}`;
  nextButton.hidden = false;
  nextButton.textContent =
    questionIndex === questionsPerQuiz - 1 ? "See results" : "Next question";
  nextButton.focus();
}

function showResults() {
  quizElement.hidden = true;
  resultsElement.hidden = false;
  finalScoreElement.textContent = `${score} / ${questionsPerQuiz}`;

  if (score === questionsPerQuiz) {
    resultsTitleElement.textContent = "Perfect explorer!";
    resultsMessageElement.textContent =
      "You knew every state capital. Amazing work!";
  } else if (score >= 7) {
    resultsTitleElement.textContent = "Great exploring!";
    resultsMessageElement.textContent =
      "You know a lot of state capitals. Keep practicing!";
  } else if (score >= 4) {
    resultsTitleElement.textContent = "Good start!";
    resultsMessageElement.textContent =
      "Every quiz makes you stronger. Try another round!";
  } else {
    resultsTitleElement.textContent = "Keep exploring!";
    resultsMessageElement.textContent =
      "Learning takes practice. Play again and watch your score grow!";
  }

  restartButton.focus();
}

nextButton.addEventListener("click", () => {
  if (questionIndex === questionsPerQuiz - 1) {
    showResults();
  } else {
    questionIndex += 1;
    showQuestion();
  }
});

restartButton.addEventListener("click", startQuiz);
gamesButton.addEventListener("click", showGames);
statesCapitalsButton.addEventListener("click", startQuiz);
practicesButton.addEventListener("click", startQuiz);
learningButton.addEventListener("click", showLearning);
capitalSearch.addEventListener("input", () => renderLearning(capitalSearch.value));
document.querySelectorAll("[data-home]").forEach((button) => {
  button.addEventListener("click", showHome);
});

showHome();

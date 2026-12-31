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
const dragDropElement = document.querySelector("#drag-drop");
const gamesButton = document.querySelector("#games-button");
const statesCapitalsButton = document.querySelector("#states-capitals-button");
const practicesButton = document.querySelector("#practices-button");
const learningButton = document.querySelector("#learning-button");
const learningForm = document.querySelector("#learning-form");
const learningTopic = document.querySelector("#learning-topic");
const topicExplanation = document.querySelector("#topic-explanation");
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
const practiceHint = document.querySelector("#practice-hint");
const backButton = document.querySelector("#back-button");
const pageNavigation = document.querySelector(".page-navigation");

let questions = [];
let questionIndex = 0;
let score = 0;
let practiceMode = false;

function shuffle(items) {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }

  return copy;
}

function hideDragDrop() {
  dragDropElement.hidden = true;
  dragDropElement.dispatchEvent(new Event("game-exit"));
}

function startQuiz(practice = false) {
  pageNavigation.hidden = false;
  backButton.disabled = false;
  practiceMode = practice;
  questions = shuffle(statesAndCapitals).slice(0, questionsPerQuiz);
  questionIndex = 0;
  score = 0;

  welcomeElement.hidden = true;
  hideDragDrop();
  gamesElement.hidden = true;
  learningElement.hidden = true;
  resultsElement.hidden = true;
  quizElement.hidden = false;
  showQuestion();
}

function showHome() {
  pageNavigation.hidden = true;
  backButton.disabled = true;
  welcomeElement.hidden = false;
  hideDragDrop();
  gamesElement.hidden = true;
  learningElement.hidden = true;
  quizElement.hidden = true;
  resultsElement.hidden = true;
  document.querySelector("main").scrollIntoView({ block: "start" });
}

function showGames() {
  pageNavigation.hidden = false;
  backButton.disabled = false;
  welcomeElement.hidden = true;
  hideDragDrop();
  gamesElement.hidden = false;
  learningElement.hidden = true;
  quizElement.hidden = true;
  resultsElement.hidden = true;
  document.querySelector("#games-title").focus();
}

function renderLearning() {
  capitalList.replaceChildren();
  for (const [state, capital] of statesAndCapitals) {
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

function explainTopic(topic) {
  const query = topic.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  if (/\bwashington d ?c\b/.test(query)) {
    return "Washington, D.C., is the capital of the United States. It is where the federal government works. It is a district, not one of the 50 states, and it is different from Washington state, whose capital is Olympia.";
  }
  const containsName = (name) => ` ${query} `.includes(` ${name.toLowerCase()} `);
  const stateMatch = [...statesAndCapitals]
    .sort(([first], [second]) => second.length - first.length)
    .find(([state]) => containsName(state));

  if (stateMatch) {
    const [state, capital] = stateMatch;
    return `${state} is one of the 50 states in the United States. Its capital is ${capital}. A state capital is the city where the state government works, including the governor and lawmakers.`;
  }

  const capitalMatch = statesAndCapitals.find(([, capital]) => containsName(capital));
  if (capitalMatch) {
    const [state, capital] = capitalMatch;
    return `${capital} is the capital of ${state}. It is the city where the state government works. A capital is not always the biggest city in a state!`;
  }

  const explanations = [];
  if (/\b(world|earth|planet)\b/.test(query)) {
    explanations.push("The world is our home planet, Earth. It has land and water, with oceans covering most of its surface. People live in countries around the world. We use maps and globes to explore where places are.");
  }
  if (/\b(states?|usa)\b/.test(query) || /\bunited states\b/.test(query)) {
    explanations.push("The United States has 50 states. A state is an area with its own government that is also part of the country. Each state has a capital city. Washington, D.C., is the country's capital, but it is not a state.");
  }
  if (/\b(capitals?)\b/.test(query)) {
    explanations.push("A capital is the city where a state or country's government works. Every U.S. state has a capital, and Washington, D.C., is the capital of the United States. A capital does not have to be the biggest city. For example, Sacramento is California's capital, not Los Angeles.");
  }
  if (/\b(continents?)\b/.test(query)) {
    explanations.push("Continents are Earth's large land areas. A common way to group them is into seven: Africa, Antarctica, Asia, Australia, Europe, North America, and South America. The United States is in North America.");
  }
  if (/\b(oceans?)\b/.test(query)) {
    explanations.push("Oceans are huge areas of salty water. Earth's five named oceans are the Pacific, Atlantic, Indian, Southern, and Arctic. They are connected and cover most of our planet.");
  }
  if (/\b(countr(y|ies))\b/.test(query)) {
    explanations.push("A country is a place with its own government and borders. The United States, Canada, and Mexico are countries. A country can contain smaller areas, such as states or provinces, and usually has a capital city.");
  }

  return explanations.length > 0
    ? explanations.join("\n\n")
    : "I don't have a lesson for that topic yet. Try the world, states, capitals, continents, oceans, countries, or a U.S. state or capital name.";
}

function updateExplanation() {
  const topic = learningTopic.value.trim();
  topicExplanation.hidden = topic.length === 0;
  topicExplanation.textContent = topic ? explainTopic(topic) : "";
}

function showLearning() {
  pageNavigation.hidden = false;
  backButton.disabled = false;
  welcomeElement.hidden = true;
  hideDragDrop();
  gamesElement.hidden = true;
  learningElement.hidden = false;
  quizElement.hidden = true;
  resultsElement.hidden = true;
  learningTopic.value = "";
  updateExplanation();
  renderLearning();
  learningTopic.focus();
}

function getChoices(correctCapital) {
  const capitals = statesAndCapitals
    .map(([, capital]) => capital)
    .filter((capital) => capital !== correctCapital);

  return shuffle([correctCapital, ...shuffle(capitals).slice(0, 3)]);
}

function showQuestion() {
  const [state, capital] = questions[questionIndex];

  practiceHint.hidden = !practiceMode;
  practiceHint.textContent = practiceMode
    ? `Hint: The capital starts with ${capital[0]} and has ${capital.replace(/[^a-z]/gi, "").length} letters (not counting spaces).`
    : "";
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
  backButton.disabled = false;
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

restartButton.addEventListener("click", () => startQuiz(practiceMode));
gamesButton.addEventListener("click", showGames);
statesCapitalsButton.addEventListener("click", () => startQuiz());
practicesButton.addEventListener("click", () => startQuiz(true));
learningButton.addEventListener("click", showLearning);
learningTopic.addEventListener("input", updateExplanation);
learningForm.addEventListener("submit", (event) => {
  event.preventDefault();
  updateExplanation();
  if (!learningTopic.value.trim()) {
    topicExplanation.hidden = false;
    topicExplanation.textContent = "Type a topic first, such as the world, states, or capitals.";
    learningTopic.focus();
  }
});
document.querySelectorAll("[data-home]").forEach((button) => {
  button.addEventListener("click", showHome);
});
backButton.addEventListener("click", () => {
  if (!resultsElement.hidden) {
    resultsElement.hidden = true;
    quizElement.hidden = false;
    nextButton.focus();
  } else if (!quizElement.hidden || !dragDropElement.hidden) {
    showGames();
  } else {
    showHome();
  }
});

showHome();

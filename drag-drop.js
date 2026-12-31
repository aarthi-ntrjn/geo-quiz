const stateMap = document.querySelector("#state-map");
const mapLocations = document.querySelector("#map-locations");
const stateCards = document.querySelector("#state-cards");
const capitalCards = document.querySelector("#capital-cards");
const dragDropFeedback = document.querySelector("#drag-drop-feedback");
const dragDropProgress = document.querySelector("#drag-drop-progress");
const dragDropRestart = document.querySelector("#drag-drop-restart");
const svgNamespace = "http://www.w3.org/2000/svg";

let mapRound = [];
let selectedCard = null;
let cancelActiveMapDrag = null;

function clearMapDrag() {
  const cancel = cancelActiveMapDrag;
  cancelActiveMapDrag = null;
  cancel?.();
}

function resetDragDrop() {
  clearMapDrag();
  mapRound = [];
  selectedCard = null;
  stateMap.replaceChildren();
  mapLocations.replaceChildren();
  stateCards.replaceChildren();
  capitalCards.replaceChildren();
  dragDropProgress.textContent = "Completed: 0 of 5";
  dragDropFeedback.textContent = "";
  dragDropFeedback.className = "feedback";
  dragDropRestart.hidden = true;
}

function mapFeedback(message, correct = false) {
  dragDropFeedback.textContent = message;
  dragDropFeedback.className = `feedback ${correct ? "correct" : "incorrect"}`;
}

function selectMapCard(button) {
  selectedCard = button;
  for (const card of document.querySelectorAll(".drag-card")) {
    card.setAttribute("aria-pressed", String(card === button));
  }
}

function placeMapCard(state, card) {
  if (!card || card.disabled) {
    mapFeedback("Select a state or capital card first.");
    return;
  }

  const location = mapRound.find((item) => item.state === state);
  if (!location || card.dataset.state !== state) {
    mapFeedback("Not quite! That card belongs in a different location. Try again.");
    return;
  }

  const isCapital = card.dataset.kind === "capital";
  if (isCapital && location.stage === 0) {
    mapFeedback("Place the state here first, then add its capital.");
    return;
  }
  if ((!isCapital && location.stage !== 0) || location.stage === 2) {
    mapFeedback("The state is already here. Add its capital or choose another spot.");
    return;
  }

  location.stage = isCapital ? 2 : 1;
  card.disabled = true;
  card.draggable = false;
  card.setAttribute("aria-pressed", "false");
  selectedCard = null;
  updateMapLocations();

  const completed = mapRound.filter((item) => item.stage === 2).length;
  dragDropProgress.textContent = `Completed: ${completed} of ${mapRound.length}`;
  if (completed === mapRound.length) {
    mapFeedback("You did it! All five states and capitals are in the right places.", true);
    dragDropRestart.hidden = false;
    dragDropRestart.focus();
  } else {
    mapFeedback(
      isCapital
        ? `Correct! ${location.capital} is the capital of ${state}.`
        : `Correct! This is ${state}. Now add its capital.`,
      true
    );
  }
}

function updateMapLocations() {
  for (const [index, location] of mapRound.entries()) {
    const description = location.stage === 0
      ? "Blank state and capital"
      : location.stage === 1
        ? `${location.state}: add its capital`
        : `${location.state}: ${location.capital} - complete`;
    const button = mapLocations.children[index];
    button.textContent = `${index + 1}. ${description}`;
    button.classList.toggle("complete", location.stage === 2);

    const marker = stateMap.querySelector(`[data-location="${index}"]`);
    marker.setAttribute("aria-label", `Location ${index + 1}: ${description}`);
    marker.classList.toggle("complete", location.stage === 2);
    stateMap.querySelector(`[data-state="${location.state}"]`)
      .classList.toggle("complete", location.stage === 2);
  }
}

function renderStateMap() {
  stateMap.replaceChildren();
  mapLocations.replaceChildren();

  for (const geometry of stateMapData) {
    const path = document.createElementNS(svgNamespace, "path");
    path.setAttribute("d", geometry.path);
    path.setAttribute("class", "map-state");
    path.dataset.state = geometry.name;
    path.classList.toggle("round-state", mapRound.some((item) => item.state === geometry.name));
    path.dataset.dropState = geometry.name;
    path.addEventListener("click", () => placeMapCard(geometry.name, selectedCard));
    stateMap.append(path);
  }

  for (const [index, location] of mapRound.entries()) {
    const geometry = stateMapData.find((item) => item.name === location.state);
    const marker = document.createElementNS(svgNamespace, "g");
    marker.dataset.location = index;
    marker.dataset.dropState = location.state;
    marker.setAttribute("class", "map-marker");
    marker.setAttribute("role", "button");
    marker.setAttribute("tabindex", "0");
    marker.setAttribute("transform", `translate(${geometry.center.join(" ")})`);
    const circle = document.createElementNS(svgNamespace, "circle");
    circle.setAttribute("r", "17");
    const number = document.createElementNS(svgNamespace, "text");
    number.setAttribute("text-anchor", "middle");
    number.setAttribute("dy", ".35em");
    number.textContent = index + 1;
    marker.append(circle, number);
    marker.addEventListener("click", () => placeMapCard(location.state, selectedCard));
    marker.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        placeMapCard(location.state, selectedCard);
      }
    });
    stateMap.append(marker);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "map-location";
    button.dataset.state = location.state;
    button.dataset.dropState = location.state;
    button.addEventListener("click", () => placeMapCard(location.state, selectedCard));
    mapLocations.append(button);
  }
  updateMapLocations();
}

function renderMapCards(container, kind) {
  container.replaceChildren();
  for (const [index, location] of shuffle(mapRound).entries()) {
    const button = document.createElement("button");
    button.type = "button";
    button.id = `${kind}-card-${index}`;
    button.className = "drag-card";
    button.dataset.state = location.state;
    button.dataset.kind = kind;
    button.textContent = kind === "state" ? location.state : location.capital;
    button.setAttribute("aria-pressed", "false");
    let pointerStart = null;
    let preview = null;
    let suppressClick = false;
    const cancelDrag = () => {
      const pointerId = pointerStart?.pointerId;
      preview?.remove();
      preview = null;
      pointerStart = null;
      if (pointerId !== undefined && button.hasPointerCapture(pointerId)) {
        button.releasePointerCapture(pointerId);
      }
    };
    button.addEventListener("click", (event) => {
      if (suppressClick && event.detail !== 0) {
        suppressClick = false;
        return;
      }
      suppressClick = false;
      if (dragDropElement.hidden) {
        return;
      }
      selectMapCard(button);
      mapFeedback(`Selected ${button.textContent}. Choose its numbered location.`, true);
    });
    button.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || !event.isPrimary) {
        return;
      }
      clearMapDrag();
      suppressClick = false;
      pointerStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
      cancelActiveMapDrag = cancelDrag;
      selectMapCard(button);
      button.setPointerCapture(event.pointerId);
    });
    button.addEventListener("pointermove", (event) => {
      if (!pointerStart || pointerStart.pointerId !== event.pointerId) {
        return;
      }
      if (!preview && Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) > 6) {
        preview = document.createElement("div");
        preview.className = "drag-preview";
        preview.textContent = button.textContent;
        preview.setAttribute("aria-hidden", "true");
        dragDropElement.append(preview);
      }
      if (preview) {
        preview.style.left = `${Math.max(8, Math.min(event.clientX + 12, window.innerWidth - preview.offsetWidth - 8))}px`;
        preview.style.top = `${Math.max(8, Math.min(event.clientY + 12, window.innerHeight - preview.offsetHeight - 8))}px`;
      }
    });
    button.addEventListener("pointerup", (event) => {
      if (!pointerStart || pointerStart.pointerId !== event.pointerId) {
        return;
      }
      const wasDragging = Boolean(preview);
      clearMapDrag();
      if (wasDragging && !dragDropElement.hidden) {
        suppressClick = true;
        const target = document.elementFromPoint(event.clientX, event.clientY)
          ?.closest("[data-drop-state]");
        if (target && dragDropElement.contains(target)) {
          placeMapCard(target.dataset.dropState, button);
        } else {
          mapFeedback("Drop the card on a state shape or numbered location.");
        }
      }
    });
    const cancelInterruptedDrag = (event) => {
      if (cancelActiveMapDrag === cancelDrag && pointerStart?.pointerId === event.pointerId) {
        clearMapDrag();
      }
    };
    button.addEventListener("pointercancel", cancelInterruptedDrag);
    button.addEventListener("lostpointercapture", cancelInterruptedDrag);
    container.append(button);
  }
}

function startDragDrop() {
  resetDragDrop();
  mapRound = shuffle(statesAndCapitals).slice(0, 5)
    .map(([state, capital]) => ({ state, capital, stage: 0 }));
  welcomeElement.hidden = true;
  gamesElement.hidden = true;
  learningElement.hidden = true;
  quizElement.hidden = true;
  resultsElement.hidden = true;
  dragDropElement.hidden = false;
  renderStateMap();
  renderMapCards(stateCards, "state");
  renderMapCards(capitalCards, "capital");
  document.querySelector("#drag-drop-title").focus();
}

document.querySelector("#drag-drop-button").addEventListener("click", startDragDrop);
document.querySelector("#drag-drop-back").addEventListener("click", showGames);
dragDropRestart.addEventListener("click", startDragDrop);
dragDropElement.addEventListener("game-exit", resetDragDrop);
window.addEventListener("blur", clearMapDrag);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    clearMapDrag();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cancelActiveMapDrag) {
    event.preventDefault();
    clearMapDrag();
  }
});

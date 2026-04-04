// User actions: reveal, mark, skip, advance, reset

function reveal() {
  if (state.revealed || !getCurrentCard()) return;
  state.revealed = true;

  $app.querySelector('.reveal-btn').hidden = true;
  $app.querySelector('.answer-section').hidden = false;
  $app.querySelectorAll('.action-btn').forEach(b => (b.disabled = false));
}

function markKnow() {
  if (!state.revealed || !getCurrentCard()) return;
  state.knownIds.add(getCurrentCard().id);
  saveKnown();
  animateAndAdvance('right');
}

function markDontKnow() {
  if (!state.revealed || !getCurrentCard()) return;
  state.knownIds.delete(getCurrentCard().id);
  saveKnown();
  animateAndAdvance('left');
}

function skipCard() {
  if (!state.revealed || !getCurrentCard()) return;
  animateAndAdvance('skip');
}

function animateAndAdvance(direction) {
  const cardEl = $app.querySelector('.card');
  if (cardEl && direction !== 'skip') {
    cardEl.classList.add(direction === 'right' ? 'card--swipe-right' : 'card--swipe-left');
  }
  setTimeout(advance, direction === 'skip' ? 0 : 180);
}

function advance() {
  state.deckIndex++;
  state.revealed = false;
  updateStats();
  updateProgress();
  updateCard();
}

function resetKnown() {
  let qs = state.allQuestions;
  if (state.currentCat !== 'all') qs = qs.filter(q => q.cat === state.currentCat);
  qs.forEach(q => state.knownIds.delete(q.id));
  saveKnown();
  buildDeck();
  updateStats();
  updateProgress();
  updateCard();
}

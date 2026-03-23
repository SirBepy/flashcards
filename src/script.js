// Entry point: keyboard setup and boot

function setupKeyboard() {
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea, select')) return;
    switch (e.key) {
      case ' ':
      case 'Enter':
        e.preventDefault();
        if (!state.revealed) reveal();
        break;
      case 'ArrowRight':
        e.preventDefault();
        markKnow();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        markDontKnow();
        break;
      case 'ArrowDown':
        e.preventDefault();
        skipCard();
        break;
    }
  });
}

async function boot() {
  loadKnown();
  await loadQuestions();
  buildDeck();
  renderApp();
  setupKeyboard();
}

boot();

// Shared state and persistence

const $app = document.createElement('div');
$app.className = 'app';
$app.innerHTML = '<div class="loading">Loading flashcards...</div>';
document.body.prepend($app);

const state = {
  allQuestions: [],
  currentCat: 'all',
  unknownOnly: false,
  knownIds: new Set(),
  deck: [],
  deckIndex: 0,
  revealed: false,
};

function loadKnown() {
  try {
    state.knownIds = new Set(JSON.parse(localStorage.getItem('fc_known') || '[]'));
  } catch {
    state.knownIds = new Set();
  }
}

function saveKnown() {
  localStorage.setItem('fc_known', JSON.stringify([...state.knownIds]));
}

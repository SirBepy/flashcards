// Data loading, deck building, and derived queries

const JSON_FILES = [
  'typescript', 'javascript', 'nodejs_backend', 'websockets_realtime',
  'postgresql', 'redis', 'architecture_gamedev', 'pixijs_rendering',
  'colonist_stack', 'devops_process',
];

async function loadQuestions() {
  const results = await Promise.all(
    JSON_FILES.map(f =>
      fetch(`assets/data/${f}.json`).then(r => r.json()).catch(() => [])
    )
  );
  state.allQuestions = results.flat();
}

function getCategories() {
  return [...new Set(state.allQuestions.map(q => q.cat))].sort();
}

function buildDeck() {
  let qs = state.allQuestions;
  if (state.currentCat !== 'all') qs = qs.filter(q => q.cat === state.currentCat);
  if (state.unknownOnly) qs = qs.filter(q => !state.knownIds.has(q.id));
  state.deck = qs.slice().sort(() => Math.random() - 0.5);
  state.deckIndex = 0;
  state.revealed = false;
}

function getCurrentCard() {
  return state.deck[state.deckIndex] ?? null;
}

function getStats() {
  let qs = state.allQuestions;
  if (state.currentCat !== 'all') qs = qs.filter(q => q.cat === state.currentCat);
  const total = qs.length;
  const known = qs.filter(q => state.knownIds.has(q.id)).length;
  return { total, known, left: total - known };
}

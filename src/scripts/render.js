// All DOM rendering and UI updates

let touchStartX = 0;
let touchStartY = 0;

function renderApp() {
  $app.innerHTML = `
    <header class="header">
      <div class="header-top">
        <div class="stats"></div>
        <div class="header-controls">
          <button class="filter-btn js-unknown-only">Unknown Only</button>
          <button class="filter-btn js-show-all">Show All</button>
          <button class="filter-btn js-reset">Reset</button>
        </div>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:0%"></div></div>
    </header>
    <nav class="category-tabs"></nav>
    <main class="card-area"></main>
  `;

  $app.querySelector('.js-unknown-only').addEventListener('click', () => {
    state.unknownOnly = true;
    buildDeck();
    updateUI();
  });

  $app.querySelector('.js-show-all').addEventListener('click', () => {
    state.unknownOnly = false;
    buildDeck();
    updateUI();
  });

  $app.querySelector('.js-reset').addEventListener('click', () => {
    const label = state.currentCat === 'all' ? 'all categories' : state.currentCat;
    if (confirm(`Reset known cards for ${label}?`)) resetKnown();
  });

  updateStats();
  renderTabs();
  updateCard();
}

function updateUI() {
  updateStats();
  updateProgress();
  renderTabs();
  updateCard();
}

function updateStats() {
  const { total, known, left } = getStats();
  const el = $app.querySelector('.stats');
  if (el) {
    el.innerHTML = `Known: <strong>${known}</strong> / ${total} &nbsp;&middot;&nbsp; Left: <strong>${left}</strong>`;
  }
  const btn = $app.querySelector('.js-unknown-only');
  if (btn) btn.classList.toggle('active', state.unknownOnly);
}

function updateProgress() {
  const { total, known } = getStats();
  const pct = total > 0 ? (known / total) * 100 : 0;
  const fill = $app.querySelector('.progress-fill');
  if (fill) fill.style.width = pct + '%';
}

function renderTabs() {
  const nav = $app.querySelector('.category-tabs');
  if (!nav) return;
  nav.innerHTML = '';

  ['all', ...getCategories()].forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'tab' + (cat === state.currentCat ? ' active' : '');
    btn.textContent = cat === 'all' ? 'All' : cat;
    btn.addEventListener('click', () => {
      state.currentCat = cat;
      buildDeck();
      updateUI();
    });
    nav.appendChild(btn);
  });
}

function updateCard() {
  const area = $app.querySelector('.card-area');
  if (!area) return;
  area.innerHTML = '';

  const card = getCurrentCard();

  if (!card) {
    const isEmpty = state.deck.length === 0;
    const div = document.createElement('div');
    div.className = 'empty-state';
    div.innerHTML = `
      <p class="empty-title">${isEmpty ? 'No cards match' : 'All done!'}</p>
      <p class="empty-desc">${isEmpty
        ? 'No cards match the current filters.'
        : "You've been through every card in this set."
      }</p>
      <button class="filter-btn js-reshuffle" style="margin-top:1.25rem">Reshuffle</button>
    `;
    div.querySelector('.js-reshuffle').addEventListener('click', () => {
      buildDeck();
      updateUI();
    });
    area.appendChild(div);
    return;
  }

  const pos = `${state.deckIndex + 1} / ${state.deck.length}`;

  const cardEl = document.createElement('div');
  cardEl.className = 'card';
  cardEl.innerHTML = `
    <div class="card-meta">${esc(card.cat)} &nbsp;&middot;&nbsp; ${pos}</div>
    <p class="question-text">${esc(card.q)}</p>
    <button class="reveal-btn">Reveal Answer <kbd>Space</kbd></button>
    <div class="answer-section" hidden>
      <p class="quick-answer">${esc(card.a)}</p>
      <p class="detail-answer">${esc(card.detail)}</p>
    </div>
  `;

  const actionsEl = document.createElement('div');
  actionsEl.className = 'actions';
  actionsEl.innerHTML = `
    <button class="action-btn btn-dont-know" disabled>&#x2717; Don't Know <kbd>&larr;</kbd></button>
    <button class="action-btn btn-skip" disabled>Skip <kbd>&darr;</kbd></button>
    <button class="action-btn btn-know" disabled>&#x2713; Know It <kbd>&rarr;</kbd></button>
  `;

  cardEl.querySelector('.reveal-btn').addEventListener('click', reveal);
  actionsEl.querySelector('.btn-dont-know').addEventListener('click', markDontKnow);
  actionsEl.querySelector('.btn-skip').addEventListener('click', skipCard);
  actionsEl.querySelector('.btn-know').addEventListener('click', markKnow);

  area.appendChild(cardEl);
  area.appendChild(actionsEl);

  setupTouch(cardEl);
}

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function setupTouch(el) {
  el.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  el.addEventListener('touchend', e => {
    if (!state.revealed) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 60) {
      if (dx > 0) markKnow();
      else markDontKnow();
    }
  }, { passive: true });
}

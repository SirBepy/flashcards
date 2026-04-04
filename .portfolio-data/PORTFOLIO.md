# Flashcards

Study flashcards covering JavaScript, TypeScript, Node.js, PostgreSQL, Redis, WebSockets, game architecture, and more.

## The What

A browser-based flashcard study tool. Question decks are organized by topic - JavaScript, TypeScript, Node.js, PostgreSQL, Redis, WebSockets, PixiJS, game architecture, and DevOps. Each card has a question, a short answer, and an expanded detail view.

Cards can be filtered by category and toggled to show only unknown cards. Progress is tracked per-card with localStorage persistence, so you pick up where you left off. Keyboard shortcuts and touch swipe gestures let you navigate quickly.

## The Why

Built as a personal study tool for interview prep and knowledge reinforcement across the full stack. Existing flashcard apps either required accounts, had too much overhead, or didn't support custom topic sets in a simple JSON format.

## The How

Each topic is a standalone JSON file fetched at boot. The app uses a simple state object with rendering functions that rebuild the DOM on each state change - no framework, no virtual DOM, just direct manipulation. Touch swipe detection on the card element maps horizontal gestures to know/don't-know actions.

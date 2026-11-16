# Kotoba Line

Japanese practice app: spoken scenes, flashcards, and picture labelling.

## Run

Double-click `Kotoba Line.cmd`. It starts a small local server (needs Node.js) and opens the app in its own Edge window.

Or from a terminal:

```bash
node server.js
```

then open http://localhost:4321.

To install it as a desktop app: in Edge or Chrome, open http://localhost:4321 and choose **Install Kotoba Line** from the address bar or the ⋯ menu. The server still has to be running.

## Notes

- Speech checking uses the browser's speech recognition: works in Edge and Chrome, needs an internet connection and microphone permission.
- Progress is saved in the browser for `localhost:4321`. Keep the same port, or progress won't carry over.
- Word list, scenes and pictures live in `js/app.js` (`WORDS`, `SCENARIOS`, `SCENES`).

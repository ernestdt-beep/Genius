# Genius Lead Matcher

A lead-intake tool that matches a client's described need to a service category: private assistant, consultant, or outsourcing.

## Run

```
npm install
npm start
```

Then open http://localhost:3000 and describe a need. The backend (`/api/match`) scores the description against keyword sets per category and returns ranked matches.

## Structure

- `server.js` — Express app and `/api/match` endpoint
- `categories.js` — service categories and their matching keywords
- `matcher.js` — keyword scoring/matching logic
- `public/index.html` — intake form and results UI

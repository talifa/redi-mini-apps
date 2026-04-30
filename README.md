# ReDI Mini Apps 🚀

Three small React apps built during class — each one fetches real data from a public API and shows it in a clean UI.

---

## The Apps

### 😂 Jokes App
A fun app that loads random jokes from the internet. You can reveal the punchline, save your favourites, and refresh for new ones.

**Try it:**
```bash
cd jokes
npm install
npm run dev
```

---

### 🌴 Take more Breaks App
A break reminder that suggests a random activity for you (or your whole team). A 1-minute timer runs while you do it — then you get a well done!

**Try it:**
```bash
cd breaks
npm install
npm run dev
```

---

### 💊 Medical Questionnaire App
A real medical questionnaire pulled live from the FHIR health API. You answer the questions step by step, and at the end your responses are submitted back to the server.

**Try it:**
```bash
cd medical
npm install
npm run dev
```

---

## Tech Stack

All three apps are built with the same tools:

| Tool | What it does |
|------|-------------|
| React 18 | Builds the UI with components |
| TypeScript | Adds types so we catch bugs early |
| Vite | Runs the dev server super fast |
| Plain CSS | Styles everything — no frameworks |
| fetch API | Talks to external APIs |

---

## What you can explore

- How do we fetch data from an API? Look at `App.tsx` in any of the apps
- How do we manage state? Search for `useState` across the files
- How do types help? Check `types.ts` in the jokes or medical app
- How do we work around CORS? Check `vite.config.ts` in the breaks or medical app

---

## Getting started

You need [Node.js](https://nodejs.org) installed (v18 or higher). Then pick any app above and follow the three commands. That's it!

Happy coding! 💻

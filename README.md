# Task Manager — CRUD (GitHub Pages)

A simple, fully functional CRUD app using **HTML, CSS, and Vanilla JS** with persistence via **LocalStorage**.  
Designed for **GitHub Pages** deployment and includes a **CI workflow** that runs minimal logic tests and deploys the site.

## Features
- Create, read, update, delete tasks
- Search and filter by status
- Import/Export tasks as JSON
- LocalStorage persistence (works on GitHub Pages)
- Zero build tooling, fast to deploy
- Basic CI check (Node runs unit tests on pure logic)
- Auto-deploy to GitHub Pages on push to `main`

## Run Locally
Open `index.html` in a browser (double-click) — no backend needed.

## Project Structure
```
.
├── index.html
├── styles.css
├── app.js
├── logic.js
├── tests/
│   └── logic.test.js
└── .github/
    └── workflows/
        └── pages.yml
```

## CI & Deployment (GitHub Pages)
This repo uses the **official GitHub Pages** deployment flow.

1. Create a new GitHub repo and push this project.
2. In the repo settings → **Pages**, set "Build and deployment" to **GitHub Actions**.
3. Commit to `main`. The workflow will:
   - Run Node and execute `node tests/logic.test.js`
   - Upload the site as a Pages artifact
   - Deploy to GitHub Pages automatically
4. Your site will be available at the Pages URL shown in the repo settings.

## Customization
- Change the entity from "tasks" to anything (e.g., students, books) by renaming fields and labels.
- For multi-user or server storage, replace LocalStorage with a backend or a serverless DB (not needed for GitHub Pages demo).

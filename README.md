# Allen Rosales · Portfolio

React + Vite static site, deployed to GitHub Pages by `.github/workflows/deploy.yml`.

## Run locally
```
npm install
npm run dev
```

## Edit content
- Projects: `src/data/projects.json` (order sets the 01, 02... numbers). A link with an empty `url` is hidden.
  - `video`: an embed URL, e.g. `https://www.youtube.com/embed/<id>`
  - `screenshots`: paths under `public/`, e.g. `["assets/pantrypilot-1.png"]`
- Name, bio, skills, education, photo: `src/data/site.js`
- Photo: put it at `public/assets/photo.jpg` and set `photo` in `site.js`
- Resume: put it at `public/assets/Allen_Rosales_Resume.pdf`

## Deploy
Push to `main`, then in the repo go to Settings → Pages → Source: **GitHub Actions**.
The workflow sets the base path, so it works for both `AllenR-SetF.github.io` and a project repo like `/portfolio/`.

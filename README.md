# FitOS – Fitness & Body Transformation

A mobile-friendly fitness web app: calorie and macro calculator, body-weight tracking, workout splits, an exercise library with a front/back muscle map, a food database and a profile page. Dark and light themes. Data is saved in the browser (localStorage).

## Project structure
```
index.html        page markup
css/style.css     all styles (dark + light theme)
js/app.js         app logic
js/assets.js      front/back muscle-map images (base64)
backend/          optional Node + Express + SQLite API for the muscle data
```

## Run locally
Open `index.html` in a browser, or serve the folder:
```
npx serve .
```

## Optional backend
```
cd backend
npm install
npm run seed
npm start
```
Endpoints: `/api/groups`, `/api/groups/:slug`, `/api/search?q=`

## Host free with GitHub Pages
Repository Settings -> Pages -> Deploy from branch -> `main` / root.

## Notes
The muscle-map figures come from a personal reference image. Replace `js/assets.js` with images you have the rights to before making the repository public.

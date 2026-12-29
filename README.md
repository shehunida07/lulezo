# Lulëzo

**A habit tracker drawn as a garden. Each habit is a flower that grows as your streak gets longer.**

![JavaScript](https://img.shields.io/badge/JavaScript-6b4fc9?style=flat-square)
![Generated SVG](https://img.shields.io/badge/illustrations-generated_SVG-6b4fc9?style=flat-square)
![Tests](https://img.shields.io/badge/browser_tests-5-6b4fc9?style=flat-square)

**[Open the live app](https://shehunida07.github.io/lulezo/)** (in Albanian) · **[Read the case study](https://shehunida07.github.io/work/lulezo.html)**

![A garden with five habits at different stages of growth](docs/garden.png)

## The idea

"Lulëzo" means "bloom" in Albanian. Most habit trackers are checklists. Here, progress is something you can see: a seed on day zero, a sprout on day one, a bud on day three, a flower after a week and full bloom after two.

## Features

- Habits with their own colour and chosen days of the week. Rest days never break a streak
- Daily checklist with a progress ring
- Mood and a one-line reflection for each day
- Editable week view, for days you forgot to log
- 12-week heatmap, 30-day completion rates and best streaks
- Undo after deleting a habit
- Works on phones, and saves automatically in the browser

<p>
  <img src="docs/stats.png" width="68%" alt="Statistics with a heatmap and completion bars">
  <img src="docs/mobile.png" width="27%" alt="Lulëzo on a phone">
</p>

The first visit shows sample habits with invented history, clearly labelled, so the garden is not empty.

## How it works

Plain HTML, CSS and JavaScript with no framework. The garden is not made of image files: [`js/app.js`](js/app.js) draws every flower as SVG from the habit's colour and streak.

## Run it

Download the repository and open `index.html`. There is nothing to install or build.

To run the tests (Node.js 20 or newer):

```bash
npm install
npx playwright install chromium
npm test
```

## Limits

Data is kept in one browser, so clearing its site data also clears the garden. There is no sync between devices.

## My role

I directed the concept and the product. The interface, illustrations and code were built with AI assistance (Claude).

---

© 2026 Nida Shehu

# Abhishek Ekre's portfolio

A one-page site built with React and Vite. The hero is a ring-shaped neural network with letter reels in the middle: skills go in, projects come out, and the first spin lands on ATTENTION.

## Run it

```bash
npm install
npm run dev
```

`npm run build` puts the finished site in `dist`.

## Change it

- `src/content.js` holds the text, links, projects, jobs and skills.
- To add a resume link, put the file at `public/resume.pdf` and set `resume: '/resume.pdf'` in `src/content.js`.
- Project pictures are in `public/projects`.
- `public/demos` holds the project demos. Each folder is a plain web page that runs in the browser.
- `src/networkLayout.json` holds the position of every node. If you add or remove a skill or a project in the network, change the positions there too.

# Hafsa Saleban — Developer Portfolio

A responsive personal portfolio featuring Her Voice, Barwaaqo Electronics, and Haven Hotel Management, with an About me section, GitHub profile portrait, contact links, and the Meta Full Stack Developer certificate.

**[View the live portfolio](https://hafsaztudio.github.io/hafsa-saleban-portfolio/)**

## Languages and tools

The portfolio itself uses **HTML, CSS, and JavaScript**. It does not require React or Next.js. Those technologies appear in the showcased projects and personal toolbox. **Node.js** runs the local development server through npm.

The `.gitattributes` file includes the hand-authored files in `dist/` in GitHub's language statistics.

## Features

- Charcoal, lilac, and sage design with custom SVG artwork and a capital H hero initial
- Responsive layouts, keyboard navigation, and reduced-motion support
- Project details with source links and the Barwaaqo live demo
- Certificate hidden until the visitor taps **Show certificate**, with PDF and Coursera verification links
- Email and social contact links

**Her Voice: Fictional data only. Not for confidential real-world reporting or emergencies.** This notice appears on the project card and in its details. Project artwork is illustrative.

## Run locally

Install Node.js 22 or later, then run:

```sh
git clone https://github.com/hafsaZtudIO/hafsa-saleban-portfolio.git
cd hafsa-saleban-portfolio
npm install
npm run dev
```

Open the Local URL printed in the terminal: [http://127.0.0.1:5173](http://127.0.0.1:5173). Edit files in `dist/` and refresh the browser to see your changes. Press **Ctrl+C** to stop the server.

There are no third-party application dependencies or build steps. Any static host can serve `dist/` directly.

## Deployment

GitHub Pages hosts the portfolio. Pushing to `main` automatically publishes `dist/` using the deployment workflow. You can also run **Deploy portfolio to GitHub Pages** manually from the repository's Actions tab.

## Files

- `dist/index.html` — page content
- `dist/style.css` and `dist/assets.css` — design and responsive styles
- `dist/script.js` — project dialogs, email copy, and motion enhancements
- `dist/assets/` — the profile photo, certificate preview, and original Full Stack certificate
- `scripts/dev.mjs` — local development server started by `npm run dev`
- `package.json` — npm commands and Node.js requirement

## Contact

[GitHub](https://github.com/hafsaZtudIO) · [LinkedIn](https://www.linkedin.com/in/hafsa-saleban-492251409/) · [Email](mailto:haphsa.eee@gmail.com)

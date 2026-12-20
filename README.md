# Hafsa Saleban Portfolio

A responsive personal portfolio featuring GaraadAI, Her Voice, Barwaaqo Electronics, Haven Hotel Management, and [Blood Bank Donation](https://github.com/Ahmed-Yasin1/Blood-Bank-donation-Project) ([Live Demo](https://hafsaztudio.github.io/hafsa-saleban-portfolio/blood-bank/) with fictional records), with an About me section, personal portrait, contact links, and five Meta certificates.

**[View the live portfolio](https://hafsaztudio.github.io/hafsa-saleban-portfolio/)**

## Languages and tools

The portfolio itself uses **HTML, CSS, and JavaScript**. It does not require React or Next.js. Those technologies appear in the showcased projects and personal toolbox. **Node.js** runs the local development server through npm.

The `.gitattributes` file includes the hand-authored files in `dist/` in GitHub's language statistics.

## Features

- Personal clothing-inspired palette: fuchsia, charcoal, ivory, and muted gold, with an editorial portrait layout
- Project filters, case study dialogs, and active-section navigation
- Responsive layouts, keyboard navigation, and reduced-motion support
- Project details with source links and the Barwaaqo live demo
- Five always-visible Meta certificate previews before college honors, with Coursera verification links and the original Full Stack PDF
- College recognition among 2,800+ students with a graduation photograph
- Rotating Full Stack Developer / Software Engineering Student role line
- Technical skills organized by frontend, backend, databases, and development practices
- Contact cards and a message form that submits directly through FormSubmit to haphsa.eee@gmail.com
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
- `dist/style.css`, `dist/assets.css`, and `dist/theme.css` — design and responsive styles
- `dist/script.js` — project dialogs, filters, role animation, navigation, email copy, and form submission
- `dist/assets/` — personal photographs, five certificate previews, and the original Full Stack certificate PDF
- `scripts/dev.mjs` — local development server started by `npm run dev`
- `package.json` — npm commands and Node.js requirement

## Contact

[GitHub](https://github.com/hafsaZtudIO) · [LinkedIn](https://www.linkedin.com/in/hafsa-saleban-492251409/) · [Email](mailto:haphsa.eee@gmail.com)

## Contact form delivery

The form sends messages through FormSubmit to `haphsa.eee@gmail.com`, using its AJAX endpoint. No email app, password, or API key is needed. The native POST action remains available when JavaScript is disabled. The form includes required fields, an email format check, a honeypot, a sending state, duplicate-click prevention, and failure handling that preserves the message.

FormSubmit requires one-time email activation. After the first submission, check the recipient inbox (including Spam) and click the FormSubmit activation link. Receiving a successful API response verifies submission acceptance; inbox delivery is only confirmed after activation and receipt of a test email. If using a new website origin later, check for another activation prompt.

Service documentation: https://formsubmit.co/documentation

## Additional Meta certificates

The certifications section lists Hafsa’s Meta Front-End Developer, Back-End Developer, Programming with JavaScript, and Programming in Python certificates above college honors. The four Coursera share links resolve to credentials for Hafsa Saleban Adan. Cards include the award dates from the certificate pages, direct Coursera verification links, and original Front-End, Back-End, JavaScript, and Python certificate previews. The original Full Stack certificate retains its existing PDF and verification link.

All five certificate previews are displayed automatically, without show/hide controls.

The Full Stack certificate uses a compact featured layout. The other four certificates form a single row with equal-size preview frames; narrow screens scroll horizontally. CSS hides the empty outer image margins while retaining the certificate content.

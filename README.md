# Admit Card Template Generator

A lightweight web app for creating and exporting admit card templates. Built with Vite and TypeScript, this project provides an interactive UI to design admit cards and export them for printing or distribution.

> Note: This repository uses TypeScript and Vite. See the "Quick start" section to run the app locally.

## Features
- Designer-style UI for editing admit card fields (name, roll no, photo, exam details, etc.)
- Live preview of the admit card template
- Export / download generated admit cards (image or PDF) — via browser export or print-to-PDF
- Templates stored in the project `src` and customizable via CSS/HTML
- Small, dependency-light frontend (Vite + TypeScript)

## Screenshot
Replace this with a screenshot of your app for better discovery.

![screenshot-placeholder](./public/screenshot.png)

## Quick start

Requirements:
- Node.js 16+ (Node 18+ recommended)
- npm or yarn

Install dependencies:
```bash
npm install
# or
# yarn
```

Run the development server:
```bash
npm run dev
# or
# yarn dev
```
Open http://localhost:5173 (or the port shown in your terminal).

Build for production:
```bash
npm run build
```

Preview a production build locally:
```bash
npm run preview
```

If your package.json uses different scripts, substitute the appropriate script names (check `package.json`).

## Usage

1. Open the app in your browser (dev server or built `index.html`).
2. Use the UI to:
   - Add or edit text fields (student name, roll number, course, date, etc.)
   - Upload a logo or student photo
   - Adjust layout, fonts and styling via the template editor
3. Use the download/export button or your browser's print-to-PDF option to export the final admit card.

Tip: For batch generation, consider adding a small script to feed CSV/JSON data into the template and programmatically trigger downloads.

## Project structure

- index.html — Vite entry HTML
- src/ — application source (TypeScript + components)
- public/ — static assets (images, icons, placeholder screenshot)
- vite.config.ts — Vite configuration
- tsconfig*.json — TypeScript configuration
- package.json — scripts and dependencies

## Technologies
- TypeScript
- Vite
- HTML & CSS
- (Optional) small JavaScript utilities for export/printing

Language composition (approx.): TypeScript, JavaScript, HTML, CSS.

## Contributing

Contributions are welcome! A suggested workflow:
1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Make changes and include tests where appropriate
4. Open a pull request describing your changes

Guidelines:
- Keep the UI accessible (semantic HTML, proper labels)
- Keep styles modular and easy to override
- If you add new dependencies, explain the reason in the PR description

## Issues & Roadmap

Common enhancements to consider:
- Add CSV/JSON import for batch admit card generation
- Add ability to save and load templates
- Provide direct PDF export with consistent page sizing (via html2pdf / puppeteer for server-side rendering)
- Add unit/e2e tests and CI for builds

If you want any of the above implemented, open an issue with the feature request and sample data.

## Troubleshooting

- If the dev server doesn't start: ensure Node and npm are up to date and run `npm install` again.
- If exports look different across browsers, test print settings and margins; for consistent results, generate PDFs via headless rendering on CI/server.

## License

No license file detected in the repository. If you want this project to be reusable, add a LICENSE (e.g., MIT) to the root and update this section.

## Author

Katari-8055

## Acknowledgements

- Built with Vite and TypeScript
- Inspirations, icons, or third-party libraries you use can be listed here

---

If you'd like, I can:
- Add a sample screenshot image to `public/` and update the README to show it,
- Detect exact npm scripts from `package.json` and update the commands in the README to match,
- Open a PR that replaces the README in the repo.

Tell me which of those you want me to do next.

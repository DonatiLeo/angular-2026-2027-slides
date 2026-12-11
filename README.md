# Introduction à Angular, NodeJS, Express, MongoDB, Cloud (2026-2027)

Presentation converted from `Angular 2026-2027.pptx` to **Slidev** (286 slides, dark mode matching the original `#212121` Simple Dark / Material Teal `#009688` theme).

## Project Structure

- `slides.md` — Slidev presentation in Markdown (with fenced code blocks for code snippets and Markdown speaker notes support)
- `slidev.config.ts` — Slidev configuration (theme, dark mode, aspect ratio, fonts, Shiki highlighting)
- `style.css` — Custom dark theme matching the original PowerPoint colors and typography
- `assets/` — All 256 images extracted from `Angular 2026-2027.pptx`
- `docs/` — Pre-built static deployment directory for **GitHub Pages**
- `package.json` — Project dependencies and npm scripts

## Prerequisites (macOS)

- **Node.js** (v20+ recommended; verified with Node.js `v26.8.2` and npm `12.2.3`)
- **npm** (included with Node.js)

Dependencies (`@slidev/cli` and `@slidev/theme-default`) are already installed in `node_modules/`. If you ever need to reinstall them:

```bash
npm install
```

## Run Locally on macOS

Start the Slidev development server and open the presentation in your browser:

```bash
npm run dev
```

Or run Slidev directly without auto-opening a browser tab:

```bash
npx slidev
```

By default, Slidev serves the presentation at **http://localhost:3030/**.

### Useful Keyboard Shortcuts in Slidev

- `Space` / `Right Arrow`: Next slide
- `Left Arrow`: Previous slide
- `G`: Go to slide number
- `O`: Toggle slide overview grid
- `P`: Open Presenter Mode (with Markdown notes)

## Build & Deploy to GitHub Pages

The static site is already built into the `docs/` directory for GitHub Pages.

To rebuild `docs/` after editing `slides.md`:

```bash
npm run build:gh-pages
```

To publish on GitHub Pages:

1. Push this repository to GitHub.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose your branch (e.g. `main`) and set the folder to **`/docs`**, then click **Save**.

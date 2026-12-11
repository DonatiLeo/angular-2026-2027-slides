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

## GitHub Pages Deployment

- **Repository**: https://github.com/DonatiLeo/angular-2026-2027-slides
- **Live Slides**: https://donatileo.github.io/angular-2026-2027-slides/

### How It Is Configured

- GitHub Pages is configured to deploy from branch **`main`** and folder **`/docs`**.
- `npm run build:gh-pages` runs `slidev build --out docs --base ./` to generate the static bundle into `docs/`.
- `docs/.nojekyll` is included so GitHub Pages serves all bundled assets without Jekyll processing.

### Updating & Redeploying

After editing `slides.md` or `style.css`:

```bash
npm run build:gh-pages
git add docs slides.md style.css
git commit -m "Update slides"
git push
```

GitHub Pages will automatically republish `https://donatileo.github.io/angular-2026-2027-slides/` a minute or two after pushing to `main`.

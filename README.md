# AI Universe

A multi-page AI tools directory built with HTML, CSS and JavaScript.

## Pages
- `index.html` — Home page and project overview
- `directory.html` — Searchable directory with category filters
- `compare.html` — Compare selected AI assistants by task
- `explore.html` — Browse the seven tool categories
- `discover.html` — Personal AI finder, web search shortcuts and in-browser Prompt Lab (uses `discover.css`, `discover.js`, `aiu-data.js`, `fx.css` and `fx.js`)
- `discover-finder.html`, `discover-search.html`, `discover-prompt.html` — the three Discover tools, each on its own page with a Discover-only sub-menu
- `aiu-data.js` — directory data used by the inline Web Search page
- `fx.css` / `fx.js` — shared futuristic layer (theme picker, neural background, scroll progress, card glow, reveal animations)
- `about.html` — Developer-focused profile page

## Features
- 38 listed AI platforms across 7 categories
- Search by tool name, description or category
- Category filters and direct category links
- Side-by-side informational comparison of 2–3 assistants
- Responsive mobile navigation
- Shared stylesheet and JavaScript for easier maintenance

## Run locally
Open `index.html` in a browser. No build tools or dependencies are required.

## Publish with GitHub Pages
Upload all HTML files, `style.css`, `script.js`, `discover.css`, `discover.js`, `aiu-data.js`, `fx.css` and `fx.js` to the root of your repository. Keep the filenames and folder structure unchanged. GitHub Pages should use the repository root and your chosen publishing branch.

## Customise
- Add or edit directory entries in the `tools` array in `script.js`.
- Update the About page text in `about.html`.
- Adjust colours and layout variables at the top of `style.css`.

## Notes
The comparison page provides general editorial guidance, not live model testing, ratings or guaranteed rankings. External AI platforms may change their features, URLs, pricing and availability.

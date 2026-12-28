# Arden Hills Fiber

Arden Hills Fiber is a civic information website run by one Arden Hills resident. It covers local fiber broadband deployment independently of the City of Arden Hills, the North Suburban Communications Commission and internet service providers.

The site is built as static HTML with Astro and Tailwind CSS. It uses system fonts and local assets, with no client-side JavaScript, analytics, or cookies. The initial pages establish the structure for reporting. Timeline entries, reporting, and source documents will be added as they are verified.

## Local development

Use the Node.js version pinned in `.nvmrc` and the npm version listed in `package.json`.

```sh
nvm use
npm ci
npm run dev -- --background
```

Astro normally serves the development site at `http://localhost:4321`. Use the local URL printed by Astro if it selects a different port.

| Command | Purpose |
| --- | --- |
| `npm run astro -- dev status` | Check the background development server |
| `npm run astro -- dev logs` | Read development server logs |
| `npm run astro -- dev stop` | Stop the background development server |
| `npm run build` | Generate the static site in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

- `src/pages/` contains the homepage and The Story, Timeline, Updates, Sources, FAQ, Get Involved, and About routes.
- `src/layouts/` and `src/components/` contain the shared page structure, navigation, and wordmark.
- `src/styles/global.css` defines the Tailwind theme and shared styles.
- `public/` contains static assets such as the favicon.

See [Search and social sharing](./docs/search-and-social.md) for metadata, sitemap, sharing artwork, and search engine setup.

See [AGENTS.md](./AGENTS.md) for editorial and development guidance. The repository owner handles Git operations and deployments.

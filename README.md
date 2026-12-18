# gol.ms

[![CI](https://github.com/SimonGolms/gol.ms/actions/workflows/ci.yml/badge.svg)](https://github.com/SimonGolms/gol.ms/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-yellow.svg)](https://www.conventionalcommits.org)

[![Simon Golms | App & Website Developer](./public/assets/images/opengraph-image.jpg)](https://gol.ms)

The personal website of Simon Golms – App & Website Developer. Live at **[gol.ms](https://gol.ms)**.

## Features

- Typewriter animation cycling through a list of personal traits
- Light and dark theme with a toggle and matching browser UI colors
- SEO metadata, Open Graph image, web app manifest, `robots.txt` and sitemap
- Custom 404 page

## Tech Stack

- [Next.js](https://nextjs.org) (App Router) and [React](https://react.dev)
- [CSS Modules](https://github.com/css-modules/css-modules) for styling
- [next-themes](https://github.com/pacocoursey/next-themes) for theme handling
- [oxlint](https://oxc.rs/docs/guide/usage/linter) and [oxfmt](https://oxc.rs/docs/guide/usage/formatter) for linting and formatting
- [prek](https://github.com/j178/prek) git hooks and [commitlint](https://commitlint.js.org)
- [semantic-release](https://semantic-release.gitbook.io) for versioning and the [changelog](./CHANGELOG.md)
- Deployed on [Vercel](https://vercel.com)

## Getting Started

Requires the Node.js version in [`.nvmrc`](./.nvmrc).

```sh
nvm use
npm install    # also installs the git hooks via prek
npm run dev    # http://localhost:8080
```

Site content (name, description, social links, typewriter texts) lives in [`src/config.ts`](./src/config.ts).

## Scripts

| Script              | Description                         |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Start the dev server on port 8080   |
| `npm run build`     | Production build                    |
| `npm start`         | Serve the production build          |
| `npm run lint`      | Lint with oxlint                    |
| `npm run format`    | Format with oxfmt                   |
| `npm run typecheck` | Generate route types and run `tsc`  |
| `npm test`          | Run unit tests with `node --test`   |
| `npx prek run -a`   | Run all git hooks against all files |

## Project Structure

```text
public/          Static assets (images, icons, favicon)
src/
  app/           App Router pages, layout, metadata routes (manifest, robots, sitemap)
  components/    UI modules (PageShell, SocialLink, Theme, Typewriter)
  config.ts      Site content and settings
  site/          URLs, JSON-LD, metadata and manifest derived from the config
```

## Contributing

Commits follow [Conventional Commits](https://www.conventionalcommits.org) (enforced by commitlint). Releases and the changelog are generated automatically by semantic-release.

## License

[MIT](./LICENSE) © Simon Golms

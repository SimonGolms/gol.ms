# My Personal Website: gol.ms

Built with [Next.js](https://nextjs.org) (App Router), React and CSS Modules. Deployed on [Vercel](https://vercel.com).

## Development

Requires the Node.js version in [`.nvmrc`](./.nvmrc).

```sh
nvm use
npm install    # also installs the git hooks via prek
npm run dev    # http://localhost:8080
```

| Script              | Description                         |
| ------------------- | ----------------------------------- |
| `npm run build`     | Production build                    |
| `npm run lint`      | Lint with oxlint                    |
| `npm run format`    | Format with oxfmt                   |
| `npm run typecheck` | Generate route types and run `tsc`  |
| `npm test`          | Run unit tests with `node --test`   |
| `npx prek run -a`   | Run all git hooks against all files |

Commits follow [Conventional Commits](https://www.conventionalcommits.org) and are released with semantic-release.

# Portfolio

**Live: https://cambreau.github.io**

Bilingual portfolio (French / English) showcasing professional, academic and
personal projects, along with LinkedIn recommendations.

- **Stack**: Next.js (App Router, static export) · React · TypeScript · Tailwind CSS v4
- **No backend**: the build outputs a static HTML site to `out/`
- **Accessible**: semantic HTML, translated `aria-*`, keyboard navigation, strict a11y linting

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Script              | Description                                             |
| ------------------- | ------------------------------------------------------- |
| `npm run dev`       | Development server                                      |
| `npm run build`     | Static export to `out/`                                 |
| `npm run preview`   | Serves the `out/` folder locally                        |
| `npm run typecheck` | Generates the route types and checks TypeScript         |
| `npm run lint`      | ESLint (strict jsx-a11y), Stylelint, `!important` check |
| `npm run format`    | Formats the code with Prettier (sorts Tailwind classes) |
| `npm test`          | Unit tests (Vitest)                                     |
| `npm run check`     | All checks + build                                      |

## Deployment

Every push to `main` runs the
[`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) workflow: it
runs `npm run check` (with `NEXT_PUBLIC_SITE_URL=https://cambreau.github.io`),
then publishes the `out/` folder to GitHub Pages. If a check fails, nothing is
published.

## Adding content

See the "Adding content" section of [`CLAUDE.md`](./CLAUDE.md), which also
describes the project conventions.

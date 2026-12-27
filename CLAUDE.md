@AGENTS.md

# Portfolio — project conventions

Bilingual portfolio (FR/EN), 100% static: Next.js (App Router) + React +
strict TypeScript + Tailwind CSS v4. No backend (`output: "export"`).

## Commands

| Command         | Purpose                                                             |
| --------------- | ------------------------------------------------------------------- |
| `npm run dev`   | Development server                                                  |
| `npm run build` | Static export to `out/`                                             |
| `npm run check` | typecheck + lint + format + tests + build (run before every commit) |
| `npm run lint`  | ESLint (strict a11y) + Stylelint + `!important` check               |
| `npm test`      | Vitest unit tests                                                   |

Deployment: GitHub Pages (https://cambreau.github.io) via
`.github/workflows/deploy.yml`, on every push to `main`.

## Non-negotiable rules

1. **Accessibility (WCAG 2.2 AA)**
   - Semantic HTML (`header`, `nav`, `main`, `footer`, a single `h1` per page).
   - Every `nav` (when there are several), icon-only button and external link
     has a **translated** `aria-label` (from the dictionary, never hardcoded).
   - Visible focus on every interactive element (`focus-visible:`).
   - Exposed states: `aria-pressed`, `aria-current="page"`, an `aria-live`
     region for filtered results.
   - Respect `prefers-reduced-motion`. No carousels.
2. **No `!important`**: neither in CSS nor through the Tailwind `!` modifier
   (`!mt-0` / `mt-0!`). Override with `cn()` (`src/lib/cn.ts`). Checked by
   `npm run lint:no-important` and Stylelint.
3. **i18n**: no hardcoded interface text in components.
   - UI text → `src/i18n/dictionaries/{fr,en}.ts` (`en` is typed from `fr`: a
     missing key breaks the build).
   - Content (projects, recommendations) → `Localized<T>` type.
4. **Code and docs in English**: names (variables, functions, components,
   files), JSDoc, comments, test descriptions, commit messages and project
   documentation (`README.md`, `CLAUDE.md`) are in **English**. Only displayed
   text (dictionaries, `Localized` content) is translated.
   - **JSDoc everywhere**: every exported component, prop, type, function and
     constant is documented. Props are documented on the type, field by field.
5. **Reusable components**
   - `components/ui/`: primitives with no knowledge of the content, accept
     `className` (merged with `cn()`).
   - Server Components by default; `"use client"` only when necessary.
   - Logic (filters, sorting, formatting) lives in `src/lib/`, not in
     components, and is tested.
6. **Styling: theme → elements → components**
   - Colors, radii, durations: only the tokens of `src/app/styles/theme.css`
     (`rounded-card`, `rounded-band`…), never raw values. A new radius or
     duration name must also be declared in `src/lib/cn.ts`.
   - Before writing a new combination of classes, use the elements of
     `src/app/styles/elements.css` (`heading`, `eyebrow`, `pill`,
     `icon-circle`, `surface`, `accent-bar`, `band`) or the `Heading`, `Card`
     and `Band` components.
   - Staggered entrance animation: `riseIn(position, classes)`
     (`src/lib/motion.ts`), never `stagger` by hand.
   - Headings: `level` sets the structure, `size` the appearance (`hero`,
     `page`, `section`, `card`).
7. **Commits**: one commit per logical step, Conventional Commits (`feat:`,
   `chore:`, `docs:`, `test:`…), message in English.

## Structure

```
src/
├── app/            # Routes. The site lives under app/[locale]/; app/(language-choice)/ redirects to the browser language
│   └── styles/     # theme.css (tokens), elements.css (reusable elements), motion.css (animations)
├── components/
│   ├── ui/         # Reusable primitives (Badge, Button, Card, Link…)
│   ├── layout/     # Header, Footer, navigation, language switcher
│   ├── projects/   # Project cards, grid, filters
│   └── recommendations/
├── config/         # Site configuration (public URL via NEXT_PUBLIC_SITE_URL)
├── content/        # Data: projects, recommendations, profile
├── i18n/           # Locale config + dictionaries
├── lib/            # Shared helpers (pure functions + *.test.ts tests)
└── types/          # Domain types
```

## Adding content

- **Project**: create `src/content/projects/<slug>.ts` (`Project` type), then
  add it to the array in `src/content/projects/index.ts`.
- **LinkedIn recommendation**: add an entry to
  `src/content/recommendations.ts`. LinkedIn has no public API for
  recommendations: they are copied by hand with the link to the author's
  profile.

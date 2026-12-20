# Portfolio

**En ligne : https://cambreau.github.io**

Portfolio bilingue (français / anglais) présentant des projets professionnels,
académiques et personnels, ainsi que des recommandations LinkedIn.

- **Stack** : Next.js (App Router, export statique) · React · TypeScript · Tailwind CSS v4
- **Sans backend** : le build produit un site HTML statique dans `out/`
- **Accessible** : HTML sémantique, `aria-*` traduits, navigation clavier, lint a11y strict

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Script              | Description                                                     |
| ------------------- | --------------------------------------------------------------- |
| `npm run dev`       | Serveur de développement                                        |
| `npm run build`     | Export statique dans `out/`                                     |
| `npm run preview`   | Sert le dossier `out/` localement                               |
| `npm run typecheck` | Génère les types de routes et vérifie TypeScript                |
| `npm run lint`      | ESLint (jsx-a11y strict), Stylelint, contrôle anti-`!important` |
| `npm run format`    | Formate le code avec Prettier (tri des classes Tailwind)        |
| `npm test`          | Tests unitaires (Vitest)                                        |
| `npm run check`     | Toutes les vérifications + build                                |

## Déploiement

Chaque push sur `main` lance le workflow
[`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) : il exécute
`npm run check` (avec `NEXT_PUBLIC_SITE_URL=https://cambreau.github.io`) puis
publie le dossier `out/` sur GitHub Pages. Si une vérification échoue, rien
n'est publié.

## Ajouter du contenu

Voir la section « Ajouter du contenu » de [`CLAUDE.md`](./CLAUDE.md), qui
décrit aussi les conventions du projet.

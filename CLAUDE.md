@AGENTS.md

# Portfolio — conventions du projet

Portfolio bilingue (FR/EN), 100 % statique : Next.js (App Router) + React +
TypeScript strict + Tailwind CSS v4. Aucun backend (`output: "export"`).

## Commandes

| Commande        | Rôle                                                                     |
| --------------- | ------------------------------------------------------------------------ |
| `npm run dev`   | Serveur de développement                                                 |
| `npm run build` | Export statique dans `out/`                                              |
| `npm run check` | typecheck + lint + format + tests + build (à lancer avant chaque commit) |
| `npm run lint`  | ESLint (a11y strict) + Stylelint + vérification anti-`!important`        |
| `npm test`      | Tests unitaires Vitest                                                   |

Déploiement : GitHub Pages (https://cambreau.github.io) via
`.github/workflows/deploy.yml`, à chaque push sur `main`.

## Règles non négociables

1. **Accessibilité (WCAG 2.2 AA)**
   - HTML sémantique (`header`, `nav`, `main`, `footer`, un seul `h1` par page).
   - Tout `nav` multiple, bouton à icône seule ou lien externe a un
     `aria-label` **traduit** (tiré du dictionnaire, jamais codé en dur).
   - Focus visible sur tout élément interactif (`focus-visible:`).
   - États exposés : `aria-pressed`, `aria-current="page"`, région
     `aria-live` pour les résultats filtrés.
   - Respecter `prefers-reduced-motion`. Pas de carrousel.
2. **Aucun `!important`** : ni en CSS, ni via le modificateur Tailwind `!`
   (`!mt-0` / `mt-0!`). Surcharger avec `cn()` (`src/lib/cn.ts`). Vérifié par
   `npm run lint:no-important` et Stylelint.
3. **i18n** : aucun texte d'interface en dur dans les composants.
   - Textes d'UI → `src/i18n/dictionaries/{fr,en}.ts` (`en` est typé à partir
     de `fr` : une clé manquante casse la compilation).
   - Contenu (projets, recommandations) → type `Localized<T>`.
4. **Code en anglais** : noms (variables, fonctions, composants, fichiers),
   JSDoc, commentaires, descriptions de tests et messages de commit sont en
   **anglais**. Seuls les textes affichés (dictionnaires, contenu `Localized`)
   sont traduits.
   - **JSDoc partout** : chaque composant, prop, type, fonction et constante
     exportés est documenté. Les props sont documentées sur le type, champ par
     champ.
5. **Composants réutilisables**
   - `components/ui/` : primitives sans connaissance du contenu, acceptent
     `className` (fusionné avec `cn()`).
   - Composants serveur par défaut ; `"use client"` uniquement si nécessaire.
   - La logique (filtres, tri, formatage) vit dans `src/lib/`, pas dans les
     composants, et est testée.
6. **Style : thème → éléments → composants**
   - Couleurs, arrondis, durées : uniquement les tokens de
     `src/app/styles/theme.css` (`rounded-card`, `rounded-band`…), jamais de
     valeur brute. Un nouveau nom d'arrondi ou de durée se déclare aussi dans
     `src/lib/cn.ts`.
   - Avant d'écrire une nouvelle combinaison de classes, utiliser les éléments
     de `src/app/styles/elements.css` (`heading`, `eyebrow`, `pill`,
     `icon-circle`, `surface`, `accent-bar`, `band`) ou les composants `Heading`, `Card`,
     `Band`.
   - Animation d'entrée échelonnée : `riseIn(position, classes)`
     (`src/lib/motion.ts`), jamais `stagger` à la main.
   - Titres : `level` donne la structure, `size` l'apparence (`hero`, `page`,
     `section`, `card`).
7. **Commits** : un commit par étape logique, Conventional Commits
   (`feat:`, `chore:`, `docs:`, `test:`…), message en anglais.

## Structure

```
src/
├── app/            # Routes. Le site est sous app/[locale]/ ; app/(language-choice)/ redirige vers la langue du navigateur
│   └── styles/     # theme.css (tokens), elements.css (éléments réutilisables), motion.css (animations)
├── components/
│   ├── ui/         # Primitives réutilisables (Badge, Button, Card, Link…)
│   ├── layout/     # Header, Footer, navigation, sélecteur de langue
│   ├── projects/   # Cartes, grille, filtres de projets
│   └── recommendations/
├── config/         # Configuration du site (URL publique via NEXT_PUBLIC_SITE_URL)
├── content/        # Données : projets, recommandations, profil
├── i18n/           # Config des langues + dictionnaires
├── lib/            # Helpers partagés (fonctions pures + tests *.test.ts)
└── types/          # Types du domaine
```

## Ajouter du contenu

- **Projet** : créer `src/content/projects/<slug>.ts` (type `Project`) puis
  l'ajouter au tableau de `src/content/projects/index.ts`.
- **Recommandation LinkedIn** : ajouter une entrée dans
  `src/content/recommendations.ts`. LinkedIn n'a pas d'API publique pour les
  recommandations : elles sont copiées à la main avec le lien du profil de
  l'auteur.

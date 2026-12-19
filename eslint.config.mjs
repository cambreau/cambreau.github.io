import { createRequire } from "node:module";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/**
 * `eslint-plugin-jsx-a11y` est déjà enregistré par `eslint-config-next`
 * (sous le nom `jsx-a11y`). On le résout depuis ce paquet pour réutiliser
 * exactement la même instance et activer son jeu de règles **strict**, sans
 * réenregistrer le plugin (ce qui provoquerait une erreur « Cannot redefine
 * plugin »).
 */
const requireFromNextConfig = createRequire(
  import.meta.resolve("eslint-config-next"),
);
const jsxA11y = requireFromNextConfig("eslint-plugin-jsx-a11y");

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    name: "portfolio/a11y-strict",
    files: ["**/*.{ts,tsx}"],
    rules: jsxA11y.flatConfigs.strict.rules,
  },
  {
    name: "portfolio/conventions",
    files: ["**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;

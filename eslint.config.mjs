import { createRequire } from "node:module";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/**
 * `eslint-plugin-jsx-a11y` is already registered by `eslint-config-next`
 * (as `jsx-a11y`). It is resolved from that package so the very same
 * instance is reused to enable its **strict** rule set, without registering
 * the plugin a second time (which would throw "Cannot redefine plugin").
 */
const requireFromNextConfig = createRequire(
  import.meta.resolve("eslint-config-next"),
);
/** The `jsx-a11y` plugin instance used by `eslint-config-next`. */
const jsxA11y = requireFromNextConfig("eslint-plugin-jsx-a11y");

/**
 * ESLint configuration: Next.js and TypeScript presets, strict accessibility
 * rules and the project conventions. Build output is ignored.
 */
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
    // Type information is required by the `no-unsafe-*` rules.
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      // No `any`, whether written explicitly or leaking from a dependency.
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unsafe-argument": "error",
      "@typescript-eslint/no-unsafe-assignment": "error",
      "@typescript-eslint/no-unsafe-call": "error",
      "@typescript-eslint/no-unsafe-member-access": "error",
      "@typescript-eslint/no-unsafe-return": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;

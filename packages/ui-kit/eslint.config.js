import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import sort from "eslint-plugin-sort";
import storybook from "eslint-plugin-storybook";
import globals from "globals";
import tseslint from "typescript-eslint";

const importGroups = [
  "components/providers",
  "components/atoms",
  "components/molecules",
  "components/organisms",
  "components/templates",
  "components/screens",
  "hooks",
  "utils",
];

const sortImportsOptions = {
  groups: [
    ...importGroups.map((directory, index) => ({
      regex: `^(?:@/)?${directory}(?:/|$)`,
      order: index + 1,
    })),
    { type: "other", order: 0 },
  ],
  separator: "\n",
};

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  ...storybook.configs["flat/recommended"],
  {
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
    plugins: { sort },
    rules: {
      "sort/exports": "error",
      "sort/export-members": "error",
      "sort/imports": ["error", sortImportsOptions],
    },
  },
]);

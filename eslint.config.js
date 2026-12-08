const js = require("@eslint/js");
const globals = require("globals");
const tsParser = require("@typescript-eslint/parser");
const react = require("eslint-plugin-react");
const reactHooks = require("eslint-plugin-react-hooks");

module.exports = [
  // Reemplaza a .eslintignore
  {
    ignores: ["dist/", "webpack.config.js", "prettier.config.js", "eslint.config.js"],
  },

  {
    settings: {
      react: {
        version: "detect",
      },
    },
  },

  js.configs.recommended,
  react.configs.flat.recommended,
  reactHooks.configs.flat.recommended,

  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: "tsconfig.json",
        sourceType: "module",
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      "react/prop-types": "off",
      "react/react-in-jsx-scope": "off",
      // La regla base de JS no entiende tipos de TS: marca como "sin usar"
      // los nombres de parámetros en tipos como (contestId: string) => void.
      "no-unused-vars": ["error", { args: "none" }],

      // You can do more rule customizations here...
    },
  },
];

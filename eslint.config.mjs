import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";
import eslintPluginImport from 'eslint-plugin-import';
import airbnbBase from 'eslint-config-airbnb-base';

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
      globals: {
        ...globals.node,
      },
    },
    plugins: {
      import: eslintPluginImport,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...airbnbBase.rules,
      'no-console': 'off',
      'import/extensions': 'off', // disable import extension check
    },
  },
]);

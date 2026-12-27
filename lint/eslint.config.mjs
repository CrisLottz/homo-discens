// The rules Obsidian publishes for community plugins, over the whole repository, as its directory does. Its errors stop a
// plugin from being installed, so they are errors here. Run it from the repository's root: npm ci --prefix lint && npm run lint
import { defineConfig, globalIgnores } from "eslint/config";
import obsidianmd from "eslint-plugin-obsidianmd";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores(["dist", "docs", "profiles", "scripts", "**/*.mjs"]),
  ...obsidianmd.configs.recommended,
  {
    files: ["**/*.js"],
    rules: {
      "no-undef": "off", // the files of src/ share one scope: build.mjs joins them
      "@typescript-eslint/no-unused-vars": "off",
      "no-implied-eval": "error",
      "no-unsanitized/method": "error",
      "no-unsanitized/property": "error",
      "obsidianmd/no-static-styles-assignment": "error",
    },
  },
  { // the map is a page of its own, on the web and in the plugin's frame: Obsidian's helpers don't exist there
    files: ["src/**/*.js"],
    rules: { "no-alert": "off", "no-restricted-globals": "off", "obsidianmd/prefer-active-doc": "off", "obsidianmd/prefer-window-timers": "off" },
  },
  { // the plugin, with Obsidian's types, to catch a function newer than minAppVersion
    files: ["obsidian/*.js"],
    plugins: { "@typescript-eslint": tseslint.plugin },
    languageOptions: { parserOptions: { project: "./lint/jsconfig.json" } },
    rules: { "obsidianmd/no-unsupported-api": "error", "@typescript-eslint/no-floating-promises": "error", "@typescript-eslint/no-require-imports": "off" },
  },
]);

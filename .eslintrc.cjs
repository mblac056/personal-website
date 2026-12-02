module.exports = {
  env: { browser: true, es2020: true },
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react-hooks/recommended",
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: { ecmaVersion: "latest", sourceType: "module" },
  plugins: ["react-refresh"],
  rules: {
    "react-refresh/only-export-components": "warn",
    "no-undef": "off",
  },
  overrides: [
    {
      // React Router route modules export meta/Layout/etc. alongside the component;
      // its Vite plugin handles hot reloading for those exports.
      files: ["src/root.tsx", "src/routes/**/*.tsx"],
      rules: { "react-refresh/only-export-components": "off" },
    },
  ],
};

# CIT Assignment 5 – Fetching person images

React app that fetches persons and their images from the TMDB API.

## Setup

```sh
npm install
cp .env.example .env   # then put your TMDB API key in .env
npm run dev
```

The key is read with `import.meta.env.VITE_TMDB_API_KEY`. `.env` is gitignored, so the key never gets pushed (this repo is public).

Create your own .env with your API key so it looks like .env.example

## About the project setup

Created with `npm create vite@latest -- --template react` (create-vite 9.4.0), unchanged except for `.env.example`, the env lines in `.gitignore`, and the linter:

- The template now ships **oxlint**; we swapped it for **ESLint** to match what we usually use. `eslint.config.js` is the exact config from create-vite 9.0.7, the last version whose React template used ESLint. Run with `npm run lint`.
- Vite 8, React 19, `@vitejs/plugin-react` 6.

`main` is protected: work on a branch and open a PR.

---

## React + Vite (template notes)

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules (replaced with ESLint, see above).

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

### React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

### Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

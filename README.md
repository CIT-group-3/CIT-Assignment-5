# CIT Assignment 5 – Fetching person images

React app that fetches persons and their images from the TMDB API.

## Setup

```sh
npm install
cp .env.example .env   # then put your TMDB API key in .env
npm run dev
```

The key is read with `import.meta.env.VITE_TMDB_API_KEY`. `.env` is gitignored, so the key never gets pushed (this repo is public).

## About the project setup

Created with `npm create vite@latest -- --template react` (create-vite 9.4.0), unchanged except for `.env.example` and the env lines in `.gitignore`. Things that differ from older Vite projects:

- Linting is **oxlint**, not ESLint (`.oxlintrc.json`, `npm run lint`).
- Vite 8, React 19, `@vitejs/plugin-react` 6.

`main` is protected: work on a branch and open a PR.

---

## React + Vite (template notes)

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

### React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

### Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

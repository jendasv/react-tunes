# React Tunes

A small single-page application for searching songs on iTunes and playing their previews right in the browser.

This is a **study project**, built to extend my basic React and TypeScript skills.

![Song search results with preview players](Apps_music_search.png)

## Features

- **Song search** using the public [iTunes Search API](https://performance-partners.apple.com/search-api), showing up to 5 results
- **Search as you type**, debounced by 500 ms, or press Enter to search immediately
- **Preview playback** in a native audio player on each song card
- **Song details**: artist, title, album and artwork
- **Animated results** that appear one after another
- **Client-side routing** between the Home, Tunes and About pages

![Home page](Apps_homepage.png)

## Tech stack

| Tool | Used for |
| --- | --- |
| [React 19](https://react.dev/) | User interface |
| [TypeScript](https://www.typescriptlang.org/) | Static typing |
| [Vite](https://vite.dev/) | Dev server and bundling |
| [React Router](https://reactrouter.com/) | Client-side routing |
| [Axios](https://axios-http.com/) | HTTP requests |
| [Motion](https://motion.dev/) | Animations |
| [Lodash](https://lodash.com/) | Debouncing the search input |
| [Sass](https://sass-lang.com/) | Styling, including CSS Modules |

## Getting started

You need [Node.js](https://nodejs.org/) 20.19+ or 22.12+ and npm. No API key is required.

```bash
npm install
npm run dev
```

Then open the URL printed in the terminal, by default <http://localhost:5173>.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
├── assets/          # Icons and shared SCSS
├── components/
│   ├── tunes/       # Search form, song list and song card
│   ├── Layout.tsx
│   └── TheNavigation.tsx
├── types/           # Shared TypeScript interfaces
├── views/           # Home, Tunes and About pages
├── App.tsx          # Route definitions
└── main.tsx         # Entry point
```

## What I practised

- Splitting the UI into components with typed props
- Working with hooks: `useState`, `useRef`, `useMemo` and `useEffect`
- Fetching data from an external API and mapping it to my own types
- Nested routes with a shared layout
- Animating lists with Motion

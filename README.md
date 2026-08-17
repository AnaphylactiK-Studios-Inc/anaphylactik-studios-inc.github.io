# AnaphylactiK Studios Website

Wevsite for AnaphylactiK Studios, built with React, TypeScript, and Vite.
The site is a single landing page deployed to GitHub Pages.


## Tech Stack

- **React** with **TypeScript**
- **Vite**
- **SCSS Modules**
- **OGL**
- **ESLint**


## Getting Started

Requires Node.js 22.

```bash
npm install      # install dependencies
npm run dev      # start the local dev server
npm run build    # produce a production build in dist/
npm run preview  # preview the production build locally
npm run lint     # run ESLint
```


## Project Structure

```
.
├── .github/workflows/main.yml   # GitHub Pages build and deploy pipeline
├── public/                      # static assets served as-is (favicons, manifest, CNAME)
├── index.html                   # app entry HTML
├── src/
│   ├── main.jsx                 # application entry point
│   ├── assets/                  # fonts and images
│   │   ├── fonts/
│   │   └── images/
│   ├── components/              # one folder per component
│   │   ├── LandingPage/         # top-level page that composes the sections
│   │   ├── Navbar/
│   │   ├── HeroSection/
│   │   ├── MissionSection.tsx/
│   │   ├── GamesSection/
│   │   ├── CrewSection/
│   │   ├── SectionTag/
│   │   └── Footer/
│   └── styles/                  # global styles and font declarations
│       ├── _fonts.scss
│       └── styles.scss
├── typings/declarations.d.ts    # ambient TypeScript declarations
├── vite.config.js               # Vite config (note: `base` path, see Deployment)
├── tsconfig.json
└── eslint.config.js
```

Most components follow the same layout: a `.tsx` file for markup and logic
alongside a `.module.scss` file for its scoped styles.


## Contributing / Making Edits

1. Create a branch off `main` for your change.
2. Run `npm run dev` and make your edits.
3. Run `npm run lint` and `npm run build` to confirm the project lints and builds
   cleanly.
4. Open a pull request against `main`. Once merged, the site deploys automatically
   (see Deployment below).


## Deployment

Deployment is handled by GitHub Pages via the workflow in
[.github/workflows/main.yml](.github/workflows/main.yml). Every push to `main`
triggers a build (`npm run build`) and publishes the resulting `dist/` folder.

The site is served on the custom domain `anaphylactik.ca` via the
[public/CNAME](public/CNAME) file, which GitHub Pages reads to know which
domain to serve. DNS for `anaphylactik.ca` (hosted at OVHCloud) needs an
`A`/`ALIAS` record at the apex pointing at GitHub Pages' IPs (and/or a `CNAME`
on `www`) — see GitHub's docs on "Managing a custom domain for your GitHub
Pages site." `anaphylactik.com` is a separate domain and needs its own
redirect/forwarding set up at OVHCloud if it should also resolve to the site.

Note the `base` option in [vite.config.js](vite.config.js). It's set to `'/'`
since the custom domain serves the site from the root rather than a project
pages subpath (e.g. `/site/`).

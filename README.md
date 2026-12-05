# Cinefilos

I built **Cinefilos** as a responsive TV-show discovery experience powered by the public [TVmaze API](https://www.tvmaze.com/api). My goal was to go beyond a basic API exercise and create a portfolio project with a clear visual identity, reusable React components, typed data, persistent preferences, resilient request states, and a complete alternate-episode-order experience.

## Live project

- **Live application:** [cinefilos-tv-catalog.netlify.app](https://cinefilos-tv-catalog.netlify.app/shows)
- **GitHub repository:** [Fernanda-Escobar-Fullstack/cinefilos-tvmaze-explorer](https://github.com/Fernanda-Escobar-Fullstack/cinefilos-tvmaze-explorer)

The application is deployed on Netlify as a production Vite build. I configured an SPA rewrite so direct navigation and page refreshes continue to work on routes such as `/shows`, `/shows/favorites`, and `/auth/login`.

## Project walkthrough

[![Cinefilos application walkthrough](docs/media/cinefilos-walkthrough-preview.jpg)](docs/media/cinefilos-walkthrough.webm)

**[Watch the complete Cinefilos walkthrough (WebM, 1:45)](docs/media/cinefilos-walkthrough.webm)**

In this recording, I demonstrate the main application flow:

1. I browse the TVmaze catalog through a responsive card grid and featured-title carousel.
2. I move between catalog pages and inspect the information displayed for each title.
3. I open a show profile to review its synopsis, genres, rating, language, runtime, premiere date, and network information.
4. I use the remote search to find titles beyond the currently loaded catalog page.
5. I open an alternate release list and compare its sequence with the original television broadcast order.
6. I review the episode-by-episode DVD presentation, including episode images, position numbers, broadcast codes, dates, runtime, and summaries.
7. I switch between dark and light themes while preserving the same content and responsive structure.
8. I return to the main catalog and show the persistent navigation and authentication entry point.

The video is stored inside the repository at [`docs/media/cinefilos-walkthrough.webm`](docs/media/cinefilos-walkthrough.webm), so the documentation does not depend on a file from my personal computer.

## What I implemented

- Live TV-show catalog backed by TVmaze.
- Remote title search with debounced requests.
- Client-side catalog pagination.
- Featured-title carousel using real show data.
- Detailed show profiles with metadata and external attribution.
- Favorites stored locally in the browser.
- A safe confirmation flow for clearing favorites.
- Automatic discovery of alternate release lists.
- DVD-order and original-TV-order comparison.
- Episode-level alternate-order presentation.
- Loading, empty, retry, error, and offline-preview states.
- Persistent light and dark themes.
- Responsive layouts for mobile, tablet, and desktop.
- Accessible labels, keyboard focus states, and semantic navigation.
- A local sign-in flow with session persistence and logout.
- Direct navigation to the Cinefilos catalog after sign-in.

## Technology stack

| Area | Technology |
| --- | --- |
| Interface | React 18, TypeScript |
| Routing | React Router |
| API communication | Axios |
| Forms and validation | Formik, Yup |
| State and persistence | React Context, localStorage |
| Styling | Responsive CSS, Bootstrap/Metronic foundations |
| Tooling | Vite, ESLint, TypeScript |
| Data source | TVmaze API |

## Running the project locally

### Requirements

I recommend using a current LTS version of Node.js and npm.

```bash
node --version
npm --version
```

### Installation

```bash
git clone https://github.com/Fernanda-Escobar-Fullstack/cinefilos-tvmaze-explorer.git
cd cinefilos-tvmaze-explorer
npm install
```

If the repository is already available locally, I only need to enter the project directory and install its dependencies:

```bash
cd ~/Documentos/Frontend_cine/react-demo
npm install
```

### Development server

```bash
npm run dev
```

Vite prints the local address in the terminal, normally:

```text
http://localhost:5173/
```

I can stop the server with `Ctrl + C`.

## Sign-in

The sign-in form is prefilled for a quick portfolio review. The available credentials are:

```text
Email: maria@cinefilos.dev
Password: Cinefilos2026
```

After signing in, I redirect the user directly to the original Cinefilos catalog. The authenticated navigation replaces **Sign in** with **Log out**. I intentionally do not provide registration because this project has no user database or authentication server.

The session is a client-side portfolio simulation. I use it to demonstrate form validation, session restoration, route behavior, and logout; it must not be used to protect real user information.

## TVmaze integration

I keep the API client in `src/app/modules/shows/api/tvmaze.ts`. It consumes the following resources:

```text
GET /shows
GET /search/shows?q=:query
GET /shows/:id
GET /shows/:id/alternatelists
GET /alternatelists/:id/alternateepisodes?embed=episodes
```

TVmaze does not require an API key for these public endpoints. I can replace the default API base URL with an environment variable when necessary:

```bash
VITE_TVMAZE_API_URL=https://api.tvmaze.com
```

## How the alternate order works

An alternate list represents an official sequence that differs from the original television broadcast order. For example, a DVD edition may place episodes in the narrative order intended for the physical release rather than the order in which a network originally aired them.

I request the selected alternate list from TVmaze and preserve its exact sequence. Because each alternate entry embeds its original episode, I can display both positions together:

```text
DVD position → Original season and episode → Original air date
```

This makes the feature understandable as a real viewing option instead of presenting it only as an API requirement.

## Project structure

```text
react-demo/
├── .agents/
│   └── skills/                   # Experimental Spanish Codex workflows
├── docs/
│   └── media/                    # Walkthrough video and README preview
├── public/                       # Static public assets
├── src/
│   ├── app/
│   │   ├── modules/
│   │   │   ├── auth/            # Sign-in, session, and logout
│   │   │   └── shows/
│   │   │       ├── api/         # TVmaze requests
│   │   │       ├── components/  # Reusable catalog UI
│   │   │       ├── context/     # Favorites and persistence
│   │   │       ├── data/        # Offline preview content
│   │   │       ├── hooks/       # Persistent theme behavior
│   │   │       ├── pages/       # Catalog, details, favorites, DVD order
│   │   │       ├── styles/      # Catalog visual system
│   │   │       └── models.ts    # Typed API contracts
│   │   ├── routing/             # Application routes
│   │   └── styles/              # Shared responsive refinements
│   └── main.tsx                 # Application entry point
├── package.json
└── vite.config.ts
```

## Experimental AI-assisted workflow

I also used this project to explore a repository-local skills workflow with **OpenAI Codex**. The two Spanish skills in [`.agents/skills`](.agents/skills) document repeatable instructions for the first academic stages of the project: cleaning the Metronic foundation and assembling the initial public landing page.

These files are process documentation, not runtime dependencies. They do not execute in the browser, alter the production build, or replace the application's current implementation. The final product goes substantially beyond those early exercises with a typed TVmaze client, real catalog and search data, favorites, show details, alternate DVD episode orders, authentication behavior, responsive design, error states, documentation, and deployment.

I kept the skills in Spanish because they capture the original learning context. Experimenting with them helped me understand how a coding assistant can follow scoped, reusable instructions and how explicit constraints make an AI-assisted workflow easier to review. I remained responsible for the product decisions, implementation, validation, and final delivery.

## Project provenance

I started from a Metronic React foundation supplied in the academic environment. I transformed that foundation into Cinefilos by designing and implementing the application flow, TVmaze integration, typed models, catalog experience, favorites, alternate-order feature, local authentication simulation, responsive interface, documentation, and deployment.

The repository history for this final version represents my work as **María Fernanda Escobar Zambrana**. The starting template and AI-assisted experiments are acknowledged here for transparency; neither should be interpreted as the author of my final implementation.

## Quality checks

Before presenting or deploying the project, I run:

```bash
npm run typecheck
npm run lint
npm run build
```

To inspect the production build locally, I use:

```bash
npm run preview
```

The generated production files are written to `dist/`.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run typecheck` | Checks TypeScript without generating files |
| `npm run lint` | Runs ESLint with zero warnings allowed |
| `npm run build` | Creates the production build |
| `npm run preview` | Serves the generated build locally |
| `npm run security:audit` | Audits all npm dependencies |
| `npm run security:production` | Audits production dependencies |

## Netlify deployment

I keep the Netlify build configuration in `netlify.toml`. It defines `npm run build` as the build command, `dist` as the publish directory, and an SPA rewrite so direct visits to routes such as `/shows/favorites` continue to work after deployment.

The current production deployment is available at [cinefilos-tv-catalog.netlify.app](https://cinefilos-tv-catalog.netlify.app/shows). For a manual production deployment, I can run:

```bash
npm run build
npx netlify-cli deploy --prod --dir=dist
```

When I connect the GitHub repository later, Netlify can use the same file for continuous deployment without duplicating the build settings in its dashboard.

## Responsive behavior

I designed the interface around three main ranges:

- **Mobile:** collapsible navigation, compact cards, single-column details and episode lists, touch-friendly controls.
- **Tablet:** three-column catalog, adapted hero sections, and balanced detail layouts.
- **Desktop:** full navigation, five-column catalog, split hero compositions, and expanded metadata.

## Author

I designed and developed this project as **María Fernanda Escobar Zambrana**.

TV-show data and imagery are provided by [TVmaze](https://www.tvmaze.com/) under its API usage and attribution terms.

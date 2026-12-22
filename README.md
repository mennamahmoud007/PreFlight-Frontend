# PreFlight — Frontend

PreFlight helps founders examine a startup idea before committing significant time and resources to building it. Instead of presenting a single conversational answer, the application guides an idea through a structured sequence of checks, analysis, challenges, improvements, and pitch preparation.

This repository contains the browser-based frontend. It presents the workflow, collects and displays project information, and sends project actions to the PreFlight API.

| Resource | Link |
| --- | --- |
| Backend | (https://github.com/mennamahmoud007/PreFlight) |
| Frontend | (https://github.com/mennamahmoud007/PreFlight-Frontend)|
| Live Demo | (https://preflightt-aii.vercel.app)|

## The idea behind the experience

Startup ideas are built on assumptions about a problem, its audience, the value of a proposed solution, and the team's ability to deliver it. PreFlight makes those assumptions visible before a founder moves from an idea to a build.

The interface frames validation as a guided preflight rather than an open-ended chat. A founder starts with a short project brief, then advances through five named stages:

1. **Check** — review the idea and make sure its basic project details are clear.
2. **Analyze** — request a structured evaluation with an overall score, category scores, strengths, weaknesses, risks, and a summary.
3. **Stress-test** — surface a primary concern, critical questions, assumptions, and an overall risk level.
4. **Improve** — review suggested actions and mark individual improvements as applied or unapplied.
5. **Pitch** — generate, edit, or regenerate sections of a structured pitch.

This staged presentation helps users understand where they are, what has been completed, and what action comes next. Scores, status labels, checklists, and progress indicators make the results scannable; the content remains organized around evidence and decisions rather than a chat transcript.

## Features

### Landing page

The home page introduces the product's purpose, explains the five-step method, and links into the workspace. If the API returns projects, it also shows a panel for the first project in the returned list, including its status, score, and stage progress.

### Workspace overview

The overview loads the project collection and displays either:

- An empty-workspace introduction and a path to create the first project; or
- The latest project, its score and workflow status, the number of projects, and the average score of projects that have scores.

The overview treats the first project returned by the API as the latest project; ordering is therefore determined by the backend response.

### Project creation and review

The project form collects a name, idea description (up to 1,000 characters), target audience, and industry. The industry can be selected from a built-in list or entered as a custom value using **Other**. Starting a preflight creates a project and opens its workspace. **Save Draft** also creates a project through the same API operation, then returns to the project list; the frontend does not use a separate draft endpoint.

In the initial **Check** stage, founders can review the submitted details and edit them while the project is in the `checking` state. A checklist reflects whether the project name, idea description, and target audience are present.

### Project list

The projects page provides:

- Search across project name, industry, target audience, description, and status.
- Status filters for all projects, checking, analyzed, stress-tested, improved, and launch-ready.
- Project status, score, last-check date, and links to open each project.
- A confirmation dialog before deleting a project and its analysis.

Search and filtering are performed in the frontend against the fetched project collection.

### Guided project workspace

The workspace provides a header with the project name and status, a five-stage progress navigation, and the active stage content. Users can return to completed stages, but cannot select later stages until the workflow reaches them.

The stages display or enable these actions:

- **Analyze:** run or rerun an analysis and review the overall and category scores, strengths, weaknesses, risk register, and executive summary.
- **Stress-test:** run or rerun the challenge and review its primary concern, critical questions, assumptions, and risk level.
- **Improve:** generate improvement suggestions and toggle each suggestion between applied and pending.
- **Pitch:** build a pitch from eight sections—problem, solution, target audience, value proposition, core features, business model, competitive advantage, and go-to-market—then edit or regenerate sections individually.
- **Launch readiness:** view a frontend-calculated readiness score, checklist, top strength, main risk, key applied improvement, and a link to the presentation.

The readiness score is calculated in the client from the analysis score, stress-test risk category, applied-improvement ratio, and whether all eight pitch sections contain text. It is not fetched as a separate backend score.

### Presentation preview and PDF

The presentation view turns the pitch sections into a cover slide, section slides, and a closing slide. Long sections are split into additional slides. Users can navigate with on-screen controls or the left and right arrow keys, and can download a landscape PDF generated in the browser.

Presentation colors and decorative motifs are selected from the project's industry using the presentation theme configuration; an unlisted industry uses the default PreFlight theme.

## Technology stack

| Technology | Role |
| --- | --- |
| React 19 | Component-based UI and local screen state. |
| React DOM | Mounts the React application into the page. |
| React Router | Client-side route matching, navigation, URL parameters, and the shared application layout. |
| Axios | Shared HTTP client for API requests. |
| Vite | Development server and production bundler, with the React plugin for JSX and fast refresh. |
| Plain CSS | Page-specific layouts, responsive breakpoints, presentation motifs, and the dark visual system. |
| `html2canvas` | Captures rendered presentation slides for PDF export. |
| `jspdf` | Creates and downloads the exported presentation PDF. |

`html2pdf.js` is also listed as a dependency, but the current frontend imports `html2canvas` and `jspdf` directly for its PDF export.

There is no separate global state-management library. Pages and workspace stages use React hooks such as `useState`, `useEffect`, `useMemo`, and `useRef` for their local state and data loading.

## Application architecture

The app is a client-rendered React application. `src/main.jsx` mounts the root component, and `src/App.jsx` defines routes. The home page is a standalone landing experience; workspace pages render inside a shared sidebar layout. Each page or stage owns the UI state and calls the shared API client when needed.

```mermaid
flowchart TD
    Entry[index.html] --> Mount[src/main.jsx]
    Mount --> App[src/App.jsx]
    App --> Home["/ — Home"]
    App --> Layout[AppLayout]
    Layout --> Overview["/overview"]
    Layout --> Projects["/projects"]
    Layout --> NewProject["/projects/new"]
    Layout --> Workspace["/project/:id"]
    Layout --> Presentation["/project/:id/presentation"]
    Home --> API[Axios client]
    Overview --> API
    Projects --> API
    NewProject --> API
    Workspace --> API
    Presentation --> API
    API --> Backend[Laravel API]
```

### Routes

| Route | Screen | Layout |
| --- | --- | --- |
| `/` | Product landing page | Standalone |
| `/overview` | Workspace summary or empty state | Shared sidebar |
| `/projects` | Searchable, filterable project list | Shared sidebar |
| `/projects/new` | New project form | Shared sidebar |
| `/project/:id` | Five-stage project workflow | Shared sidebar |
| `/project/:id/presentation` | Pitch presentation preview and PDF export | Shared sidebar |

## Backend integration

The frontend uses the Laravel backend repository linked above. `src/services/api.js` creates a shared Axios client with its base URL read from `VITE_API_URL` and an `Accept: application/json` header. Requests expect the resource payload under `response.data.data`. The frontend does not define a Vite proxy or an API response interceptor.

The following API paths are used by the current UI. The base URL must include any API prefix required by the backend deployment.

| Operation | Request |
| --- | --- |
| Fetch projects | `GET /projects` |
| Create a project | `POST /projects` |
| Fetch a project and its related data | `GET /projects/{id}` |
| Update project details | `PATCH /projects/{id}` |
| Delete a project | `DELETE /projects/{id}` |
| Run analysis | `POST /projects/{id}/analysis` |
| Run a stress-test | `POST /projects/{id}/stress-test` |
| Generate improvements | `POST /projects/{id}/improvement` |
| Apply or unapply an improvement | `PATCH /projects/{id}/improvement/{improvementId}/status` |
| Generate pitch sections | `POST /projects/{id}/pitch` |
| Update a pitch section | `PATCH /projects/{id}/pitch/{sectionId}` |
| Regenerate a pitch section | `POST /projects/{id}/pitch/{sectionId}/regenerate` |

For project-specific identification, the client reads `device_id` from browser `localStorage`. If it is missing, it creates a UUID with `crypto.randomUUID()`, stores it, and attaches it to every request in the `X-Device-ID` header. This is device-based identification, not a sign-in flow; the routes and API client do not implement user authentication.

The workflow screens read successful results from the API and update their local project state so the score, status, analysis, improvements, and pitch remain visible while the user moves between stages. Requests display loading states. Project creation surfaces the first field validation error or a backend message when available; workspace mutations show a backend message or a local fallback. Failed project-list and home-page fetches are logged to the browser console, and the overview and list pages leave their loading states without rendering a dedicated request-failure message.

The API must allow requests from the frontend origin and permit the `X-Device-ID` request header. Confirm the exact API prefix, CORS policy, request validation, and response schemas against the backend configuration before connecting a new deployment.

## User journey

1. A founder opens `/` and reads the product introduction and the five-step workflow. The calls to action lead to `/overview`.
2. The overview loads `GET /projects`. For a new workspace, it offers a path to start the first preflight; otherwise, it summarizes the first returned project and workspace scores.
3. The founder opens **New Project**, provides the idea details, and starts the preflight. The form sends `POST /projects` and routes to the new project's workspace. The Save Draft action uses the same creation request but routes to `/projects`.
4. In **Check**, the founder reviews the project information and can edit it while its status is `checking`. Selecting **Run Analysis** opens the analysis stage.
5. The founder requests the analysis. The frontend calls `POST /projects/{id}/analysis`, then displays the returned score, score categories, strengths, weaknesses, risks, and summary.
6. The founder continues through **Stress-test**, **Improve**, and **Pitch**. Each action requests its corresponding backend result; the founder can apply suggested improvements and edit or regenerate individual pitch sections.
7. From Pitch, the founder can open **Launch Ready** to review readiness and view the presentation. If all eight pitch sections have content, the workspace also selects this stage automatically on a subsequent load.
8. The presentation uses the stored pitch content. The founder can move through its slides, return to the workspace, or export the deck as a PDF.

## UI/UX and design

The visual language uses a dark navy background, cool blue accents, outlined panels, compact uppercase labels, and progress markers. The aviation metaphor appears in the product language, stage naming, status displays, and progress treatment. This gives the workflow a consistent frame while keeping the evaluation itself structured into readable cards and lists.

The interface favors explicit next actions and visible state: readiness bars and scores summarize progress, stage navigation shows completion, checklists indicate missing information, and loading/error states appear around longer API actions. The project list's search and filters stay local to the fetched collection. The presentation view uses a 16:9 slide frame and theme-specific colors and motifs to give pitch content a more presentation-oriented context.

Responsive CSS is defined for the landing page, overview, project form and list, workflow stages, and presentation. Layouts shift to single-column sections on smaller viewports; the project table remains horizontally scrollable when its columns do not fit.

No product screenshots are currently included in the repository. The `src/assets/hero.png` file is present, but no screenshot is used or embedded in this README.

## Project structure

```text
.
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── assets/
    │   ├── hero.png
    │   ├── react.svg
    │   └── vite.svg
    ├── components/
    │   └── workspace/
    │       ├── AnalyzeStage.jsx
    │       ├── ChallengeStage.jsx
    │       ├── CheckStage.jsx
    │       ├── ImproveStage.jsx
    │       ├── LaunchReadyStage.jsx
    │       ├── PitchStage.jsx
    │       ├── WorkspaceHeader.jsx
    │       └── WorkspaceProgress.jsx
    ├── constants/
    │   └── presentationThemes.js
    ├── layouts/
    │   ├── AppLayout.jsx
    │   └── AppLayout.css
    ├── pages/
    │   ├── Home.jsx
    │   ├── Home.css
    │   ├── NewProject.jsx
    │   ├── NewProject.css
    │   ├── Overview.jsx
    │   ├── Overview.css
    │   ├── Projects.jsx
    │   ├── Projects.css
    │   ├── ProjectWorkspace.jsx
    │   ├── ProjectWorkspace.css
    │   ├── PresentationPreview.jsx
    │   └── PresentationPreview.css
    └── services/
        └── api.js
```

`App.jsx` owns route composition. `layouts/` contains the shared workspace shell. `pages/` holds the route-level views and their styles. `components/workspace/` contains the individual guided workflow stages and shared workspace navigation. `services/api.js` centralizes API configuration and device identification, while `constants/presentationThemes.js` maps industries to presentation themes. Global baseline styles are in `src/index.css`.

## Setup and installation

### Prerequisites

- Node.js and npm.
- Access to a running PreFlight Laravel API.

The repository does not specify a Node.js version. Use a currently supported Node.js release compatible with the installed Vite version.

### Install dependencies

```bash
npm install
```

### Configure the API URL

Create a local `.env.local` file in the project root and set the API base URL:

```dotenv
VITE_API_URL=<YOUR_LARAVEL_API_BASE_URL>
```

Replace the placeholder with the reachable backend base URL, including any API path prefix required by the backend. For example, use the backend's configured local API address when developing against a local Laravel instance. `VITE_` variables are included in browser code at build time: this value should be an API URL, never a secret or private API key.

The browser must be able to reach that URL, and the backend must allow the frontend origin and the `X-Device-ID` header through CORS. No `.env.example` or dedicated frontend deployment configuration is currently included.

### Run locally

```bash
npm run dev
```

Vite prints the local development URL in the terminal. The frontend's project and analysis workflows require a compatible backend; the home page and basic layout can render without successful API responses, but project data and mutations will not be available.

### Other scripts

| Command | Purpose |
| --- | --- |
| `npm run build` | Create the production bundle in `dist/`. |
| `npm run preview` | Serve the built bundle locally for a production-style preview. |
| `npm run lint` | Run ESLint across the repository. |

## Deployment

The repository contains Vite's production build configuration, but no verified hosting provider, CI/CD deployment workflow, or production URL. A deployment should build the app with `npm run build`, provide the correct `VITE_API_URL` at build time, and serve the generated `dist/` directory. Since routing uses browser history, the host must serve `index.html` for the application routes. Configure the Laravel backend's CORS allowlist for the deployed frontend origin.

No live demo URL is published here because one could not be verified from the repository configuration.

## Future improvements

The following are potential enhancements, not claims about existing functionality:

- Add a visible retry/error state for project-list and overview fetch failures.
- Add an `.env.example` with a safe placeholder and document supported backend response schemas.
- Add automated tests for routing, API response handling, validation states, workflow progression, and PDF export.
- Improve keyboard and screen-reader accessibility for modal dialogs, stage navigation, and presentation controls.
- Add pagination or server-side search if project collections grow beyond practical client-side filtering.
- Add a confirmed deployment target, environment-specific configuration, and a verified public demo URL.

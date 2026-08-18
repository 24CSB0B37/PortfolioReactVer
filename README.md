# Portfolio — React (Assignment 2)

An interactive, multi-page React conversion of the static HTML/CSS portfolio from
Assignment 1, using `react-router-dom` for client-side routing.

## Setup / Run

```bash
npm install
npm run dev       # start the dev server
npm run build      # production build (used to verify zero console/build errors)
npm run preview    # preview the production build locally
```

## Folder structure

```
src/
  components/   Navbar, Footer, ProjectCard, TechList, TechBadge, ContactForm, Loader
  pages/        Home, About, Projects, ProjectDetail, Contact, NotFound
  data/         projects.js — single source of truth for project content
  context/      ThemeContext.jsx — lifted dark/light theme state
  styles/       global.css — shared tokens, resets, layout
```

## Component tree & state-lifting decisions

```
main.jsx
 └─ ThemeProvider                 (owns theme state, exposes useTheme())
     └─ RouterProvider
         └─ App                   (shared layout: Navbar + <Outlet/> + Footer)
             ├─ Navbar             (mobile menu state, reads/toggles theme)
             ├─ <Outlet/>          → Home | About | Projects | ProjectDetail | Contact | NotFound
             │      Projects
             │        └─ ProjectCard × N   (owns its own "expanded" state)
             │             └─ TechList              ← prop-drilled `tech` array
             │                  └─ TechBadge         ← prop-drilled single label
             └─ Footer
```

- **Theme state** is lifted to the top of the tree (`ThemeContext`, wrapping the
  router) rather than kept in `App`, so it survives route changes and any
  component can read/toggle it via `useTheme()` without threading props through
  every layout piece. The assignment explicitly allows props *or* Context for
  this — Context was chosen because the toggle button lives in `Navbar`, which
  is a sibling of the routed pages, not an ancestor of them.
- **Prop drilling (2+ levels)**: `Projects` owns the `projects` array and
  spreads a single project's fields onto `ProjectCard` as props. `ProjectCard`
  passes `tech` straight through to `TechList` (level 1), which passes each
  individual tech string down to `TechBadge` (level 2). Neither intermediate
  component uses the data itself — it's purely drilled through.
- **Per-card state**: each `ProjectCard` keeps its own `expanded` boolean via
  `useState`, so clicking "View details" on one card never touches any other
  card — state is scoped to the component instance, not shared globally.
- **Contact form state**: `values`, `errors`, and `touched` are all local to
  `ContactForm` since no other component needs them.

## useEffect hooks

| Where | What it does | Why |
|---|---|---|
| `pages/Home.jsx` | `setTimeout` on mount (`[]` deps) that flips `loading` to `false` after ~1s, showing `<Loader />` until then. Cleanup clears the timeout if the component unmounts early. | Required "simulate a brief loading sequence" on Home. |
| `context/ThemeContext.jsx` | Runs whenever `theme` changes: writes the value to `localStorage` and sets `data-theme` on `<html>`. Initial value is read back from `localStorage` (falling back to the OS preference) in `useState`'s lazy initializer. | Persist the theme preference across reloads. |
| `components/Navbar.jsx` | (a) closes the mobile menu whenever the route changes; (b) adds a `resize` listener that closes the mobile menu if the viewport grows past the mobile breakpoint, with a cleanup function that removes the listener. | Responsive nav behavior; (b) is the required "listener with cleanup" example. |

## Routing

- `/Home`, `/about`, `/projects`, `/contact` — top-level pages, all rendered
  inside the shared `App` layout via `<Outlet />` so the Navbar/Footer persist
  across navigations.
- `/` redirects to `/Home`.
- `/projects/:projectId` — dynamic route, resolved with `useParams()` in
  `ProjectDetail.jsx` against `src/data/projects.js`.
- `*` — catch-all 404 page with a link back to Home.
- All in-app navigation uses `<Link>` / `<NavLink>`, never plain `<a>` tags, so
  there are no full page reloads.

## Notes

- No external UI libraries or state management libraries are used — only
  `useState`, `useEffect`, Context, and prop passing, per the constraints.
- `npm run build` completes with no errors or warnings.

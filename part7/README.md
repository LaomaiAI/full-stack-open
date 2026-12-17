# Part 7 - React Router, custom hooks, styling (exercises 7.1-7.21)

- `routed-anecdotes/` - 7.1-7.3 routed anecdotes (menu, `/`, `/create`,
  `/about`, `/anecdotes/:id`, redirect + notification after creating);
  7.4-7.6 `useField` custom hook with reset, reset destructured out before
  spreading onto inputs.
- `country-hook/` - 7.7 `useCountry` custom hook (plus `useField` search
  field); "not found..." on a failed lookup.
- `ultimate-hooks/` - 7.8 `useResource` generic resource hook used for both
  notes and persons (json-server on port 3005 via `npm run server`).
- `bloglist/` - 7.9-7.21 bloglist extension: Prettier, Redux state
  management (notification / blogs / signed-in user), users + individual
  user + blog views, navigation menu, anonymous comments (frontend and
  backend `POST /api/blogs/:id/comments`), CSS styling. See
  `bloglist/README.md`. The backend extends the part 4 bloglist backend and
  needs MongoDB (`MONGODB_URI`, `SECRET` in `backend/.env`, see
  `.env.example`); it is not deployed.

Each app: `npm install`, then `npm run dev`. Local verification (no external
accounts, services mocked/stubbed in tests): `npm test` in every app and
`npm run build` in every frontend.

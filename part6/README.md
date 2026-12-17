# Part 6 - Advanced state management

Current course material: exercises 6.1-6.22 (Zustand / React Query).
The earlier Redux version (6.1-6.24) is kept alongside.

- `unicafe-zustand` - unicafe feedback with a Zustand store
  (good/ok/bad, reset stats, statistics) and store tests.
  Run: `npm run dev`, test: `npm test`.
- `zustand-anecdotes` - anecdotes with Zustand stores (anecdotes, filter,
  notification), asynchronous actions communicating with a json-server
  backend, anecdotes filtered and sorted by votes, timed notifications.
  Run backend: `npm run server` (port 3001), app: `npm run dev`, test: `npm test`.
- `query-anecdotes` - anecdotes with TanStack Query
  (useQuery/useMutation), notification state with useReducer + Context API,
  server-side validation (anecdote length at least 5) shown as notification.
  Run backend: `npm run server` (port 3001), app: `npm run dev`, test: `npm test`.
- `unicafe-redux` - exercises 6.1-6.2 of the Redux version: unicafe feedback
  with Redux Toolkit (good/ok/bad, reset stats, statistics) and reducer tests.
  Run: `npm run dev`, test: `npm test`.
- `redux-anecdotes` - exercises 6.3-6.19 of the Redux version: anecdotes with
  Redux Toolkit, filter and notification reducers, asynchronous action
  creators (thunks) communicating with a json-server backend, anecdotes
  sorted by votes.
  Run backend: `npm run server` (port 3001), app: `npm run dev`, test: `npm test`.

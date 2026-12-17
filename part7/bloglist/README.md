# bloglist extension (exercises 7.9-7.21)

State management choice for 7.10-7.13: **Redux** (the React Query + Context
alternative was not also implemented; the exercise asks for one of the two).

- 7.9: Prettier taken into use in `frontend/` (`.prettierrc.json`,
  `.editorconfig`, `.vscode/settings.json` format-on-save, `npm run format` /
  `npm run format:check`); the frontend source is Prettier-formatted.
- 7.10: notification data in Redux (`reducers/notificationReducer.js`).
- 7.11: blogs in Redux; list + create (`reducers/blogReducer.js`).
- 7.12: like and delete through Redux thunks.
- 7.13: signed-in user in Redux (`reducers/userReducer.js`), persisted to
  localStorage as in part 5.
- 7.14: users view (`/users`, name + blogs created, `components/Users.jsx`).
- 7.15: individual user view (`/users/:id`, added blogs; conditional
  rendering while data loads).
- 7.16: blog view (`/blogs/:id`); list items link to it instead of expanding.
- 7.17: navigation menu (blogs / users links, logged-in user, logout).
- 7.18: comments shown in the blog view; backend `comments: [String]` on the
  Blog model and `POST /api/blogs/:id/comments` in `backend/`.
- 7.19: comment form in the blog view posts anonymous comments.
- 7.20: styling with plain CSS (`frontend/src/index.css`).
- 7.21: extended styling pass over navigation, cards, forms, notifications,
  blog list/view, comments, users table and responsive layout in the same
  stylesheet. (The "one hour or more" wording is a time criterion; the code
  side is the full stylesheet above.)

## Running locally

Backend (extends the part 4 backend; needs MongoDB):
`cd backend && npm install`, copy `.env.example` to `.env` and fill in
`MONGODB_URI` and `SECRET` (never commit `.env`), then `npm run dev`
(port 3003). Create a user with `POST /api/users` before logging in.

Frontend: `cd frontend && npm install && npm run dev` (Vite proxies `/api`
to `localhost:3003`).

Verify without external services: `npm test` and `npm run build` in
`frontend/` (services mocked), `npm test` in `backend/` (Mongoose models
stubbed in the comment-endpoint tests; no MongoDB needed).

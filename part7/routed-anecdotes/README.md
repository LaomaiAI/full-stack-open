# routed-anecdotes (exercises 7.1-7.6)

- 7.1: menu + routes `/`, `/create`, `/about`, footer.
- 7.2: individual anecdote view `/anecdotes/:id`, list items link to it.
- 7.3: creating an anecdote redirects to `/` and shows a notification for 10 seconds.
- 7.4: creation form fields use the `useField` custom hook (`src/hooks/index.js`).
- 7.5: `useField` gained `reset`; the form has a reset button.
- 7.6: `reset` is destructured out before spreading onto `<input>`, so no invalid attribute reaches the DOM.

Run: `npm install`, `npm run dev`. Verify: `npm test`, `npm run build`.

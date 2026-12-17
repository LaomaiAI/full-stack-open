# Part 8 - GraphQL (exercises 8.1-8.26)

Library application: Apollo Server backend (`library-backend`) and
React + Vite + Apollo Client frontend (`library-frontend`).

## Run

Backend (port 4000, HTTP + WebSocket subscriptions on the same port):

```sh
cd library-backend
npm install
npm start
```

Without `MONGODB_URI` the backend uses a seeded in-memory store
(including the default user `tester` / `secret`, favorite genre
`refactoring`). Set `MONGODB_URI` in `.env` (see `.env.example`) to
persist in MongoDB via Mongoose; the seed data is inserted on first run.

Frontend (port 5173):

```sh
cd library-frontend
npm install
npm run dev
```

## Exercise map

| Exercise | Implementation |
| --- | --- |
| 8.1 | `bookCount` / `authorCount` queries in `library-backend/index.js` |
| 8.2 | `allBooks` query |
| 8.3 | `allAuthors` query including `bookCount` |
| 8.4 | `booksByGenre(genre)` query |
| 8.5 | `addBook` mutation; unknown author is created automatically |
| 8.6 | `editAuthor(name, setBornTo)`; returns `null` for unknown author |
| 8.7 | Authors view (`src/components/Authors.jsx`): name, born, bookCount |
| 8.8 | Books view (`src/components/Books.jsx`) |
| 8.9 | Genre filter buttons in the Books view |
| 8.10 | Add book form (`BookForm.jsx`); views update after adding |
| 8.11 | Set-birthyear form in the Authors view (logged-in users) |
| 8.12 | `Author.bookCount` computed from book data in the resolver |
| 8.13 | MongoDB/Mongoose persistence (`models.js`, `MONGODB_URI`); in-memory fallback when no MongoDB is configured |
| 8.14 | Validation: title at least 2 chars, author name at least 4 chars; violations throw `GraphQLError` (`BAD_USER_INPUT`) |
| 8.15 | Frontend notification component (`Notify.jsx`) shows backend errors |
| 8.16 | `createUser`, `login` (returns JWT), `me` query |
| 8.17 | `addBook` / `editAuthor` require a logged-in user (`UNAUTHENTICATED` otherwise) |
| 8.18 | Login/logout in the frontend, token in `localStorage`, `Authorization: Bearer` header via Apollo auth link |
| 8.19 | Genre filtering on the backend: `allBooks(genre)`; frontend passes the variable |
| 8.20 | Recommended view (`Recommended.jsx`) by the user's `favoriteGenre` |
| 8.21 | `allBooks(author, genre)` supports both filters together |
| 8.22 | n+1 optimization: `bookCount`/`books` resolved through per-request DataLoaders that batch all authors into one scan / one `$group` aggregation (see comments in `index.js`) |
| 8.23 | `bookAdded` subscription over WebSocket (`graphql-ws` + `PubSub`) |
| 8.24 | Frontend subscribes to `bookAdded`, notifies and updates the cache |
| 8.25 | Authors view lists each author's books; `BookDetails` fragment reused in queries, mutation and subscription (`src/queries.js`) |
| 8.26 | Cache consistency: `addBook` update function inserts into cached `allBooks` (incl. genre variants) plus `refetchQueries` for `allAuthors` |

Seed data: the classic 8 books (Clean Code, Agile software development,
Refactoring, Refactoring to patterns, Practical Object-Oriented Design,
Crime and punishment, The Demon, The Brothers Karamazov) and authors
Robert Martin (1952), Martin Fowler (1963), Fyodor Dostoevsky (1821),
Joshua Kerievsky and Sandi Metz (birth year unknown).

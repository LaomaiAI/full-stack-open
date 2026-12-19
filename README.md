# full-stack-open
My solutions for the University of Helsinki Full Stack Open course.

## Part 2

- part2/courseinfo - exercises 2.1-2.5: rendering a collection of courses, total exercises, separate Course module.
- part2/phonebook - exercises 2.6-2.17: phonebook with filtering, adding, updating, deleting, json-server backend and notifications. Run the backend with npm run server (port 3001) and the app with npm run dev.
- part2/countries - exercises 2.18-2.20: country search with REST Countries data and OpenWeatherMap weather. Copy countries/.env.example to countries/.env and add a free VITE_WEATHER_API_KEY to enable weather; the key is never committed.

## Part 3

- part3/phonebook - exercises 3.1-3.22: phonebook backend (Node.js + Express + Mongoose + MongoDB Atlas), morgan logging, validation (name min. 3 chars, phone number min. 8 chars and NN-NNNNNN / NNN-NNNNNNNN format), ESLint, frontend production build served by the backend. Run with `npm start` (port 3001, needs MONGODB_URI in .env, never committed).
- Deployed application: https://full-stack-open-vnld.onrender.com

## Part 4

- part4/bloglist - exercises 4.1-4.23: blog list backend (Node.js + Express + Mongoose + MongoDB) with Vitest/Supertest tests, user administration and token authentication. Run `npm test` in part4/bloglist (needs a test MongoDB, see part4/bloglist/README.md).

## Part 6

- part6 - exercises 6.1-6.24: advanced state management. unicafe-redux (6.1-6.2, Redux Toolkit), redux-anecdotes (6.3-6.19, Redux Toolkit + json-server backend, filter and notification reducers, async thunks), query-anecdotes (6.20-6.24, TanStack Query + useReducer/Context notification, validating backend). See part6/README.md.

## Part 8

- part8 - exercises 8.1-8.26: GraphQL library application. Apollo Server backend (library-backend, MongoDB/Mongoose with in-memory fallback, JWT auth, bookAdded subscription over WebSocket) and React + Apollo Client frontend (library-frontend). See part8/README.md.

## Part 9

- part9 - exercises 9.1-9.30: TypeScript. BMI/exercise calculator API, Patientor backend and frontend, flight diary backend and frontend. See part9/README.md.

## Part 12 Containers

- [answers](https://github.com/LaomaiAI/full-stack-open/tree/main/answers) - exercises 12.1-12.4
- [todo-app](https://github.com/LaomaiAI/full-stack-open/tree/main/todo-app) - exercises 12.5-12.21, Dockerized todo frontend/backend with nginx and docker-compose
- [todo-tests](https://github.com/LaomaiAI/full-stack-open/tree/main/todo-tests) - exercise 12.21 tests
- [part12/own-app](https://github.com/LaomaiAI/full-stack-open/tree/main/part12/own-app) - exercise 12.22 own application containerized


## Part 10 React Native

Published application: https://expo.dev/accounts/laomaiais-team/projects/rate-repository-app

![Expo QR code](part10/expo-qr.png)

## Part 11 CI/CD
- Deployed pokedex: https://laomaiai-pokedex.fly.dev
- Application repository (exercises 11.21-11.22): https://github.com/LaomaiAI/pokedex-cicd

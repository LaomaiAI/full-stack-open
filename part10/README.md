# Part 10 - React Native

Exercises 10.1-10.27 are implemented in `rate-repository-app/` (Expo + React Native).

## Run

The app talks to the course `rate-repository-api` GraphQL server (not included here;
it is the provided backend, run it separately on port 5000). Copy
`rate-repository-app/.env.example` to `.env` and set `EXPO_PUBLIC_APOLLO_URI`
to an address reachable from your device/emulator (exercise 10.12).

```bash
cd rate-repository-app
npm install
npm start        # Expo; open in Expo Go / emulator / web
npm run lint     # ESLint (10.2)
npm test         # Jest tests (10.17, 10.18)
```

No physical device was available in the build environment, so verification is
ESLint + Jest. Jest renders components through the host-element stand-ins in
`__mocks__/react-native.jsx` instead of a device/emulator.

## Exercise map

- 10.1 initializing the application - Expo project, `App.js`, `src/Main.jsx`, routes
- 10.2 setting up ESLint - `.eslintrc.cjs`, `npm run lint`
- 10.3 the reviewed repositories list - `RepositoryList`, `RepositoryItem`
- 10.4 the app bar - `AppBar`, `AppBarTab`
- 10.5 polished reviewed repositories list - avatar, language badge, formatted stats (21.6k)
- 10.6 the sign-in view - `SignIn`, Formik form
- 10.7 scrollable app bar - horizontal `ScrollView` in `AppBar`
- 10.8 sign-in form validation - Yup schema, inline errors
- 10.9 platform-specific code - `Platform.select` font in `src/theme.js`
- 10.10 (form/theme polish) - shared `Text`/`TextInput`/`Button`, theme
- 10.11 fetching repositories with Apollo Client - `useRepositories`, `GET_REPOSITORIES`
- 10.12 environment variables - `EXPO_PUBLIC_APOLLO_URI`, `.env.example`, `app.json` extra
- 10.13 sign-in mutation - `useSignIn`
- 10.14 sign-out - `useSignOut`, conditional app bar tabs
- 10.15 storing the access token - `AuthStorage` (AsyncStorage), auth link in `apolloClient.js`
- 10.16 (authenticated requests / current user) - `useCurrentUser`, Bearer header
- 10.17 testing the reviewed repositories list - `__tests__/RepositoryListContainer.test.jsx`
- 10.18 testing the sign-in form - `__tests__/SignInForm.test.jsx`
- 10.19 the single repository view - `SingleRepository`, Open in GitHub (`Linking`)
- 10.20 repository's review list - reviews in `SingleRepository`, `ReviewItem`
- 10.21 the review form - `CreateReview` (owner, repository, rating 0-100, text)
- 10.22 the sign-up form - `SignUp` (validation, then automatic sign-in)
- 10.23 sorting the reviewed repositories list - latest / highest rated / lowest rated
- 10.24 filtering the reviewed repositories list - search field, 500 ms debounce
- 10.25 the user's reviews view - `MyReviews`
- 10.26 review actions - view repository, delete review with confirmation dialog
- 10.27 infinite scrolling for the repository's reviews list - cursor pagination
  (`fetchMore` + cache merge in `apolloClient.js`); the repositories list paginates the same way

## Notes / skipped

- Nothing was pushed to GitHub and no external account was used; submission
  (registering the repository in the course system) is left to the account owner.
- The provided `rate-repository-api` backend is not vendored here; without it
  running, lists are empty but lint/tests still pass.
- No own-work / reflective writing exercises exist in this part.


Published application: https://expo.dev/accounts/laomaiais-team/projects/rate-repository-app

![Expo QR code](expo-qr.png)

# React Router Authentication

## Introduction

This lecture note explores protected routes in React Router, a controlled form
in React, and end-to-end tests with Playwright. The examples are based on the
`lesson27-react-router-authentication` project.

## Protected Routes in React Router

The project creates a browser router with a layout route and several child
routes:

- `/` renders the home page.
- `/login` renders the login form.
- `/page-1` renders a public page.
- `/page-2` renders a page wrapped by `RequireAuthentication`.

The `Layout` component renders shared navigation and an `<Outlet />`. React
Router renders the matched child route inside that outlet.

The `RequireAuthentication` component reads the current username from the
authentication context. If a username exists, it renders its children. Otherwise,
it renders `<Navigate>` to `/login` and saves the current location in router
state:

```tsx
return (
  <Navigate
    to="/login"
    state={{ source: location }}
    replace={true}
  />
);
```

After a successful login, `Login` renders another `<Navigate>`. It uses the
saved location as its destination, returning the user to the page they requested.
If there is no saved location (for example, the user followed the login link
directly), it redirects to `/`.

`AuthenticationProvider` owns the username in React state and makes it available
through `AuthenticationContext`. The `useAuthentication` hook reads that context
and throws an error if it is used outside the provider. This example keeps the
authentication state in memory; it does not persist the username across a page
reload.

Client-side route protection controls what the React application renders. It is
not a replacement for authorization checks on a server that protects real data
or operations.

## Protected Routes - Exercises

1. Inspect `src/App.tsx`, `src/RequireAuthentication.tsx`, and `src/Layout.tsx`.
   - **Q.1.** Which routes are public, and which route is protected?
   - **Q.2.** What does `<Outlet />` render in `Layout`?
   - **Q.3.** What happens when an unauthenticated user navigates directly to
     `/page-2?some=thing`?

2. Trace the location through the redirect:
   - In `RequireAuthentication`, inspect `useLocation()` and the `state` passed
     to `<Navigate>`.
   - In `Login`, inspect `useLocation()` and the redirect shown after successful
     authentication.
   - **Q.4.** Which parts of the original location are kept when returning to
     the requested page?
   - **Q.5.** Why does the login page redirect to `/` when no `source` location
     was saved?

3. Inspect `src/AuthenticationProvider.tsx` and `src/authentication.ts`.
   - **Q.6.** What value represents a user who is not authenticated?
   - **Q.7.** What error is produced if a component calls `useAuthentication`
     without an `AuthenticationProvider`?
   - **Q.8.** What happens to the username if the browser page is refreshed?
   - **Q.9.** Why must a real application still check authorization on the
     server?

## A Form in React

The login form in `src/Login.tsx` is a controlled form. Its username and password
values are stored in the `inputs` property of the reducer state. Each input gets
its current `value` from that state, and its `onChange` handler dispatches an
`edit` action to update it.

The reducer models the form with three states:

- `editing`: the user can edit the inputs and submit the form. It can also
  contain an error message.
- `submitting`: an authentication request is in progress. The username is kept,
  while the password is cleared from the rendered input.
- `redirect`: authentication succeeded, so the component redirects.

The submit handler prevents the browser's default form submission, dispatches a
`submit` action, and calls the simulated `authenticate` function. That function
waits two seconds, accepts `alice` or `bob` with password `1234`, rejects other
credentials, and throws an error for username `carol`.

The `<fieldset>` is disabled while the form is not in the `editing` state.
`handleChange` checks the input's `name` before dispatching so that only
`username` and `password` can update the form state. When authentication fails,
the reducer returns to `editing`, retains the username, clears the password, and
displays the error message.

## React Form - Exercises

1. Inspect the `State`, `Action`, and `reduce` definitions in `src/Login.tsx`.
   - **Q.1.** Which actions can be applied while the form is in the `editing`
     state?
   - **Q.2.** What does the reducer do when an action is not valid for the
     current state?
   - **Q.3.** Why does the `submitting` state retain the username but not the
     password?

2. Trace one field from the rendered form to the reducer:
   - Follow the username input's `value` and `onChange` properties.
   - Follow `handleChange`, `isInputName`, and the `edit` action in `reduce`.
   - **Q.4.** Why is the input's `name` checked before it is used as a property
     of `inputs`?
   - **Q.5.** What does `ev.preventDefault()` prevent when the form is
     submitted?

3. Inspect `src/authenticate.ts` and try these credentials in the application:
   - `alice` with `1234`
   - `bob` with `1234`
   - `alice` with a different password
   - `carol` with any password
   - **Q.6.** Which cases resolve with a username, which resolve without one,
     and which throw an error?
   - **Q.7.** How does `Login` distinguish invalid credentials from an
     operation that throws?

4. **Q.8.** Run the end-to-end test described in the next section. Compare the
   error text expected by the test with the text rendered by `Login`. What
   happens when the test searches for text with different capitalization?

## Tests with Playwright

The project configures Playwright in `playwright.config.ts`:

- Tests are loaded from the `tests` directory.
- The Chromium browser project is enabled.
- The `webServer` setting runs `npm run dev` and waits for
  `http://localhost:3000`.
- The package script `npm run test:e2e` runs `playwright test`.

The test in `tests/example.spec.ts` uses Playwright's `page` fixture to open the
application, find elements by their accessible roles and labels, interact with
the form, and make assertions with `expect`.

The test follows a given/when/then style in its comments:

1. It opens the home page and checks that the Page 2 link is visible.
2. It follows the link and verifies that the login form appears.
3. It submits invalid credentials and checks the disabled/enabled state, error
   message, and retained input values.
4. It submits valid credentials and checks that the protected page greets the
   authenticated user.

Because the configured `webServer` starts the app, the test command can start
the Vite development server when one is not already running. The server must be
available at the configured URL.

## Playwright - Exercises

1. From the `lesson23-react-router-authentication` directory, run:

   ```shell
   npm run test:e2e
   ```

   - **Q.1.** Which command starts the application for the test, and which URL
     does Playwright wait for?
   - **Q.2.** Which browser does the current Playwright configuration use?

2. Read `tests/example.spec.ts`.
   - **Q.3.** Why does the test use `getByRole('link', { name: 'Page 2' })`
     instead of selecting the link by a CSS selector?
   - **Q.4.** How does `getByLabel("Username")` locate the username input?
   - **Q.5.** What is the difference between `toBeDisabled()` and
     `toBeEnabled()` in the assertions after submitting invalid credentials?
   - **Q.6.** Which assertions verify that a failed login preserves the
     username and clears the password?

3. Run the test and observe the browser and test output.
   - **Q.7.** What user flow does the test verify from opening the application
     to reaching the protected page?
   - **Q.8.** The authentication function waits before returning. How does the
     test verify that the form is disabled during submission without using a
     fixed sleep?
   - **Q.9.** What additional test would verify that opening `/page-2` directly
     redirects to the login page and returns to `/page-2` after a successful
     login?

4. Change the test to use `page.goto('/')` and configure a `baseURL` in
   `playwright.config.ts`.
   - **Q.10.** How does using a `baseURL` change calls to `page.goto()`?
   - **Q.11.** What should a test assert to verify that the login redirect
     preserves the query string in `/page-2?some=thing`?

# Tasks

There is no test framework, so tasks are verified with `npm run build`, `npm run lint` and checks in the running app.

## 1. Failed save state

- [x] 1.1 Keep the rejected values per user in `useProfile`, ignoring rejections of older saves, and return the failed state with retry and dismiss; verify the build passes

## 2. Message

- [x] 2.1 Give `Notice` the card look with a danger border and `role="alert"`; verify it is readable at phone width (390px) and desktop width
- [x] 2.2 Show the message with "Try again" and dismiss under the header in `App`; verify it appears on Home after a rejected save from Settings, and on first run after a rejected first save
- [x] 2.3 Verify the other spec scenarios in the app with simulated rejections: retry succeeding and failing, dismiss, a new save replacing an old failure, a pending save showing no message, and another user not seeing it

## 3. Integration check

- [x] 3.1 Verify `npm run build` and `npm run lint` pass
- [x] 3.2 Verify against the real Firebase project that a normal save shows no message

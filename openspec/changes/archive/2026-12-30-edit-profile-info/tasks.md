# Tasks

There is no test framework, so tasks are verified with `npm run build`, `npm run lint` and checks in the running app.

## 1. Profile data

- [x] 1.1 Add a `useProfile(user)` hook with the subscription, loaded flag and merge save, clearing its state when the user changes; verify the build passes
- [x] 1.2 Call `useProfile` once in `App` and pass its data to `Profile`, removing Firestore code from `Profile.tsx`; verify Home still shows time, milestones and money for an existing user

## 2. Shared form

- [x] 2.1 Add a helper in `utils/date.ts` that formats a date for `datetime-local` in local time; verify a saved date shows the same local time when prefilled
- [x] 2.2 Extend `Input` with the default value, label and error support the form needs; verify the build passes
- [x] 2.3 Add `ProfileForm` with empty and future date validation, and use it for first run; verify empty and future dates show a message and save nothing, and a valid date leads to Home

## 3. Settings

- [x] 3.1 Add a `Settings` component with the prefilled `ProfileForm`, Save, Cancel and Logout; verify the build passes
- [x] 3.2 Add the home/settings state to `App`, reset on logout; verify Save and Cancel return to Home, and logging out from Settings then in again shows Home
- [x] 3.3 Show a gear button with an accessible name in `Header` when a quit date exists, and Logout otherwise; verify both states in the app
- [x] 3.4 Add the `icon` variant to `Button` and use it for the gear in `Header`; verify it has no visible box, changes colour on hover, has a clickable area of at least 44x44px, and other buttons look the same

## 4. Integration check

- [x] 4.1 Verify `npm run build` and `npm run lint` pass
- [x] 4.2 Add an extra field to a test user's profile in the Firebase console, edit the quit date in Settings, and verify Home updates and the extra field remains
- [x] 4.3 Verify first run, Home and Settings at phone width (390px) and desktop width

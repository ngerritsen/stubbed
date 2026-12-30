# Tasks

There is no test framework, so tasks are verified with `npm run build`, `npm run lint` and checks in the running app.

## 1. Profile data

- [x] 1.1 Add the four optional fields to `Profile` and read them in `useProfile`; verify the build passes and an existing profile without them still loads

## 2. Profile form

- [x] 2.1 Extend `Input` with what number fields need, and add a matching `Select` component with a label; verify the build passes
- [x] 2.2 Add a currency options helper with code and name that always includes the saved currency; verify the list shows entries such as "EUR - Euro" and keeps an unknown saved code
- [x] 2.3 Add the four fields to `ProfileForm`, passing it the whole profile, with defaults, validation and one error per field; verify each invalid case in the spec shows its message and saves nothing, and several errors show together
- [x] 2.4 Pass the profile through first run and Settings; verify first run saves all values, Settings is prefilled, and Cancel changes nothing

## 3. Savings

- [x] 3.1 Replace the fixed values in `utils/money.ts` with one calculation for cigarettes, packs and money, and format money per currency; verify the examples in the savings spec, including JPY
- [x] 3.2 Show all three totals in the `Money` card; verify they update after a save in Settings
- [x] 3.3 Show the prompt with a Settings button when info is missing; verify a user with only a quit date sees it, and sees savings after filling in the rest

## 4. Integration check

- [x] 4.1 Verify `npm run build` and `npm run lint` pass
- [x] 4.2 Verify first run, Home and Settings at phone width (390px) and desktop width, without horizontal scrolling
- [x] 4.3 Verify against the real Firebase project that the new values save and are still there after a reload

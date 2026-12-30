# Tasks

There is no test framework, so tasks are verified with `npm run build`, `npm run lint` and checks in the running app, without saving to a real account.

## 1. Dialog

- [x] 1.1 Add options to `Dialog` to ignore clicks outside and to be narrow enough for a form; verify the achievements and milestones dialogs keep their width and still close on a click outside

## 2. Settings

- [x] 2.1 Show Settings in the dialog over Home and remove the screen switching from `App`; verify it opens from the header and from "Complete your profile", and that the first-run form is still a page
- [x] 2.2 Close on save, Cancel, the close button and Escape, but not on a click outside; verify changed values are only kept after saving, and that invalid values keep the dialog open with messages
- [x] 2.3 Return focus to the button that opened Settings, or to the header's Settings button if it is gone; verify both, including after completing the profile

## 3. Integration check

- [x] 3.1 Verify `npm run build` and `npm run lint` pass
- [x] 3.2 Verify logging out from Settings shows the login screen, and that the next login shows Home with Settings closed
- [x] 3.3 Verify a save rejected after Settings is opened again leaves the entered values alone, and that the message and "Try again" work after closing
- [x] 3.4 Verify Settings at 320px, 390px, 640px and 1280px and at a low window height, with a long account name: no horizontal scrolling and every button reachable

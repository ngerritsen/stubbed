# Proposal

## Why

People reach for this app on their phone, at the moment they want to smoke. It can't be installed properly yet: there is no manifest or app icon, and the favicon is still the default one from Vite.

## What Changes

- Replace the favicon with a simplified version of the Stubbed logo.
- Add home screen icons for iPhone and Android, made from the same logo.
- Add a web app manifest, so the installed app is named Stubbed and opens without browser bars.
- Complete the page head: title "Stubbed", a description and the theme color.

Out of scope: offline use, push notifications, an install button in the app, app stores, and changes to the login.

## Capabilities

### New Capabilities

- `app-install`: how Stubbed looks in browser tabs and on home screens, and how it opens once installed.

### Modified Capabilities

None.

## Impact

- Code: `index.html`, and new files in `public/`. The SVG sources of the icons are kept in the repo.
- Data: none.
- Dependencies: none added. The PNG and ICO files are generated once and committed.
- Risk: login uses a popup, which can be unreliable in an app opened from the iPhone home screen. This needs a check on a real iPhone after deploying. If it fails, fixing the login is a separate change.

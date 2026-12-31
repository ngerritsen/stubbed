# Tasks

There is no test framework, so tasks are verified with `npm run build`, `npm run lint` and checks of the built app.

## 1. Icons

- [x] 1.1 Draw SVG sources from the hexagon and cigarette of `Logo.tsx`: a simplified favicon, and an app icon with the dark background; verify the favicon at 16px and 32px on light and dark
- [x] 1.2 Generate the ICO, the 180px iPhone icon, the 192px and 512px icons and a maskable 512px icon; verify the sizes, that the iPhone and maskable icons have no transparency, and that the maskable logo fits in the central 80% circle

## 2. Page and manifest

- [x] 2.1 Add the manifest with name, colors, display mode, start page and icons; verify it is valid JSON and every icon exists with the stated size
- [x] 2.2 Update `index.html` with the icons, manifest, title, description and theme color

## 3. Integration check

- [x] 3.1 Verify `npm run build` and `npm run lint` pass
- [x] 3.2 Verify the built app serves the manifest and every icon with the right content type, and that the browser loads them without errors

## 4. Real devices, after deploying

- [x] 4.1 Install on an iPhone and verify the icon, the name, opening without browser bars, and logging in with a popup
- [x] 4.2 Install on Android and verify the same

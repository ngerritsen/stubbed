# app-install Specification

## Purpose

Makes Stubbed recognizable in browser tabs and on home screens, and lets users install it and open it like an app.

## Requirements

### Requirement: Favicon
The system SHALL show a simplified Stubbed logo, a gold hexagon with a cigarette, as its icon in browser tabs.

#### Scenario: Browser tab
- **WHEN** the user opens the app in a browser
- **THEN** the tab shows the Stubbed icon and the title "Stubbed"

#### Scenario: Small size
- **WHEN** the icon is shown at 16 by 16 pixels, on a light or dark tab
- **THEN** the hexagon and the cigarette can still be told apart

#### Scenario: No SVG support
- **WHEN** the browser does not support SVG favicons
- **THEN** it can use an ICO version of the same icon

### Requirement: Home screen icon
The system SHALL provide the Stubbed logo on the app's dark background as the icon for iPhone and Android home screens.

#### Scenario: iPhone
- **WHEN** the user adds the app to an iPhone home screen
- **THEN** it gets a 180 by 180 pixel icon without transparency

#### Scenario: Android
- **WHEN** the user installs the app on Android
- **THEN** it can use icons of 192 and 512 pixels

#### Scenario: Cropped to a shape
- **WHEN** Android crops the icon to a circle or another shape
- **THEN** the whole logo stays visible and the background fills the shape

### Requirement: Installed app
The system SHALL provide a web app manifest that names the app Stubbed and opens it without browser bars, on the app's dark background.

#### Scenario: Name
- **WHEN** the app is installed
- **THEN** its name under the icon is "Stubbed"

#### Scenario: Open
- **WHEN** the user opens the app from the home screen
- **THEN** it starts on the app's start page without an address bar

#### Scenario: Starting
- **WHEN** the installed app is loading on Android
- **THEN** the background has the app's dark color instead of white

### Requirement: Page description
The system SHALL give the page a description and a theme color that matches the app's background.

#### Scenario: Browser bar
- **WHEN** a mobile browser that supports theme colors shows the app
- **THEN** its bar has the app's dark background color

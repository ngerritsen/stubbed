# Spec Delta

## ADDED Requirements

### Requirement: Earned count
The system SHALL show how many of all achievements the user has earned, on Home and in the dialog with all achievements.

#### Scenario: Some earned
- **WHEN** a user quit 2 weeks ago
- **THEN** the achievements card says 5 of 14 are earned

#### Scenario: None earned
- **WHEN** a user quit less than 1 day ago
- **THEN** the achievements card says 0 of 14 are earned

### Requirement: View all achievements
The system SHALL let the user open a dialog from the achievements card that shows all achievements in a grid, ordered by time with the shortest first.

#### Scenario: Open
- **WHEN** the user chooses "View all" in the achievements card
- **THEN** a dialog shows all 14 achievements, from First Step to Immortal

#### Scenario: Earned and unearned
- **WHEN** the dialog is open
- **THEN** each badge looks and works as it does on Home, including the lock, progress bar and time left of those not earned yet

#### Scenario: Earned while open
- **WHEN** an achievement's time passes while the dialog is open
- **THEN** its badge and the earned count change within 10 seconds

#### Scenario: Small screen
- **WHEN** the achievements don't fit on the screen
- **THEN** the dialog scrolls, its close button stays visible, and Home behind it does not scroll

### Requirement: Close all achievements
The system SHALL close the dialog when the user chooses its close button, presses Escape or clicks outside it, and return keyboard focus to the "View all" button.

#### Scenario: Close button
- **WHEN** the user chooses the close button
- **THEN** the dialog closes and Home is shown as before

#### Scenario: Click outside
- **WHEN** the user clicks next to the dialog
- **THEN** it closes

#### Scenario: Escape
- **WHEN** the user presses Escape and no time-left popover is open
- **THEN** the dialog closes

#### Scenario: Escape with an open popover
- **WHEN** the user presses Escape while a time-left popover is open
- **THEN** only the popover closes, and pressing Escape again closes the dialog

#### Scenario: Keyboard focus
- **WHEN** the dialog is open and the user moves focus with the keyboard
- **THEN** focus does not reach the page behind it

# milestones Specification

## Purpose

Shows users how their body recovers after quitting, through health milestones that are reached a set time after the quit date.

## Requirements

### Requirement: Milestones on Home
The system SHALL show the previous, current and next health milestone on Home in order of time, each with its title and time. The current milestone is the last one whose time has passed since the quit date.

#### Scenario: Between milestones
- **WHEN** a user quit 26 hours ago
- **THEN** Home shows Oxygen normal as reached, Clean breath as current and Caffeine as next

#### Scenario: No milestone reached
- **WHEN** a user quit 5 minutes ago
- **THEN** Home shows only Heart rate, as next

#### Scenario: First milestone reached
- **WHEN** a user quit 30 minutes ago
- **THEN** Home shows Heart rate as current and First waves as next

#### Scenario: Last milestone reached
- **WHEN** a user quit more than 20 years ago
- **THEN** Home shows the one before it as reached and Survival as current, with no next milestone

#### Scenario: Status without color
- **WHEN** a user cannot tell the colors apart or uses a screen reader
- **THEN** they can still tell which milestones are reached, current and next

### Requirement: Current milestone description
On Home, the system SHALL show the description of the current milestone only.

#### Scenario: Description
- **WHEN** Home shows a previous, current and next milestone
- **THEN** only the current one has a description

### Requirement: Progress to next milestone
The system SHALL show a gold progress bar at the next milestone, filled by the share of its time that has passed since the quit date. The time left SHALL be shown in a popover on hover, tap or keyboard focus.

#### Scenario: Progress
- **WHEN** a user quit 27 hours ago
- **THEN** the bar at Caffeine, a milestone at 36 hours, is 75% filled

#### Scenario: Time left
- **WHEN** that user hovers, taps or focuses the bar
- **THEN** a popover says 9 hours are left

### Requirement: Reached count
The system SHALL show how many of all milestones the user has reached, on Home and in the dialog with all milestones.

#### Scenario: Some reached
- **WHEN** a user quit 26 hours ago
- **THEN** the Body recovery card says 7 of 34 are reached

#### Scenario: None reached
- **WHEN** a user quit 5 minutes ago
- **THEN** the Body recovery card says 0 of 34 are reached

### Requirement: View all milestones
The system SHALL let the user open a dialog from the Body recovery card that shows all milestones as a vertical timeline, ordered by time with the shortest first, each with its title, time and description.

#### Scenario: Open
- **WHEN** the user chooses "View all" in the Body recovery card
- **THEN** a dialog shows all 34 milestones, from Heart rate to Survival

#### Scenario: Upcoming milestones
- **WHEN** a milestone is not reached yet
- **THEN** it is muted, and its description is shown too

#### Scenario: Status without color
- **WHEN** a user cannot tell the colors apart or uses a screen reader
- **THEN** they can still tell which milestones are reached, current and upcoming

#### Scenario: Reached while open
- **WHEN** a milestone's time passes while the dialog is open
- **THEN** the timeline and the count change within 10 seconds, and the scroll position stays the same

### Requirement: Progress in the timeline
The system SHALL mark the line of the timeline as completed up to the current milestone, and show a progress bar with the time left only at the next milestone.

#### Scenario: On the way
- **WHEN** a user quit 27 hours ago and opens the dialog
- **THEN** the line is completed up to Clean breath, and only Caffeine has a progress bar, 75% filled

#### Scenario: Last milestone reached
- **WHEN** a user quit more than 20 years ago
- **THEN** the whole line is completed and there is no progress bar

### Requirement: Open at the current milestone
The system SHALL open the timeline with the current milestone in view, or at the top when no milestone is reached.

#### Scenario: Far along
- **WHEN** a user who quit 1 year ago opens the dialog
- **THEN** Heart disease is in view without scrolling

#### Scenario: Just quit
- **WHEN** a user who quit 5 minutes ago opens the dialog
- **THEN** the timeline starts at the top, with Heart rate in view

### Requirement: Milestone sources
The system SHALL show a link to the source of each milestone that has one, in the dialog with all milestones, which opens in a new tab.

#### Scenario: With a source
- **WHEN** the user chooses the source link of Clean breath
- **THEN** its source opens in a new tab and the dialog stays open

#### Scenario: Without a source
- **WHEN** a milestone has no source, such as New identity
- **THEN** no source link is shown for it

#### Scenario: Screen reader
- **WHEN** a screen reader lists the links in the dialog
- **THEN** each says which milestone it is the source of

### Requirement: Close all milestones
The system SHALL close the dialog when the user chooses its close button, presses Escape or clicks outside it, and return keyboard focus to the "View all" button of the Body recovery card.

#### Scenario: Close
- **WHEN** the user closes the dialog in any of these ways
- **THEN** Home is shown as before, with focus on that button

#### Scenario: Escape with an open popover
- **WHEN** the user presses Escape while the time-left popover is open
- **THEN** only the popover closes, and pressing Escape again closes the dialog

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
The system SHALL show the description of the current milestone only.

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

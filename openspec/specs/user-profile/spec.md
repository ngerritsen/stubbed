# user-profile Specification

## Purpose

Covers the info a user provides about their quit attempt: entering it on first run, validating it, and correcting it later.

## Requirements

### Requirement: First-run entry
The system SHALL ask a logged-in user without a quit date to enter one before showing Home.

#### Scenario: No quit date yet
- **WHEN** a logged-in user has no saved quit date
- **THEN** the system shows the quit date form instead of Home

#### Scenario: First quit date saved
- **WHEN** the user submits a valid quit date on first run
- **THEN** the system saves it and shows Home

### Requirement: Quit date validation
The system SHALL reject a quit date that is empty or in the future, on first run and in Settings, and show a message explaining why.

#### Scenario: Empty date
- **WHEN** the user submits the form without a complete date and time
- **THEN** nothing is saved and a message asks for a quit date

#### Scenario: Future date
- **WHEN** the user submits a date and time later than now
- **THEN** nothing is saved and a message says the quit date cannot be in the future

### Requirement: Settings access
The system SHALL offer a Settings button in the header once the user has a quit date.

#### Scenario: Quit date set
- **WHEN** a logged-in user has a saved quit date
- **THEN** the header shows a Settings button with an accessible name

#### Scenario: Quit date not set
- **WHEN** a user is logged out or has no saved quit date
- **THEN** the header shows no Settings button

### Requirement: Edit quit date
The system SHALL let the user change their saved quit date in Settings.

#### Scenario: Prefilled value
- **WHEN** the user opens Settings
- **THEN** the form shows the saved quit date and time in the user's local time

#### Scenario: Save
- **WHEN** the user saves a valid new quit date
- **THEN** the system returns to Home, where elapsed time, milestones and money saved reflect the new date

#### Scenario: Cancel
- **WHEN** the user changes the date and cancels
- **THEN** the system returns to Home and the saved quit date is unchanged

### Requirement: Preserve other profile info
The system SHALL leave all other saved profile info unchanged when the quit date is saved.

#### Scenario: Other info exists
- **WHEN** the user saves a quit date and their profile holds other info
- **THEN** that other info is still saved afterwards

### Requirement: Logout availability
The system SHALL let a logged-in user log out from Settings, or from the header while no quit date is available.

#### Scenario: Quit date set
- **WHEN** a user with a saved quit date opens Settings
- **THEN** Settings offers Logout and the header does not

#### Scenario: First run
- **WHEN** a logged-in user has no saved quit date
- **THEN** the header offers Logout

#### Scenario: Login after logging out from Settings
- **WHEN** a user logs out from Settings and a user with a saved quit date then logs in
- **THEN** the system shows Home, not Settings

# Spec Delta

## ADDED Requirements

### Requirement: Settings dialog
The system SHALL open Settings in a dialog over Home, from the header and from the savings card when info is missing.

#### Scenario: From the header
- **WHEN** the user chooses the Settings button in the header
- **THEN** a dialog shows the profile form, the account and Logout, with Home behind it

#### Scenario: From the savings card
- **WHEN** a user with missing info chooses "Complete your profile"
- **THEN** the same dialog opens

#### Scenario: Invalid values
- **WHEN** the user saves invalid values
- **THEN** the dialog stays open with the error messages and the entered values

### Requirement: Close Settings
The system SHALL close Settings without saving when the user chooses Cancel or the close button or presses Escape, and SHALL ignore clicks outside the dialog.

#### Scenario: Close without saving
- **WHEN** the user changes a value and closes Settings in any of these ways
- **THEN** nothing is saved, and Settings shows the saved values when opened again

#### Scenario: Click outside
- **WHEN** the user changes a value and clicks outside the dialog
- **THEN** the dialog stays open with the changed value

### Requirement: Focus after Settings
The system SHALL return keyboard focus to the button that opened Settings when it closes, or to the Settings button in the header if that button is gone.

#### Scenario: Opened from the header
- **WHEN** the user closes Settings after opening it from the header
- **THEN** the Settings button in the header has focus

#### Scenario: Profile completed
- **WHEN** the user opens Settings with "Complete your profile" and saves the missing info
- **THEN** that button is gone and the Settings button in the header has focus

#### Scenario: Profile completed elsewhere
- **WHEN** the missing info is saved on another device while Settings is open, and the user closes Settings without saving
- **THEN** the Settings button in the header has focus

## MODIFIED Requirements

### Requirement: Edit quit date
The system SHALL let the user change their saved quit date in Settings.

#### Scenario: Prefilled value
- **WHEN** the user opens Settings
- **THEN** the form shows the saved quit date and time in the user's local time

#### Scenario: Save
- **WHEN** the user saves a valid new quit date
- **THEN** Settings closes, and Home shows the elapsed time, milestones and money saved for the new date

#### Scenario: Cancel
- **WHEN** the user changes the date and cancels
- **THEN** Settings closes and the saved quit date is unchanged

### Requirement: Edit smoking habits and pack cost
The system SHALL let the user change their cigarettes per day, cigarettes per pack, pack cost and currency in Settings.

#### Scenario: Prefilled values
- **WHEN** a user with saved values opens Settings
- **THEN** the form shows those values

#### Scenario: Save new values
- **WHEN** the user saves valid new values
- **THEN** Settings closes, and the savings on Home reflect them

#### Scenario: Cancel changes
- **WHEN** the user changes values and cancels
- **THEN** Settings closes and the saved values are unchanged

### Requirement: Failed save message
The system SHALL show a message that the profile was not saved when the server rejects a save, on Home or on the first-run form.

#### Scenario: Save from Settings rejected
- **WHEN** the user saves in Settings and the server rejects it
- **THEN** Home shows the previous values and a message that the changes were not saved

#### Scenario: Rejected while a dialog is open
- **WHEN** the server rejects a save while a dialog is open and a quit date is still saved
- **THEN** the dialog stays open with any entered values, and the message can be read and used once it closes

#### Scenario: First-run save rejected
- **WHEN** the user submits the first-run form and the server rejects it
- **THEN** the first-run form is shown again with a message that the changes were not saved

#### Scenario: First-run save rejected while Settings is open
- **WHEN** the server rejects the first-run save after the user opened Settings
- **THEN** Settings closes without keeping entered values, the first-run form is shown with the message, and Settings stays closed when Home appears again

#### Scenario: Save succeeds
- **WHEN** the server accepts a save
- **THEN** no message is shown

#### Scenario: Offline
- **WHEN** the user saves without a connection
- **THEN** the new values are shown and no message appears unless the server later rejects them

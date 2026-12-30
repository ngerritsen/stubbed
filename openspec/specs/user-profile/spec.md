# user-profile Specification

## Purpose

Covers the info a user provides about their quit attempt: entering it on first run, validating it, and correcting it later.

## Requirements

### Requirement: First-run entry
The system SHALL ask a logged-in user without a quit date to enter their quit date, cigarettes per day, cigarettes per pack, cost of a pack and currency before showing Home.

#### Scenario: No quit date yet
- **WHEN** a logged-in user has no saved quit date
- **THEN** the system shows the profile form instead of Home

#### Scenario: First quit date saved
- **WHEN** the user submits the form on first run with valid values
- **THEN** the system saves all of them and shows Home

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
- **THEN** Settings closes, and Home shows the elapsed time, milestones and money saved for the new date

#### Scenario: Cancel
- **WHEN** the user changes the date and cancels
- **THEN** Settings closes and the saved quit date is unchanged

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

### Requirement: Smoking habit validation
The system SHALL require cigarettes per day and cigarettes per pack to be whole numbers of at least 1, on first run and in Settings.

#### Scenario: Invalid count
- **WHEN** the user submits a count that is empty, below 1 or not a whole number
- **THEN** nothing is saved and a message at that field explains what is needed

### Requirement: Pack cost validation
The system SHALL require the cost of a pack to be a number of 0 or more, on first run and in Settings.

#### Scenario: Invalid cost
- **WHEN** the user submits a cost that is empty or below 0
- **THEN** nothing is saved and a message at that field explains what is needed

#### Scenario: Cost with decimals
- **WHEN** the user submits a cost of 12.50
- **THEN** the system accepts it

### Requirement: All errors shown together
The system SHALL show a message at every invalid field when the profile form is submitted.

#### Scenario: Several invalid fields
- **WHEN** the user submits the form with more than one invalid field
- **THEN** nothing is saved and each invalid field shows its own message

### Requirement: Currency choice
The system SHALL let the user choose the currency of the pack cost from a list showing each currency's code and name.

#### Scenario: Choose a currency
- **WHEN** the user picks a currency and saves
- **THEN** that currency is saved with their profile

#### Scenario: Change currency only
- **WHEN** the user changes the currency and leaves the cost as it is
- **THEN** the cost keeps the same number and is not converted

#### Scenario: Saved currency not in the list
- **WHEN** the saved currency is not among those the browser offers
- **THEN** it is still listed and selected

### Requirement: Form defaults
The system SHALL prefill 20 cigarettes per pack and EUR when the user has no saved value for them.

#### Scenario: Nothing saved
- **WHEN** the profile form opens for a user without saved smoking habits and pack cost
- **THEN** cigarettes per pack is 20, currency is EUR, and cigarettes per day and pack cost are empty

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

### Requirement: Retry a failed save
The system SHALL let the user retry a failed save with the same values from the message.

#### Scenario: Retry succeeds
- **WHEN** the user chooses "Try again" and the server accepts the save
- **THEN** the message is gone and Home reflects the values entered earlier

#### Scenario: Retry fails
- **WHEN** the user chooses "Try again" and the server rejects it again
- **THEN** the message is shown again

### Requirement: Clear a failed save message
The system SHALL remove the failed save message when the user dismisses it, starts another save or logs out.

#### Scenario: Dismiss
- **WHEN** the user dismisses the message
- **THEN** it disappears and the saved profile is unchanged

#### Scenario: New save
- **WHEN** the user saves the profile again while the message is shown
- **THEN** the message disappears, and only the result of the newest save can bring it back

#### Scenario: Different user
- **WHEN** a save fails, the user logs out and another user logs in
- **THEN** the other user does not see the message

### Requirement: Logged-in account
The system SHALL show in Settings, next to Logout, which account the user is logged in with, by the name their login provider gives.

#### Scenario: Account with a name
- **WHEN** a user whose account name is Sam Jansen opens Settings
- **THEN** Settings shows "Logged in as Sam Jansen"

#### Scenario: Account without a name
- **WHEN** a user whose account has an email address but no name opens Settings
- **THEN** Settings shows "Logged in as" with their email address

#### Scenario: No name or email address
- **WHEN** a user whose account has neither opens Settings
- **THEN** Settings shows Logout without a "Logged in as" line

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

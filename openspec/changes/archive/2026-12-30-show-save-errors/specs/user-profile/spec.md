# Spec Delta

## ADDED Requirements

### Requirement: Failed save message
The system SHALL show a message that the profile was not saved when the server rejects a save, on whichever screen the user is on.

#### Scenario: Save from Settings rejected
- **WHEN** the user saves in Settings and the server rejects it
- **THEN** Home shows the previous values and a message that the changes were not saved

#### Scenario: First-run save rejected
- **WHEN** the user submits the first-run form and the server rejects it
- **THEN** the first-run form is shown again with a message that the changes were not saved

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

# App Initialization Flow

## Purpose

This page describes how the application starts, finds or creates local workspace data, and becomes usable offline.

The initialization flow explains what happens from the user's point of view and which application, domain, and storage actions are triggered behind the scenes.

---

## First App Launch

### Goal

The user opens spbook for the first time and prepares the application for use.

At this point, the application may not have any local workspace data yet.

---

## Preconditions

- The application is installed or opened as a PWA.
- IndexedDB is available in the browser.
- The user may or may not be connected to the internet.
- The user may or may not be logged in with Google.

---

## High-Level Flow

Open app -> Initialize local storage -> Check for existing workspace -> Onboarding -> Create/import/restore workspace -> Initialize data -> App usable offline

---

## Step 1: Open Application

The user opens spbook.

The app loads the PWA shell from the browser cache or from the network.

The UI should not require Google Drive access at this stage.

---

## Step 2: Initialize Local Storage

The app initializes IndexedDB.

Required stores include:

workspaces, accounts, parties, invoices, supplierInvoices, bankAccounts, bankTransactions, journalEntries, syncChanges, syncState

---

## Step 3: Check Existing Local Workspace

The app checks whether a local workspace already exists.

Possible results:
- workspace found
- workspace not found

---

## Step 4A: Existing Workspace Found

If a workspace exists locally, the app opens it immediately.

---

## Step 4B: No Workspace Found

If no workspace exists, the app shows onboarding.

User options:
- Create new workspace
- Import workspace from JSON
- Connect Google Drive and restore workspace

---

## Scenario A: Create New Workspace

User selects country -> Workspace created -> CoA template selected -> Workspace accounts created -> Sync state initialized -> Data stored -> Dashboard opens

---

## Scenario B: Import Workspace

User selects file -> Validation -> Data stored -> Workspace opened

---

## Scenario C: Restore from Google Drive

User logs in -> Select workspace -> Download JSON -> Store locally -> Open workspace

---

## First Launch Sync Behavior

- No local + remote exists -> restore
- No local + no remote -> create local
- Local + remote newer -> pull if no pending changes
- Local + pending + remote changed -> conflict

---

## First App Launch State Machine

The first app launch can be modeled as a simple state machine.

The state machine helps keep onboarding, local storage initialization, and optional Google Drive sync predictable.

---

### State Overview

```text
              APP_START
                      ↓
              LOCAL_STORAGE_INIT
                      ↓
              LOCAL_WORKSPACE_CHECK
                      ↓
          ┌───────────────────────┐
          │                       │
EXISTING_WORKSPACE_FOUND     NO_LOCAL_WORKSPACE
          ↓                       ↓
OPEN_LOCAL_WORKSPACE          ONBOARDING
                                  ↓
              ┌───────────────────┼────────────────────┐
              ↓                   ↓                    ↓
      CREATE_WORKSPACE      IMPORT_WORKSPACE     RESTORE_FROM_DRIVE
              ↓                   ↓                    ↓
        INITIALIZE_DATA      VALIDATE_IMPORT       PULL_REMOTE_DATA
              ↓                   ↓                    ↓
          READY_OFFLINE      READY_OFFLINE         READY_OFFLINE
```

---

### States

#### `APP_START`

The app is opened by the user.

At this point:

- the PWA shell is loaded
- no workspace decision has been made yet
- Google Drive is not required

---

#### `LOCAL_STORAGE_INIT`

The app initializes IndexedDB.

This includes:

- opening the database
- applying migrations
- creating required stores if needed

If initialization fails, the app should show a fatal local storage error.

---

#### `LOCAL_WORKSPACE_CHECK`

The app checks whether at least one local workspace exists.

```text
IndexedDB → workspaces
```

Possible results:

- local workspace exists
- no local workspace exists

---

#### `EXISTING_WORKSPACE_FOUND`

A local workspace exists.

The app should open it immediately from IndexedDB.

Google Drive sync may run later, but the UI must not wait for it.

---

#### `NO_LOCAL_WORKSPACE`

No workspace exists locally.

The app must start onboarding.

---

#### `ONBOARDING`

The user chooses how to initialize the app.

Possible actions:

```text
create new workspace
import workspace
restore from Google Drive
```

---

#### `CREATE_WORKSPACE`

The user creates a new workspace.

The app collects minimal required information:

- business name
- country
- base currency
- optional Google Drive connection

---

#### `INITIALIZE_DATA`

The app creates initial local data:

- `Workspace`
- default `Account` records
- default `syncState`

For Slovenia, this may also initialize the default Slovenian workspace account structure.

---

#### `IMPORT_WORKSPACE`

The user selects a JSON or ZIP export.

The app reads the file locally.

---

#### `VALIDATE_IMPORT`

The app validates imported data before writing it to IndexedDB.

Validation includes:

- required entities exist
- account codes are valid
- journal entries balance
- journal lines reference posting accounts

Validation rules are defined in [Business Rules](Business-Rules).

---

#### `RESTORE_FROM_DRIVE`

The user connects Google Drive and selects a remote workspace.

This requires internet access and Google authentication.

---

#### `PULL_REMOTE_DATA`

The app downloads workspace JSON files from Google Drive and writes them into IndexedDB.

This is safe only when no local workspace exists yet.

If local workspace data already exists, the normal sync conflict rules apply.

---

#### `READY_OFFLINE`

The app is ready for use.

At this point:

- UI reads from IndexedDB
- the user can work offline
- sync may run in the background if Google Drive is connected

---

### Transition Rules

```text
APP_START -> LOCAL_STORAGE_INIT
  always

LOCAL_STORAGE_INIT -> LOCAL_WORKSPACE_CHECK
  if IndexedDB initialization succeeds

LOCAL_WORKSPACE_CHECK -> EXISTING_WORKSPACE_FOUND
  if at least one workspace exists locally

LOCAL_WORKSPACE_CHECK -> NO_LOCAL_WORKSPACE
  if no local workspace exists

NO_LOCAL_WORKSPACE -> ONBOARDING
  always

ONBOARDING -> CREATE_WORKSPACE
  if user chooses to create a new workspace

ONBOARDING -> IMPORT_WORKSPACE
  if user chooses import

ONBOARDING -> RESTORE_FROM_DRIVE
  if user connects Google Drive

CREATE_WORKSPACE -> INITIALIZE_DATA
  after required workspace fields are provided

IMPORT_WORKSPACE -> VALIDATE_IMPORT
  after import file is selected

RESTORE_FROM_DRIVE -> PULL_REMOTE_DATA
  after remote workspace is selected

INITIALIZE_DATA -> READY_OFFLINE
  after local data is written

VALIDATE_IMPORT -> READY_OFFLINE
  after imported data is written

PULL_REMOTE_DATA -> READY_OFFLINE
  after remote data is written locally
```

---

### Error States

The MVP can model errors as terminal or recoverable states.

```text
LOCAL_STORAGE_ERROR
IMPORT_VALIDATION_ERROR
GOOGLE_AUTH_ERROR
REMOTE_WORKSPACE_NOT_FOUND
SYNC_CONFLICT
```

---

#### `LOCAL_STORAGE_ERROR`

IndexedDB cannot be initialized.

The app cannot continue.

---

#### `IMPORT_VALIDATION_ERROR`

Imported data is invalid.

The user should be shown validation errors and remain in onboarding.

---

#### `GOOGLE_AUTH_ERROR`

Google login or authorization fails.

The user can retry or continue without Google Drive.

---

#### `REMOTE_WORKSPACE_NOT_FOUND`

No remote workspace exists in Google Drive.

The user can create a new local workspace instead.

---

#### `SYNC_CONFLICT`

Both local and remote data changed.

The app must not overwrite local data automatically.

---

### State Persistence

The current onboarding state does not need to be permanently stored unless the flow becomes multi-step.

Persistent state should be limited to:

```text
Workspace
Accounts
SyncState
SyncChange
```

The state machine itself can be reconstructed from IndexedDB and sync metadata.

---

### Implementation Note

The state machine should not be stored as accounting data.

It belongs to the application layer.

Domain entities store business facts; the state machine coordinates user flow.


---

## Important Rules

- App must work offline
- IndexedDB is primary
- Google Drive is optional
- Do not overwrite local pending changes

---

## Related Pages

Product flows:

- [MVP Flows](MVP-Flows)

Core domain:

- [Domain Entities](Domain-Entities)
- [Business Rules](Business-Rules)

Accounting:

- [Chart of Accounts](Chart-of-Accounts)

Infrastructure:

- [Offline-First Storage](Offline-First-Storage)

Localization:

- [Slovenia MVP](Slovenia-MVP)

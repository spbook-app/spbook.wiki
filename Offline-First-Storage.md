# Offline-First Storage

## Purpose

This page describes the storage model used by spbook.

The key idea:

> The application works locally first. Remote storage is only used for sync and backup.

---

## Storage Layers

```text
IndexedDB
  ↓
JSON files
  ↓
Google Drive
```

---

## IndexedDB

IndexedDB is the operational database.

It is used by the application for:

- reading data
- writing data
- running reports
- storing pending changes
- working offline

The UI should always read from IndexedDB.

---

## JSON Files

JSON is the portable data format.

It is used for:

- export
- import
- backup
- sync
- long-term readability

JSON files should remain usable outside the application.

---

## Google Drive

Google Drive is remote storage.

It is used for:

- synchronization
- backup
- multi-device transfer

It is not used as a live database.

The UI should not query Google Drive directly.

---

## Login and Initial Sync

After login, the application checks whether remote data in Google Drive is newer than local data in IndexedDB.

If the local workspace has no pending changes, newer remote data can be safely pulled into IndexedDB.

If the local workspace has pending changes, the application must not overwrite local data automatically. In that case, the sync layer should detect a conflict and ask the user to resolve it.

```text
No local pending changes + remote newer
  → pull from Google Drive

Local pending changes + remote unchanged
  → push local changes

Local pending changes + remote newer
  → conflict
```

---

## Local-First Flow

```text
User action
  ↓
Write to IndexedDB
  ↓
Record SyncChange
  ↓
Update UI immediately
  ↓
Sync later
```

---

## SyncChange

Each local mutation creates a SyncChange.

```json
{
  "localSeq": 128,
  "workspaceId": "ws_demo",
  "entityType": "invoice",
  "entityId": "inv_2026_0001",
  "operation": "upsert",
  "createdAt": "2026-04-25T09:15:00Z",
  "syncStatus": "pending"
}
```

---

## Recommended IndexedDB Stores

```ts
workspaces
accounts
parties
invoices
supplierInvoices
bankAccounts
bankTransactions
journalEntries
syncChanges
syncState
```

---

## Google Drive Structure

```text
/spbook/
  workspace.json

  accounts/
    1100.json
    1200.json

  customers/
    cust_001.json

  invoices/
    2026/
      inv_2026_0001.json

  supplier-invoices/
    2026/
      bill_2026_0001.json

  bank-transactions/
    2026/
      bt_2026_0001.json

  journal-entries/
    2026/
      je_2026_0001.json
```

---

## File Granularity

Prefer small files over one large workspace file.

Benefits:

- fewer conflicts
- easier recovery
- simpler partial sync
- more transparent data

---

## Conflict Strategy

Initial MVP strategy:

- entity-level overwrite
- last-write-wins
- conflict detection by timestamps or revision ids

Future improvements:

- manual conflict resolution
- per-field merge
- version vectors

---

## Offline Limitations

Available offline:

- browse data
- create invoices
- record expenses
- create journal entries
- run reports
- queue sync changes

Not available offline:

- first Google login
- remote sync
- remote conflict detection
- downloading changes from another device

---

## Related Pages

Architecture:

- [Architecture Overview](Architecture-Overview)

Core domain:

- [Domain Entities](Domain-Entities)
- [Business Rules](Business-Rules)

Accounting:

- [Chart of Accounts](Chart-of-Accounts)
- [Accounting Flows](Accounting-Flows)

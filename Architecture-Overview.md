## Purpose

This page describes the high-level technical architecture of spbook.

The goal is to keep the system small, local-first, and modular.

---

## Architecture Summary

```text
PWA frontend
  ↓
Application services
  ↓
Domain layer
  ↓
Repositories
  ↓
IndexedDB
  ↓
Sync layer
  ↓
Google Drive
```

spbook does not require a traditional backend database.

---

## Main Layers

### PWA Frontend

Responsible for UI, offline application shell, local data interaction, and triggering synchronization.

Recommended stack:

- Vite
- React
- TypeScript

### Application Services

Coordinates user actions such as issuing invoices, recording payments, importing bank transactions, creating journal entries, and running reports.

Application services should not directly depend on Google Drive.

### Domain Layer

Contains core domain rules. Additional validation rules are defined in [Business Rules](Business-Rules) and enforced by application services:

- journal entries must balance
- only posting accounts can be used in journal lines
- invoice payment changes invoice status
- country-specific tax logic is delegated to modules

### Repository Layer

Hides storage implementation from the application.

```ts
interface InvoiceRepository {
  getById(id: string): Promise<Invoice | null>;
  save(invoice: Invoice): Promise<void>;
}
```

### Local Storage

IndexedDB is the primary operational database.

### Sync Layer

Responsible for local change tracking, uploading/downloading JSON files, detecting conflicts, and updating sync status.

### Remote Storage

Google Drive is used as backup storage and synchronization target. It is not a live database.

---

## Country Modules

Country-specific behavior should be implemented outside the core:

- chart of accounts
- VAT rules
- invoice footer text
- reporting requirements

The core accounting engine should remain country-agnostic.

---

## Non-Goals

- enterprise multi-user workflows
- real-time collaboration
- server-side database dependency
- complex ERP modules

---

## Related Pages

Core domain:

- [Domain Entities](Domain-Entities)
- [Business Rules](Business-Rules)

Accounting:

- [Chart of Accounts](Chart-of-Accounts)

Infrastructure:

- [Offline-First Storage](Offline-First-Storage)

Localization:

- [Slovenia MVP](Slovenia-MVP)


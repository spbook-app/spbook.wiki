# MVP Flows

## Purpose

This page lists stable MVP workflows and links them to accounting, domain, storage, and localization documentation.

MVP flows describe what the user needs to accomplish. Detailed screen design, UI prototypes, and open UX alternatives should live outside the wiki until they become stable product decisions.

---

## Flow Map

| Flow | Status | User goal | Related docs |
| --- | --- | --- | --- |
| App initialization | Draft | Start using the app locally or restore existing data | [App Initialization Flow](App-Initialization-Flow), [Offline-First Storage](Offline-First-Storage) |
| Create workspace | Draft | Set up a Slovenian s.p. workspace | [Domain Entities](Domain-Entities), [Slovenia MVP](Slovenia-MVP) |
| Issue sales invoice | Draft | Create a customer invoice and record revenue | [Accounting Flows](Accounting-Flows), [Business Rules](Business-Rules) |
| Record invoice payment | Draft | Record payment from a customer and close the receivable | [Accounting Flows](Accounting-Flows) |
| Record supplier invoice | Draft | Track an incoming supplier invoice and payable | [Accounting Flows](Accounting-Flows), [Business Rules](Business-Rules) |
| Record supplier payment | Draft | Record payment to a supplier and close the payable | [Accounting Flows](Accounting-Flows) |
| Record owner contribution | Draft | Record money transferred from the owner to the business | [Accounting Flows](Accounting-Flows), [Slovenia MVP](Slovenia-MVP) |
| Record owner withdrawal | Draft | Record money transferred from the business to the owner | [Accounting Flows](Accounting-Flows), [Slovenia MVP](Slovenia-MVP) |
| Import bank statement | Research | Create bank transactions from statement data | [Offline-First Storage](Offline-First-Storage), [Slovenia MVP](Slovenia-MVP) |
| Post bank transaction | Draft | Convert a bank transaction into one or more journal entries | [Domain Entities](Domain-Entities), [Accounting Flows](Accounting-Flows) |
| Run basic reports | Draft | Review balances, receivables, payables, revenue, and expenses | [Accounting Flows](Accounting-Flows), [Slovenia MVP](Slovenia-MVP) |

---

## Status Meaning

- `Draft`: The flow is planned for MVP but may change during prototyping and implementation.
- `Research`: The flow needs more source data, technical validation, or product decisions before implementation.
- `Stable`: The flow is implemented or agreed well enough to be treated as canonical documentation.

---

## Documentation Rule

Keep this page small.

If a flow needs detailed state transitions, validation steps, or implementation notes, create a dedicated page and link to it from the table.

If a flow is still a UI experiment, keep it in local product notes or prototypes instead of the wiki.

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

Infrastructure:

- [Offline-First Storage](Offline-First-Storage)
- [App Initialization Flow](App-Initialization-Flow)

Localization:

- [Slovenia MVP](Slovenia-MVP)

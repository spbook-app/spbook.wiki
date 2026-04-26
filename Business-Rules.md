# Business Rules

## Purpose

This page defines domain rules, validation rules, and invariants used by spbook.

Domain entities describe the shape of data.  
Business rules describe what data is valid.

---

## Domain Rules

These rules must always be true.

### Journal Entry

- Total debit must equal total credit.
- A journal entry must contain at least two lines.

### Journal Line

- A journal line must reference an existing account.
- The account must be a posting account.
- A journal line must not reference both `invoiceId` and `supplierInvoiceId`.

### Accounts

- Account codes must be unique within a workspace.
- Group accounts cannot be used in journal lines.

---


## Party Role Validation

Party roles are used to validate business operations.

```text
Invoice:
  party must have role = "customer"

SupplierInvoice:
  party must have role = "supplier"

BankAccount:
  party (if present) must have role = "bank"

Tax payments:
  party must have role = "tax_authority"
```

These rules are enforced by application services when creating or updating business documents.

---

## Design Guidelines

These are recommended modeling practices.

They are not strictly enforced but should be followed to keep the system consistent and scalable.

- Customer-specific balances should be tracked via analytics (partyId, invoiceId), not via separate accounts.
- The chart of accounts should remain stable and not grow with operational data.
- Accounts represent categories of financial values (e.g. cash, receivables, expenses), not individual parties, invoices, or transactions.

## Related Pages

Core domain:

- [Domain Entities](Domain-Entities)

Accounting:

- [Chart of Accounts](Chart-of-Accounts)
- [Accounting Flows](Accounting-Flows)

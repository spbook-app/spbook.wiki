# Domain Entities

## Purpose

This page defines the main domain entities used by spbook.

The goal is to keep the domain model explicit, portable, and suitable for JSON storage.

---

## Workspace

Represents one business entity.

```ts
type Workspace = {
  id: string;
  name: string;
  countryCode: string;
  baseCurrency: string;
  createdAt: string;
  updatedAt: string;
}
```

---

## CoaTemplate

Represents a standard chart of accounts template.


```ts
type LanguageCode = "sl" | "en";
type CoaTemplate = {
  id: string;
  countryCode: string;
  standard: string;
  version: string;
  language: LanguageCode;
  sourceLanguage?: LanguageCode;
  translationOf?: string;
  translationStatus?: "official" | "manual" | "machine" | "draft";
}
```

---

## CoaTemplateNode

Represents one node in a standard chart of accounts template.

```ts
type CoaTemplateNode = {
  id: string;
  templateId: string;
  code: string;
  parentCode?: string;
  level: number;
  name: string;
  description?: string;
}
```

> CoaTemplateNode is not a posting account.

---

## Account

Represents a real account used in a workspace.

```ts
type Account = {
  id: string;
  workspaceId: string;
  code: string;
  parentCode?: string;
  templateNodeId?: string;
  name: string;
  role: "group" | "posting";
  currency?: string;
  active: boolean;
}
```

Only accounts with `role === "posting"` can be used in journal lines.

Accounts are independent from parties. Customer-specific, supplier-specific, or invoice-specific balances are tracked through analytics on journal lines, not through separate accounts.

---

## Party

```ts
type PartyRole =
  | "customer"
  | "supplier"
  | "tax_authority"
  | "bank"
  | "owner";

type Party = {
  id: string;
  workspaceId: string;
  name: string;
  countryCode?: string;
  vatId?: string;
  type: "business" | "person" | "government";
  roles: PartyRole[];
  active: boolean;
}
```
- Party represents customers, suppliers, banks, tax authorities, and the owner.
- Party roles describe how a party is used in the system.

A party can have multiple roles. For example, the same company can be both a customer and a supplier.

Party roles are used for validation. See [Business Rules](Business-Rules).
---

## Invoice

```ts
type Invoice = {
  id: string;
  workspaceId: string;
  number: string;
  issueDate: string;
  partyId: string;
  currency: string;
  total: string;
  vatTreatment?: string;
  status: "draft" | "issued" | "paid" | "cancelled";
}
```

---

## SupplierInvoice

```ts
type SupplierInvoice = {
  id: string;
  workspaceId: string;
  partyId: string;
  number: string;
  issueDate: string;
  dueDate?: string;
  currency: string;
  total: string;
  status: "received" | "paid" | "cancelled";
}
```

---

## BankAccount and BankTransaction

### Purpose

Bank-related entities represent **external financial reality**, not accounting entries.

```text
Bank → what actually happened
Accounting → how it is recorded
```

---

### BankAccount

Represents a real bank account.

```ts
type BankAccount = {
  id: string;
  workspaceId: string;
  accountCode: string;
  partyId?: string; // bank party
  name: string;
  currency: string;
  iban?: string;
  active: boolean;
}
```

Important:

> `accountCode` links the bank account to a posting Account.

Example:

```text
Account (CoA):
1100 Business bank account A

BankAccount:
NLB Business Account → accountCode = 1100
```

---

### BankTransaction

Represents a transaction from a bank statement.

```ts
type BankTransaction = {
  id: string;
  workspaceId: string;
  bankAccountId: string;
  bookingDate: string;
  amount: string;
  currency: string;
  description: string;
  reference?: string;
}
```

Important:

> A BankTransaction is not an accounting entry.

---

### Relationship to Accounting

A BankTransaction may result in one or more JournalEntries.

A JournalEntry may reference a BankTransaction via:

```text
sourceType = "bank_transaction"
sourceId = BankTransaction.id
```

Example:

```text
BankTransaction:
-3.50 EUR (bank fee)

JournalEntry:
Dr 4100 Bank fees
Cr 1100 Bank account
```

---

### Matching and Posting

A BankTransaction can be:

* unmatched (not yet processed)
* matched (linked to invoice or supplier)
* posted (converted into JournalEntry)

---

### Summary

```text
BankAccount → real bank account
Account → accounting representation
BankTransaction → external event
JournalEntry → accounting record
```

---

## JournalEntry

```ts
type JournalEntry = {
  id: string;
  workspaceId: string;
  entryDate: string;
  sourceType: string;
  sourceId?: string;
  description: string;
  lines: JournalLine[];
}
```

A journal entry must always balance.

### JournalEntry Source

JournalEntry may reference the business event that created it.

Examples:

- sourceType = "invoice", sourceId = Invoice.id
- sourceType = "supplier_invoice", sourceId = SupplierInvoice.id
- sourceType = "bank_transaction", sourceId = BankTransaction.id

This allows traceability from accounting to business operations.

---

## JournalLine

```ts
type JournalLine = {
  accountCode: string;
  side: "debit" | "credit";
  amount: string;
  currency: string;
  partyId?: string;
  invoiceId?: string;
  supplierInvoiceId?: string;
  bankAccountId?: string;
  taxPeriod?: string;
}
```

Only posting accounts are valid in journal lines.

### JournalLine Document References

- `invoiceId` is used for customer invoices (receivables)
- `supplierInvoiceId` is used for supplier invoices (payables)

These fields are mutually exclusive.
A journal line must not contain both.

`partyId` identifies the party related to a specific journal line.

Typical usage:

- receivable lines, for example account `1200`, should reference `partyId`
- payable lines, for example account `2200`, should reference `partyId`
- revenue and expense lines may reference `partyId` for reporting
- bank lines usually use `bankAccountId` instead of `partyId`

---

## SyncChange

```ts
type SyncChange = {
  localSeq: number;
  workspaceId: string;
  entityType: string;
  entityId: string;
  operation: "upsert" | "delete";
  createdAt: string;
  syncStatus: "pending" | "synced" | "failed";
}
```

---

## Design Rules

- Accounts represent accounting structure.
- Parties represent business counterparties.
- Journal entries represent accounting reality.
- Analytics are stored on journal lines.

For validation rules and invariants, see [Business Rules](Business-Rules).

---

## Related Pages

Core domain:

- [Business Rules](Business-Rules)

Accounting:

- [Chart of Accounts](Chart-of-Accounts)
- [Accounting Flows](Accounting-Flows)

Infrastructure:

- [Offline-First Storage](Offline-First-Storage)

# Chart of Accounts (CoA)

## Purpose

This page describes how spbook models the **Chart of Accounts (CoA)**.

> Chart of Accounts (CoA) is the structured list of accounts used to record all financial transactions.

The main design decision in spbook:

> Separate the **standard accounting structure** from the **actual accounts used by a business**.

---

## Model Overview

spbook separates two independent concerns:

### 1. Source of accounts

```text
CoA Template → Workspace Accounts
```

* **CoA Template** defines a standard structure (e.g. Slovenian Enotni kontni okvir)
* **Workspace Accounts** define the actual accounts used in a specific business

---

### 2. Account roles

Each workspace account has a role:

```ts
role: "group" | "posting"
```

* **group** → used for structure and reporting
* **posting** → used in journal entries

> Posting accounts are a subset of workspace accounts.

---

## CoA Template

The CoA template represents a standard or recommended accounting structure.

Examples:

* Enotni kontni okvir
* SRS-based structure
* future country-specific templates

The template is mostly read-only.

It answers:

> What accounts exist in the accounting standard?

---

## CoA Template Nodes

A template node represents a category in the standard structure.

Example:

```json
{
  "code": "12",
  "name": {
    "sl": "Kratkoročne terjatve do kupcev",
    "en": "Short-term receivables from customers"
  }
}
```

Important:

> Template nodes describe structure, not actual working accounts.

---

## Workspace Accounts

Workspace accounts are the accounts actually used by a business.

### Example: Group and Posting Accounts

```json
{
  "code": "12",
  "role": "group",
  "name": {
    "en": "Trade receivables"
  }
}
```

```json
{
  "code": "1200",
  "parentCode": "12",
  "role": "posting",
  "name": {
    "en": "Receivables from customers"
  }
}
```

They answer:

> Which accounts does this business actually use?

---

## Account Roles

### Group Account

Used for structure and aggregation.

Example:

```text
11 Bank accounts
```

* can have child accounts
* cannot be used in journal entries

---

### Posting Account

Used in journal entries.

Example:

```text
1100 Business bank account A
1101 Business bank account B
```

* must be used for all debit/credit lines
* typically leaf nodes in the account tree

---

## Example Structure

```text
11   Bank accounts                         group
1100 Business bank account A               posting
1101 Business bank account B               posting

12   Trade receivables                     group
1200 Receivables from customers            posting

22   Trade payables                        group
2200 Payables to suppliers                 posting

41   Service costs                         group
4100 Bank fees                             posting
4120 Professional and administrative costs posting

76   Operating revenue                     group
7600 Service revenue                       posting
```

---

## Customers Are Not Accounts

spbook does not create separate accounts per customer.

Avoid:

```text
1201 Customer A
1202 Customer B
```

Use:

```text
1200 Receivables from customers
```

and track details via analytics:

```text
partyId
invoiceId
```

These fields are defined in [Domain Entities](Domain-Entities) (see `JournalLine`, `Party`, and `Invoice`).

Accounts represent categories of value. Parties represent counterparties.

---

## Validation Rules

* A journal line must reference an existing account
* A journal line must reference a **posting account**
* Group accounts cannot be used in journal entries
* Account codes must be unique within a workspace

---

## Design Rationale

This model allows:

* clean and stable chart of accounts
* flexible workspace-specific configuration
* compatibility with accounting standards
* support for multiple countries
* simple validation and reporting

---

## Summary

```text
CoA Template → defines structure
Workspace Accounts → define actual accounts
Posting Accounts → define where transactions are recorded
```

---

## Related Pages

Core domain:

- [Domain Entities](Domain-Entities)
- [Business Rules](Business-Rules)

Accounting:

- [Accounting Flows](Accounting-Flows)

Localization:

- [Slovenia MVP](Slovenia-MVP)

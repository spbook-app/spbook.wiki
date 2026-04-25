# Accounting Flows

## Purpose

This page describes basic accounting flows used by spbook.

Each business operation should produce one or more balanced journal entries.

---

## Core Rule

Every journal entry must balance:

```text
total debit = total credit
```

Only posting accounts can be used in journal lines.

---

## Flow 1: Owner Contribution

The owner transfers money from a personal account to a business bank account.

```text
Dr 1100 Business bank account A
Cr 2850 Owner contributions and withdrawals
```

---

## Flow 2: Bank Fee

A bank charges a monthly package fee.

```text
Dr 4100 Bank fees
Cr 1100 Business bank account A
```

---

## Flow 3: Invoice Issued

A sales invoice is issued to a customer.

```text
Dr 1200 Receivables from customers
Cr 7600 Service revenue
```

The customer and invoice are tracked as analytics on journal lines.

See [Domain Entities](Domain-Entities) for `JournalEntry`, `JournalLine`, `Party`, and `Invoice`.

```json
{
  "id": "je_2026_0001",
  "workspaceId": "ws_demo",
  "entryDate": "2026-04-01",
  "sourceType": "invoice",
  "sourceId": "inv_2026_0001",
  "description": "Invoice issued",
  "lines": [
    {
      "accountCode": "1200",
      "side": "debit",
      "amount": "1000.00",
      "currency": "EUR",
      "partyId": "party_001",
      "invoiceId": "inv_2026_0001"
    },
    {
      "accountCode": "7600",
      "side": "credit",
      "amount": "1000.00",
      "currency": "EUR",
      "partyId": "party_001"
    }
  ]
}
```

Analytics are stored on journal lines.

On the receivable line (`1200`), `partyId` and `invoiceId` are required because this line represents the open customer receivable.

On the revenue line (`7600`), `partyId` is optional but useful for reporting revenue by customer.

---

## Flow 4: Invoice Paid

The customer pays the invoice to the business bank account.

```text
Dr 1100 Business bank account A
Cr 1200 Receivables from customers
```

---

## Flow 5: Owner Withdrawal

The owner transfers money from a business bank account to a personal account.

```text
Dr 2850 Owner contributions and withdrawals
Cr 1100 Business bank account A
```

---

## Flow 6: Supplier Invoice Received

A supplier invoice is received.

```text
Dr 4120 Professional and administrative services
Cr 2200 Payables to suppliers
```

---

## Flow 7: Supplier Invoice Paid

A supplier invoice is paid from a business bank account.

```text
Dr 2200 Payables to suppliers
Cr 1100 Business bank account A
```

If the bank charges a payment fee at the same time:

```text
Dr 2200 Payables to suppliers
Dr 4100 Bank fees
Cr 1100 Business bank account A
```

---

## Flow 8: Social Contributions Accrued

Monthly owner social contributions are recognized.

```text
Dr 4800 Owner social contributions
Cr 2600 Social contribution liabilities
```

---

## Flow 9: Social Contributions Paid

The contributions are paid from the business bank account.

```text
Dr 2600 Social contribution liabilities
Cr 1100 Business bank account A
```

---

## Reporting

Reports are calculated from journal lines.

Examples:

- bank balance from account 1100/1101
- customer receivables from account 1200 grouped by partyId and invoiceId
- supplier payables from account 2200 grouped by partyId
- expenses from class 4 accounts
- revenue from class 7 accounts

---

## Design Notes

- Do not create accounts per customer.
- Do not create accounts per invoice.
- Use analytics on journal lines.
- Keep the chart of accounts stable.
- Keep accounting entries explicit.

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

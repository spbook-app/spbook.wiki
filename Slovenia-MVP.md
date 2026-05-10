# Slovenia MVP

## Purpose

This page defines the initial Slovenia-specific scope for spbook.

The goal is not to implement all Slovenian accounting and tax complexity at once, but to support a realistic minimal workflow for a solo entrepreneur.

---

## Target User

Initial Slovenia MVP focuses on:

- samostojni podjetnik posameznik (s.p.)
- service-based business
- small number of monthly transactions
- EUR as base currency

---

## Accounting Basis

The Slovenia module should use a Slovenian chart of accounts structure based on:

- Enotni kontni okvir
- SRS-based accounting categories
- simplified workspace accounts for small s.p. usage

---

## Initial Account Structure

```text
11   Bank accounts                         group
1100 Business bank account A               posting
1101 Business bank account B               posting

12   Trade receivables                     group
1200 Receivables from customers            posting

22   Trade payables                        group
2200 Payables to suppliers                 posting

26   Tax and contribution liabilities      group
2600 Social contribution liabilities       posting

28   Other short-term liabilities          group
2850 Owner contributions and withdrawals   posting

41   Service costs                         group
4100 Bank fees                             posting
4120 Professional and administrative costs posting

48   Other costs                           group
4800 Owner social contributions            posting

76   Operating revenue                     group
7600 Service revenue                       posting
```

---

## Supported MVP Flows

The Slovenia MVP should support:

- owner contribution
- owner withdrawal
- sales invoice
- invoice payment
- bank fee
- supplier invoice
- supplier payment
- monthly social contributions
- contribution payment

---

## VAT Scope

Initial VAT support should include:

- domestic no-VAT invoice for non-VAT payer cases
- EU B2B reverse charge service invoice
- basic VAT treatment metadata on invoices

Out of scope for the first MVP:

- full DDV-O generation
- full RP-O generation
- complex VAT adjustments
- OSS/IOSS
- special VAT schemes

---

## Atypical VAT Payer

The system should support a mode for Slovenian atypical VAT payer scenarios.

This should affect:

- invoice footer text
- VAT treatment selection
- reporting metadata

The exact reporting implementation can be added later.

---

## Bank Import

Initial bank import target:

- NLB XML statement parsing

The importer should create BankTransaction entities.

Matching and posting can be manual in the first version.

---

## Reports

Initial reports:

- account balances
- profit and loss
- receivables by customer/invoice
- payables by supplier/invoice
- bank account balance

Out of scope:

- full statutory annual statements
- automatic tax filing
- eDavki submission

---

## Language Support

The Slovenia module should support at least:

- Slovenian
- English

---

## Non-Goals

The first Slovenia MVP does not include:

- payroll
- inventory accounting
- fixed assets
- depreciation
- full VAT reporting
- automatic eDavki integration
- multi-user workflows

---

## Related Pages

Core domain:

- [Domain Entities](Domain-Entities)
- [Business Rules](Business-Rules)

Accounting:

- [Chart of Accounts](Chart-of-Accounts)
- [Accounting Flows](Accounting-Flows)

# Documentation Guide

## Purpose

This document defines how documentation in this repository should be written, structured, and maintained.

The goal is to keep the documentation:

* consistent
* easy to navigate
* easy to extend
* aligned with the system architecture

---

## Navigation Philosophy

Documentation follows a top-down structure:

```text
Home
  ↓
Project Overview
  ↓
Architecture Overview
  ↓
Domain Entities
  ↓
Business Rules
  ↓
Chart of Accounts
  ↓
Accounting Flows
  ↓
Offline-First Storage
  ↓
Slovenia MVP
  ↓
MVP Flows
  ↓
App Initialization Flow
```

### Principles

* Each page has a clear level of abstraction
* Pages should link **down** (more detailed) and **sideways** (related concepts)
* Avoid linking “up” excessively
* A reader should always understand:

  * where they are
  * what this page explains
  * where to go next

---

## Page Responsibilities

Each page has a single responsibility:

| Page                  | Responsibility             |
| --------------------- | -------------------------- |
| Home                  | entry point                |
| Project Overview      | why and for whom           |
| Architecture Overview | system structure           |
| Domain Entities       | data structures            |
| Business Rules        | constraints and validation |
| Chart of Accounts     | accounting model           |
| Accounting Flows      | examples of operations     |
| Offline-First Storage | persistence and sync       |
| Slovenia MVP          | localization               |
| MVP Flows             | stable workflow index      |
| App Initialization Flow | startup and onboarding flow |

---

## Separation of Concerns

### Domain Entities

* defines structure of data
* no business logic
* no UI concerns

### Business Rules

* defines invariants and validation rules
* defines allowed/invalid states

### Accounting Flows

* shows how the system behaves
* uses examples, not definitions

### Chart of Accounts

* explains accounting structure
* does not define entities

### Storage

* describes persistence only
* does not redefine domain logic

### Product Flows

* list stable user-facing workflows
* link to domain, accounting, storage, and localization details
* do not contain detailed UI prototypes

### App Initialization Flow

* describes startup, onboarding, import, and restore behavior
* can include application state transitions
* does not define accounting entities

---

## Linking Rules

### Always link instead of duplicating

❌ Avoid:

```text
redefining Party on multiple pages
```

✅ Use:

```md
See [Domain Entities](Domain-Entities)
```

---

### Types of links

#### Downward (preferred)

```text
Overview → Details
```

Example:

* Architecture → Domain Entities

---

#### Sideways

```text
Related concepts
```

Example:

* Domain Entities ↔ Business Rules

---

#### Avoid excessive upward links

---

## Related Pages Structure

Use a consistent structure:

```md
## Related Pages

Core domain:

- [Domain Entities](Domain-Entities)
- [Business Rules](Business-Rules)

Accounting:

- [Chart of Accounts](Chart-of-Accounts)
- [Accounting Flows](Accounting-Flows)

Infrastructure:

- [Offline-First Storage](Offline-First-Storage)

Product flows:

- [MVP Flows](MVP-Flows)

Localization:

- [Slovenia MVP](Slovenia-MVP)
```

---

## Naming Conventions

### Files

* Use `PascalCase-With-Dashes`
* Examples:

  * `Domain-Entities.md`
  * `Business-Rules.md`

---

### Entities

* Use singular names:

  * `Account`
  * `Invoice`
  * `Party`

---

### Fields

* Use `camelCase`
* Examples:

  * `partyId`
  * `invoiceId`

---

## Writing Style

### Use simple, precise language

Avoid:

```text
complex accounting phrasing
```

Prefer:

```text
developer-friendly but correct language
```

---

### Prefer examples over abstract explanations

Always include:

* JSON examples
* real accounting flows

---

### Be explicit

Avoid:

```text
implicit assumptions
```

Prefer:

```text
explicit rules and explanations
```

---

## What NOT to do

* Do not duplicate definitions across pages
* Do not mix domain logic with UI concerns
* Do not mix storage with domain logic
* Do not introduce hidden assumptions
* Do not create pages without clear purpose

---

## Adding New Pages

When adding a new page, decide:

1. Which layer it belongs to:

```text
Domain / Rules / Accounting / Infrastructure / Localization / Product flows
```

2. Where it fits in navigation

3. Which pages should link to it

---

## Evolution Guidelines

Documentation should evolve:

* start simple
* split pages when they grow too large
* keep concepts stable
* refine structure gradually

---

## Summary

```text
Clarity > completeness
Structure > volume
Links > duplication
```

---

# Domain Driven Design

**MCQ label**: Domain Driven Design (DDD)
**MCQ description**: Model the business domain explicitly. Bounded contexts, aggregates, and domain events. Best for complex, evolving business logic.

## Conventions

- The ubiquitous language of the business is used in code. Class, method and variable names mirror the terms the domain expert uses.
- Code is organized around bounded contexts. Each owns its model and does not share domain objects with others. A context is a model boundary, not automatically a separate service.
- Aggregates are the consistency boundary where several objects must change together. Other contexts refer to an aggregate root only by ID.
- Value objects represent concepts with no identity (e.g. `Money`, `Email`, `Address`). They are immutable and validated on construction.
- Domain rules live in the model and domain services. Application services coordinate use cases.
- Domain events (`OrderPlaced`: past tense, immutable) are raised only when something else in the domain must react. An integration event sent to another service is a separate, versioned contract.
- Repositories, where used, exist per aggregate root, not per entity or table. The domain defines the interface, infrastructure implements it.
- Anti corruption layers isolate third party and legacy systems from the model. Note how contexts relate (shared kernel, customer supplier, conformist) where it matters.
- Match the effort to the complexity: a simple CRUD area stays simple, without aggregates or events.

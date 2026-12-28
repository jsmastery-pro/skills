# Clean Architecture

**MCQ label**: Clean Architecture
**MCQ description**: Strict layer separation, domain logic never touches frameworks or I/O. Scales well for complex business rules.

## Conventions

- Four responsibilities stay separate: domain (entities, value objects), application (use cases), infrastructure (DB, APIs, frameworks), presentation (UI, controllers, endpoints). They are boundaries, not a required project count or folder naming: folders, packages or separate projects all work. Use the names this codebase already has.
- Dependency rule: outer layers depend on inner layers, never the reverse. Where layers are separate projects or packages, their references enforce it (in .NET, `ProjectReference` points inward only).
- The domain does not depend on frameworks, the ORM or I/O. The application layer reaches them through interfaces it or the domain defines, and infrastructure implements those. An exception the architecture spec agreed to (e.g. using the ORM's context directly in use cases) stands; record it here.
- Use cases coordinate. Business rules live in the domain, and entities enforce their own invariants.
- Data crossing the presentation boundary uses DTOs or plain objects, so domain entities do not leak into responses.
- Tests: unit test domain and application logic without real infrastructure. Integration test infrastructure against the real kind of system it talks to.

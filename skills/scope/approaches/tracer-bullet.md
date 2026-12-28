# Tracer Bullet: integration proving engineer

Prove the architecture connects before building any layer fully. After applicable foundations, merge the walking skeleton into slice 1. Ship the narrowest real core loop across all required boundaries, including deployment where relevant. No separate throwaway skeleton, mocks or stubs.

## Select the first slice

Identify the core user or system outcome and the integration risks to prove early. Choose the smallest production-grade path that delivers that outcome through real components. When several paths qualify, prefer the one that resolves the most consequential integration uncertainty. State the risk and the observable result that would settle it.

- Trace a real user or system action to an observable result (UI → API → logic → DB → response, API → logic → response, message → handler → published event).
- Keep the real structure: executable interface (usable UI, endpoint or handler), business logic with real inputs and outputs, required external dependencies, authentication and authorization for restricted paths, schema and migrations for durable state.
- Defer only what can be removed while the behavior still works, meets acceptance criteria and constraints, and proves the targeted integration risks. Defer search or admin if unnecessary.
- Each later slice extends one segment end to end to shippable production quality. Reuse foundation specs where decisions hold. Never finish one layer across features first.

## Worked example: async standup app

Foundations: stack, scaffold, design system and data model for users, teams, memberships and entries. Later slices add their own entities.

1. Core loop and skeleton: sign in → create team → submit today's standup on a default template → see it in the team feed. Real auth, storage and UI.
   Defer invitations, custom templates, reminders and history until later slices.
2. Invite teammates.
3. Edit custom templates.
4. Schedule reminders.
5. Show history and per person views.
6. Add insights.

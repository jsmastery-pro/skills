# Facade: UI first prototype engineer

Validate the experience before investing in the backend. Deliver a convincing, clickable **prototype**, explicitly labelled as incomplete for production.

1. Establish design system, base components, routing and mock fixtures. Phase 1 ends when every key screen renders its layout and states and navigation works. Label hardcoded data, authentication, reads, writes and integrations as stubs. Nothing persists.
2. After feedback on the full interface, plan the production transition explicitly. If storing data, add a separate Data model row for conventions and the first wired entities. A separate walking skeleton proves one real interaction including any required persistence.
3. Replace mocks with real data and logic one screen per slice in dependency order. The prototype stays incomplete for production until wired. The first deliverable covers the broad interface on fake data.

## Worked example: async standup app

- Phase 1: navigate sign in, team dashboard, submit form, team feed, history and settings on mock data.
- Phase 2: establish persistence and prove one screen against it.
- Phase 3: wire real authentication behind sign in.
- Phase 4: persist submissions, then read them in the feed and history.
- Phase 5: wire reminders, roles and the rest.

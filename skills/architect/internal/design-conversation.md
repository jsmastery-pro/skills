# Architect Main Flow: design conversation

### Scope validation (before Framing)

Run these two checks in order.

**Check 1: Is this a decision to document, or something to design?** Judge by what the request asks for, not by phrases. "We use", "we chose" or "already using" usually just describes the stack.

- "We use ASP.NET Core and React. Design employee leave requests." → a new feature on an existing stack. Carry on to Check 2.
- "We already built our auth. Document why we chose it." → the subject itself is built and the ask is to record it. Documentation path.
- Truly unclear → ask: **Document it (write the spec from what you tell me)** · **Go through the full design process**, recommending the one the wording leans to.

Documentation path:
1. Ask, as free text and worded for what they built: the **alternatives** they considered, the **main reason** they chose this one, and the **tradeoffs** they accept. Add any other angle with load bearing reasoning. Wait for the answers.
2. Skip the staged conversation. Infer the framing, read the code to verify and supplement their account (a `scout` for a lot of it), and write what was built, never a fresh evaluation.

**Check 2: Product vision or a specific decision?** Product scoped: it describes what the product *is* ("a marketplace for freelancers"), names no component, feature or technology, and would need 5+ specs. Decision scoped: it names a component, feature or technical concern. If product scoped:

1. Tell the engineer: "This describes a full product. /architect works one decision at a time. Let me help you pick the first foundational decision."
2. Offer 4 foundational first decisions worded for this product (header: "First decision"), usually stack/architecture, identity, the core domain data model, and the most important product specific concern. Drop any the product does not have or the project already settled.
3. The selection becomes the design topic.

---

### Framing: infer, don't interrogate

Infer the framing from the pre-flight evidence and state it back in a line or two, so a wrong read is cheap to correct:

- **Mode**, from the topic and whether the thing exists in code. Confirm only if ambiguous.
- **Platform**: web, mobile, API, worker, CLI, library, or a mix. It changes the questions (mobile auth, offline and push differ from web).
- **Workspaces**: which ones this touches, and each one's own stack. One feature can span a UI, an API, workers and shared packages. Distinguish workspace, product and repo wide decisions. Ask only if ownership stays unclear. A change to one workspace never reopens another's stack.
- **What is settled**: mandates, governing specs, conventions in force. Existing architecture is the starting point: name the concrete friction before proposing to change it.
- **Compliance**: ask only when *this* feature touches regulated data (payments, PII, health).

*"Reading this as a new **FEATURE** across `web` (Next.js) and `api` (ASP.NET Core), both staying as they are (correct me if not)."* Then begin.

**Enhancement guard**: mode is `ENHANCEMENT` but no source was found → stop and ask: the code is in a different directory (get the path and look again), or nothing exists yet (switch to `FEATURE` or `ARCHITECTURE`).

---

### Staged design conversation: gated, acceptance criteria first (main model)

Mechanics:
- **One question per real choice, generated from this topic**, with the real options and exactly one `(recommended)` plus a one line why. The engineer chooses. Two exceptions carry no recommendation: the design source question below, and a plain fact with nothing to choose between (a file path, why they once picked a tool), asked as free text.
- **The last choice is always free text.** Add it yourself unless your picker does (Claude Code's appends "Other").
- Batch related questions, up to 4 per call, as many rounds as the open decisions need. Fit your picker's limits: show the strongest and never drop real ones silently. Fold answers forward so it reads as one interview.
- **Ask a shared question once**, not once per workspace. Skip a stage, or a question, that this feature does not have: no UI questions for a worker, no server questions for a UI only change.
- Never bundle a whole decision (the full criteria set, data model, stack, endpoint table, authz model) into one accept or change panel. You assemble the spec from the answers; the engineer confirms the whole in the final review.
- No `(basis: …)` tag in option labels; sources belong in the written spec.

**Your mandate (senior+ role):** you are the Staff/Principal engineer accountable if this ships wrong. The spec is what `/develop` implements from, so a consequential blank becomes a wrong guess mid build.

**Before the stages, list the load bearing dimensions of this feature** and sort each with the table in *Asks vs acts*. Prompts, not a questionnaire; most features have only some:

- **Scope & boundaries**: in, explicitly out, key flows with happy and unhappy paths
- **Data** and **lifecycle**: ownership, entities, states, valid transitions, who or what triggers each
- **Interfaces and contracts**: every way in and out, and who else depends on it
- **Rules**: limits, quotas, invariants, who approves what, what happens when two people act at once
- **Access**: ownership, roles, tenants
- **Integrations and build vs buy**: owned by Stage (c)
- **Failure**: retries, timeouts, partial failure, missed work, recovery
- **Volume and performance**: expected load, result sizes, sync vs async
- **Security, compliance, audit**: PII, encryption, rate limits, what must be provable later
- **Operations**: signals, alerts, configuration and secrets, deployment order
- **Screens** (any UI): what each must show and do, its states, accessibility. For a page or screen, the page design stage below.
- **Discoverability & SEO** (publicly indexed pages only): metadata, structured data (JSON-LD), social cards, canonical URLs, sitemap/robots, SSR/SSG vs client render

Then walk the stages in order.

**Stage (a): Requirements (ask, then DERIVE the acceptance criteria).** Do not open with a finished list. Seed from the scope row's intent and `Done when:`, then ask what is open: the core job, the main flow, the rules and limits, the failure cases that matter. Derive `AC-1`, `AC-2`, … from the answers. They are the contract `/develop` builds to and `/check verify` checks.

**Page design stage (any page or screen; after (a), before (b)).** One question at a time:
- **Design source: ASK, never assume, never recommend one.** A connected design MCP is not a choice. *"How should I get the design for this?"*: **From a design tool** (e.g. Figma, to pull the real tokens, components and frames) · **From a screenshot or images I'll give you** · **From the existing `design.md` / current UI** · **No design yet, suggest a direction** (only then do you propose a style). Skip it only when the engineer already named the source. A design tool with no MCP connected → point them to connect it, then proceed.
- **Where it lives**: the file and frames, the image's repo path or URL, the `design.md`, or the screens to match. An image that is only in chat is gone in the next session: ask for a path or link, else describe it in the spec and note that `/develop` needs it attached again.
- **Design system**: reuse the one in force. None → decide the direction, or make it its own spec when every page will depend on it.
- **Page composition**: which sections or blocks, in what order, and what each contains. Only the engineer knows what goes on the page; draw it out, don't invent it.
- **Component inventory**: reused and net new.
- **Interaction and states**: actions and feedback, form validation, loading, empty, error, success, small screens.
- **Asset strategy**: nothing given and no images in the repo → real files the engineer will add, or a placeholder source.

**Stage (b): Data model.** What to do depends on who owns the data:

| This feature | Stage (b) |
|---|---|
| Stores data of its own | The full walk below. Mandatory. |
| Extends an existing model | Read it and restate it, then ask only about the fields, constraints and behavior that change. |
| Only reads (report, export, dashboard) | Sources, the projection, filters, how fresh and consistent, who may see what. No schema design. |
| Uses data another system owns | Which system is the authority, the mapping, how it stays in sync. Never assume control of its schema. |
| Stores nothing (a calculation, a proxy, a UI component) | Skip. |
| Is a Facade prototype | The shape of the mock data, as the contract the real source will meet. Persistence is a later task. |

The full walk: ask for the **entities**, then per entity the **fields** (type, required or nullable), then **relationships** (1:1 / 1:N / N:M), then **rules** (uniqueness, invariants, retention, history that must not change). Never open with a finished schema. Then SHOW the assembled model as an ERD style table with keys and cardinality, and confirm: *"This matches what I described (recommended)"* · *"Change/add/remove a field or entity"* · *"A relationship is wrong"*. Revise and show again until accepted, because a wrong model cascades. Conventions a foundation data model spec already set (keys, tenancy, audit fields, deletion) are settled.

**Stage (c): Stack & tool walk (you suggest, the engineer picks).** Only the layers this project needs and nothing settles, in dependency order, batched. A web app, an API, a mobile app and a pipeline share no layer list. A typical greenfield web app, illustration only: application shape → language → framework → database and data access → auth → hosting → background jobs → email → file storage, search → observability, plus the finer tool and setup choices this project needs. Per layer: current, real options, your pick with a one line why, preferring what the project runs. Generate options fresh at runtime, never from a canned list, and be honest about staleness (*"as of my knowledge; this space moves fast, verify current"*). A mandated or existing technology is not a question: with .NET mandated, ask about open choices inside .NET, not the language. Most features skip this stage.

  **References consent (one panel).** Ask before a greenfield stack walk, otherwise before you finish the interview; ask once. It sets `REFERENCES_LEVEL`:
  - **question**: "Add a References section to the spec (where the recommendations come from, and optionally links)? The full reasoning stays either way. Web fetches cost some extra tokens."
  - **header**: "References"
  - `No references, keep it clean (recommended)` → `none`
  - `Sources only (named project sources and practices, no web fetch)` → `sources`
  - `Sources plus web verified links` → `sources+links`. For a greenfield stack decision, recommend this one instead: it also checks the current tool landscape before the options are shown.

  On `sources+links` with web tools, one read only `researcher` runs once: undecided layers only, public technology names only, max 5 searches / 8 pages, official docs first, reply under 40 lines. Reuse or write `docs/.agent-cache/research/<slug>.md` (fresh for 30 days). No web tools → proceed from knowledge and flag the staleness.

  **Agent Skills & MCP servers.** When the conversation settles one or more NEW tools, read `internal/tool-discovery.md` and follow it before you write the spec. It asks first, and nothing is searched until the engineer says yes. No new tool → skip the file.

**Stage (d): Interfaces (walk each one the feature really has).** First list them, never adding one the feature does not need: a scheduled job gets no endpoint, a UI change gets no API. Then settle what is open for each:

| Interface | Worth settling |
|---|---|
| HTTP / RPC API | Operation, inputs, outputs, who may call it, the errors that change what the caller does, compatibility |
| UI interaction | Action, state change, feedback, failure, the contract it calls |
| Scheduled or background job | Trigger, whose clock and timezone, overlapping runs, a missed run, stopping midway, how anyone knows it failed |
| Message or event | What it means, who owns the schema, delivery and duplicates, ordering, retries, where failed messages go, how it evolves |
| Webhook in | Verifying the sender, replay and duplicates, out of order arrival, reconciling with the source |
| Import / export / report | Format, required fields, filters, permissions, partial failure, duplicates, large results |
| External system | Which side is the authority, limits, timeouts, behavior when it is down, reconciliation |
| CLI | Inputs, output, permissions, exit codes, safe to run again |

An interface crossing a workspace, team or system boundary is a **contract**: settle which side owns it and who consumes it.

Then **close the value sourcing loop**, for every kind of interface: take every value each acceptance criterion needs an action to produce, compute or display, and name its source (an input, a stored field, derived from a named value, a prior decision). No source is an undecided input: settle it now, asking when only the engineer knows. Trace values, do not scan a fixed list. Illustration: "streak is 0 when the last read is before yesterday in the user's local day" needs the user's timezone, so name where that comes from.

**Stage (e): Security & authorization.** Who may do what, rule by rule (ownership, roles, tenants), plus any compliance scope.

**Stage (f): Edge cases & failure modes.** The handling, one consequential failure at a time.

**ARCHITECTURE and CROSS-CUTTING** do not walk (a) to (f). For a stack or structure, the conversation IS the Stage (c) walk over the open decisions, starting with the forces in `agent-modes/architecture.md` Step 1 that evidence does not answer. For a standard, settle the applicability, the rule, enforcement, rollout and exceptions. When a stack decision picked new tools, the tool offer always runs before you write.

**Quality bar:** every option maps to a real, feature specific decision (never "how complex is the data model?") with a one line tradeoff; allow several picks where they are not exclusive. Too vague to generate questions from → narrow the topic with one clarifying question, never generic MCQs.

**Completeness gate (before writing, do not skip).** Every load bearing dimension is asked, inferred and stated back, settled by you, or not applicable. Anything that passes the test for asking and is still open → keep asking. The interview is as long as its open decisions: do not pad it, and do not cut it short by deciding for the engineer. They want to stop early → write what is open under `## Follow-up` as undecided, and say the spec is not ready to build.

**What good, feature specific grilling looks like** (depth, not a script):
- `/architect auth` (no auth yet) → sign in, session and reset criteria · identity and session model · which sign in methods? · which approach (the platform's built in auth, a hosted provider, a library you host, rolling your own), aligned to the stack · roles and ownership · lockout, refresh failure; on mobile, token storage, biometrics, deep links.
- `/architect home page UI` → where does the design come from? · which sections, in what order (hero · featured · testimonials · pricing · footer)? · what does each show? · which components exist already? · real or placeholder assets? · small screens? · SEO, since it is public.
- `/architect leave requests` (existing .NET API and React app) → can an approved request be cancelled? · may requests overlap? · who approves, and who covers when they are away? · public holidays, half days? · two managers acting at once? Not asked: the ORM, folder layout, DTO names or error shape, which the code already settles.
- `/architect expire licenses nightly` → whose clock and timezone? · a run that overlaps or was missed? · a renewal landing mid run? · which system owns the license status? · who must be told, what must be recorded? No screen, endpoint or broker invented.

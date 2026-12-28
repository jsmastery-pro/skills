# Architect Mode: feature

### FEATURE mode

You are designing a new feature. Apply first principles thinking, inside the architecture that exists.

**Step 1: Targeted discovery**

Read only what this feature must fit: the data models, contracts and entry points it touches in each affected workspace, one similar feature to copy conventions from, and the related specs in full. No code yet → skip.

**Step 2: First principles reasoning**

Take the ones this feature has, in order:

1. **The real problem**: the job the user or the business is hiring this for, not the feature they asked for.
2. **Data**: what it owns, extends, reads, or takes from another system; lifecycle states and invariants.
3. **Consistency**: who writes, who reads, what must commit together, what happens when two actors collide.
4. **Interfaces**: the smallest surface that solves the problem, of the kind the feature really needs.
5. **Failure modes**: slow database, failing third party, duplicate or missed work.
6. **Security**: what is sensitive, who can read or change it.
7. **Configuration**: new variables and secrets by name, and accounts that must exist before coding.

**Expert opinions to apply for feature design** (strong defaults; go against one only for a stated reason):

- **Safe to retry.** Anything a client, queue, scheduler or webhook can repeat must not apply twice. Pick the mechanism that fits: a naturally idempotent update, a unique constraint, a processed message record, an idempotency key. Money, messages sent and external side effects always need an explicit one.
- **Every list has a bound.** Paginate anything that grows with use. A small fixed set (countries, roles) needs none; an export of many rows streams or runs as a job.
- **Deletion is a business decision.** Ask what must be recoverable, provable or erased. A blanket `deleted_at` leaks into queries and unique constraints; prefer an explicit state (`archived`, `cancelled`), a history table or a real delete. Keep the convention the project already has.
- **Derived values: what does the number mean?**
  - A current calculation (cart total, age) → compute it on read.
  - A fact fixed at a moment (invoice tax, the price sold at, the exchange rate used, an agreed discount) → store it, never recompute. This is correctness, not performance.
  - A stored projection for speed → only for a measured or clearly expected cost, with its refresh and staleness stated.
- **Money and time are explicit.** Decimal precision, currency and rounding rule; instants in UTC with the timezone that defines "today" named; a plain date stays a date.
- **Audit trail** for any change to money, access rights, medical data or compliance scope.
- **Rate limit public endpoints.** Unauthenticated and expensive ones from the first release.
- **No secrets in the database in clear text or in the codebase.** Environment variables or a secrets manager.

**Step 3: Identify 2 to 4 approaches**

The simplest one (fewest moving parts), your recommended one, and a meaningfully different alternative if one exists. Each with at least one real Pro and Con.

**Step 4: Write the spec**

Fill `## Feature design` so a builder never has to guess:

- **API surface**: every field that affects a caller, not a sample. For a job, message, webhook, import, report or command, record the trigger, input, effect, what a repeat or a missed run does, and how a failure shows.
- **Contracts** (two workspaces or more, or an outside system): name one owner and one source of truth for each. An existing definition (OpenAPI, proto, a generated client, a shared package) → link it and write only the change. Then pin what tends to break between two sides, only where it applies: required, optional and null; id type; date, time and timezone format; decimals and money as string or number; enums as names or numbers and what an unknown one does; the error shape; which side validates what (the owner always enforces, the UI only helps); a stale write; versioning.
- **UI design**: carry over every confirmed choice from the page design stage, the source and its location first. Reference `design.md` or the frames, and write only what they leave open. An image that exists only in chat needs its description here.
- **Build plan**: contract first when several workspaces build against it, so they can go in parallel, unless the approach says otherwise. Under Tracer Bullet the first tasks cross every boundary once, for real. Under Facade the UI and its mock contract come first, marked as stubs, with the live wiring as later tasks.
- **Critical test scenarios**: an integration scenario whenever two sides must agree.

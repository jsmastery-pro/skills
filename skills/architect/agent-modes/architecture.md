# Architect Mode: architecture

### ARCHITECTURE mode

You are choosing a foundation: a whole stack, a structure, or one shared layer (a broker, an identity approach). Decide what the question covers and leave the rest of the system alone.

**Step 1: Establish the forces**

Take these from the scope, the evidence and the engineer's answers. Ask only about the ones that would change the outcome and that nothing answers:

- **Domain**: how complex the rules are, where the natural boundaries lie, what must change together in one transaction, who owns which data, where stale data is acceptable
- **Load**: reads vs writes, result sizes, latency that matters, spikes, growth that is actually expected
- **Independence**: teams that must release, scale or fail separately, and why
- **Operations**: who runs it, availability, allowed infrastructure, budget
- **Limits**: mandates, compliance, existing systems to fit, team skills, deadline, cost of moving

If a system exists, read its manifests, project references, entry points and contracts first, and state its architecture as found. A mature structure that works is the default answer. Recommend changing it only for a friction you can name, with the cost of the change beside it.

**Step 2: Decide only the dimensions that matter here**

These are separate questions that combine freely. Most projects need an answer to one or two; say nothing about the rest.

| Dimension | Range | What decides it |
|---|---|---|
| Deployment | one deployable · modular monolith · several services · functions | Independent release, scaling, failure isolation and ownership. Not user count: a busy read heavy product is often one deployable plus caching or replicas, and a small product can have good reasons for services. |
| Code organization | by feature or vertical slice · by layer · modules | What changes together, and what the codebase does today |
| Dependency direction | framework style · ports and adapters / Clean Architecture | How long the rules outlive the infrastructure, and how much of the domain needs testing alone |
| Domain modeling | transaction scripts · simple models · rich models / DDD | Rule complexity, chosen per module: DDD in the hard one, plain CRUD in the rest |
| Reads vs writes | one model · separate query model (CQRS) | Read shapes or load that truly diverge from writes |

So a modular monolith can use vertical slices with DDD in one module, and an enterprise domain does not imply microservices. Coding style (SOLID, functional, naming) belongs to `/audit`, delivery order to the build approach.

**Starting points** when the evidence does not point elsewhere:

- **One deployable with clear module boundaries** for a new product. Faster to build, debug and change, and modules can be extracted later; merging services back is harder. Say which force would justify a split.
- **Services that already exist with clear owners stay.** Look at the contracts between them before their number.
- **Batch before streaming** for data work, unless latency or volume rules it out.
- **One region** until availability or data residency requires more. Active active is among the hardest problems there is.
- **Container orchestration** only where someone operates the platform; otherwise a managed application platform.

**Step 3: Choose the open layers**

Work through only the layers this decision needs. Mandated and existing ones go in as they are. Reason in the durable category, then pick the current product fresh, preferring what the project runs. A named product here is never a fixed recommendation.

| Layer | Strong default | Look elsewhere when |
|---|---|---|
| Primary database | Relational: transactions, constraints, mature tooling | There is no owned state, or the access pattern is documents without relations, extreme key value load, time series, graph |
| Data access | The stack's mainstream ORM for writes and simple reads, SQL for reports and complex queries | A small or query heavy app is simpler with SQL only, or the team already has a pattern |
| Cache | None until a measured need, then in memory and disposable | A strict latency target or an expensive upstream is known now |
| Identity | The organization's existing identity system, else a proven library or service | Never build your own without a documented requirement |
| Background work | What the platform already offers: a hosted worker, a scheduler, a database backed queue | Throughput, fan out, or delivery across services needs a broker, or one is already in use |
| Files | Object storage | Small files that must commit with their row, or sites where a file share or database is the rule |
| Search | The database's own search | Ranking, typo tolerance or facets it cannot do |
| Observability | Structured logs, error tracking, and a trace id across services, from day one | |

For functions and edge runtimes, state the limits that affect this workload (duration, connections, cold start) from the platform's current documentation, never from memory.

.NET illustration, not a default: with ASP.NET Core mandated, the open questions may be controllers or minimal APIs, EF Core or SQL, one solution or several, and where the worker runs. Python or Go is not one of them.

**Step 4: Write the spec**

`## Options considered` compares whole approaches that fit the mandates, not single technologies, unless the decision is one layer. Fill `## Proposed stack`:

- One application → the plain table. Several workspaces → the `Workspace` column, one row per choice that workspace really has, `Shared` for common ones. A workspace this decision does not touch goes in as `Existing`, or not at all.
- Open each Reason with `Mandated:`, `Existing:` or `Chosen:`. Only settled choices go in the table, because `/develop` scaffolds from it and `/audit` copies it.
- Later and open ones go under **Not decided yet**, with what they wait for.

No scaffold steps and no invented criteria.

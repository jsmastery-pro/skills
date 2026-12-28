# Spec Template

Use only the part between the START and END markers. Each section says which specs carry it. **Buildable** = FEATURE and ENHANCEMENT; **decision only** = ARCHITECTURE and CROSS-CUTTING. Leave out a section that is not for this kind, and drop the comments when writing.

In a directory spec, sections marked *record* go to `rationale.md` and the rest to `index.md`, which keeps a one line `## Rationale` pointer ("Reasoning and options: see [rationale.md](rationale.md)"). A single file holds everything. `/develop` skips the *record* sections.

=== SPEC TEMPLATE START ===
# NNNN. Title (concise, noun-phrase form, e.g. "Adopt a relational database for primary storage")

**Date**: YYYY-MM-DD
**Status**: <per the status table in SKILL.md; an umbrella child has no Status line>

## Summary

<2 to 4 short plain sentences: what this decides, why, and what it means for building. The gist in 20 seconds.>

## Context

<!-- record -->
<The problem and the forces at play: constraints, team, cost, performance, compliance, what exists today. Mark which are mandates. What happens if nothing is decided. No options here. Superseding: what this replaces (link), what carries over, which past evidence no longer applies.>

## Requirements

<!-- buildable -->
**User stories**:
- As a <role>, I want <capability> so that <outcome>.

**Acceptance criteria** (the contract, each one independently checkable):
- **AC-1**: <observable outcome that must hold>
- **AC-2**: <the edge case or failure that must be handled, e.g. "a retry after a timeout returns the same result">

## Options considered

<!-- record. 2 to 4 options -->
### Option 1: <Name>

<One or two sentences.>

**Pros**:
- <benefit>

**Cons**:
- <drawback>

## Decision

**Chosen option**: Option N: <Name>

<One sentence stating the decision clearly.>

**Implementation skills**: `<skill>` (`<owner>/<repo>`, `<skills-dir>/<skill>/`) · …
<!-- Installed community skills that shaped this. `<skills-dir>` is where it really is (`.claude/skills/`, `.agents/skills/`, `skills/`), each one when it is in several. Omit the line if none. -->

## Rationale

<!-- record -->
<Why this option, tied to the forces in Context. A few sentences.>

## Feature design

<!-- buildable. An ENHANCEMENT covers what changes and what must stay the same. Field rules: "Applicability" in agent-prompt.md -->
**Data model sketch**:
<New persistence: entities, fields, nullable/required, keys, unique constraints. Extension: only what changes, linking the existing model. Reads or external data: the source, the projection or mapping, and who is the authority.>

**State transitions**:
<e.g. draft → submitted → paid → fulfilled, with who or what triggers each and what is rejected.>

**API surface**:
<!-- Keep this label for every kind of interface. HTTP uses this table; a job, message, webhook, import, report or CLI gets a table or bullets with the columns that matter to it (trigger, input, effect, duplicates, failure). -->
| Endpoint | Method | Key inputs | Key outputs | Auth | Key errors |
|---|---|---|---|---|---|
| /resource | POST | field:type (req) | id, status | bearer | 409, 422 |

**Contracts**:
<!-- Only when an interface crosses a workspace, team or system boundary -->
| Contract | Owner | Consumers | Source of truth |
|---|---|---|---|
| <name and purpose> | <workspace or system> | <who depends on it> | <OpenAPI file, schema, types, this spec> |

<Then the representations both sides must agree on, and compatibility rules.>

**Value sourcing**:
| Action | Value produced / displayed | Source |
|---|---|---|
| <action, job or read> | <every value a criterion needs> | <input · stored field · derived from X · decided in spec N> |

**Key invariants**:
<Rules that must always hold, and where each is enforced.>

**Security model**:
<Who can read or do what. Roles, ownership, public/private, compliance scope.>

**UI design**:
<!-- Any screen. Point to the design, don't copy it -->
- Source: <Figma file and frames · image path or URL · `design.md` · existing screens to match · direction agreed here>
- Screens: <each screen: sections in order, what each shows, what the user can do>
- States: <loading, empty, error, success, form validation and feedback, per screen>
- Components: <reused, with paths · new>
- Responsive, accessibility, assets: <what was decided, and the asset source>
- SEO: <public pages: metadata, structured data, rendering>

**Configuration required**:
- `ENV_VAR_NAME`: purpose. <Accounts to create first.>

**Critical test scenarios** (each maps to a criterion):
- Happy path: <main flow end to end>, verifies **AC-N**
- Failure case: <the most important one: concurrency, timeout, duplicate, invalid state>, verifies **AC-N**
- Access: <who is denied and what they receive>, verifies **AC-N**
- Integration: <the sides running together on the real contract>, verifies **AC-N**

## Proposed stack

<!-- ARCHITECTURE. Keep this heading, /develop, /audit and /sync find it. Settled choices only. -->
| Layer | Choice | Reason |
|---|---|---|
| <only layers this decision covers> | | <Mandated / Existing / Chosen: why, one tight sentence> |

<!-- Several workspaces: add a first column, `| Workspace | Layer | Choice | Reason |`, with `Shared` for what they have in common. -->

**Structure**: <boundaries that matter: deployables, modules, dependency direction, who owns which data>
**Not decided yet**: <layer: deferred until when, or open and what it waits for>

## Standard definition

<!-- CROSS-CUTTING -->
**Applies to**: <repo, products, workspaces, layer or class of behavior, and what is outside it>

**Shared rule**: <the invariant that holds everywhere it applies>

**Canonical pattern**:
<!-- One concrete example per workspace or language that implements it differently -->
```<language>
// The one right way here
```

**Replaces**:
- <Pattern that is now wrong>

**Enforcement**:
<Per workspace: the mechanism, where it is configured, and whether it exists today, must be added, or is human review>

**Rollout**:
<New code immediately | single migration PR | gradual, and the compatibility impact>

**Exceptions**:
<When it does not apply, or "None">

## Build plan

<!-- buildable. /develop ticks these and resumes at the first unticked one -->
1. [ ] <Build task> (<workspace, when there are several>), satisfies **AC-1**
2. [ ] <Build task>, needs task 1, satisfies **AC-2**, **AC-3**

## Migration plan

<!-- ENHANCEMENT, only when moving over is not trivial -->
**Strategy**: <incremental replacement | expand and contract | feature flagged | direct cutover>
**Owner**: <who runs schema and data changes, and through which pipeline>
**Phases**:
1. <What changes, in what order: schema, application, backfill, contract, cleanup>
**Compatibility**: <versions, consumers and events that must keep working, and until when>
**Rollback**: <how to go back per phase; from which point it is impossible, and how to recover forward>
**Checks**: <how you know the data and behavior are right before the next phase>

## Consequences

**Positive**:
- <what improves>

**Negative / tradeoffs**:
- <what gets worse or costs more>

**Neutral**:
- <side effects, new patterns to learn>

## Follow-up

<!-- Omit if empty -->
- [ ] <Action item or open question>

## References

<!-- record. Only at REFERENCES_LEVEL `sources` or `sources+links`. Omit empty groups. -->
**Project sources**:
- <e.g. `AGENTS.md`, the auth convention · spec 0003>

**Practices & standards**:
- <named practice the decision rests on>

**Links** (`sources+links` only, confirmed ones only):
- <Title: https://verified-url>

=== SPEC TEMPLATE END ===

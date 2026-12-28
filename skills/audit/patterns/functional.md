# Functional & Immutable

**MCQ label**: Functional / Immutable
**MCQ description**: Pure functions, no shared mutable state. Predictable, easy to test, composable.

## Conventions

- Functions are pure by default: same input always produces same output, no side effects.
- Data is immutable, never mutated in place. JavaScript/TypeScript: `const`, `readonly`, `Object.freeze`. C#: `record` types, `init` properties, immutable collections. These are shallow: a nested object or list can still change, so make the inner types immutable too.
- Side effects (I/O, network, state changes) are pushed to the edges of the system and kept explicit.
- Prefer function composition over inheritance. Avoid classes where a plain function works; in C#, static pure methods or small classes the framework needs are fine.
- No shared mutable state. Module level variables and static fields are constants only.
- Transformations use `map`, `filter`, `reduce` (LINQ in C#) over imperative loops where it improves readability.
- Make absence explicit: `undefined` in a union type in TypeScript, nullable reference types in C#, or the `Option`/`Maybe` type the project already has.
- Expected failures are explicit return values using the project's existing result type or a small union, not exceptions. Do not add a functional library just for this.
- Tests are trivial: pure functions need no mocks, just input/output assertions.

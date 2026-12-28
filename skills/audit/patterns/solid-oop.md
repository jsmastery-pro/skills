# SOLID OOP

**MCQ label**: SOLID + OOP
**MCQ description**: Classic object oriented design with SOLID principles. Dependency injection, interfaces, and single responsibility classes.

## Conventions

- **Single Responsibility**: each class has one reason to change. Split a class when it has a second one, not because it reached a line count.
- **Open/Closed**: where behaviour really varies, add it through new classes or composition. Do not build extension points nothing uses yet.
- **Liskov Substitution**: subclasses must be substitutable for their base class without changing program correctness.
- **Interface Segregation**: prefer small, focused interfaces over large ones. Callers depend only on methods they use.
- **Dependency Inversion**: high level modules depend on abstractions at real boundaries (I/O, external services, several implementations). A class with one implementation and no boundary needs no interface.
- Wire dependencies at the composition root via constructor injection, with the framework's own container where it has one. No service locator or global registry.
- Favour composition over inheritance beyond one level deep.
- Name classes after what they do, not what they extend (`UserRepository`, not `AbstractBaseUserImpl`).
- Tests inject fakes or stubs via constructor. No patching of globals or module internals.

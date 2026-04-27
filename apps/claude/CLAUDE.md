---

## Backend Architecture (apps/backend)

The backend follows a simple layered architecture:

Controller → Service → Repository → Database

### Layers

- Controllers:
  - Handle HTTP (req, res)
  - Must remain thin
  - Do NOT contain business logic

- Services:
  - Contain business logic and validations
  - Orchestrate operations
  - Must NOT access Prisma directly

- Repositories:
  - Handle data access only
  - Use Prisma or in-memory implementation
  - Must NOT contain business logic

- DTOs:
  - Define input data structure
  - Used for validation at service level

---

## Repository Pattern

There are multiple implementations of the same interface:

- `taskRepository` → in-memory (for testing/dev)
- `prismaTaskRepository` → real database

Services depend ONLY on the interface (`ITaskRepository`), not the implementation.

---

## Rules (IMPORTANT)

- Do NOT introduce use cases
- Do NOT overengineer the architecture
- Keep the service layer as the main business logic layer
- Avoid duplicating logic across layers
- Do NOT move validation into controllers
- Do NOT add logic into repositories beyond data access
- Always keep controllers thin

---

## Error Handling

- Use global error middleware
- Throw errors from services (not controllers)
- Prefer consistent error messages

---

## Coding Guidelines

- Use async/await (no raw promises)
- Keep functions small and readable
- Prefer explicit typing over implicit
- Avoid unnecessary abstractions

---

## Current Goal

Build a clean CRUD backend (junior → mid-level quality) without unnecessary complexity.
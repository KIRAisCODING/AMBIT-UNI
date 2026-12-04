# AMBIT — SYSTEM ARCHITECTURE & TECHNICAL SPECIFICATION

**Document Type:** Technical Architecture  
**Product:** AMBIT  
**Status:** Architecture Constitution  
**Audience:** Developers, AI Coding Agents, Technical Reviewers  
**Primary Reference:** `AMBIT_MASTER_CONTEXT.md`

---

# 1. PURPOSE OF THIS DOCUMENT

This document defines the technical architecture, system boundaries, data relationships, application behaviour, engineering principles, and implementation expectations of AMBIT.

It exists to ensure that every developer and AI coding agent working on AMBIT shares the same technical understanding.

The objective is not merely to make the application work. The objective is to build a reliable, extensible, maintainable personal operating system capable of supporting increasingly sophisticated AI-driven functionality.

This document must be read alongside:

- `AMBIT_MASTER_CONTEXT.md` — Defines the product vision, philosophy, features, and intended user experience.
- `AMBIT_AGENT_PROTOCOL.md` — Defines how multiple AI agents collaborate, implement, review, and integrate changes.

**Important:** This document describes the intended architectural contract. It does not automatically prove that every described capability exists in the current repository. Before implementation, inspect the codebase and classify each relevant component as implemented, partially implemented, planned, deprecated, or requiring verification.

Never modify the architecture simply because an existing implementation is easier to extend. First determine whether the existing implementation is correct.

---

# 2. ARCHITECTURAL PHILOSOPHY

AMBIT must be designed around five architectural principles.

## 2.1 Data integrity before convenience

The system must never sacrifice data consistency for a faster interaction.

Every operation involving creation, modification, deletion, promotion, reassignment, or archival must preserve the integrity of the underlying data.

## 2.2 One source of truth

An entity must exist only once in the database.

Tasks, Notes, Habits, Areas, Projects, and Subprojects must not be duplicated simply because they appear in multiple views.

Different interfaces must query and present the same underlying entities.

## 2.3 Separation of concerns

The system must distinguish between:

- Data persistence.
- Business logic.
- API contracts.
- Frontend state.
- Presentation.
- AI intelligence.
- External integrations.

A change in one layer should not unnecessarily destabilize the others.

## 2.4 Progressive extensibility

The architecture must support future AI capabilities without requiring the core application to be rewritten.

The system should be able to evolve from a conventional productivity application into a context-aware personal intelligence system.

## 2.5 Explicit behaviour

Important behaviour must be defined through clear contracts.

Do not rely on accidental frontend behaviour, implicit database relationships, hidden assumptions, or undocumented API conventions.

---

# 3. HIGH-LEVEL SYSTEM ARCHITECTURE

AMBIT follows a client-server architecture.

The frontend is responsible for presenting the application and managing user interactions.

The backend is responsible for authentication, authorization, business logic, validation, database operations, and AI orchestration.

The database is the persistent source of truth.

External AI providers and integrations must communicate through controlled server-side interfaces.

## 3.1 Logical architecture

```text
                  USER
                   |
                   v
          FRONTEND APPLICATION
          React + Vite + Tailwind
                   |
          API / SERVER INTEGRATION
                   |
                   v
          BACKEND APPLICATION
          Next.js App Router
                   |
        +----------+-----------+
        |          |           |
        v          v           v
   AUTHENTICATION BUSINESS    AI SERVICE
   Auth.js v5     LOGIC       ORCHESTRATION
        |          |           |
        +----------+-----------+
                   |
                   v
             PRISMA ORM
                   |
                   v
          NEON POSTGRESQL
                   |
                   v
          PERSISTENT DATA
```

This is a logical representation, not a claim that every current module follows this exact structure. Verify actual routing, deployment, and integration boundaries before changing them.

## 3.2 Technology stack

The known project stack includes:

| Layer | Technology |
|---|---|
| Frontend | React |
| Frontend tooling | Vite |
| Styling | Tailwind CSS |
| Backend | Next.js App Router |
| Authentication | Auth.js v5 |
| ORM | Prisma |
| Database | Neon PostgreSQL |
| AI provider | DeepSeek (via OpenCode Go) |
| Deployment | Self-hosted via Cloudflare Tunnel |
| Version control | GitHub |

Known historical versions include Prisma 6.19.3. Always inspect the repository's current package files before assuming versions.

Do not upgrade dependencies merely because a newer version exists.

Before changing a core dependency, evaluate compatibility, migration requirements, deployment implications, and regression risk.

---

# 4. CORE DOMAIN MODEL

AMBIT is organized around a small number of persistent domain entities.

The following relationships represent the intended product model.

## 4.1 Core entities

### User

Represents an authenticated AMBIT user.

All personal data must be scoped to its owning user.

No user must be able to read, modify, or delete another user's information.

### Area

Represents a long-term life domain.

Examples:

- Career
- Health
- Finance
- Personal Development
- Education
- Relationships

An Area can contain:

- Direct Tasks.
- Direct Notes.
- Direct Habits.
- Projects.

An Area is a container for an ongoing responsibility, not a task with a completion state.

Areas cannot be completed.

Archiving an Area must preserve its contents.

Deleting an Area must follow an explicit child-dependency policy.

### Project

Represents a specific outcome with a defined objective.

A Project belongs to exactly one Area.

A Project can contain:

- Direct Tasks.
- Direct Notes.
- Optional Subprojects.

A Project can exist without Subprojects.

The existence of Subprojects must never be mandatory for organizing Project Tasks or Notes.

Project status:

- Active
- On Hold
- Completed

Archiving must be independent of completion status.

Moving a Project between Areas changes its parent relationship without duplicating the Project or its children.

### Subproject

Represents a smaller organizational unit within a Project.

Subprojects are optional.

The hierarchy supports only one Subproject level.

A Subproject can contain:

- Tasks.
- Notes.

Nested Subprojects are not part of the current intended architecture.

Deleting a Subproject must follow the defined child-preservation policy. The intended behaviour is to promote its Tasks and Notes to the parent Project rather than silently destroy them.

### Task

Represents an actionable commitment.

A Task may belong to:

- An Area directly.
- A Project directly.
- A Subproject.
- No organizational parent.

Tasks must remain accessible through the global Tasks view regardless of their placement.

Task properties include:

- Title.
- Description, if supported.
- Status.
- Priority.
- Due date.
- Scheduled date.
- Parent relationship.
- Creation timestamp.
- Update timestamp.
- Completion timestamp, where applicable.

Task statuses:

- To Do
- In Progress
- Completed
- Cancelled

Task priorities:

- None
- Low
- Medium
- High
- Urgent

Due date and scheduled date are different concepts.

A due date represents when something should be completed.

A scheduled date represents when the user intends to work on it.

Never merge these concepts into a single field.

### Note

Represents persistent information, knowledge, thoughts, or reference material.

A Note may belong to:

- An Area.
- A Project.
- A Subproject.
- No organizational parent.

Notes must support Markdown content.

Intended capabilities include:

- Optional title.
- Content.
- Tags.
- Pinning.
- Archiving.
- Autosaving.

Autosave must be debounced and must not silently discard unsaved content.

### Habit

Represents a recurring behaviour.

A Habit may be:

- Standalone.
- Associated with an Area.

Habits must not belong to Projects or Subprojects.

Intended recurrence types:

- Daily.
- Weekly with configurable selected weekdays.

A Habit must support a recurring schedule, not merely a generic completion counter.

### HabitLog

Represents an individual completion record for a Habit.

The intended uniqueness constraint is:

**One completion record per Habit per local calendar date.**

Habit history must be preserved independently of the current Habit schedule.

Changing a Habit's schedule must not rewrite historical completion records.

### Capture / InboxItem

Represents an unprocessed piece of information captured by the user.

Capture is a temporary intake mechanism, not a permanent replacement for Tasks, Notes, or Habits.

A Capture may contain:

- Content.
- Intended entity type.
- Processing status.
- Creation timestamp.
- Promotion reference.
- Processing timestamp.

Capture statuses must distinguish at minimum:

- Pending.
- Promoted.
- Dismissed.

The exact enum names must follow the existing schema unless a reviewed migration explicitly changes them.

---

# 5. DATA RELATIONSHIPS

The intended hierarchy is:

```text
USER
 |
 +-- AREAS
 |    |
 |    +-- DIRECT TASKS
 |    +-- DIRECT NOTES
 |    +-- DIRECT HABITS
 |    |
 |    +-- PROJECTS
 |         |
 |         +-- DIRECT TASKS
 |         +-- DIRECT NOTES
 |         |
 |         +-- SUBPROJECTS
 |              |
 |              +-- TASKS
 |              +-- NOTES
 |
 +-- UNASSIGNED TASKS
 +-- UNASSIGNED NOTES
 +-- STANDALONE HABITS
 |
 +-- CAPTURES
```

## 5.1 Relationship rules

1. A Project belongs to exactly one Area.
2. An Area can contain multiple Projects.
3. A Project can contain direct Tasks and Notes.
4. A Project can contain optional Subprojects.
5. A Subproject belongs to one Project.
6. A Subproject can contain Tasks and Notes.
7. A Task belongs to at most one organizational parent.
8. A Note belongs to at most one organizational parent.
9. A Habit can be standalone or belong to one Area.
10. A Habit cannot belong to a Project or Subproject.
11. A Capture is not a permanent organizational parent.
12. Unassigned is a valid state, not a separate database entity.

Use normalized parent identifiers.

Do not duplicate inherited parent identifiers across records unless the database design explicitly requires denormalization and includes a reliable consistency mechanism.

---

# 6. CAPTURE AND PROMOTION ARCHITECTURE

Capture is the primary intake mechanism of AMBIT.

The intended workflow is:

```text
USER CAPTURES INFORMATION
          |
          v
    CREATE CAPTURE
          |
          v
      INBOX VIEW
          |
          v
  SELECT ENTITY TYPE
          |
          v
   SELECT PLACEMENT
          |
          v
     VALIDATION
          |
          v
   ATOMIC PROMOTION
          |
          v
 CREATE FIRST-CLASS ENTITY
          |
          v
 MARK CAPTURE PROMOTED
```

## 6.1 Capture creation

Dashboard Quick Capture creates a Capture.

The Inbox displays pending Captures.

The default entity type is Task unless the user explicitly chooses otherwise.

## 6.2 Promotion

Promotion converts a Capture into exactly one first-class entity:

- Task.
- Note.
- Habit.

Promotion must be atomic.

The following operations must succeed or fail together:

1. Validate the Capture.
2. Validate the target entity type.
3. Validate the selected parent.
4. Create the first-class entity.
5. Update the Capture status.
6. Store the promoted entity reference.
7. Store processing metadata.

A failure must not leave a partially promoted Capture.

Promotion must be idempotent.

Repeated requests must not create duplicate entities.

A Capture that has been promoted must remain as historical evidence with its promotion reference and processing timestamp, according to the retention policy.

## 6.3 Dismissal

Dismissed Captures must not appear as pending Inbox items.

The intended retention policy is soft dismissal followed by permanent deletion after 30 days.

Do not implement destructive cleanup without verifying the existing retention and recovery mechanism.

## 6.4 Direct entity creation

Direct creation is different from Capture promotion.

When the user creates an entity inside Tasks, Notes, Habits, an Area, Project, or Subproject, it must be created directly as a first-class entity.

Do not create a Capture as an unnecessary intermediate record.

---

# 7. BACKEND ARCHITECTURE

The backend is responsible for enforcing domain rules.

The frontend must never be the only place where a business rule exists.

## 7.1 API responsibilities

Backend endpoints must:

- Authenticate requests.
- Authorize access to user-owned resources.
- Validate request payloads.
- Enforce hierarchy constraints.
- Apply business rules.
- Persist data safely.
- Return consistent responses.
- Return meaningful errors.
- Avoid exposing sensitive implementation details.

## 7.2 API design principles

1. Use consistent HTTP methods.
2. Use predictable response structures.
3. Validate all external input.
4. Scope queries by authenticated user.
5. Distinguish missing resources from unauthorized access.
6. Return meaningful status codes.
7. Avoid leaking database errors.
8. Make destructive operations explicit.
9. Ensure operations with concurrency risks are transaction-safe.
10. Keep frontend-specific presentation logic out of backend domain services.

## 7.3 Error handling

Errors must be actionable.

A frontend should be able to distinguish:

- Validation failure.
- Authentication failure.
- Authorization failure.
- Missing resource.
- Conflict.
- Dependency violation.
- Server failure.

For example, deleting a non-empty Area should return a meaningful conflict response.

The frontend must display an understandable explanation rather than silently swallowing the error.

Never use a generic success state when an operation failed.

## 7.4 Authorization

Every resource query must be scoped to the authenticated user.

Never trust a user ID supplied by the frontend as proof of ownership.

The backend must derive the authenticated identity from the validated session.

A resource ID must never allow access across user boundaries.

---

# 8. FRONTEND ARCHITECTURE

The frontend presents AMBIT's organizational and intelligence layers.

It must remain consistent with the underlying domain model.

## 8.1 Frontend responsibilities

- Navigation.
- Dashboard.
- Inbox.
- Tasks.
- Notes.
- Habits.
- Calendar.
- Analytics.
- Areas and Projects.
- Entity workspaces.
- Creation and editing interfaces.
- Client-side state.
- User feedback.
- Loading and empty states.

## 8.2 State management

Frontend state must not become an alternative source of truth.

After a successful mutation:

- Update or invalidate the relevant cache.
- Refresh affected views.
- Preserve unrelated state.
- Avoid stale parent-child relationships.
- Prevent duplicate entries.

Mutations affecting multiple views must invalidate all affected queries.

For example, creating a Task inside a Project may affect:

- Global Tasks.
- Project workspace.
- Area-level aggregate information.
- Dashboard, if its date or status makes it relevant.
- Analytics, if the metric depends on the changed Task.

## 8.3 Normalization

API response normalization must preserve relationships.

If an API returns a parent relationship as an object, the frontend must correctly extract its identifier.

If an API returns a parent relationship as a string, the frontend must not incorrectly treat that string as an object.

Prefer consistent API contracts over increasingly complicated frontend compatibility logic.

Do not silently discard IDs or parent references during normalization.

## 8.4 Shared views

An entity may appear in several views without being duplicated.

Examples:

- A Project Task appears in global Tasks and the Project workspace.
- An Area Habit appears in global Habits and the Area workspace.
- A Subproject Note appears in global Notes and its Subproject workspace.

These views must reference the same underlying entity.

---

# 9. HIERARCHY QUERY SEMANTICS

Queries must distinguish between direct children and descendants.

This distinction is critical.

## 9.1 Direct query

Returns only entities directly assigned to a parent.

Examples:

- Tasks directly assigned to a Project.
- Notes directly assigned to an Area.
- Habits directly assigned to an Area.

## 9.2 Recursive query

Returns entities belonging to a parent and its descendants.

Examples:

- All Tasks inside a Project, including its Subprojects.
- All Notes inside an Area, including its Projects and Subprojects.

## 9.3 Workspace rules

Area workspace:

- Direct Area Tasks.
- Direct Area Notes.
- Direct Area Habits.
- Project cards.

Project workspace:

- Direct Project Tasks.
- Direct Project Notes.
- Subproject cards.

Subproject workspace:

- Subproject Tasks.
- Subproject Notes.

Global views:

- All relevant entities belonging to the authenticated user.
- Filters for organization and status.
- No duplicate records.

The frontend must not combine recursive results with separately loaded child results in a way that duplicates descendants.

---

# 10. DASHBOARD, CALENDAR, AND ANALYTICS

## 10.1 Dashboard

The Dashboard is an operational overview.

The intended Today/Focus view includes:

- Tasks due today.
- Overdue Tasks.
- In-progress Tasks.

Results must be deduplicated.

Completed and Cancelled Tasks must be excluded.

Upcoming represents a rolling seven-day window beginning tomorrow and ending seven days later.

## 10.2 Calendar

Calendar must distinguish:

- Due date.
- Scheduled date.

The intended calendar week begins Monday and ends Sunday.

Supported views include:

- Month.
- Week.

Do not introduce drag-and-drop scheduling without explicit product approval and a complete data-consistency design.

## 10.3 Analytics

Analytics is a core product capability, not a disposable dashboard.

Preserve existing analytics functionality unless a deliberate product decision authorizes a redesign.

Before changing Analytics:

1. Inspect the current implementation.
2. Inspect Git history for earlier versions.
3. Identify existing metrics and visualizations.
4. Identify the data sources behind each metric.
5. Compare current behaviour with the product vision.
6. Document missing or degraded functionality.
7. Propose changes before removing existing capabilities.

Future analytics may include:

- Task completion trends.
- Overdue trends.
- Project progress.
- Habit consistency.
- Area attention distribution.
- Time and workload patterns.
- Evidence-backed AI insights.

Do not present an AI-generated interpretation as a measured metric.

---

# 11. HABIT SCHEDULING ARCHITECTURE

Habit recurrence requires special care.

Daily and Weekly must represent actual schedules.

A weekly Habit must be able to support selected weekdays.

Example:

```text
Habit: Gym

Monday: Chest + Triceps
Wednesday: Back + Biceps
Friday: Legs + Shoulders
```

This is not equivalent to completing a Habit once per week.

The system must distinguish:

- Recurrence frequency.
- Selected weekdays.
- Expected completion dates.
- Actual completion records.
- Streak calculations.

The schedule determines when a Habit is expected.

HabitLogs determine when it was completed.

Do not rewrite historical HabitLogs when a schedule changes.

Before implementing or modifying Habit recurrence, inspect the current database schema, APIs, UI, and streak calculations.

If selected weekdays are not supported by the current schema, document the required migration and obtain explicit approval before changing production data.

---

# 12. DATABASE ARCHITECTURE

Neon PostgreSQL is the persistent database.

Prisma is the ORM and schema management layer.

## 12.1 Database principles

- Maintain normalized relationships.
- Enforce ownership.
- Use foreign keys appropriately.
- Add uniqueness constraints where required.
- Use transactions for multi-step operations.
- Avoid unnecessary cascading deletes.
- Preserve historical records where the product requires them.
- Use indexes for common query patterns.
- Avoid storing derived values unless there is a clear consistency strategy.

## 12.2 Migrations

Migrations are production-sensitive operations.

Before proposing a migration:

1. Inspect the current Prisma schema.
2. Inspect migration history.
3. Inspect the actual database state.
4. Identify existing records affected.
5. Determine whether the migration is backward-compatible.
6. Define rollback or recovery considerations.
7. Test against a non-production database.
8. Obtain explicit authorization before production execution.

Never:

- Reset the production database.
- Drop production tables casually.
- Delete user records to make tests pass.
- Rewrite migration history.
- Assume a migration is safe because it works locally.
- Run schema push against production as a shortcut.

## 12.3 Existing production data

AMBIT has previously been deployed with real user records.

The existing production database must be treated as valuable user data.

Any future engineering work must preserve:

- Users.
- Authentication accounts.
- Settings.
- Areas.
- Projects.
- Subprojects.
- Tasks.
- Notes.
- Habits.
- HabitLogs.
- Captures.

The actual current production counts must be checked when needed. Historical counts are not a substitute for a live database inspection.

---

# 13. AUTHENTICATION AND SECURITY

Auth.js v5 is the known authentication framework.

The system must:

- Protect authenticated routes.
- Validate sessions server-side.
- Scope all personal data by user.
- Protect account credentials and secrets.
- Avoid exposing API keys in frontend bundles.
- Prevent unauthorized cross-user access.
- Validate all incoming data.
- Apply rate limits to sensitive or expensive operations where appropriate.

Google OAuth is a known authentication integration.

Do not claim that OAuth is fully operational merely because its redirect or initiation endpoint responds. Test the complete authentication lifecycle when validating authentication.

Never commit:

- `.env` files.
- API keys.
- OAuth secrets.
- Database credentials.
- Session secrets.
- Private tokens.

---

# 14. AI INTELLIGENCE ARCHITECTURE

AI must be integrated as a controlled service layer.

It must not be allowed to bypass the core application architecture.

## 14.1 AI service responsibilities

The AI layer may eventually provide:

- Natural-language understanding.
- Intelligent Capture.
- Entity classification.
- Context retrieval.
- Semantic search.
- Planning.
- Habit analysis.
- Project assistance.
- Analytics interpretation.
- Proactive recommendations.

## 14.2 AI service boundary

```text
USER REQUEST
     |
     v
FRONTEND
     |
     v
AUTHENTICATED BACKEND
     |
     v
AI ORCHESTRATION SERVICE
     |
     +---- CONTEXT RETRIEVAL
     |
     +---- PERMISSION CHECKS
     |
     +---- MODEL PROVIDER
     |
     +---- OUTPUT VALIDATION
     |
     v
STRUCTURED RESPONSE
     |
     v
USER CONFIRMATION, IF REQUIRED
     |
     v
AUTHORIZED APPLICATION ACTION
```

## 14.3 AI must not directly mutate the database

AI-generated suggestions are not automatically authorized operations.

For operations that create, update, delete, move, archive, or complete entities:

1. Interpret the user's request.
2. Retrieve relevant context.
3. Generate a structured proposal.
4. Validate the proposal.
5. Check user permissions.
6. Request confirmation when the action is consequential or ambiguous.
7. Execute through existing backend business logic.
8. Report the actual result.

Do not let an AI model construct arbitrary SQL or bypass business rules.

## 14.4 Context retrieval

AI responses should be grounded in the user's actual AMBIT data.

Context may include:

- Tasks.
- Notes.
- Habits.
- Areas.
- Projects.
- Calendar information.
- Completion history.
- Decisions.
- Previous interactions, where explicitly supported.

Only retrieve the minimum relevant context.

Apply user ownership and authorization before retrieval.

Do not expose one user's information to another user or to an unrelated model context.

## 14.5 Provider independence

Avoid coupling product logic to one model provider.

DeepSeek, accessed through OpenCode Go, is the known current AI provider.

Future providers may include other hosted models or self-hosted models.

Model-provider differences should be isolated behind an internal service interface where practical.

Provider changes must not require rewriting the core Task, Note, Habit, or hierarchy logic.

## 14.6 Graceful degradation

Core productivity features must work without AI availability.

If the model provider fails:

- Tasks must still work.
- Notes must still work.
- Habits must still work.
- Capture must still work.
- Calendar must still work.
- Existing data must remain accessible.

AI is an intelligence layer, not a dependency for basic data access.

---

# 15. FUTURE INTELLIGENCE COMPONENTS

The architecture should leave room for the following future components.

These are product directions, not claims of current implementation.

| Component | Responsibility |
|---|---|
| AMBIT Brain | Central context-aware assistant |
| Intelligent Capture | Understand and classify incoming information |
| Context Engine | Connect related entities and information |
| Memory / Retrieval | Search and recall personal knowledge |
| Planner | Build and reconcile plans |
| Habit Intelligence | Analyze consistency and schedule patterns |
| Project Intelligence | Understand project state and blockers |
| Analytics Intelligence | Explain patterns and trends |
| Intelligent Inbox | Identify duplicates and organizational suggestions |
| Proactive Agent | Surface relevant recommendations |
| What-if Engine | Simulate possible changes |
| Decision Journal | Preserve reasoning and outcomes |
| Life Timeline | Connect events, decisions, and progress |

Do not implement these as disconnected chatbots.

They should progressively use a shared context and permission architecture.

---

# 16. PERFORMANCE AND RELIABILITY

The application must remain responsive as user data grows.

Engineering considerations include:

- Pagination for large collections.
- Efficient database queries.
- Appropriate indexing.
- Avoiding unnecessary recursive queries.
- Debounced autosave.
- Controlled cache invalidation.
- Loading states.
- Error states.
- Optimistic updates only where safe.
- Retry handling for transient failures.
- Protection against duplicate submissions.
- Transaction safety.
- Concurrency handling.

Performance optimizations must not compromise data integrity.

Measure before introducing complex caching or denormalization.

---

# 17. TESTING ARCHITECTURE

Testing must cover more than whether a page renders.

## 17.1 Unit tests

Test:

- Validation.
- Business rules.
- Date calculations.
- Habit recurrence.
- Streak calculations.
- Progress calculations.
- Data normalization.
- Query filtering.

## 17.2 Integration tests

Test:

- API contracts.
- Authentication.
- Authorization.
- Database persistence.
- Transactions.
- Entity relationships.
- Error handling.

## 17.3 Workflow tests

Test complete user journeys.

Examples:

- Dashboard Capture → Inbox → Task promotion.
- Capture → Note promotion.
- Capture → Habit promotion.
- Direct Task creation.
- Direct Note creation.
- Direct Habit creation.
- Area → Project → Task.
- Project → direct Task without Subproject.
- Project → Subproject → Task.
- Project and Area workspace isolation.
- Task reassignment.
- Area deletion dependency handling.
- Subproject deletion and child preservation.
- Habit completion and history.
- Selected weekday recurrence.
- Calendar due-date and scheduled-date distinction.

## 17.4 Regression tests

Every bug fix must include a test that would have caught the original failure.

Do not delete or weaken existing tests simply to make a new implementation pass.

## 17.5 Production verification

Production testing must avoid destructive actions on real user records.

Use isolated test accounts or disposable test records with explicit cleanup.

Do not use production users as test fixtures.

---

# 18. DEPLOYMENT ARCHITECTURE

The application is self-hosted and published on its own domain through a Cloudflare Tunnel.

The current repository configuration must be inspected before assuming deployment behaviour.

A deployment must include:

- Verified commit.
- Successful frontend build.
- Successful backend build.
- Type checks.
- Relevant regression tests.
- Environment-variable verification.
- Database compatibility verification.
- Production smoke tests.
- Post-deployment health checks.

Never assume that a successful Git push means the intended code is live in production.

Never assume that a successful production build means the application works correctly.

A deployment must be verified against the exact intended commit.

---

# 19. ARCHITECTURAL CHANGE MANAGEMENT

Any significant architecture change must include:

1. Existing behaviour.
2. Problem being solved.
3. Proposed change.
4. Affected modules.
5. Database implications.
6. API implications.
7. Frontend implications.
8. Backward compatibility.
9. Migration requirements.
10. Testing strategy.
11. Rollback considerations.

Avoid introducing abstractions without a demonstrated need.

Avoid rewriting stable modules merely to make the code look cleaner.

Prefer targeted changes that preserve working contracts.

---

# 20. TECHNICAL DEFINITION OF DONE

A feature is not complete merely because its primary UI appears to work.

A feature is complete only when:

- Its data model is correct.
- Its backend logic is correct.
- Its API contract is consistent.
- Its frontend behaviour is correct.
- Its authorization is correct.
- Its error states are understandable.
- Its loading and empty states are handled.
- Its related views remain synchronized.
- Its tests pass.
- Its existing functionality is not regressed.
- Its documentation is updated.

For production-sensitive changes, deployment and production verification must be separately authorized and completed.

---

# 21. NON-NEGOTIABLE ENGINEERING RULES

1. PostgreSQL is the persistent source of truth.
2. Prisma is the known ORM layer.
3. The backend enforces business rules.
4. The frontend cannot be trusted to enforce authorization.
5. Every personal resource must be user-scoped.
6. A domain entity must not be duplicated across views.
7. Capture is temporary intake, not a replacement for core entities.
8. Direct creation must create first-class entities.
9. Parent-child relationships must remain normalized.
10. Direct and recursive queries must remain distinguishable.
11. Project Tasks and Notes must work without Subprojects.
12. Habits cannot belong to Projects or Subprojects.
13. Habit history must be preserved.
14. Due dates and scheduled dates must remain distinct.
15. AI must not bypass backend business logic.
16. AI must not mutate user data without authorization.
17. Core productivity functionality must work without AI.
18. Production data must be protected.
19. Migrations require explicit review and authorization.
20. Every meaningful fix requires regression coverage.

---

# 22. FINAL ARCHITECTURAL OBJECTIVE

AMBIT must evolve without losing the simplicity and reliability of its core.

The architecture should make it possible to build sophisticated intelligence on top of trustworthy personal data.

The long-term objective is a system in which the user can capture information naturally, organize it with minimal effort, execute commitments, understand patterns, retrieve personal knowledge, and make better decisions.

The core application must remain reliable even as the intelligence layer becomes increasingly capable.

**The foundation must be boringly dependable. The intelligence built on top of it can be ambitious.**
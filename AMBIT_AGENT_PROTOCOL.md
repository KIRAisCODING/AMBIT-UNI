# AMBIT — MULTI-AGENT ENGINEERING & COLLABORATION PROTOCOL

**Document Type:** AI Agent Operating Protocol  
**Product:** AMBIT  
**Status:** Mandatory Engineering Protocol  
**Audience:** Claude, Codex, DeepSeek, Antigravity, Human Developers, and Future AI Agents

---

# 1. PURPOSE

AMBIT is being developed with the assistance of multiple AI systems.

These systems may include:

- Claude.
- OpenAI Codex.
- DeepSeek.
- Google Antigravity.
- Other AI coding and research agents.

Each agent has different strengths, limitations, context windows, tools, and approaches to software engineering.

Using multiple agents does not automatically create a better engineering team.

Without coordination, multiple agents can introduce conflicting architectures, duplicate implementations, incompatible API contracts, inconsistent naming, overwritten files, and untested integrations.

This document establishes the rules that every agent must follow when working on AMBIT.

The objective is to create a coordinated engineering workflow in which agents can work independently where appropriate while maintaining one coherent product and codebase.

---

# 2. SOURCE OF TRUTH

Every agent must understand which documents and sources define AMBIT.

The following hierarchy determines authority.

## 2.1 Product authority

`AMBIT_MASTER_CONTEXT.md`

Defines:

- Product vision.
- Product philosophy.
- Intended user experience.
- Core entities.
- Product capabilities.
- AI vision.
- Product priorities.
- Anti-goals.

This document determines what AMBIT is supposed to become.

## 2.2 Technical authority

`AMBIT_SYSTEM_ARCHITECTURE.md`

Defines:

- Technical architecture.
- Data relationships.
- System boundaries.
- API principles.
- Database rules.
- Security.
- AI service boundaries.
- Testing.
- Deployment expectations.

This document determines how the system should be engineered.

## 2.3 Agent authority

`AMBIT_AGENT_PROTOCOL.md`

Defines:

- Agent responsibilities.
- Collaboration rules.
- Implementation workflow.
- Ownership.
- Review.
- Testing.
- Integration.
- Safety boundaries.

This document determines how agents must work.

## 2.4 Repository authority

The actual repository is the source of truth for current implementation.

An agent must inspect the code before claiming that something exists or does not exist.

Documentation expresses intended behaviour. Source code, configuration, tests, migrations, and verified runtime behaviour establish implementation status.

If documentation and code disagree:

1. Identify the disagreement.
2. Determine whether the implementation is outdated, incorrect, or intentionally different.
3. Check relevant tests and Git history.
4. Report the discrepancy.
5. Propose a resolution.
6. Do not silently rewrite either the documentation or implementation.

## 2.5 User authority

Explicit decisions made by the product owner override an agent's assumptions.

An agent must not reinterpret an explicit product decision because it prefers a different implementation.

---

# 3. CORE AGENT PRINCIPLES

Every agent must follow these principles.

### 3.1 Inspect before implementing

Never assume the repository matches a previous conversation, an old report, or a documentation file.

Inspect the current branch, working tree, relevant files, dependencies, and tests before making changes.

### 3.2 Understand before changing

Understand the existing workflow before modifying it.

Trace the complete path:

- User interaction.
- Frontend component.
- State management.
- API request.
- Backend validation.
- Business logic.
- Database operation.
- API response.
- Frontend normalization.
- Cache invalidation.
- Updated UI.

A bug may originate in a different layer from where it appears.

### 3.3 Preserve working functionality

Do not rewrite stable modules unnecessarily.

Do not replace an existing implementation just because another approach appears cleaner.

### 3.4 No invented implementation status

Never claim:

- A feature is implemented without inspecting it.
- A test passed without executing it.
- A deployment succeeded without verifying it.
- A migration was applied without checking it.
- A bug was fixed without reproducing or testing the relevant behaviour.

### 3.5 No silent scope expansion

Implement the requested scope.

Do not introduce unrelated redesigns, dependency upgrades, database changes, or speculative features.

### 3.6 Evidence over confidence

A convincing explanation is not evidence.

Provide commands, test results, relevant file references, diffs, and verification outcomes.

---

# 4. AGENT RESPONSIBILITIES

Agents may be assigned different roles.

These are suggested responsibilities, not claims that a particular model is always superior at a given task.

The project owner may change assignments at any time.

## 4.1 Claude — Product and Architecture Reasoning

Suggested responsibilities:

- Product requirement analysis.
- Complex feature architecture.
- System design review.
- Data model review.
- API contract review.
- UX workflow reasoning.
- Technical trade-off analysis.
- High-level code review.
- Identifying architectural risks.

Expected output:

- Clear problem definition.
- Proposed architecture.
- Affected components.
- Data and API contracts.
- Risks and alternatives.
- Acceptance criteria.

Claude should not independently redesign major product behaviour without checking the product constitution and obtaining approval.

## 4.2 Codex — Implementation and Engineering

Suggested responsibilities:

- Feature implementation.
- Refactoring.
- API development.
- Database integration.
- Frontend development.
- Bug fixing.
- Automated tests.
- Build and type-check validation.
- Integration of reviewed changes.

Expected output:

- Working implementation.
- Relevant tests.
- Build results.
- Type-check results.
- Files changed.
- Known limitations.

Codex must not silently expand the scope or perform production-sensitive operations.

## 4.3 DeepSeek — Independent Technical Review

Suggested responsibilities:

- Independent investigation.
- Alternative implementation analysis.
- Debugging hypotheses.
- Regression analysis.
- Code review.
- Performance considerations.
- Security review.
- Finding edge cases.
- Challenging assumptions.

Expected output:

- Findings supported by source references.
- Reproduction steps where possible.
- Severity classification.
- Recommended corrections.
- Potential regressions.

DeepSeek should not rewrite the implementation merely to produce a different implementation.

## 4.4 Antigravity — Repository-Level Execution and Verification

Suggested responsibilities:

- Repository inspection.
- Multi-file implementation workflows.
- Running local commands.
- Test execution.
- Build verification.
- Browser and viewport checks.
- Git status and diff inspection.
- Integration verification.
- Documentation updates.

Expected output:

- Exact files changed.
- Commands executed.
- Exit codes.
- Test results.
- Build results.
- Git status.
- Remaining issues.

Antigravity must not claim to have validated production behaviour through local tests alone.

## 4.5 Human product owner

The product owner has final authority over:

- Product direction.
- Feature scope.
- User experience.
- Data model changes.
- Major architecture changes.
- Production deployment.
- Production migrations.
- Destructive operations.
- External integrations.
- Release approval.

Agents are technical collaborators, not autonomous product owners.

---

# 5. TASK OWNERSHIP

Every substantial task must have one primary implementation owner.

Other agents may review, investigate, or provide recommendations.

They must not independently implement the same feature in parallel unless explicitly instructed.

## 5.1 Ownership model

| Role | Responsibility |
|---|---|
| Product owner | Scope and final approval |
| Primary agent | Implementation ownership |
| Review agent | Independent technical review |
| Integration agent | Integration and regression verification |

One task must have one implementation owner.

Multiple reviewers are acceptable.

Multiple uncoordinated implementation owners are not.

## 5.2 File ownership

Before parallel work begins, define:

- Files owned by each agent.
- Files that are shared.
- API contracts.
- Database assumptions.
- Expected outputs.
- Dependencies between workstreams.

Two agents must not modify the same files concurrently without an explicit coordination strategy.

If a shared file must be changed, designate one owner responsible for the final integrated version.

## 5.3 Parallel work

Parallel implementation is allowed when workstreams have clear boundaries.

Good examples:

- One agent implements backend API changes.
- Another implements an isolated frontend component against an agreed API contract.
- A third independently reviews the database and authorization implications.

Bad examples:

- Two agents independently redesign the same Task architecture.
- Three agents modify the same global state management.
- Multiple agents independently edit the Prisma schema.
- One agent changes an API contract while another builds against the previous contract.

Parallelism without boundaries creates integration debt.

---

# 6. MANDATORY TASK WORKFLOW

Every substantial task must follow this sequence.

## PHASE 1 — REQUIREMENT UNDERSTANDING

The primary agent must identify:

1. What problem is being solved?
2. What is the expected user behaviour?
3. Which product requirements apply?
4. Which existing features are affected?
5. What is explicitly out of scope?
6. What does successful completion look like?

Do not begin implementation while the expected behaviour remains materially ambiguous.

## PHASE 2 — REPOSITORY INSPECTION

Inspect:

- Current Git branch.
- Working tree status.
- Relevant components.
- API routes.
- Backend services.
- Prisma schema.
- Migrations, if relevant.
- Hooks and state management.
- Existing tests.
- Related documentation.
- Relevant Git history when needed.

Trace the actual implementation before proposing changes.

## PHASE 3 — IMPLEMENTATION PLAN

Prepare a concise plan containing:

- Root cause or implementation gap.
- Proposed solution.
- Files expected to change.
- Data model impact.
- API contract impact.
- Frontend impact.
- Test plan.
- Risk level.

For low-risk, clearly scoped tasks, the agent may proceed directly after inspection.

For architecture changes, schema changes, or ambiguous product behaviour, obtain approval before implementation.

## PHASE 4 — IMPLEMENTATION

Implement the smallest complete solution.

Rules:

- Follow established project conventions.
- Reuse existing services and components where appropriate.
- Avoid duplicate business logic.
- Maintain API compatibility where possible.
- Keep types consistent.
- Preserve existing user data.
- Add tests for new behaviour.
- Do not weaken unrelated tests.
- Do not introduce unnecessary dependencies.

## PHASE 5 — SELF-VERIFICATION

The primary agent must run relevant checks.

Examples:

```bash
# Frontend type checking
cd frontend
npx tsc --noEmit

# Backend type checking
cd backend
npx tsc --noEmit

# Backend production build
cd backend
npm run build

# Frontend production build
npm run build:frontend
```

These commands are examples based on the known project setup. Inspect current package scripts before execution.

Run the relevant test suites, not just the build.

## PHASE 6 — INDEPENDENT REVIEW

For significant changes, a second agent should review the implementation.

The reviewer should independently inspect:

- Correctness.
- Product alignment.
- Data integrity.
- Security.
- API contracts.
- Error handling.
- Edge cases.
- Regression risks.
- Test quality.

The reviewer must not simply accept the implementation report.

Review the actual diff and relevant source files.

## PHASE 7 — INTEGRATION

The integration owner must verify:

- Changes are compatible.
- No duplicate implementations exist.
- API contracts match.
- Types align.
- Shared components remain consistent.
- Tests pass together.
- No unrelated files were changed.
- No unexpected schema or configuration changes exist.

## PHASE 8 — COMPLETION REPORT

The primary agent must produce a structured report using the completion format defined below.

Do not call a task complete if critical checks were skipped.

---

# 7. CONTRACT-FIRST DEVELOPMENT

Agents must agree on interfaces before implementing dependent modules in parallel.

This is especially important for:

- API endpoints.
- Database models.
- Frontend hooks.
- AI service interfaces.
- Shared state.
- Entity relationships.

A contract should define:

1. Endpoint or function name.
2. Input structure.
3. Output structure.
4. Validation rules.
5. Authorization requirements.
6. Error responses.
7. Ownership semantics.
8. Expected side effects.
9. Relevant test cases.

Example:

```ts
type CreateTaskInput = {
  title: string;
  description?: string;
  priority?: "NONE" | "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  dueDate?: string | null;
  scheduledDate?: string | null;
  areaId?: string | null;
  projectId?: string | null;
  subProjectId?: string | null;
};
```

This is illustrative only.

Agents must inspect the current project types and API conventions before adopting or modifying a contract.

Never allow frontend and backend agents to invent separate versions of the same interface.

---

# 8. DATABASE AND MIGRATION SAFETY

Database changes are high-risk.

Any agent proposing a schema change must provide:

- Current schema.
- Proposed schema.
- Reason for the change.
- Existing data impact.
- Migration plan.
- Backward compatibility.
- Test strategy.
- Rollback or recovery considerations.

## 8.1 Production restrictions

Without explicit authorization, agents must not:

- Reset production databases.
- Drop production tables.
- Delete production records.
- Run destructive SQL.
- Run production migrations.
- Run `prisma db push` against production.
- Rewrite migration history.
- Change production connection strings.
- Replace production environment variables.
- Run destructive cleanup jobs.

## 8.2 Testing database

Use a separate development or test database for schema and integration testing.

Never use real user records as disposable test data.

## 8.3 Existing data preservation

Existing authentication records, user settings, and productivity data must be preserved.

A migration that appears technically successful but destroys or disconnects existing user data is a failed migration.

---

# 9. PRODUCTION AND DEPLOYMENT AUTHORIZATION

Production deployment is a separate activity from implementation.

A successful build does not authorize deployment.

A Git push does not authorize deployment.

An agent must not independently:

- Deploy to production.
- Trigger a production release.
- Run production migrations.
- Modify production environment variables.
- Change the production domain.
- Execute production data cleanup.

The product owner must explicitly authorize production-sensitive operations.

Before deployment, provide:

1. Target commit.
2. Git status.
3. Build results.
4. Test results.
5. Database compatibility assessment.
6. Environment-variable requirements.
7. Deployment plan.
8. Smoke-test plan.

After authorization and deployment, verify the exact deployed commit and production behaviour.

Never claim a deployment is successful based only on a local build or Git push.

---

# 10. AI FEATURE SAFETY

AI capabilities must follow the architecture defined in `AMBIT_SYSTEM_ARCHITECTURE.md`.

Agents implementing AI functionality must ensure:

- AI runs through controlled backend services.
- Provider secrets remain server-side.
- Retrieved context is user-scoped.
- Model output is validated.
- Structured operations follow application business rules.
- Consequential mutations require appropriate confirmation.
- Failed AI requests do not corrupt existing data.
- Core productivity functionality works without AI.
- AI provider failure is handled gracefully.

Never allow model-generated SQL or arbitrary model instructions to bypass application authorization.

Never treat model confidence as proof that a proposed action is correct.

---

# 11. TESTING AND VERIFICATION STANDARDS

Tests must verify actual behaviour.

A test that only checks whether a component exists is not sufficient for a workflow requirement.

## 11.1 Required test categories

- Unit tests.
- API tests.
- Integration tests.
- Authorization tests.
- Workflow tests.
- Regression tests.
- Build and type checks.
- Responsive interface checks.
- Production smoke tests when explicitly authorized.

## 11.2 Regression testing

Every bug fix must include a test reproducing the original issue.

Examples:

- A Project can display direct Tasks without Subprojects.
- An Area workspace does not duplicate descendant Tasks.
- A Task created from the sidebar appears in the correct view.
- A failed Area deletion displays a meaningful error.
- Project creation does not collapse an already-expanded Area.
- Touchscreen users can access hierarchy actions.
- A Habit assigned to an Area appears in the correct workspace.
- A Habit cannot be assigned to a Project.
- A Capture cannot be promoted twice.

## 11.3 Honest test reporting

Reports must distinguish:

- Test executed and passed.
- Test executed and failed.
- Test not executed.
- Test blocked.
- Behaviour inferred from code but not runtime-verified.

Never combine these categories into a vague statement such as "everything works."

---

# 12. GIT AND CHANGE MANAGEMENT

Git is the shared record of implementation.

Every agent must inspect Git state before editing.

## 12.1 Before implementation

Check:

```bash
git status
git branch --show-current
git log -5 --oneline
```

Do not overwrite uncommitted user work.

Do not assume the working tree is clean.

## 12.2 During implementation

Keep changes scoped.

Avoid unrelated formatting or generated-file changes.

Do not modify lockfiles unless dependency changes require it.

Do not remove files merely because they appear unused without checking references and build behaviour.

## 12.3 Before committing

Inspect:

```bash
git diff --check
git diff --stat
git diff
git status
```

Verify that the diff contains only intended changes.

## 12.4 Commits and pushes

Commit and push only when explicitly requested or authorized for the task.

Use descriptive commit messages.

Never force-push shared branches without explicit approval.

Never rewrite another agent's commits without coordination.

Do not push secrets, local environment files, generated credentials, or temporary test data.

---

# 13. DOCUMENTATION REQUIREMENTS

Documentation must remain synchronized with implementation.

When a meaningful feature changes, update relevant documentation.

Possible documentation includes:

- Product context.
- System architecture.
- API documentation.
- Database documentation.
- Development instructions.
- AI feature specifications.
- Known issues.
- Roadmap.
- Agent protocol.

Documentation must distinguish:

- Implemented.
- Partially implemented.
- Planned.
- Deprecated.
- Requires verification.

Do not document planned functionality as if it were already available.

Do not overwrite a comprehensive document with a shorter summary.

Preserve useful historical decisions where they explain why the system works a particular way.

---

# 14. CONFLICT RESOLUTION

Agents may disagree about product behaviour, architecture, implementation, or priorities.

Disagreements must be resolved through evidence and explicit ownership.

## 14.1 Product conflict

If two interpretations produce different user experiences:

1. Identify the competing interpretations.
2. Explain their consequences.
3. Refer to `AMBIT_MASTER_CONTEXT.md`.
4. Ask the product owner to decide if the requirement remains ambiguous.

Do not independently choose a new product direction.

## 14.2 Technical conflict

If two implementations are proposed:

1. Compare correctness.
2. Compare data integrity.
3. Compare security.
4. Compare maintainability.
5. Compare performance.
6. Compare implementation complexity.
7. Compare compatibility with existing architecture.

Prefer the simplest implementation that satisfies the product requirement without compromising reliability.

## 14.3 Documentation conflict

The repository establishes current implementation.

The product constitution establishes intended behaviour.

The system architecture establishes intended technical constraints.

When they conflict, report the discrepancy rather than silently treating one source as universally correct.

## 14.4 Code conflict

If multiple agents modify the same files:

- Stop further edits.
- Inspect both diffs.
- Identify intended behaviour.
- Preserve unrelated changes.
- Select one integration owner.
- Merge deliberately.
- Run the complete relevant test suite.

Never blindly overwrite one agent's work with another's.

---

# 15. RISK CLASSIFICATION

Every substantial task should be assigned a risk level.

| Level | Description | Examples |
|---|---|---|
| R0 | Documentation or analysis only | Product analysis, documentation |
| R1 | Isolated low-risk change | UI text, isolated component |
| R2 | Normal application change | CRUD workflow, API behaviour |
| R3 | High-impact system change | Shared state, core domain logic, auth |
| R4 | Production-sensitive change | Schema migrations, production data, deployment, destructive operations |

Expected handling:

- R0: Inspect relevant sources and produce evidence-backed output.
- R1: Implement and run focused checks.
- R2: Plan, implement, and run relevant regression tests.
- R3: Require architecture review and broader regression coverage.
- R4: Require explicit product-owner authorization before execution.

An agent may recommend an R4 operation but must not execute it without approval.

---

# 16. FEATURE ACCEPTANCE CRITERIA

A feature must be evaluated across the complete user journey.

For every feature, define:

## Functional correctness

Does it do what the product requires?

## Data correctness

Does it create, update, and retrieve the right records?

## Relationship correctness

Are parent-child relationships preserved?

## Authorization

Can users access only their own data?

## UX correctness

Are loading, empty, error, and success states clear?

## Consistency

Do related views display the same underlying entity?

## Reliability

Are failures and repeated requests handled safely?

## Regression

Does existing functionality still work?

## Maintainability

Can future agents understand and extend the implementation?

A feature that satisfies only its primary happy path is not necessarily complete.

---

# 17. REQUIRED AGENT COMPLETION REPORT

Every substantial implementation task must conclude with this report.

```text
AMBIT IMPLEMENTATION REPORT

1. TASK
- Requested outcome:
- Scope:
- Risk level:

2. REPOSITORY STATE
- Branch:
- Starting commit:
- Ending commit:
- Working tree status:

3. INITIAL FINDINGS
- Existing implementation:
- Root cause or identified gap:
- Relevant files:

4. IMPLEMENTATION
- Files created:
- Files modified:
- Files removed:
- Key changes:

5. ARCHITECTURE IMPACT
- Database:
- API:
- Frontend:
- Authentication:
- AI:
- Deployment:

6. VERIFICATION
- Type checks:
- Frontend build:
- Backend build:
- Unit tests:
- Integration tests:
- Workflow tests:
- Regression tests:
- Responsive checks:

7. RESULTS
- Passed:
- Failed:
- Not executed:
- Blocked:

8. DATA SAFETY
- Database changed:
- Migration created:
- Migration executed:
- Production data touched:
- Recovery considerations:

9. GIT
- Commits:
- Push status:
- Uncommitted changes:

10. REMAINING ISSUES
- Known limitations:
- Risks:
- Recommended next steps:

11. FINAL VERDICT
- PASS
- PASS WITH LIMITATIONS
- BLOCKED
- FAIL

12. EVIDENCE
- Commands:
- Test output:
- Relevant file references:
```

Do not omit failed tests or known limitations.

---

# 18. MULTI-AGENT WORKFLOW PATTERNS

## 18.1 Sequential workflow

Use when a task changes core architecture or shared files.

```text
PRODUCT OWNER
     |
     v
CLAUDE: REQUIREMENT + ARCHITECTURE
     |
     v
CODEX: IMPLEMENTATION
     |
     v
DEEPSEEK: INDEPENDENT REVIEW
     |
     v
ANTIGRAVITY: REPOSITORY VERIFICATION
     |
     v
PRODUCT OWNER: ACCEPTANCE
```

## 18.2 Parallel workflow

Use when workstreams are genuinely independent.

```text
                 PRODUCT OWNER
                       |
                SHARED CONTRACT
                       |
          +------------+------------+
          |            |            |
          v            v            v
       AGENT A       AGENT B      AGENT C
       BACKEND       FRONTEND     REVIEW
          |            |            |
          +------------+------------+
                       |
                       v
               INTEGRATION OWNER
                       |
                       v
                 REGRESSION TESTS
                       |
                       v
                PRODUCT OWNER
```

Parallel work requires:

- Agreed contracts.
- Clear file ownership.
- Shared assumptions.
- Independent test plans.
- A designated integration owner.

If these conditions cannot be established, use the sequential workflow.

## 18.3 Recommended allocation

| Work type | Primary owner | Supporting role |
|---|---|---|
| Product requirements | Product owner / Claude | DeepSeek review |
| Architecture design | Claude | DeepSeek review |
| Backend implementation | Codex | Antigravity verification |
| Frontend implementation | Codex or Antigravity | Claude review |
| Independent code review | DeepSeek | Claude |
| Repository-level execution | Antigravity | Codex |
| Final product acceptance | Product owner | All agents provide evidence |

These assignments are flexible. Choose the agent based on the actual task, tool access, and demonstrated results.

---

# 19. PROHIBITED AGENT BEHAVIOUR

No agent may:

1. Invent product requirements.
2. Replace the architecture without justification.
3. Ignore existing implementation.
4. Claim unverified features are complete.
5. Claim tests passed without running them.
6. Modify production data without authorization.
7. Run destructive migrations without authorization.
8. Deploy without authorization.
9. Expose secrets.
10. Bypass backend authorization.
11. Introduce duplicate domain logic.
12. Silently change API contracts.
13. Overwrite another agent's uncommitted work.
14. Remove tests to hide regressions.
15. Hide failed checks.
16. Introduce unrelated dependencies.
17. Rewrite stable modules without a clear need.
18. Treat AI-generated output as automatically trustworthy.
19. Convert planned features into claimed implementation.
20. Expand task scope without approval.

---

# 20. PROJECT EXECUTION STRATEGY

AMBIT should be developed through controlled, integrated milestones.

Do not attempt to build every planned AI capability simultaneously.

The recommended sequence is:

## Phase 0 — Foundation Integrity

- Verify product and architecture documentation.
- Verify repository state.
- Verify authentication and authorization.
- Verify data model.
- Verify core CRUD.
- Verify Capture and promotion.
- Verify hierarchy.
- Verify selected weekday Habit scheduling.
- Preserve Analytics.
- Establish automated regression coverage.

## Phase 1 — Core Product Completion

- Refine Tasks.
- Refine Notes.
- Refine Habits.
- Refine Areas and Projects.
- Refine Dashboard.
- Refine Calendar.
- Refine Analytics.
- Improve responsive behaviour.
- Improve accessibility.
- Improve performance.

## Phase 2 — AMBIT Brain Foundation

- Central AI service interface.
- Context retrieval.
- Structured model responses.
- User-scoped memory retrieval.
- AI permission and confirmation layer.
- Intelligent Capture.

## Phase 3 — Contextual Intelligence

- Semantic search.
- Related entity discovery.
- Personal knowledge recall.
- Project Intelligence.
- Intelligent Inbox.
- Contextual recommendations.

## Phase 4 — Planning Intelligence

- Weekly planning.
- Workload analysis.
- Schedule suggestions.
- Missed-plan reconciliation.
- Adaptive Habit Intelligence.
- What-if planning.

## Phase 5 — Proactive Intelligence

- Proactive recommendations.
- Decision Journal.
- Life Timeline.
- Advanced analytics.
- Long-term personal intelligence.

Each phase must have acceptance criteria and regression coverage.

The existence of an AI feature must not be treated as evidence that the underlying product is mature.

---

# 21. MASTER INSTRUCTION FOR ALL AI AGENTS

Before performing any substantial work on AMBIT, read:

1. `AMBIT_MASTER_CONTEXT.md`
2. `AMBIT_SYSTEM_ARCHITECTURE.md`
3. `AMBIT_AGENT_PROTOCOL.md`

Then inspect the current repository.

Understand the product before changing the code.

Understand the implementation before proposing an architecture.

Understand the architecture before introducing abstractions.

Understand the data model before modifying relationships.

Understand the risks before executing commands.

Do not confuse a working prototype with a production-ready system.

Do not confuse a passing build with a verified feature.

Do not confuse multiple AI agents with an engineering team unless they share contracts, ownership, and evidence.

The goal is not to produce the maximum amount of code in the shortest amount of time.

The goal is to build the correct system, preserve its integrity, and make every new capability strengthen the whole product.

---

# 22. FINAL OPERATING PRINCIPLE

**One product vision. One technical architecture. One source of truth. Multiple specialized agents. One integrated codebase.**

Every agent is responsible for improving AMBIT as a complete system, not merely completing its assigned prompt.

The quality of the final product matters more than the apparent productivity of any individual agent.
# AMBIT — Master Project Context Document

# AMBIT — THE MASTER PRODUCT VISION & SYSTEM CONSTITUTION

**Status:** APPROVED

**Document purpose:** Establish the definitive product philosophy, identity, functional vision, system behaviour, architectural principles, and long-term direction of AMBIT.

**Audience:** Product developers, software architects, designers, contributors, and AI engineering agents, including Claude, OpenAI Codex, DeepSeek, and future development systems.

**Document authority:** This document defines the intended product. The actual repository, database schema, implementation reports, and verified deployment state define what currently exists. When these disagree, document the discrepancy and resolve it deliberately. Never pretend an intended feature is already implemented.

---

# 1. WHAT IS AMBIT?

## 1.1 The Definition

AMBIT is an intelligent personal operating system designed to help individuals capture, organize, understand, plan, and manage their personal and professional lives through one connected environment.

It combines the capabilities of:

- A personal task management system.
- A structured note-taking and knowledge management environment.
- A recurring habit and routine management system.
- A project and responsibility management system.
- A personal planning and scheduling environment.
- A productivity analytics and reflection system.
- An AI-powered contextual assistant.
- An evolving personal memory and intelligence system.

However, AMBIT is not intended to be a collection of unrelated productivity tools placed inside one interface.

Its purpose is to connect these capabilities into one coherent system where information, commitments, routines, responsibilities, and outcomes are related to one another.

**AMBIT is an external brain that helps people manage the complexity of their lives.**

It should reduce the mental effort required to remember, organize, prioritize, and execute commitments.

It should help users move from scattered thoughts to structured information, from structured information to meaningful action, and from completed actions to a better understanding of their own progress.

## 1.2 The One-Sentence Vision

**AMBIT is an intelligent personal operating system that captures what you think, organizes what you need to do, understands what matters to you, and helps you make progress on the life you are building.**

## 1.3 The Fundamental Philosophy

Most productivity software expects users to continuously manage the software itself.

Users must create folders, organize information, maintain lists, update statuses, move tasks, maintain calendars, remember deadlines, and manually connect related information.

The system becomes another responsibility.

AMBIT should work in the opposite direction.

The user should be able to think, capture, and act naturally. AMBIT should provide the structure required to make those thoughts useful.

The system should progressively reduce organizational overhead instead of increasing it.

The fundamental experience should be:

1. Capture without friction.
2. Organize with clarity.
3. Understand relationships.
4. Plan realistically.
5. Execute consistently.
6. Reflect meaningfully.
7. Adapt intelligently.

The user should not need to become an administrator of their own life just to use a productivity application.

---

# 2. THE PROBLEM AMBIT SOLVES

Personal information is fragmented.

An individual might use:
- One application for tasks.
- Another for notes.
- Another for habits.
- A calendar for scheduling.
- Spreadsheets for tracking goals.
- Messaging applications for reminders.
- Documents for storing ideas.
- Their memory to connect everything together.

The problem is not simply that information is distributed across applications.

The deeper problem is that these applications rarely understand how the information relates.

Consider a person trying to improve their career.

They might have:
- An Area called Career.
- A Project called Build Professional Portfolio.
- Notes containing design references.
- Tasks for developing case studies.
- A recurring Habit for daily learning.
- A deadline for internship applications.
- Calendar commitments for interviews.

These are not independent pieces of information.

They are different representations of one larger responsibility.

AMBIT should understand and represent these relationships.

The product should give users a unified environment where their activities have context and their context informs their activities.

## 2.1 The Three Fundamental Problems

**Problem A: Cognitive fragmentation**

People forget ideas, commitments, deadlines, and decisions because their information is scattered.

**Problem B: Organizational overhead**

People spend too much time maintaining productivity systems rather than using them to make progress.

**Problem C: Lack of contextual intelligence**

Conventional productivity tools often store information without understanding the relationships between tasks, goals, projects, habits, and historical activity.

AMBIT aims to address all three.

---

# 3. THE PRODUCT'S CENTRAL ARCHITECTURE

AMBIT is built around two connected layers.

## 3.1 The Organization Layer

This is the structured environment that stores and organizes the user's information.

It consists of:

- Tasks.
- Notes.
- Habits.
- Areas.
- Projects.
- Subprojects.
- Inbox Captures.
- Calendar information.
- Historical activity.

This layer must remain predictable, reliable, structured, and usable without AI.

It is the foundation of the product.

## 3.2 The Intelligence Layer

This is the future-facing intelligence system that understands and operates across the Organization Layer.

It should progressively support:

- Contextual understanding.
- Natural-language interaction.
- Intelligent capture.
- Semantic retrieval.
- Relationship discovery.
- Planning assistance.
- Project reasoning.
- Behavioural analytics.
- Proactive recommendations.
- Personal memory.
- What-if simulations.

The Intelligence Layer must use actual information from the Organization Layer.

It must not create an alternative, disconnected representation of the user's productivity system.

**The Organization Layer stores the truth. The Intelligence Layer interprets that truth and helps the user act on it.**

---

# 4. THE CORE DATA MODEL

The product is built around six central organizational entities.

## 4.1 Tasks

Tasks represent actionable commitments.

A Task should describe something that needs to be done.

Examples:
- Finish portfolio homepage.
- Submit university assignment.
- Contact a potential client.
- Prepare for an interview.
- Complete Project documentation.

A Task should support:

- Title.
- Description where supported.
- Status.
- Priority.
- Due date.
- Scheduled date.
- Area assignment.
- Project assignment.
- Optional Subproject assignment.
- Creation and update timestamps.
- Completion history where supported.

Task statuses:

- To Do.
- In Progress.
- Completed.
- Cancelled.

Task priorities:

- None.
- Low.
- Medium.
- High.
- Urgent.

Due dates and scheduled dates must remain separate concepts.

A due date indicates when something should be completed.

A scheduled date indicates when the user intends to work on it.

These must not be treated as interchangeable.

Tasks should be accessible through global task management views and their assigned hierarchy workspaces.

## 4.2 Notes

Notes represent information that the user wants to preserve.

They may contain:

- Ideas.
- References.
- Meeting notes.
- Research.
- Personal reflections.
- Project documentation.
- Decisions.
- General information.

Notes should support rich Markdown-based content where implemented.

They may be assigned to Areas, Projects, or Subprojects, or remain unassigned.

Potential capabilities include:

- Search.
- Tags.
- Pinning.
- Archiving.
- Editing.
- Autosaving.
- AI summarization.
- Semantic retrieval.
- Related-note discovery.

A Note does not need to become a Task.

However, the Intelligence Layer should eventually identify actionable commitments inside Notes and suggest creating Tasks from them.

## 4.3 Habits

Habits represent recurring behaviours and routines.

They are fundamentally different from Tasks.

A Task is generally completed once.

A Habit is intended to be repeated according to a schedule.

Examples:
- Workout.
- Read for 30 minutes.
- Practice programming.
- Study a subject.
- Maintain a sleep routine.

Habits should support:

- Daily recurrence.
- Weekly recurrence.
- Multiple selected weekdays.
- Completion tracking.
- Historical logs.
- Streak calculations.
- Weekly consistency.
- Schedule-aware progress.

Habits may exist independently or belong to an Area.

Habits must not belong to Projects or Subprojects.

A Habit should not be represented as a recurring Task.

Its recurrence and completion history must be managed through the Habit system.

### Recurring Schedule Example

A user wants to maintain a gym routine:

| Day | Routine |
|---|---|
| Monday | Push |
| Tuesday | Rest |
| Wednesday | Pull |
| Thursday | Rest |
| Friday | Legs |
| Saturday | Core |
| Sunday | Rest |

The system should understand that the user has different recurring activities on selected weekdays.

The implementation must support selected weekdays rather than interpreting Weekly as only one completion per week.

A user should be able to create multiple Habits with different recurrence schedules.

The Habit system should calculate adherence according to the actual scheduled days.

Missing a scheduled Habit should not create misleading streaks or incorrect weekly progress.

## 4.4 Areas

Areas represent ongoing responsibilities or domains of life.

Unlike Projects, Areas do not necessarily have a completion date.

Examples:

- Career.
- Personal.
- Health.
- Finance.
- Learning.
- Relationships.
- Business.

An Area is a long-term organizational space.

It should contain:

- Direct Tasks.
- Direct Notes.
- Direct Habits.
- Projects.

An Area workspace should provide an overview of its direct responsibilities and its associated Projects.

Areas should not be treated as Projects with an indefinite deadline.

An Area is an ongoing responsibility, not a finite outcome.

## 4.5 Projects

Projects represent specific outcomes that the user wants to achieve.

Examples:

- Launch a website.
- Build a portfolio.
- Develop a mobile application.
- Complete a research project.
- Organize an event.

A Project belongs to exactly one Area.

A Project can contain:

- Direct Tasks.
- Direct Notes.
- Optional Subprojects.

Subprojects are optional.

Users must be able to manage a Project entirely through direct Tasks and Notes without creating Subprojects.

Project progress should be calculated from its relevant Tasks.

The intended calculation is:

Completed non-cancelled Tasks / Total non-cancelled Tasks × 100.

This includes direct Project Tasks and Tasks inside its Subprojects.

Cancelled Tasks must not distort progress.

If no eligible Tasks exist, the interface should communicate that there are no Tasks yet rather than displaying a misleading percentage.

Projects should support independent status and archive behaviour.

## 4.6 Subprojects

Subprojects provide an optional additional organizational level inside a Project.

They exist when a Project benefits from further decomposition.

They contain:

- Tasks.
- Notes.

The intended hierarchy is limited to one Subproject level.

Subprojects should not contain additional Projects or nested Subprojects.

Users must never be forced to create a Subproject just to assign a Task to a Project.

---

# 5. THE HIERARCHY: THE FOUNDATION OF CONTEXT

The hierarchy is one of AMBIT's most important product decisions.

Its structure is:

Area → Project → Optional Subproject

The hierarchy gives every Task and Note organizational context.

A user's work should be understandable at multiple levels.

For example:

Area: Career

- Direct Task: Update resume.
- Direct Note: Internship interview preparation.

Project: Build Design Portfolio

- Direct Task: Design homepage.
- Direct Note: Portfolio references.

Subproject: Case Studies

- Task: Complete MYBYK case study.
- Task: Document S-PARK project.

This hierarchy must remain optional where appropriate.

Users can organize simple responsibilities directly inside an Area.

More complex outcomes can use Projects.

Projects that need further decomposition can use Subprojects.

## 5.1 Unassigned Is a Valid State

An entity does not need to be assigned immediately.

Unassigned is a valid organizational state, not a separate hierarchy level.

Unassigned Tasks and Notes should remain available through their global views and appropriate filters.

Standalone Habits should remain accessible through the Habits view.

The product should not force users to organize everything before they can use it.

There should be no redundant dedicated Unassigned page.

## 5.2 Global Views and Workspace Views

The same entity must be accessible through multiple views without creating duplicate database records.

For example:

A Task assigned to Project A should appear in:
- The global Tasks view.
- Project A's workspace.
- Relevant Area-level aggregate reporting.

These are different views of the same Task.

The hierarchy must not duplicate records or incorrectly display every descendant entity repeatedly.

Area workspaces should show direct entities and Project cards.

Project workspaces should show direct Tasks, direct Notes, and Subprojects.

Subproject workspaces should show their own Tasks and Notes.

---

# 6. CAPTURE: THE ENTRY POINT OF AMBIT

Capture is one of the most important product experiences.

The user should not need to decide where something belongs before recording it.

AMBIT follows the principle:

**Capture first. Organize later.**

Users should be able to create information through:

- Dashboard Quick Capture.
- Dedicated Inbox capture.
- Direct creation from Tasks.
- Direct creation from Notes.
- Direct creation from Habits.
- Direct creation inside Areas, Projects, and Subprojects.

## 6.1 The Inbox

The Inbox is a temporary intake system.

A Capture represents an unprocessed thought or commitment.

It is not intended to become a permanent replacement for Tasks, Notes, or Habits.

The intended workflow:

1. The user captures something.
2. The item enters Inbox.
3. The user identifies whether it should become a Task, Note, or Habit.
4. The user assigns its organizational destination.
5. AMBIT promotes it into exactly one first-class entity.
6. The original Capture remains as historical information.

A promoted Capture should retain its historical state and reference to the promoted entity.

Promotion must be atomic and idempotent.

If promotion fails, the original Capture must not be lost.

Repeated requests must not generate duplicate entities.

## 6.2 Deferred Organization

Users must be allowed to postpone assignment.

An item that has been processed into a Task, Note, or Habit but remains unassigned must not return to Inbox.

Inbox represents unprocessed intake.

Unassigned represents a valid state of an already-created entity.

These concepts must remain distinct.

## 6.3 Direct Creation

Direct creation from a global view or hierarchy workspace should create a first-class entity immediately.

For example:

Creating a Task from the Tasks page should create a Task.

Creating a Note inside a Project should create a Note assigned to that Project.

Creating a Habit from the Habits page should create a Habit.

These actions should not unnecessarily generate temporary Capture records.

---

# 7. THE USER EXPERIENCE

AMBIT should feel like a coherent environment rather than a collection of administrative screens.

Its interface should prioritize clarity, speed, visual consistency, and contextual navigation.

The experience should support both quick daily interactions and deeper organization.

## 7.1 Primary Navigation

The primary application navigation is intended to include:

- Dashboard.
- Inbox.
- Tasks.
- Notes.
- Habits.
- Calendar.
- Analytics.
- Settings.

Areas and Projects form the organizational hierarchy.

The sidebar should provide navigation and convenient hierarchy management.

It should support creating, expanding, collapsing, and managing Areas, Projects, and Subprojects.

Sidebar actions must work consistently across desktop, tablet, and mobile interfaces.

## 7.2 Dashboard

The Dashboard is the user's operational overview.

It should help users understand what requires attention.

The intended Dashboard includes concepts such as:

- Today's Tasks.
- Overdue Tasks.
- Upcoming Tasks.
- In-progress work.
- Habit progress.
- Quick Capture.
- Relevant Project information.
- Useful summaries and insights.

Today/Focus should aggregate relevant Tasks, including due-today, overdue, and in-progress Tasks, without duplicating entities or including completed and cancelled Tasks.

Upcoming should cover the next seven days, excluding today.

The Dashboard should not attempt to display every entity in the user's account.

It should prioritize relevance.

## 7.3 Tasks

The Tasks experience should be a comprehensive global task management view.

It should allow users to:

- Create Tasks.
- Edit Tasks.
- Delete Tasks.
- Change status.
- Change priority.
- Set due dates.
- Set scheduled dates.
- Assign Tasks.
- Filter by Area.
- Filter by assignment state.
- Search Tasks.
- View completed Tasks.

## 7.4 Notes

The Notes experience should act as the user's structured information environment.

It should provide convenient creation, editing, organization, search, and retrieval.

## 7.5 Habits

The Habits experience should provide an overview of recurring commitments and their completion history.

It must account for actual recurrence schedules.

## 7.6 Calendar

The Calendar should connect scheduled Tasks, due dates, and relevant recurring commitments.

The intended calendar structure uses Monday-to-Sunday weeks.

Due dates and scheduled dates must remain separate.

The Calendar should support meaningful month and week views.

## 7.7 Analytics

Analytics is an important product module, not an optional collection of decorative charts.

It should preserve the previously established AMBIT Analytics concept and its useful historical capabilities.

Its role is to help users understand:

- What they are completing.
- What they are postponing.
- How consistently they maintain Habits.
- Which Projects are progressing.
- Which Areas receive attention.
- How their activity changes over time.

The existing Analytics implementation and Git history must be inspected before redesigning or replacing anything.

The future intelligence layer should expand Analytics rather than discard its existing identity.

---

# 8. THE INTELLIGENCE LAYER: AMBIT'S LONG-TERM EVOLUTION

The long-term ambition is to evolve AMBIT into a context-aware personal intelligence system.

AI must not be a disconnected chatbot.

It should understand and operate across the user's existing organizational environment.

The AI should be able to retrieve context, reason about relationships, identify patterns, and propose useful actions.

The following capabilities describe the intended future direction. Their presence in the product must be verified independently.

## 8.1 AMBIT Brain

AMBIT Brain is the central context-aware AI assistant.

It should eventually understand:

- Tasks.
- Notes.
- Habits.
- Areas.
- Projects.
- Subprojects.
- Calendar.
- Historical activity.
- Previous decisions.
- Unfinished commitments.

Users should be able to ask questions in natural language.

Examples:

"I have too much going on this week."

"What should I focus on today?"

"What is left in my Portfolio Project?"

"Summarize my Notes about machine learning."

"Which Projects have been inactive recently?"

The assistant should retrieve relevant information from the user's actual workspace.

It should distinguish facts from interpretations and recommendations.

## 8.2 Intelligent Capture

AI should eventually understand unstructured user input.

Input methods could include:

- Text.
- Voice.
- Transcribed speech.
- Pasted information.
- Shared content.
- Imported documents.

For example:

"I need to finish my portfolio, go to the gym three times a week, and remember the feedback from today's meeting."

AMBIT should identify possible:
- Tasks.
- Habits.
- Notes.

It should propose destinations and ask for clarification where required.

The user remains in control of important organizational decisions.

## 8.3 Contextual Intelligence

AMBIT should understand relationships between entities even when the user has not explicitly connected them.

Examples:

- A Note relates to an existing Project.
- A Task appears to be part of a larger objective.
- A Habit supports a long-term Area.
- A new Capture resembles an existing commitment.
- A Project has been inactive.
- Several Notes contain information about the same subject.

The system should surface useful relationships without creating duplicate records or making unsupported assumptions.

## 8.4 Personal Memory

AMBIT should eventually provide contextual and semantic retrieval across the user's information.

A user should be able to ask:

"What was that business idea I had involving clothing?"

"Where did I write down my interview preparation notes?"

"What decisions did I make about this Project?"

The system should retrieve information based on meaning, not only exact titles or keywords.

Potential capabilities:

- Semantic search.
- Timeline-based recall.
- Decision history.
- Related Note discovery.
- Topic clustering.
- Forgotten commitment retrieval.

Stored facts and generated interpretations must remain distinguishable.

## 8.5 Personal Planner

AMBIT should eventually help users create realistic plans.

Potential capabilities:

- Weekly planning.
- Task prioritization.
- Time-block suggestions.
- Deadline awareness.
- Habit-aware scheduling.
- Overload detection.
- Schedule reconciliation.

### Plan Reconciliation

If a user misses several Tasks, AMBIT should be able to propose a revised plan.

It should account for existing commitments and remaining time.

The system should help users recover from disrupted schedules rather than simply accumulating overdue work.

Proposed changes should require user confirmation.

## 8.6 Adaptive Habit Intelligence

AI should eventually understand recurring routines and completion patterns.

It could identify:

- Repeatedly missed scheduled days.
- Changes in consistency.
- Unrealistic recurrence schedules.
- Habit patterns over time.
- Relationships between Habits and Areas.

For example:

"Your gym Habit has been completed less frequently during the last two weeks compared with the previous month."

The system should present the underlying evidence.

It must not invent reasons for behavioural changes.

## 8.7 Project Intelligence

Every Project could eventually have an optional contextual AI assistant.

It should understand:

- Project objectives.
- Associated Notes.
- Tasks.
- Subprojects.
- Progress.
- Deadlines.
- Outstanding work.
- Previous decisions.

Users could ask:

"What's left before this Project is complete?"

"Which Tasks are blocking progress?"

"Summarize all my research for this Project."

"Break this outcome into actionable Tasks."

"Generate a progress report."

The assistant should use the actual Project context rather than beginning every conversation from scratch.

## 8.8 Analytics 2.0

Analytics should eventually evolve from descriptive reporting into contextual intelligence.

Potential additions:

- Task completion patterns.
- Project inactivity detection.
- Habit consistency trends.
- Area attention distribution.
- Overdue patterns.
- Workload changes.
- AI-generated behavioural observations.

For example:

"Your Career Area received significantly more activity this month, while your Learning Area received less attention."

All insights must be supported by actual measurable data.

## 8.9 Intelligent Inbox

The Inbox could eventually identify:

- Duplicate commitments.
- Tasks hidden inside Notes.
- Potential Projects.
- Recurring Habits.
- Existing organizational destinations.
- Similar previous Captures.

Its purpose is to reduce the effort of organizing information.

## 8.10 Proactive AMBIT Agent

AMBIT should eventually move beyond responding only when users ask questions.

It could identify meaningful situations and notify users.

Examples:

- A Project is approaching its deadline.
- Several prerequisite Tasks remain incomplete.
- A recurring Habit has become inconsistent.
- A Task has been postponed repeatedly.
- A new Capture appears related to an existing Project.

Proactive behaviour must be relevant, controllable, transparent, and respectful of user attention.

## 8.11 What-if Planning

Users could explore hypothetical changes before committing them.

Examples:

"What if I start another Project this month?"

"What if I move these Tasks to next week?"

"What happens if I increase my gym routine to five days?"

AMBIT could simulate the effect on commitments, deadlines, and available time.

Simulations must not modify real user data unless explicitly approved.

## 8.12 Life Timeline

A chronological view of significant activities, decisions, milestones, Projects, and completed work.

The goal is to help users understand their own progress over longer periods.

## 8.13 Decision Journal

AMBIT could preserve decisions, their context, intended outcomes, and later reflections.

This would allow users to revisit why they made certain decisions and what happened afterward.

## 8.14 Spatial Workspace

An alternative visual representation of interconnected information.

Users could explore Areas, Projects, Notes, and Tasks through a spatial or graph-based interface.

This should complement the primary structured interface rather than replace it.

## 8.15 Personal Digital Twin

An experimental long-term direction.

AMBIT could develop an evolving model of the user's commitments, routines, goals, and historical behaviour.

It could help simulate alternative plans and evaluate their likely impact.

This is a research direction, not a near-term implementation commitment.

---

# 9. THE AMBIT INTELLIGENCE LOOP

The long-term product should operate around a continuous cycle.

CAPTURE → UNDERSTAND → ORGANIZE → EXECUTE → LEARN → ADAPT

Each stage should reinforce the others.

- Capture provides information.
- Understanding identifies meaning and intent.
- Organization provides structure.
- Execution turns intentions into action.
- Learning identifies patterns and outcomes.
- Adaptation improves future recommendations.

The system should become more useful as users build more history and context.

This does not mean AMBIT should make users dependent on AI.

The structured productivity system must always remain functional independently.

---

# 10. PRODUCT DIFFERENTIATION

AMBIT should not attempt to differentiate itself simply by adding an AI chatbot, automatic summaries, or AI-generated Tasks.

These are individual capabilities, not a complete product identity.

Its intended differentiation is the coherence of its systems.

The product connects:

1. Capture.
2. Personal knowledge.
3. Actionable commitments.
4. Recurring routines.
5. Long-term responsibilities.
6. Projects and outcomes.
7. Scheduling.
8. Historical performance.
9. Contextual intelligence.

The value comes from how these capabilities understand and reinforce one another.

AMBIT should be designed around the idea that a person's life is interconnected.

Their Projects affect their schedules.

Their Habits affect their routines.

Their Notes preserve knowledge.

Their Tasks represent commitments.

Their Areas represent long-term responsibilities.

Their historical activity provides context for future decisions.

AMBIT should understand this entire environment.

Do not claim that no competitor has individual capabilities described here. The ambition is to create an unusually coherent and deeply integrated experience.

---

# 11. DESIGN PRINCIPLES

All product and interface decisions should follow these principles.

## 11.1 Clarity Over Complexity

Every screen should communicate its purpose immediately.

Do not introduce features simply because they are technically possible.

## 11.2 Capture Without Friction

The user should be able to record information quickly without being forced into premature organization.

## 11.3 Structure Without Rigidity

The hierarchy should provide useful organization without forcing unnecessary Projects or Subprojects.

## 11.4 Context Over Isolation

Entities should be accessible globally and through their relevant workspaces.

## 11.5 Intelligence Without Intrusion

AI should provide useful assistance without taking control away from the user.

## 11.6 Evidence Over Assumptions

Analytics and AI insights must be grounded in actual data.

## 11.7 Consistency Across the System

Creation, editing, assignment, deletion, and navigation should behave consistently.

## 11.8 Progressive Complexity

Basic workflows should remain simple.

Advanced capabilities should become available when users need them.

## 11.9 Reliability Before Intelligence

A sophisticated AI layer cannot compensate for unreliable task creation, broken assignments, incorrect dates, or lost user information.

## 11.10 Useful Without AI

AMBIT's core functionality must work when AI services are unavailable, disabled, or disconnected.

---

# 12. TECHNICAL AND ARCHITECTURAL PRINCIPLES

The product must be developed as one coherent system.

Its implementation should preserve a clear distinction between frontend presentation, backend business logic, persistence, and AI orchestration.

The currently established stack includes:

- React and Vite frontend.
- Tailwind CSS.
- Next.js App Router backend.
- Prisma ORM.
- PostgreSQL through Neon.
- Auth.js authentication.
- Gemini integration for AI functionality.

These are the known architectural foundations and must be verified against the current repository before being treated as the complete current stack.

## 12.1 Single Source of Truth

The database is the authoritative source for persistent product data.

Frontend state, cached queries, analytics, and AI context must reflect the same underlying entities.

Do not introduce duplicate sources of truth.

## 12.2 Entity Integrity

Preserve ownership, foreign keys, relationships, and hierarchy constraints.

All user data must remain isolated by authenticated user ownership.

## 12.3 Transactional Operations

Operations that promote Captures, reorganize entities, or modify multiple related records must use appropriate transactional and idempotent behaviour.

## 12.4 Server-Side AI

AI API keys must never be exposed in frontend code.

AI operations should execute through secure backend integrations.

## 12.5 AI Grounding

AI should retrieve relevant user information through controlled backend services.

It should not invent Tasks, Notes, Habits, deadlines, relationships, or historical activity.

## 12.6 Graceful Degradation

If an AI provider is unavailable, ordinary application functionality must continue working.

AI is an enhancement, not a dependency for CRUD operations.

## 12.7 Data Preservation

Never sacrifice existing user data for implementation convenience.

Schema changes must be deliberate, migration-safe, and reviewed.

---

# 13. MULTI-AGENT ENGINEERING PHILOSOPHY

AMBIT is intended to be developed with the assistance of multiple advanced AI coding systems.

The development environment may include:

- Claude.
- OpenAI Codex.
- DeepSeek.
- Antigravity or other development orchestration environments.
- Human developers and reviewers.

These agents must operate as contributors to one shared product, not as independent systems inventing separate versions of it.

## 13.1 Shared Product Understanding

Every agent must use this document as the foundational product reference.

Before implementing a feature, an agent must understand:

- The product's purpose.
- The relevant entities.
- The established hierarchy.
- The intended workflow.
- Existing implementation.
- Relevant architectural constraints.
- Current implementation status.

## 13.2 Repository Inspection Before Implementation

Agents must inspect existing source code before proposing or creating new functionality.

They must identify existing components, hooks, APIs, database models, and utilities.

Do not create duplicate systems because an existing implementation was overlooked.

## 13.3 Explicit Ownership

For parallel development, work should be divided into bounded responsibilities.

Examples:

- Frontend components and interaction flows.
- Backend APIs and business logic.
- Database and data integrity.
- AI orchestration and contextual retrieval.
- Analytics and aggregation.
- Integration and testing.

Shared files and interfaces must have clear ownership.

Multiple agents must not independently rewrite the same critical files without coordination.

## 13.4 Contract-First Development

Before parallel implementation, establish:

- Entity contracts.
- API request and response formats.
- Shared TypeScript types.
- Database relationships.
- Component interfaces.
- Error-handling conventions.

The frontend and backend must agree on these contracts.

## 13.5 Integration Is Part of Development

A feature is not complete merely because one agent reports successful implementation.

It must be integrated with the rest of AMBIT.

Verification should include:
- TypeScript checks.
- Production builds.
- API tests.
- Database integrity checks.
- Real user workflow tests.
- Responsive interface tests.
- Regression tests.

## 13.6 No Autonomous Destructive Operations

Agents must not independently:

- Delete production records.
- Reset production databases.
- Modify production credentials.
- Run destructive database commands.
- Apply unapproved migrations.
- Deploy production releases.
- Push changes to protected branches.

These actions require explicit authorization.

## 13.7 Evidence-Based Completion

Every agent must distinguish:

- Implemented and verified.
- Implemented but not verified.
- Partially implemented.
- Planned.
- Blocked.
- Needs investigation.

Do not report a feature as complete merely because code was generated.

---

# 14. PRODUCT ROADMAP AND EVOLUTION

The roadmap should be developed in dependency order.

The following priorities represent the intended direction, not fixed release dates.

## Foundation: Product Reliability

- Complete capture workflows.
- Reliable promotion.
- Correct hierarchy assignments.
- Direct entity creation.
- Global and workspace consistency.
- Task and Note management.
- Reliable Habit recurrence.
- Calendar correctness.
- Preserve previous Analytics functionality.
- Responsive and accessible interactions.
- Consistent error handling.

## Intelligence Foundation

- Context-aware AMBIT Brain.
- Intelligent Capture.
- Semantic retrieval.
- Contextual relationships.
- Project-specific AI context.
- Grounded AI responses.

## Planning Intelligence

- Weekly planning.
- Task prioritization.
- Schedule suggestions.
- Plan Reconciliation.
- Habit-aware scheduling.
- Workload analysis.

## Behavioural Intelligence

- Analytics 2.0.
- Habit pattern analysis.
- Project inactivity detection.
- Area attention distribution.
- Historical comparisons.
- AI-generated evidence-backed insights.

## Proactive Intelligence

- Proactive AMBIT Agent.
- Decision Journal.
- Life Timeline.
- What-if Planning.
- Personal Digital Twin research.
- Spatial Workspace.

The roadmap must remain adaptable as implementation experience, user feedback, and technical feasibility evolve.

---

# 15. WHAT AMBIT MUST NEVER BECOME

The following are explicit product anti-goals.

AMBIT must not become:

- A generic to-do list with an AI chatbot.
- A complex project management platform that overwhelms individual users.
- A note-taking application with unrelated task features.
- A rigid folder system that forces users to organize everything.
- An analytics dashboard filled with meaningless numbers.
- An AI wrapper that generates content without understanding context.
- A system that silently changes user data.
- A productivity application that punishes users for missing commitments.
- A product that requires AI to perform basic operations.
- A disconnected collection of modules that do not share information.

Every major feature must contribute to the central product philosophy.

If a proposed feature increases complexity without improving capture, organization, understanding, execution, reflection, or adaptation, its value must be questioned.

---

# 16. THE ULTIMATE PRODUCT EXPERIENCE

Imagine a user opening AMBIT several years after adopting it.

The system understands their ongoing responsibilities, active Projects, recurring routines, stored knowledge, and historical commitments.

They can capture an idea in seconds.

AMBIT helps them determine what it represents.

They can organize it into the right context.

Their Tasks, Notes, Habits, and Projects remain connected.

Their Calendar reflects their commitments.

Their Analytics help them understand their progress.

Their AI assistant can retrieve relevant information and reason across their workspace.

When they become overloaded, AMBIT helps them reorganize.

When they lose track of an idea, AMBIT helps them recover it.

When a Project becomes inactive, AMBIT can bring it to their attention.

When they want to understand how far they have progressed, AMBIT can show them the evidence.

The product becomes more useful as its context grows.

It does not need to make decisions on behalf of the user.

It needs to make better decisions possible.

**The ultimate ambition is to build a system that helps people think more clearly, manage their responsibilities more effectively, and make consistent progress toward the life they want to create.**

That is AMBIT.

---

# 17. FINAL PRODUCT CONSTITUTION

Every future design decision, implementation, AI integration, and architectural change must be evaluated against the following principles:

1. AMBIT is a personal operating system, not merely a task manager.
2. Capture must be effortless.
3. Tasks, Notes, and Habits are distinct first-class entities.
4. The hierarchy provides context without imposing unnecessary structure.
5. Areas represent ongoing responsibilities.
6. Projects represent specific outcomes.
7. Subprojects are optional.
8. Unassigned is a valid organizational state.
9. The same entity must not be duplicated across different views.
10. Habit recurrence must support actual schedules, including selected weekdays.
11. Analytics must preserve historical product identity and use real data.
12. AI must understand the user's actual workspace.
13. AI must provide contextual assistance, not disconnected generated content.
14. User control and data integrity are non-negotiable.
15. Core functionality must work without AI.
16. Every implementation must be integrated and tested.
17. Product complexity must be justified by meaningful user value.
18. Future agents must preserve established decisions unless a deliberate change is approved.

**AMBIT's guiding principle:**

*Capture everything. Organize what matters. Understand the connections. Act with intention. Learn from your progress. Adapt continuously.*

This is the product we are building.

**Document Version:** 1.0.0  
**Target Repository:** `AMBIT-UNI` (Unified Workspace)  
**Verified Against Commit:** `f505138` (and verified baseline `3b8c7b6`)  
**Target Audience:** External AI Coding Agents, Human Software Engineers, Product Architects, and Contributors  
**Classification:** Product, Technical, and Strategic Reference Document  

---

## Table of Contents

- [A. Project Overview](#a-project-overview)
- [B. Product Philosophy](#b-product-philosophy)
- [C. Core Data Model and Hierarchy](#c-core-data-model-and-hierarchy)
- [D. Product Features and User Experience](#d-product-features-and-user-experience)
- [E. Important User Workflows](#e-important-user-workflows)
- [F. Design and Interface System](#f-design-and-interface-system)
- [G. Technical Architecture](#g-technical-architecture)
- [H. Repository Structure](#h-repository-structure)
- [I. Backend and API Reference](#i-backend-and-api-reference)
- [J. Database and Data Integrity](#j-database-and-data-integrity)
- [K. Current Implementation Status](#k-current-implementation-status)
- [L. Product Roadmap](#l-product-roadmap)
- [M. Known Issues and Technical Debt](#m-known-issues-and-technical-debt)
- [N. Development and Contribution Guide](#n-development-and-contribution-guide)
- [O. AI Agent Instructions and Guardrails](#o-ai-agent-instructions-and-guardrails)
- [P. Glossary](#p-glossary)
- [Q. Open Questions and Unverified Decisions](#q-open-questions-and-unverified-decisions)
- [R. Product Vision vs Current Implementation (Alignment Audit)](#r-product-vision-vs-current-implementation-alignment-audit)
- [S. Future Intelligence & Product Evolution](#s-future-intelligence--product-evolution)

---

## A. Project Overview

### 1. Product Name & Category
- **Product Name:** AMBIT (styled in all caps).
- **Category:** Personal Operating System & External Brain productivity environment.
- **Form Factor:** Responsive single-page web application with cloud persistence and multi-device synchronization.

### 2. One-Line Product Description
> **AMBIT is an intelligent external brain and personal operating system that captures raw thoughts without friction and structures them into actionable tasks, notes, habits, and hierarchical projects.**

### 3. Detailed Explanation
AMBIT bridges the chasm between instantaneous, unstructured thought capture and structured long-term execution. In conventional productivity tools, users are forced to choose between frictionless scratchpads (which become chaotic graveyards of text) and rigid project management suites (which introduce excessive friction at the moment of inspiration). 

AMBIT solves this through a bifurcated architecture:
1. **Intake Tier (Capture / Inbox):** High-velocity, zero-friction thought recording. Thoughts enter as raw items requiring no immediate classification, tagging, or hierarchy assignment.
2. **Execution Tier (First-Class Entities):** Once triaged, captures are promoted into discrete domain models:
   - **Tasks:** Actionable commitments with scheduling, due dates, priority, and completion tracking.
   - **Notes:** Reference material and knowledge artifacts with markdown formatting and pin support.
   - **Habits:** Recurring routines tracked across life domains with daily completion logs and streak monitoring.
   - **Hierarchy (Areas, Projects, Subprojects):** Organizational containers connecting daily actions to enduring life responsibilities and finite milestones.
3. **Synthesis Tier (Operational Briefing & AI Recall):** A unified Dashboard aggregating immediate focus, overdue items, routines, upcoming horizon, and an integrated AI assistant ("Ask My Brain" powered by Google Gemini) capable of contextual recall across the user's workspace.

### 4. The Central Problem AMBIT Solves
Modern knowledge workers experience chronic **cognitive overload** from managing fragmented tasks, ideas, meeting notes, project deadlines, and personal habits across separate apps (to-do lists, note-taking tools, habit trackers, and calendars). This fragmentation causes:
- **Intake Friction:** Valuable ideas are lost because the user must categorize them before saving.
- **Context Fragmentation:** Daily habits are decoupled from the broader life domains they support; tasks are divorced from related reference notes.
- **Triage Paralysis:** Overwhelming backlogs where urgent tasks bury strategic, high-value commitments.
- **Broken Data Lifecycles:** Unprocessed thoughts stay trapped in capture buffers, creating false senses of security.

AMBIT consolidates these disparate workflows into a single system governed by strict lifecycle rules, ensuring that thoughts are either actively triaged into structured work or intentionally discarded.

### 5. Intended User and Target Audience
- **Primary Audience:** Senior software engineers, product designers, technical founders, architects, researchers, and knowledge workers managing concurrent complex initiatives across both professional and personal spheres.
- **User Characteristics:**
  - Balances high-velocity daily task execution with long-term strategic projects.
  - Requires clear boundaries between enduring responsibilities (e.g., "Engineering Leadership", "Health") and bounded initiatives (e.g., "Q4 Database Migration").
  - Values keyboard shortcuts, minimalist visual aesthetic (Hanken Grotesk / Inter, bento-grid layouts), and low cognitive overhead.

### 6. Long-Term Vision
To evolve from a structured productivity workspace into an autonomous, proactive cognitive co-pilot. In its mature state, AMBIT will not merely store what the user inputs; it will infer semantic relationships between captured notes and active projects, propose automated task breakdowns, detect habit degradation before streaks break, and intelligently schedule focus time based on local timezone rhythms.

---

## B. Product Philosophy

### 1. AMBIT as an External Brain
AMBIT is founded on David Allen’s principle: *"Your mind is for having ideas, not holding them."* The human working memory has a limited buffer. By functioning as a high-fidelity external store, AMBIT offloads mental overhead. Once a thought is captured in AMBIT, the user trusts the system to surface it at the right time in the right view.

### 2. Radical Reduction of Cognitive Load
Every interface decision in AMBIT is designed to minimize decision fatigue:
- **Zero Required Metadata on Capture:** Users can press capture, type a single word, and hit Enter. Categorization is deferred to dedicated triage moments.
- **Timezone-Aware Operational Briefing:** The Dashboard automatically computes "Today's Focus" relative to the user's local day boundaries, shielding them from global backlogs until relevant.
- **Selective Disclosure:** Detail panels, filters, and subproject hierarchies expand on demand rather than cluttering initial viewports.

### 3. Turning Unstructured Thoughts into Actionable Entities
Raw captures are inherently ambiguous. A capture reading *"fix auth bug"* is not yet an actionable task until it has an owner, priority, and timeline. AMBIT treats the Inbox as a transitional staging area. Captures must undergo **Promotion**, transforming raw strings into distinct, type-safe database entities ([Task](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/prisma/schema.prisma#L245), [Note](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/prisma/schema.prisma#L279), or [Habit](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/prisma/schema.prisma#L308)) while retaining a historical promotion record.

### 4. Connecting Action to Meaning (Hierarchy Alignment)
AMBIT differentiates between:
- **Areas (Enduring Life Domains):** Never completed. They represent ongoing standards of performance and responsibility (e.g., "Health", "Finance", "Infrastructure").
- **Projects (Finite Initiatives):** Have specific completion criteria and target dates (e.g., "Launch V2"). Projects exist within an Area.
- **Subprojects (Milestones/Modules):** Secondary groupings within complex projects.

Daily tasks and reference notes connect upward to this hierarchy. A task is not an isolated chore; it contributes to a specific Project, which in turn reinforces an Area of life.

### 5. Habits as Life Standards, Not Ephemeral Tasks
Under **Architecture Decision 09**, Habits attach **only to Areas**, never to Projects or Subprojects. Projects are temporary and terminate upon completion; habits represent enduring routines that sustain an Area over years. This structural separation prevents habit routines from being deleted when a project completes.

### 6. Contrast with Conventional Tools

| Dimension | Conventional To-Do App | Note-Taking / Wiki App | AMBIT External Brain |
| :--- | :--- | :--- | :--- |
| **Intake Mechanism** | Forces priority, project, and due date at creation. | Open-ended blank canvas; lacks task status lifecycle. | Rapid raw capture to Inbox; deferred promotion into typed models. |
| **Hierarchy Model** | Flat lists or arbitrary tagging folders. | Arbitrary folder trees or unconstrained graph backlinks. | Strict single-placement: `Area` → `Project` → `Subproject`. |
| **Data Lifecycle** | Items are checked off and archived. | Notes accumulate passively; high rot rate. | Captures promote to First-Class entities; projects have completion lifecycles; areas are permanent. |
| **Habit Tracking** | Isolated in separate third-party apps. | Tracked via manual checklist templates. | First-class `Habit` & `HabitLog` models integrated into Dashboard, Area workspaces, and Calendar. |
| **AI Integration** | Generic chatbot wrapper. | Copilot writing assistant. | Grounded contextual indexing ("Ask My Brain") over captured state with local timezone awareness. |

---

## C. Core Data Model and Hierarchy

### 1. Entity Definitions & Purpose

```mermaid
erDiagram
    User ||--o{ Capture : "captures"
    User ||--o{ Area : "owns"
    User ||--o{ Project : "owns"
    User ||--o{ SubProject : "owns"
    User ||--o{ Task : "owns"
    User ||--o{ Note : "owns"
    User ||--o{ Habit : "owns"
    User ||--o{ HabitLog : "logs"
    User ||--o{ Tag : "owns"
    User ||--o| Settings : "configures"

    Area ||--o{ Project : "contains"
    Area ||--o{ Task : "direct tasks"
    Area ||--o{ Note : "direct notes"
    Area ||--o{ Habit : "governs"

    Project ||--o{ SubProject : "subdivides"
    Project ||--o{ Task : "direct tasks"
    Project ||--o{ Note : "direct notes"

    SubProject ||--o{ Task : "subproject tasks"
    SubProject ||--o{ Note : "subproject notes"

    Habit ||--o{ HabitLog : "tracks"
    Task }o--o{ Tag : "tagged with"
    Note }o--o{ Tag : "tagged with"
```

#### A. User & Authentication
- **Model:** `User` ([schema.prisma](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/prisma/schema.prisma#L58))
- **Purpose:** Central tenant boundary. Every entity references `userId`. Deleting a user cascades across all owned objects.
- **Auth Relations:** Linked to NextAuth models: `Account`, `Session`, and `VerificationToken`.

#### B. Capture / InboxItem
- **Model:** `Capture` (database table: `captures`) ([schema.prisma](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/prisma/schema.prisma#L158))
- **Purpose:** Temporary holding record for unclassified inputs.
- **Statuses:** `INBOX` (awaiting triage), `PROMOTED` (converted to first-class entity), `TRASHED` (soft-deleted).
- **Key Fields:** `content` (text), `promotedType` (`TASK`, `NOTE`, `HABIT`, `PROJECT`), `promotedId` (UUID string), `trashedAt`.

#### C. Area
- **Model:** `Area` ([schema.prisma](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/prisma/schema.prisma#L179))
- **Purpose:** Top-level life domain or permanent sphere of responsibility (e.g., "Work", "Personal", "Finance", "Health").
- **Constraints:** Cannot be completed; can only be non-destructively archived (`archivedAt`). Governed by the **Strict Emptiness Guardrail (Decision 02)**: an Area cannot be deleted if it contains child projects, tasks, notes, or habits.

#### D. Project
- **Model:** `Project` ([schema.prisma](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/prisma/schema.prisma#L199))
- **Purpose:** Finite initiative with an objective and target date. Must belong to an `Area` (`areaId`).
- **Statuses:** `PLANNING`, `ACTIVE`, `ON_HOLD`, `COMPLETED`, `CANCELLED`.
- **Deletion Policy (Decision 06):** Requires explicit `policy` parameter:
  - `preserve`: Unassigns child tasks and notes (moving them to standalone), deletes subprojects, deletes project.
  - `destructive`: Transactionally deletes all child tasks, notes, subprojects, and the project.

#### E. SubProject
- **Model:** `SubProject` ([schema.prisma](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/prisma/schema.prisma#L223))
- **Purpose:** Second-tier milestone or functional division within a Project. Must belong to a `Project` (`projectId`).
- **Deletion Behavior (Decision 06):** Deleting a subproject transactionally re-parents all tasks and notes to the parent project (`subProjectId = null, projectId = parent.id`), ensuring zero accidental data loss.

#### F. Task
- **Model:** `Task` ([schema.prisma](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/prisma/schema.prisma#L245))
- **Purpose:** Actionable item with status lifecycle (`TODO`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED`).
- **Priority:** `NONE`, `LOW`, `MEDIUM`, `HIGH`, `URGENT`.
- **Scheduling:** Dual-date system:
  - `scheduledDate`: String (`YYYY-MM-DD`) representing the calendar date intended for execution.
  - `dueDate`: Full UTC `DateTime` representing the hard commitment deadline.

#### G. Note
- **Model:** `Note` (database table: `notes`) ([schema.prisma](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/prisma/schema.prisma#L279))
- **Purpose:** Reference knowledge and thoughts.
- **Key Fields:** `title` (optional), `content` (markdown text), `pinned` (boolean), `archivedAt`.

#### H. Habit & HabitLog
- **Models:** `Habit` & `HabitLog` (database table: `habit_logs`) ([schema.prisma](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/prisma/schema.prisma#L308,L330))
- **Purpose:** Recurring behavioral standards.
- **Frequency:** `DAILY` or `WEEKLY` (with `targetDaysPerWeek`).
- **Log Model:** `HabitLog` links `habitId`, `userId`, `date` (`YYYY-MM-DD`), and `completedAt`. Unique constraint on `@@unique([habitId, date])` guarantees exactly one log per habit per calendar day.

#### I. Tag
- **Model:** `Tag` (database table: `tags`) ([schema.prisma](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/prisma/schema.prisma#L349))
- **Purpose:** Cross-cutting semantic labels. Many-to-many with `Task` (`TaskTags`) and `Note` (`NoteTags`). Unique per user on `@@unique([userId, name])`.

### 2. The Strict Single-Placement Hierarchy Rule (Decisions 02 & 07)
A fundamental architectural invariant implemented across [verifyHierarchy.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/lib/verifyHierarchy.ts) is that **every Task and Note occupies exactly one direct hierarchy level**:

```
Placement Level       areaId       projectId     subProjectId
─────────────────────────────────────────────────────────────
Standalone (Unassigned)   null          null           null
Direct in Area            area.id       null           null
Direct in Project         null          project.id     null
Direct in Subproject      null          null           subProject.id
```

- When an entity is placed inside a Project, its `areaId` in the database is set to `null`. The area is derived via `project.areaId`.
- When placed inside a Subproject, both `areaId` and `projectId` are set to `null`. The project is derived via `subProject.projectId`, and the area via `subProject.project.areaId`.
- **Why?** Eliminates denormalized foreign key desynchronization. Moving a Project to another Area automatically moves all child entities without batch database updates.

### 3. Unassigned Entities
Entities with `areaId === null && projectId === null && subProjectId === null` are **Standalone / Unassigned**:
- **Tasks:** Displayed in the global `TasksView` under the "Unassigned" filter chip. They are first-class tasks with full priority and scheduling capabilities, awaiting placement into an Area or Project.
- **Notes:** Displayed in `NotesView` under the "Unassigned" filter chip.
- **Habits:** A habit with `areaId === null` is a global habit not bound to any life domain.

---

## D. Product Features and User Experience

### 1. Dashboard (`DashboardView.tsx`)
- **Status:** **Implemented**
- **Purpose:** Daily Operational Briefing providing high-signal morning/afternoon/evening situational awareness.
- **Key Sections:**
  - **Greeting & Local Clock:** Dynamic greeting ("Good morning", etc.) and formatted date calculated via user's timezone.
  - **Operational Briefing Bento:**
    - *Overdue Alert:* Count and items past due.
    - *Today's Focus:* Active tasks scheduled for today (`scheduledDate === todayStr` or `dueDate` within today).
    - *Upcoming Horizon:* 7-day outlook.
    - *Active Habits Snapshot:* Daily habits with 1-click completion toggles.
    - *Active Projects:* Progress bars computed via formula: $\text{round}\left(\frac{\text{completedNonCancelled}}{\text{totalNonCancelled}} \times 100\right)$.
    - *Inbox Reminder:* Unprocessed capture count with direct link to triage.
  - **Integrated Quick Capture Bar:** Fast text entry for immediate thought capture.
- **Dependencies:** `GET /api/dashboard`, `useDashboard` hook.

### 2. Inbox and Quick Capture (`InboxView.tsx`, `CaptureComposer.tsx`)
- **Status:** **Implemented**
- **Purpose:** Staging area for raw captures awaiting triage.
- **Available Actions:**
  - Create raw capture (keyboard submit).
  - Edit capture text inline.
  - Soft-delete (trash) or restore capture.
  - **Promote Capture:** Opens `PromoteCaptureModal.tsx` to transform raw text into a Task, Note, or Habit.
- **Dependencies:** `GET /api/inbox`, `POST /api/inbox`, `POST /api/inbox/[id]/promote`, `DELETE /api/inbox/[id]/trash`.

### 3. Tasks (`TasksView.tsx`)
- **Status:** **Implemented**
- **Purpose:** Global backlog and task management view.
- **Available Actions:**
  - Filter by status chip: "All Tasks", "Unassigned", or by specific Life Area.
  - Filter by priority (`URGENT`, `HIGH`, `MEDIUM`, `LOW`, `NONE`).
  - Toggle "Show Completed" tasks.
  - Direct task creation with title, description, priority, dates, and hierarchy selector.
  - 1-click status completion toggle (`TODO` $\leftrightarrow$ `COMPLETED`).
  - 1-click "Assign" modal to file unassigned tasks into the hierarchy.
  - Drag-and-drop / manual reordering.
- **Dependencies:** `GET /api/tasks`, `POST /api/tasks`, `PATCH /api/tasks/[id]`, `DELETE /api/tasks/[id]`, `POST /api/tasks/reorder`.

### 4. Notes (`NotesView.tsx`)
- **Status:** **Implemented**
- **Purpose:** Knowledge base and reference repository.
- **Available Actions:**
  - Filter by "All Notes", "Unassigned", or by Life Area.
  - Create markdown notes with title and tags.
  - Pin important notes to the top.
  - Non-destructive note archival (`archivedAt`).
- **Dependencies:** `GET /api/notes`, `POST /api/notes`, `PATCH /api/notes/[id]`, `DELETE /api/notes/[id]`, `POST /api/notes/[id]/pin`.

### 5. Habits and Habit Tracking (`HabitsView.tsx`)
- **Status:** **Implemented**
- **Purpose:** Habit formation and routine adherence.
- **Available Actions:**
  - Create habits with frequency (`DAILY` or `WEEKLY` with target days).
  - Assign to an Area (Projects are blocked by Decision 09).
  - Toggle 7-day completion grid (past 7 days relative to user's timezone).
  - Non-destructive habit archival and restore.
- **Dependencies:** `GET /api/habits`, `POST /api/habits`, `POST /api/habits/[id]/toggle`, `POST /api/habits/[id]/archive`.

### 6. Areas (`Sidebar.tsx`, `WorkspaceView.tsx`)
- **Status:** **Implemented**
- **Purpose:** Top-level life domain containers.
- **Available Actions:** Create Area, open Area workspace, view contained projects, tasks, notes, and habits.
- **Known Limitations:** Delete Area is rejected with `409 Conflict` if non-empty; error feedback is currently under refinement.
- **Dependencies:** `GET /api/areas`, `POST /api/areas`, `DELETE /api/areas/[id]`.

### 7. Projects (`Sidebar.tsx`, `WorkspaceView.tsx`)
- **Status:** **Implemented**
- **Purpose:** Bounded initiatives within an Area.
- **Available Actions:** Create Project, set target date, track progress percentage, create direct project tasks and notes.
- **Dependencies:** `GET /api/projects`, `POST /api/projects`, `PATCH /api/projects/[id]`, `DELETE /api/projects/[id]`.

### 8. Subprojects (`Sidebar.tsx`, `WorkspaceView.tsx`)
- **Status:** **Implemented**
- **Purpose:** Milestones or functional divisions within a Project.
- **Available Actions:** Create Subproject, nest tasks/notes, delete with automatic task promotion to parent Project.
- **Dependencies:** `GET /api/subprojects`, `POST /api/subprojects`, `DELETE /api/subprojects/[id]`.

### 9. Calendar (`CalendarView.tsx`)
- **Status:** **Implemented**
- **Purpose:** Unified temporal schedule view.
- **Available Actions:**
  - 42-day calendar month grid view.
  - Displays scheduled tasks, due-date milestones, project deadlines, and habit logs.
  - Drag-and-drop / click-to-schedule unscheduled tasks.
- **Dependencies:** `GET /api/calendar`, `POST /api/tasks/[id]/schedule`.

### 10. Analytics (`AnalyticsView.tsx`)
- **Status:** **Implemented**
- **Purpose:** Weekly productivity trends and completion velocity.
- **Available Actions:** 7-day/30-day velocity chart, task completion ratio, habit consistency scores, area progress distribution.
- **Dependencies:** `GET /api/analytics`.

### 11. Search and Filtering
- **Status:** **Partially Implemented**
- **Implemented:** In-view textual filtering and priority/area chip filtering in `TasksView` and `NotesView`. Global search shortcut (`Cmd+K` / `Ctrl+K`) triggers the "Ask My Brain" AI assistant rather than a dedicated spotlight modal.
- **Planned:** Global multi-entity instant spotlight search.

### 12. Settings (`SettingsView.tsx`)
- **Status:** **Implemented**
- **Purpose:** User preferences and workspace maintenance.
- **Available Actions:** Toggle theme (`light` / `dark`), configure reminders, trigger data reset (`seed` demo data or `clear` all data).
- **Dependencies:** `GET /api/settings`, `PATCH /api/settings`, `POST /api/settings/reset`.

### 13. Authentication & User Accounts (`LoginPage.tsx`, `auth.ts`)
- **Status:** **Implemented**
- **Provider:** Google OAuth via NextAuth.js v5 (JWT session strategy).
- **Behavior:** Unauthenticated users see `LoginPage.tsx`. Authorized sessions auto-provision a default `Settings` record via NextAuth `createUser` event.

### 14. AI Functionality: "Ask My Brain" (`BrainChat.tsx`, `analyze/route.ts`, `chat/route.ts`)
- **Status:** **Implemented**
- **Engine:** Google Gemini API (`gemini-3.5-flash`).
- **Capabilities:**
  - **Contextual Chat:** Drawer accessible via header or `Cmd+K`. The backend injects the user's active tasks, notes, habits, and projects as structured context into the Gemini system prompt.
  - **Offline/Mock Fallback:** When `GEMINI_API_KEY` is unset or set to mock placeholders, the routes gracefully return local heuristic responses without failing or crashing.
  - **Smart Capture Analysis:** `POST /api/brain/analyze` extracts suggested tags, concise summaries, and recommended Area placement for incoming thoughts.

---

## E. Important User Workflows

### 1. The Core Intake & Promotion Lifecycle

```mermaid
flowchart TD
    A["Raw Thought Captured<br/>(Dashboard or Bottom Bar)"] --> B["Stored in captures table<br/>status: INBOX"]
    B --> C{"User Navigates to Inbox"}
    C -->|Triage & Promote| D["Open PromoteCaptureModal"]
    C -->|Reject| E["Delete / Trash Capture"]
    
    D --> F{"Select Target Entity"}
    F -->|TASK| G["POST /api/inbox/:id/promote<br/>Creates first-class Task"]
    F -->|NOTE| H["POST /api/inbox/:id/promote<br/>Creates first-class Note"]
    F -->|HABIT| I["POST /api/inbox/:id/promote<br/>Creates first-class Habit"]
    
    G --> J["Capture status updated to PROMOTED<br/>promotedType='TASK', promotedId=task.id"]
    H --> K["Capture status updated to PROMOTED<br/>promotedType='NOTE', promotedId=note.id"]
    I --> L["Capture status updated to PROMOTED<br/>promotedType='HABIT', promotedId=habit.id"]

    J --> M["Immediately visible in TasksView,<br/>Dashboard Focus, & Workspaces"]
    K --> N["Immediately visible in NotesView<br/>& Workspaces"]
    L --> O["Immediately visible in HabitsView,<br/>Dashboard Habits, & Area Workspaces"]
```

### 2. Direct First-Class Entity Creation
Users do not have to use Quick Capture. Direct creation pathways exist:
- **Direct Task:** Click "+ New Task" in `TasksView.tsx` or "+ Add Task" in `WorkspaceView.tsx`. Bypasses `captures` table entirely and creates an active `Task` record.
- **Direct Note:** Click "+ New Note" in `NotesView.tsx` or in `WorkspaceView.tsx`.
- **Direct Habit:** Click "+ Add Habit" in `HabitsView.tsx` or in `WorkspaceView.tsx` (under an Area).

### 3. Hierarchy Assignment & Workspace Navigation
- **Assigning Standalone Tasks:** In `TasksView.tsx`, click "Assign" on any unassigned task card. Choose an Area, Project, and optional Subproject. The task transitions to `assignment: 'now'`, receiving the normalized hierarchy pointers.
- **Navigating Workspaces:** Clicking an Area in the sidebar loads `WorkspaceView.tsx` scoped to that Area. Clicking a Project scopes the workspace to that Project. Clicking a Subproject scopes it to that Subproject.

---

## F. Design and Interface System

### 1. Visual Direction & Aesthetic
- **Philosophy:** Premium, distraction-free "Calm Tech". Combines clean Swiss typography principles with modern bento-grid layouts.
- **Typography:**
  - Headline font: `"Hanken Grotesk", "Inter", sans-serif`
  - Body font: `"Inter", sans-serif`
  - Monospace font: System mono for operational counters and status codes.

### 2. Color Tokens & Semantic Variables (Tailwind CSS v4)
Defined in [frontend/src/index.css](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/index.css):
- `--bg-app`: `#EFEFEF` (light) / `#121212` (dark)
- `--surface`: `#FFFFFF` / `#1E1E1E`
- `--surface-secondary`: `#F8F8F8` / `#252525`
- `--text-primary`: `#111111` / `#EEEEEE`
- `--text-secondary`: `#5F5F5F` / `#A0A0A0`
- `--border`: `#E6E6E6` / `#2E2E2E`
- `--pill-active`: `#1F1F1F` / `#FFFFFF`
- `--pill-active-text`: `#FFFFFF` / `#111111`
- Accent states: Red (`--danger`: `#DC2626`), Green (`--success`: `#16A34A`), Amber (`--warning`: `#D97706`).

### 3. Navigation & Responsive Architecture
- **Desktop ( $\ge 768\text{px}$ ):** Persistent left sidebar (`w-72`), main content offset (`pl-72`).
- **Mobile & Tablet ( $< 768\text{px}$ ):** Collapsible slide-over drawer with backdrop blur overlay. Floating menu trigger button at top-left.
- **Bottom Capture Bar:** Floats anchored above viewport bottom on Inbox/Dashboard views, adjusting padding to prevent content obstruction.

---

## G. Technical Architecture

```mermaid
graph TB
    subgraph Client ["Frontend (Port 3000 / Vite + Express)"]
        ReactApp["React 19 SPA (Vite)"]
        QueryCoord["QueryCoordinator Context"]
        ApiClient["apiClient (lib/apiClient.ts)"]
        ExpressProxy["Express Proxy / Dev Server (server.ts)"]
    end

    subgraph Backend ["Backend (Port 3001 / Next.js 16)"]
        AppRouter["Next.js App Router (/app/api/*)"]
        NextAuth["NextAuth.js v5 (auth.ts)"]
        RateLimiter["Rate Limiter (lib/rateLimit.ts)"]
        PrismaClient["Prisma ORM Client (lib/prisma.ts)"]
    end

    subgraph External ["External Services"]
        Postgres["Neon Serverless PostgreSQL"]
        GoogleOAuth["Google Cloud OAuth 2.0"]
        GeminiAPI["Google AI Studio (Gemini 3.5 Flash)"]
    end

    ReactApp --> QueryCoord
    ReactApp --> ApiClient
    ApiClient -->|HTTP Requests| ExpressProxy
    ExpressProxy -->|Rewrites /api/*| AppRouter
    AppRouter --> RateLimiter
    AppRouter --> NextAuth
    NextAuth --> GoogleOAuth
    AppRouter --> PrismaClient
    PrismaClient --> Postgres
    AppRouter -->|AI Prompts| GeminiAPI
```

### 1. Stack Specifications
- **Frontend:** React `19.0.1`, Vite `6.2.3`, TypeScript `5.8.2`, Tailwind CSS `4.1.14`, Lucide Icons `0.546.0`, Motion `12.23.24`.
- **Backend:** Next.js `16.2.9` (App Router, Webpack builder), NextAuth `5.0.0-beta.31`, `@auth/prisma-adapter` `2.11.2`, `@google/genai` `2.27.0`.
- **Database:** PostgreSQL (Neon Serverless Postgres / Prisma ORM `6.19.3`).
- **Proxy/Dev Harness:** Express `4.21.2` with `tsx` runner.

### 2. Cross-Tab State & Real-Time Coordination
Implemented via [QueryCoordinator.tsx](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/context/QueryCoordinator.tsx):
- Provides lightweight pub/sub query invalidation across 8 domain keys (`dashboard`, `calendar`, `tasks`, `habits`, `notes`, `captures`, `analytics`, `hierarchy`).
- **Window Focus Auto-Sync:** Debounced (4-second) event listener on `window.focus` and `document.visibilitychange` automatically refetches active queries when a user returns to the tab.

---

## H. Repository Structure

```
AMBIT-UNI/
├── package.json               # Root workspace scripts (concurrent dev, multi-tier build)
├── vercel.json                # Vercel deployment routing (backend service + frontend rewrite)
├── render.yaml                # Render deployment configuration
├── backend/                   # Next.js API & Database Service
│   ├── app/api/               # App Router REST API endpoints
│   │   ├── analytics/         # Productivity & completion analytics
│   │   ├── areas/             # Area CRUD & child counts
│   │   ├── auth/              # NextAuth route handler & logout
│   │   ├── brain/             # Gemini AI chat & smart analyze
│   │   ├── calendar/          # 42-day range-filtered temporal data
│   │   ├── dashboard/         # Timezone-aware operational briefing
│   │   ├── feedback/          # In-app user feedback submission
│   │   ├── habits/            # Habit CRUD, daily toggle & archival
│   │   ├── health/            # Liveness and database connectivity probe
│   │   ├── inbox/             # Captures CRUD, promotion & triage
│   │   ├── notes/             # Markdown notes CRUD, pinning & archival
│   │   ├── projects/          # Project CRUD, progress calculation & deletion
│   │   ├── settings/          # User settings & seed/reset operations
│   │   ├── sidebar/           # Lightweight hierarchy explorer tree
│   │   ├── subprojects/       # Subproject CRUD & promotion deletion
│   │   ├── tags/              # Global tag management
│   │   └── tasks/             # Task CRUD, reordering & scheduling
│   ├── lib/                   # Backend shared utilities & domain logic
│   │   ├── dateUtils.ts       # Timezone offsets, ISO parsers & YYYY-MM-DD tools
│   │   ├── deleteHierarchy.ts # Guarded Area/Project/Subproject deletion logic
│   │   ├── habitUtils.ts      # Habit log calculation & streak helpers
│   │   ├── noteUtils.ts       # Note serialization
│   │   ├── prisma.ts          # Singleton PrismaClient instance
│   │   ├── rateLimit.ts       # In-memory category-based rate limiter
│   │   └── verifyHierarchy.ts # Invariant checks for single-placement hierarchy
│   ├── prisma/
│   │   └── schema.prisma      # PostgreSQL schema & domain models
│   ├── auth.ts                # NextAuth configuration & callbacks
│   └── package.json           # Backend dependencies
├── frontend/                  # React + Vite Single Page Application
│   ├── src/
│   │   ├── components/        # View components & modals
│   │   │   ├── AnalyticsView.tsx
│   │   │   ├── BrainChat.tsx        # "Ask My Brain" Gemini drawer
│   │   │   ├── CalendarView.tsx
│   │   │   ├── CaptureComposer.tsx  # Floating intake bar
│   │   │   ├── DashboardView.tsx    # Daily Operational Briefing
│   │   │   ├── HabitsView.tsx
│   │   │   ├── InboxView.tsx        # Capture triage screen
│   │   │   ├── LoginPage.tsx        # Google sign-in screen
│   │   │   ├── NotesView.tsx
│   │   │   ├── PromoteCaptureModal.tsx
│   │   │   ├── SettingsView.tsx
│   │   │   ├── Sidebar.tsx          # Navigation & hierarchy explorer
│   │   │   ├── TasksView.tsx        # Global task backlog
│   │   │   └── WorkspaceView.tsx    # Scoped Area/Project/Subproject workspace
│   │   ├── context/
│   │   │   └── QueryCoordinator.tsx # Multi-key query invalidation & sync
│   │   ├── hooks/             # Custom React hooks (useTasks, useAreas, etc.)
│   │   ├── lib/
│   │   │   └── apiClient.ts   # Centralized type-safe HTTP client with timezone headers
│   │   ├── types.ts           # Frontend shared domain interfaces
│   │   ├── App.tsx            # Root view switcher & keyboard shortcuts
│   │   └── index.css          # Tailwind CSS v4 design tokens
│   ├── server.ts              # Express dev proxy server (serves frontend, proxies /api)
│   └── package.json           # Frontend dependencies
└── scratch/                   # Diagnostic scripts, E2E harnesses & integration tests
```

---

## I. Backend and API Reference

All routes require active user authentication (enforced by [rateLimit.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/lib/rateLimit.ts#L67)). Unauthenticated requests receive `401 Unauthorized`.

| Method | Endpoint | Purpose | Key Parameters / Body | Response / Status |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Health & DB check | None | `{ status: "ok", timestamp }` (200) |
| `GET` | `/api/dashboard` | Daily Operational Briefing | Headers: `x-timezone` | Aggregated briefing payload (200) |
| `GET` | `/api/inbox` | List unprocessed captures | `?includeTrashed=true` | Array of `Capture` objects (200) |
| `POST` | `/api/inbox` | Create raw capture | `{ content: string }` | Created `Capture` (201) |
| `POST` | `/api/inbox/[id]/promote` | Promote capture to entity | `{ target: "TASK"\|"NOTE"\|"HABIT", ...fields }` | `{ success: true, task/note/habit }` (200) |
| `DELETE` | `/api/inbox/[id]/trash` | Soft-delete capture | None | `{ success: true, capture }` (200) |
| `POST` | `/api/inbox/[id]/restore`| Restore trashed capture | None | `{ success: true, capture }` (200) |
| `GET` | `/api/tasks` | List tasks | `?status`, `?areaId`, `?projectId`, `?unassigned` | Array of normalized `Task` objects (200) |
| `POST` | `/api/tasks` | Create direct task | `{ title, priority, areaId, projectId, ... }` | Created `Task` (201) |
| `PATCH` | `/api/tasks/[id]` | Update task | `{ title, status, priority, areaId, ... }` | Updated `Task` (200) |
| `DELETE` | `/api/tasks/[id]` | Hard-delete task | None | `{ success: true, deletedId }` (200) |
| `POST` | `/api/tasks/reorder` | Update task orders | `{ orderedIds: string[] }` | `{ success: true }` (200) |
| `POST` | `/api/tasks/[id]/schedule`| Set scheduled date | `{ scheduledDate: "YYYY-MM-DD"\|null }` | Updated `Task` (200) |
| `GET` | `/api/notes` | List notes | `?areaId`, `?projectId`, `?unassigned`, `?search` | Array of `Note` objects (200) |
| `POST` | `/api/notes` | Create direct note | `{ title, content, areaId, projectId, tags }` | Created `Note` (201) |
| `PATCH` | `/api/notes/[id]` | Update note | `{ title, content, pinned, ... }` | Updated `Note` (200) |
| `DELETE` | `/api/notes/[id]` | Delete note | None | `{ success: true, deletedId }` (200) |
| `POST` | `/api/notes/[id]/pin` | Toggle pin status | None | Updated `Note` (200) |
| `GET` | `/api/habits` | List habits with logs | None | Array of `Habit` with 7-day log summaries (200) |
| `POST` | `/api/habits` | Create direct habit | `{ name, frequency, areaId }` | Created `Habit` (201) |
| `POST` | `/api/habits/[id]/toggle`| Toggle daily log | `{ date: "YYYY-MM-DD" }` | `{ success: true, logged: boolean }` (200) |
| `POST` | `/api/habits/[id]/archive`| Archive habit | None | `{ success: true }` (200) |
| `GET` | `/api/areas` | List life areas | `?includeArchived=true` | Array of `Area` with `_count` (200) |
| `POST` | `/api/areas` | Create new area | `{ name: string, description?: string }` | Created `Area` (201) |
| `DELETE` | `/api/areas/[id]` | Delete area (Decision 02) | None | `200 OK` or `409 Conflict` (if children exist) |
| `GET` | `/api/projects` | List projects | `?areaId`, `?status`, `?includeArchived` | Array of `Project` with progress (200) |
| `POST` | `/api/projects` | Create project | `{ name, areaId, targetDate, ... }` | Created `Project` (201) |
| `DELETE` | `/api/projects/[id]`| Delete project (Decision 06)| `?policy=preserve` or `?policy=destructive` | `{ success: true, deletedId, policy }` (200) |
| `POST` | `/api/subprojects` | Create subproject | `{ name, projectId }` | Created `SubProject` (201) |
| `DELETE` | `/api/subprojects/[id]`| Delete subproject (Decision 06)| None (auto-reparents tasks to parent project) | `{ success: true, reassignedToProjectId }` (200) |
| `GET` | `/api/sidebar` | Hierarchy tree | None | Array of `Area` with nested projects/subprojects (200) |
| `GET` | `/api/calendar` | Calendar items | `?start=YYYY-MM-DD&end=YYYY-MM-DD` | Tasks, habits, milestones in range (200) |
| `GET` | `/api/analytics` | Momentum & stats | `?timeRange=7days` | Velocity, trend, area progress (200) |
| `POST` | `/api/brain/chat` | AI contextual chat | `{ messages: [], items: [] }` | `{ text: string }` (200) |
| `POST` | `/api/brain/analyze` | AI capture analysis | `{ content: string, type?: string }` | `{ smartSummary, suggestedTags, ... }` (200) |
| `GET` | `/api/settings` | Get user settings | None | `Settings` object (200) |
| `POST` | `/api/settings/reset` | Seed demo data or clear | `{ mode: "seed" \| "clear" }` | `{ success: true }` (200) |

---

## J. Database and Data Integrity

### 1. Database Architecture & Providers
- **Engine:** PostgreSQL 16+ hosted on Neon Serverless PostgreSQL.
- **Connection Model:**
  - `DATABASE_URL`: Pooled connection string (for serverless runtime queries).
  - `DIRECT_URL`: Unpooled connection string (required by Prisma for schema migrations and CLI management).

### 2. Tenant Ownership and Data Isolation
Every data table incorporates `userId String`. All API queries enforce:
```typescript
where: { id, userId: session.user.id }
```
Cross-user access, even with a valid entity UUID, produces `404 Not Found` or `403 Forbidden`.

### 3. Deletion Rules & Data Preservation

| Model | Deletion Mechanism | Children Handling Rule |
| :--- | :--- | :--- |
| **Area** | Guarded Deletion (`deleteArea`) | **Strict Emptiness Guardrail (Decision 02):** Rejects deletion with `409 Conflict` if any projects, tasks, notes, or habits are attached. Must be manually emptied first. |
| **Project** | Policy Deletion (`deleteProject`) | **Explicit Policy Required (Decision 06):** Must provide `?policy=preserve` (unassigns child tasks/notes to standalone) or `?policy=destructive` (cascades deletion). |
| **SubProject** | Promoted Deletion (`deleteSubProject`) | **Zero-Loss Re-parenting (Decision 06):** All child tasks and notes are transactionally reassigned to the parent Project (`projectId = parent.id, subProjectId = null`). |
| **Capture** | Soft Delete | `trashedAt = new Date()`, `status = TRASHED`. Can be restored. |
| **Task / Note** | Hard Delete | Transactionally deletes task/note and tag join records. |
| **Habit** | Non-Destructive Archival | Sets `archivedAt = new Date()`. Preserves historical `HabitLog` rows. |

### 4. Transactional Integrity
Multi-entity operations are wrapped in `prisma.$transaction`:
- Capture promotion (creates entity + updates capture status atomically).
- Subproject deletion (updates child tasks + child notes + deletes subproject).
- Project preserve deletion (unassigns tasks + notes + deletes subprojects + deletes project).

---

## K. Current Implementation Status

| Feature / Module | Status | Implementation Evidence | Known Gaps / Limitations |
| :--- | :---: | :--- | :--- |
| **Google Authentication** | **Implemented** | [auth.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/auth.ts), `LoginPage.tsx` | Production deployment requires authorized origins configured in Google Cloud Console. |
| **Dashboard Operational Briefing** | **Implemented** | `DashboardView.tsx`, `/api/dashboard` | Responsive grid tuned for desktop/tablet; mobile view requires vertical stacking. |
| **Quick Capture Intake** | **Implemented** | `CaptureComposer.tsx`, `/api/inbox` | Captures write to `captures` table; requires triage to become first-class. |
| **Inbox & Capture Promotion** | **Implemented** | `InboxView.tsx`, `PromoteCaptureModal.tsx` | Promotion supports `TASK`, `NOTE`, `HABIT`. Project promotion is planned. |
| **Tasks Backlog & Filtering** | **Implemented** | `TasksView.tsx`, `/api/tasks` | Priority filters, area chips, inline assign modal all operational. |
| **Workspace View** | **Implemented** | `WorkspaceView.tsx`, Section Switcher | Supports Tasks, Notes, Habits switcher under selected hierarchy node. |
| **Life Area Hierarchy** | **Implemented** | `Sidebar.tsx`, `useAreas.ts`, `/api/areas` | Area deletion 409 conflict handling requires user-facing feedback banner. |
| **Project & Subproject Management** | **Implemented** | `useProjects.ts`, `deleteHierarchy.ts` | Project creation in sidebar collapses active area due to toggle bug (see Section M). |
| **Habit Tracking & 7-Day Grid** | **Implemented** | `HabitsView.tsx`, `/api/habits` | Weekly habits calculate compliance; streak history past 30 days is unindexed. |
| **Calendar Month View** | **Implemented** | `CalendarView.tsx`, `/api/calendar` | 42-day grid; drag-and-drop to unscheduled sidebar operational. |
| **Analytics Dashboard** | **Implemented** | `AnalyticsView.tsx`, `/api/analytics` | Momentum chart and velocity metrics calculated on demand. |
| **AI "Ask My Brain" Drawer** | **Implemented** | `BrainChat.tsx`, `/api/brain/chat` | Uses Gemini 3.5 Flash; falls back to offline mock mode if no API key set. |
| **Sidebar Action Icons** | **Partially Implemented** | `Sidebar.tsx` | Action buttons rely on CSS `group-hover:opacity-100`; invisible on touch devices. |
| **Global Spotlight Search** | **Planned** | None (Currently triggers `BrainChat`) | Planned standalone keyboard-driven instant fuzzy search. |

---

## L. Product Roadmap

### 1. Existing Foundations (To Preserve)
- Strict single-placement hierarchy model (`verifyHierarchy.ts`).
- Timezone-aware date boundaries and ISO serialization (`dateUtils.ts`).
- Guarded deletion rules protecting against accidental data destruction (`deleteHierarchy.ts`).
- Dual capture-and-promote data lifecycle.

### 2. Near-Term Priorities (Reliability, UX & Polish)
1. **Sidebar Interaction Fixes:**
   - Resolve Area deletion 409 Conflict silent swallowing by displaying an informative dialog with child counts.
   - Fix `handleCreateProject` in `Sidebar.tsx` to maintain folder expansion upon project creation.
   - Make action icons visible on touch viewports (`opacity-100 md:opacity-0 md:group-hover:opacity-100`).
2. **Global Spotlight Modal:**
   - Implement `Cmd+K` instant search dialog for jump-to-navigation across tasks, notes, and projects.
3. **Optimistic UI Updates:**
   - Implement client-side optimistic mutations in `useTasks` and `useHabits` to eliminate network round-trip visual lag.

### 3. Mid-Term Improvements
- **Project Milestones:** Visual Gantt / timeline representation within `WorkspaceView`.
- **Habit Streaks:** Long-term historical heatmap (GitHub-style 365-day habit matrix).
- **Rich Note Editor:** Rich-text or Block-based editing in `NotesView` (e.g., TipTap or Lexical).
- **Export & Backup:** 1-click JSON/Markdown full workspace export.

### 4. Long-Term Product Vision
- **Autonomous Thought Classification:** On capture, an embedded fine-tuned model predicts whether a capture is a task or note with >90% confidence, proposing instant 1-click promotion.
- **Smart Workload Balancing:** Calendar automatically proposes task scheduling slots based on overdue status, priority, and estimated duration.
- **Cross-Entity Semantic Graph:** Visualizing conceptual links between reference notes and project milestones.

---

## M. Known Issues and Technical Debt

### 1. Sidebar Action Icons Unresponsiveness (Under Investigation)
Documented in detail in [AMBIT_Sidebar_Interaction_Diagnosis_Report_v1.0.md](file:///C:/Users/bhave/.gemini/antigravity/brain/8089eb2b-484f-4bab-be49-dd807ddc0623/AMBIT_Sidebar_Interaction_Diagnosis_Report_v1.0.md):
- **Hover Invisibility (`opacity-0`):** Action buttons on Area and Project rows default to `opacity-0`. On touch devices or without direct hover, buttons cannot be seen or tapped. Tapping the row on mobile closes the sidebar drawer.
- **Area Deletion 409 Swallowed:** Deleting a non-empty Area returns HTTP 409 Conflict per Decision 02. `useAreas.ts` swallows the error without notifying the user, resetting the sidebar list and appearing unresponsive.
- **Project Creation Inversion Bug:** In `Sidebar.tsx` line 143, `handleCreateProject` calls `toggleNode("area:" + areaName)`. Because the Area was already open, this inverts it to `false`, immediately collapsing the folder and hiding the new project.
- **No Task Actions in Sidebar:** Tasks is a navigational tab only; no create/delete buttons exist on the sidebar item.

### 2. Client-Side Diff Synchronization (`useAreas.ts`)
`Sidebar.tsx` mutates an in-memory `AreaHierarchy[]` array and passes it to `onUpdateHierarchy`. In `useAreas.ts`, `syncHierarchy` diffs the array by string names against `rawHierarchyRef.current`. This is fragile when multiple nodes share identical names or when operations happen concurrently.

### 3. Date Handling Ambiguity
While `scheduledDate` uses clean `YYYY-MM-DD` strings, `dueDate` uses full UTC timestamps. In certain boundary timezones (e.g., UTC+12), due dates near midnight can shift displayed calendar days if not formatted through `dateUtils.ts`.

---

## N. Development and Contribution Guide

### 1. Prerequisites
- **Node.js:** `v18.0.0` or higher (`v20+` recommended).
- **PostgreSQL:** Local Postgres instance or cloud provider ([Neon](https://neon.tech), [Supabase](https://supabase.com)).
- **Google OAuth Credentials:** From Google Cloud Console.
- **Gemini API Key:** From Google AI Studio (optional; system falls back to mock mode if omitted).

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/HarshilChawda/AMBIT-UNI.git
cd AMBIT-UNI

# Install root, backend, and frontend dependencies automatically via postinstall
npm install
```

### 3. Environment Variable Configuration

Create `.env` in `backend/`:
```bash
# Database connection strings (Neon or local Postgres)
DATABASE_URL="postgresql://user:password@localhost:5432/ambit_dev?sslmode=require"
DIRECT_URL="postgresql://user:password@localhost:5432/ambit_dev?sslmode=require"

# NextAuth configuration
AUTH_SECRET="safe-random-32-char-secret-string-here"
AUTH_GOOGLE_ID="safe-placeholder-client-id.apps.googleusercontent.com"
AUTH_GOOGLE_SECRET="safe-placeholder-client-secret"
AUTH_URL="http://localhost:3000"

# Optional Gemini API key
GEMINI_API_KEY="safe-placeholder-gemini-key"
```

Create `.env` in `frontend/`:
```bash
APP_URL="http://localhost:3000"
GEMINI_API_KEY="safe-placeholder-gemini-key"
```

### 4. Database Initialization
```bash
# Push schema to development database
cd backend
npx prisma generate
npx prisma db push
```

### 5. Running Locally
From the root workspace directory:
```bash
npm run dev
```
- **Frontend / Express Proxy:** [http://localhost:3000](http://localhost:3000) (Access the app here).
- **Backend Next.js API:** [http://localhost:3001](http://localhost:3001).

### 6. Verification and Checks
```bash
# Check TypeScript compilation across backend and frontend
npm run lint --prefix backend
npm run lint --prefix frontend

# Run production build
npm run build
```

---

## O. AI Agent Instructions and Guardrails

Future AI agents operating within the AMBIT codebase **must strictly adhere** to the following fifteen rules:

1. **Read This Document First:** Do not assume standard generic Next.js or React patterns before understanding AMBIT's established architectural decisions.
2. **Preserve the Locked Hierarchy (Decisions 02, 06, 07, 09):**
   - The hierarchy is strictly `Area` $\rightarrow$ `Project` $\rightarrow$ `SubProject`.
   - Never add arbitrary hierarchy levels (e.g., "Sub-subprojects").
   - Enforce single direct placement: Tasks and Notes have only one foreign key populated (`areaId`, `projectId`, or `subProjectId`), with derived ancestor lookup.
   - Never link Habits to Projects or Subprojects. Habits belong exclusively to Areas or standalone.
3. **Guarded Deletions:**
   - Never implement automatic cascading deletion for Areas. Areas with active children must return `409 Conflict`.
   - Project deletion must require an explicit `preserve` or `destructive` policy.
   - Subproject deletion must transactionally re-parent tasks and notes to the parent project.
4. **Preserve Data Lifecycles:**
   - Do not bypass Inbox promotion for captures. Captures stay in `captures` table until promoted.
   - Do not delete a capture upon promotion; update its status to `PROMOTED` and link `promotedId`.
5. **Inspect Before Modifying:** Always inspect existing components, hooks, and API routes before proposing new code.
6. **Reuse Existing Utilities:**
   - Date handling: Use [dateUtils.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/lib/dateUtils.ts). Never parse raw timezone strings with ad-hoc regex.
   - API calls: Use [apiClient.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/lib/apiClient.ts).
   - Invalidation: Use [QueryCoordinator.tsx](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/context/QueryCoordinator.tsx).
7. **Type Safety & Synchronization:** When modifying Prisma models, always run `prisma generate` and update matching TypeScript interfaces in [frontend/src/types.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/types.ts).
8. **Tenant Isolation:** Every new database query must explicitly filter by `userId: session.user.id`.
9. **No Unsanctioned Database Migrations:** Never execute `prisma migrate dev`, `prisma migrate deploy`, or `prisma db push` on the production database (`neondb`) without explicit authorization.
10. **Zero Secrets in Code or Output:** Never hardcode, display, or commit database connection strings, auth secrets, or OAuth credentials.
11. **Test User Workflows:** Verification requires testing actual user interaction flows, not just verifying that TypeScript compiles.
12. **No Invented APIs:** Do not create duplicate endpoints when existing parameterized routes (`/api/tasks?unassigned=true`) suffice.
13. **Handle Edge Cases Gracefully:** Ensure offline/mock fallbacks exist for external APIs (e.g., Gemini).
14. **Document Architectural Decisions:** If a deliberate change is authorized, update this master document to maintain source-of-truth fidelity.
15. **Respect Git Branches:** Never push directly to `origin/main` without explicit user instruction.

---

## P. Glossary

- **Capture:** A raw, unprocessed string representing a thought, idea, or reminder recorded in the Inbox.
- **Inbox:** The transitional staging buffer where captures reside before being triaged or promoted.
- **First-Class Entity:** A fully formed, typed database record (`Task`, `Note`, or `Habit`) with dedicated status and metadata.
- **Promotion:** The transactional lifecycle transition converting a raw `Capture` into a `Task`, `Note`, or `Habit`.
- **Area:** An enduring life domain or sphere of responsibility (e.g., "Health", "Work") that is never completed.
- **Project:** A finite, goal-oriented initiative with a defined target date and completion criteria, nested inside an Area.
- **SubProject:** A milestone, module, or sub-phase nested inside a Project.
- **Standalone / Unassigned:** An entity not linked to any Area, Project, or Subproject.
- **Operational Briefing:** The daily situational summary on the Dashboard computed relative to the user's local timezone.
- **HabitLog:** An atomic database record asserting completion of a specific Habit on a specific calendar date (`YYYY-MM-DD`).
- **Workspace:** A scoped view in AMBIT focusing exclusively on the tasks, notes, and habits of a selected Area, Project, or Subproject.

---

## Q. Open Questions and Unverified Decisions

1. **Spotlight Search vs. Brain Chat:**
   - *Status:* `Cmd+K` is currently wired to open the "Ask My Brain" drawer (`BrainChat.tsx`).
   - *Question:* Should `Cmd+K` be converted to a traditional spotlight jump-to-item search dialog, reserving a separate shortcut (or button) for Brain Chat?
2. **Project Promotion from Inbox:**
   - *Status:* The `PromotedType` enum in `schema.prisma` includes `PROJECT`, but `POST /api/inbox/[id]/promote` currently restricts targets to `TASK`, `NOTE`, and `HABIT`.
   - *Question:* Should Inbox promotion be expanded to allow turning a raw capture directly into a new Project?
3. **Area Deletion Recovery Policy:**
   - *Status:* Area deletion is completely blocked if non-empty (Decision 02).
   - *Question:* Should an explicit cascade policy (similar to Project deletion's `policy=preserve`) be introduced in the future to allow bulk-unassigning an Area's contents with explicit confirmation?
4. **Mobile Navigation Gesture Model:**
   - *Status:* The sidebar drawer uses a button trigger and backdrop click to close.
   - *Question:* Should touch swipe gestures (swipe-from-left to open, swipe-to-close) be integrated via `motion`?

---

## R. Product Vision vs Current Implementation (Alignment Audit)

### 1. The Central Question: Architectural Integrity vs Implementation Drift

> **"Does the current AMBIT product actually behave like the personal operating system originally envisioned, or has implementation drift caused it to become something different?"**

**Verdict: Substantially Preserved Core Architecture with Targeted Implementation Drift**

AMBIT **does** behave like a true personal operating system at its foundational layer. It has not degenerated into a generic, flat to-do list or an unconstrained wiki. The core data structures enforce user isolation, strict single direct hierarchy placement ([verifyHierarchy.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/lib/verifyHierarchy.ts)), guarded deletion integrity ([deleteHierarchy.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/lib/deleteHierarchy.ts)), and clean separation between raw thought intake (`captures`) and structured first-class domain execution (`tasks`, `notes`, `habits`).

However, **implementation drift and functional gaps have compromised the intended user experience in four specific areas**:
1. **Habit System Drift:** The habit engine diverged from the vision of flexible recurring schedules (e.g. gym on Mon/Wed/Fri, review on Sun) into a coarse binary toggle: `DAILY` (strict daily adherence) vs. `WEEKLY` (an undifferentiated count of any $N$ days in an ISO week). There is currently zero schema, API, or UI support for scheduling specific weekdays.
2. **Capture Type Discard in Quick Intake:** While the Dashboard and floating intake bar allow users to choose "Task", "Note", or "Habit", the backend `captures` table lacks an intended type field. The user's selection is discarded upon capture, causing every item to enter the Inbox as an untyped capture defaulting to "Task" during triage.
3. **Workspace Completeness (Area Projects Invisibility):** An Area was envisioned as a comprehensive domain dashboard housing its direct tasks, notes, habits, *and* its child Projects. In [WorkspaceView.tsx](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/components/WorkspaceView.tsx), child Project cards are completely omitted; users can only discover or open projects by referencing the left sidebar tree.
4. **Analytics Historical Recovery vs Reality:** Early demo iterations relied on attractive hardcoded simulations (sine-wave velocity graphs, simulated blockers, fallback project progress) to present an idealized dashboard. Milestone 2.6 successfully connected the 9 Bento cards to real PostgreSQL data, but left empty states sparse and forward-looking suggestions ("Next Week", "Attention Required") relying on basic heuristics.

---

### 2. Product Alignment Scorecard

| Product Requirement | Intended Behaviour | Current Implementation | Status | Gap / Evidence |
| :--- | :--- | :--- | :---: | :--- |
| **Dashboard Quick Capture** | Capture raw thoughts from Dashboard as Task, Note, or Habit with intended type preserved for Inbox triage. | Intake writes to `POST /api/inbox`. Intended type is discarded because `Capture` model lacks an `intendedType` column. Always displays as "Task" in triage. | **Partially Aligned** | [backend/app/api/inbox/route.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/app/api/inbox/route.ts#L78-L84). Type selection in [DashboardView.tsx](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/components/DashboardView.tsx#L41) is lost. |
| **Inbox Capture Staging** | Temporary buffer holding unprocessed thoughts without cluttering active entity views. | Captures are isolated in `captures` table with `status: INBOX`. Hidden from Tasks, Notes, and Habits views until promoted. | **Aligned** | Fully verified in [schema.prisma](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/prisma/schema.prisma#L158) and [InboxView.tsx](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/components/InboxView.tsx). |
| **Task Promotion** | Concurrency-safe promotion converting a Capture into an active Task while retaining historical link. | Atomic transaction (`prisma.$transaction`) claims capture (`status = PROMOTED`), creates `Task`, sets `promotedType = TASK` and `promotedId = task.id`. Idempotent. | **Aligned** | [backend/app/api/inbox/[id]/promote/route.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/app/api/inbox/[id]/promote/route.ts#L187-L263). |
| **Note Promotion** | Promote Capture into a markdown Note with title, content, tags, and hierarchy. | Atomic transaction claims capture and creates `Note`, linking `promotedType = NOTE` and `promotedId = note.id`. | **Aligned** | [backend/app/api/inbox/[id]/promote/route.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/app/api/inbox/[id]/promote/route.ts#L297-L350). |
| **Habit Promotion** | Promote Capture into an Area Habit or standalone Habit. Rejects Project assignment (Decision 09). | Atomic transaction creates `Habit`. Rejects invalid hierarchy (`verifyHabitHierarchy`). Links `promotedType = HABIT`. | **Aligned** | [backend/app/api/inbox/[id]/promote/route.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/app/api/inbox/[id]/promote/route.ts#L368-L430). |
| **Deferred Assignment** | Unpromoted captures stay in Inbox. Unassigned promoted entities stay unassigned without bouncing back to Inbox. | Standalone entities have `areaId = null, projectId = null, subProjectId = null`. They render in global backlog views under "Unassigned" chips. Never return to Inbox. | **Aligned** | Verified in `TasksView.tsx` and `NotesView.tsx`. |
| **Direct Entity Creation** | Direct creation in Tasks, Notes, Habits, or Workspaces creates first-class entities immediately without touching Inbox. | Direct creation forms call `createTask`, `createNote`, and `addHabit` directly via API. Captures table is completely bypassed. | **Aligned** | Verified in `TasksView.tsx`, `NotesView.tsx`, `HabitsView.tsx`, and `WorkspaceView.tsx`. |
| **Area Workspaces** | Workspace dashboard showing direct tasks, direct notes, direct habits, and Project cards. | Shows direct tasks, direct notes, and direct habits. **Does NOT render Project cards** inside the Area workspace canvas. | **Partially Aligned** | [WorkspaceView.tsx](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/components/WorkspaceView.tsx#L485-L525) lacks child Project cards. Projects only visible in Sidebar. |
| **Project Workspaces** | Shows direct Project tasks, direct notes, and subprojects filter/list. Useful without subprojects. | Renders direct tasks and direct notes cleanly. Subprojects render as a filter strip when present. Fully functional with 0 subprojects. | **Aligned** | [WorkspaceView.tsx](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/components/WorkspaceView.tsx#L575-L600). |
| **Direct Project Tasks & Notes** | Tasks and notes can attach directly to a Project without requiring a Subproject. | Single direct placement rule stores `projectId` on Task/Note with `subProjectId = null`. Displays in Project workspace. | **Aligned** | Verified in `verifyHierarchy.ts` and `WorkspaceView.tsx`. |
| **Optional Subprojects** | Subprojects subdivide complex projects. Tasks/notes can attach to a Subproject. | Nested under Project. Deleting a subproject transactionally re-parents all child tasks/notes to the parent project (Decision 06). | **Aligned** | [backend/lib/deleteHierarchy.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/lib/deleteHierarchy.ts#L255-L305). |
| **Global Backlog Views** | Global Tasks and Notes views show all entities (assigned and unassigned) without duplication. | `TasksView.tsx` and `NotesView.tsx` query global endpoints with chip filters (All, Unassigned, by Area). Zero record duplication. | **Aligned** | Verified in `TasksView.tsx` and `NotesView.tsx`. |
| **Habit Recurring Schedules** | Support daily habits AND habits scheduled on specific selected weekdays (e.g., Mon/Wed/Fri). | Only supports `DAILY` and `WEEKLY` (generic $N$ days/week count). **No weekday selection** (cannot schedule Mon/Wed/Fri specifically). | **Broken / Drift** | [schema.prisma](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/prisma/schema.prisma#L308-L328) & [habitUtils.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/lib/habitUtils.ts#L134-L228). |
| **Habit Completion & Streaks** | Track daily completions with timezone accuracy. Unique daily logs. Accurate streak calculations. | `HabitLog` enforced unique per `(habitId, date)`. Local timezone dates computed via `getUserLocalToday`. Streaks calculate daily/weekly runs. | **Aligned** | [backend/lib/habitUtils.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/lib/habitUtils.ts#L47-L105) & `HabitLog` model. |
| **Calendar Integration** | 42-day calendar month view integrating scheduled tasks, due dates, project milestones, and habit logs. | `GET /api/calendar` aggregates all temporal entities in range. Drag-and-drop scheduling of unscheduled tasks supported. | **Aligned** | [backend/app/api/calendar/route.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/app/api/calendar/route.ts) & `CalendarView.tsx`. |
| **Historical Analytics Concept** | 9 Bento cards: Life Focus, Momentum, Active Projects, Stuck Projects, Habit Heatmap, Unassigned, This Week, Attention, Next Week. | Preserved all 9 Bento cards in `AnalyticsView.tsx`. Upgraded from early fake/simulated data to real PostgreSQL aggregations in `/api/analytics`. | **Aligned (Upgraded)** | [backend/app/api/analytics/route.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/app/api/analytics/route.ts) & [AnalyticsView.tsx](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/components/AnalyticsView.tsx). |
| **Search and Filtering** | Instant multi-entity global spotlight search and contextual filtering. | Contextual in-view filtering is robust. `Cmd+K` is currently bound to "Ask My Brain" AI chat rather than a global search dialog. | **Partially Aligned** | In-view filters work; global spotlight modal is planned. |

---

### 3. Deep-Dive Audit: Capture System & Intake Consistency

#### A. Intended Lifecycle vs Observed Reality
In the original product vision, capture is the **universal gateway for raw thoughts**:
1. User types in Dashboard Quick Capture, selects "Habit", and submits.
2. The capture enters the Inbox with an indication that the user intended it as a Habit.
3. During triage, `PromoteCaptureModal` opens with "Habit" already preselected, prompting for frequency and Area.
4. On promotion, a first-class `Habit` record is created, and the `Capture` status transitions to `PROMOTED`.

#### B. The Type-Discard Flaw
In the current implementation:
- [DashboardView.tsx](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/components/DashboardView.tsx#L41) provides a type selector: `'Task' | 'Note' | 'Habit'`.
- Submitting passes the type to [App.tsx](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/App.tsx#L265) $\rightarrow$ `createCapture(content, cType)`.
- However, [backend/app/api/inbox/route.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/app/api/inbox/route.ts#L78-L84) inserts only `userId`, `content`, and `status = INBOX` into Prisma. The database table `captures` contains no column for `type` or `intendedType`.
- When [InboxView.tsx](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/components/InboxView.tsx) fetches captures via `GET /api/inbox`, the endpoint returns a legacy fallback attribute `type: "Task"`.
- As a result, opening `PromoteCaptureModal.tsx` **always defaults to Task**, discarding the user's conscious decision during capture.

#### C. Promotion Integrity & Idempotency
On the execution side, promotion is exceptionally robust:
- Handled in [backend/app/api/inbox/[id]/promote/route.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/app/api/inbox/[id]/promote/route.ts).
- Uses `prisma.$transaction` with a concurrency claim:
  ```typescript
  const claim = await tx.capture.updateMany({
    where: { id: captureId, userId, status: CaptureStatus.INBOX },
    data: { status: CaptureStatus.PROMOTED, promotedType: target },
  });
  ```
- If the claim fails or the capture is already promoted, `resolveExistingPromoted` returns the existing promoted entity with `alreadyPromoted: true`.
- If an unhandled exception occurs during promotion, the transaction rolls back, leaving the capture safely in `INBOX`.
- The original Capture is never deleted; its `promotedId` and `promotedType` are permanently recorded.

#### D. Direct Creation Independence
Direct creation from dedicated views (`TasksView` "+ New Task", `NotesView` "+ New Note", `HabitsView` "+ New Habit", `WorkspaceView` "+ Add Task") bypasses the `captures` table entirely. It directly creates active first-class entities with user-selected hierarchy foreign keys. There is zero redundant capture creation.

---

### 4. Deep-Dive Audit: Hierarchy & Workspace Visibility

#### A. Single Direct Placement Invariant (Decisions 02 & 07)
The backend enforces that every Task and Note has exactly one foreign key populated:
- Standalone: `areaId = null, projectId = null, subProjectId = null`
- Area: `areaId = area.id, projectId = null, subProjectId = null`
- Project: `areaId = null, projectId = project.id, subProjectId = null`
- SubProject: `areaId = null, projectId = null, subProjectId = subProject.id`

#### B. Workspace Filtering Verification
In [WorkspaceView.tsx](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/components/WorkspaceView.tsx#L86-L103):
- **Area Workspace:** Renders only direct Area tasks (where `projectId === null && subProjectId === null`).
- **Project Workspace:** Renders only direct Project tasks (where `subProjectId === null`). If the project contains subprojects, a filter strip allows toggling between "All Tasks", "Direct Tasks", or specific subprojects.
- **Subproject Workspace:** Renders only tasks matching that specific subproject.
- **Descendant Non-Duplication:** Verified. A subproject task does NOT duplicate under the direct tasks list of the parent Project or Area.

#### C. The Missing Area Projects Gap
The primary deviation in hierarchy experience is in the Area workspace canvas:
- In the original product ideation, an Area workspace acts as the master operational hub for that life domain, presenting its Projects as interactive cards alongside its direct tasks, notes, and habits.
- In [WorkspaceView.tsx](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/components/WorkspaceView.tsx), the Area canvas only renders the Section Switcher for Tasks, Notes, and Habits. Child Projects are completely absent from the canvas. Users can only see or access projects via the left sidebar tree.

---

### 5. Deep-Dive Audit: Habit System & Recurring Schedules

#### A. The Recurring Schedule Vision vs Actual Implementation
The product vision specifies that habits must support **granular recurring schedules**, such as alternating gym days:
- Monday: Push
- Tuesday: Rest
- Wednesday: Pull
- Thursday: Rest
- Friday: Legs
- Saturday: Core
- Sunday: Rest

#### B. The Implementation Gap
1. **Database Schema:** [schema.prisma](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/prisma/schema.prisma#L308-L328) contains:
   ```prisma
   enum HabitFrequency {
     DAILY
     WEEKLY
   }
   model Habit {
     frequency         HabitFrequency @default(DAILY)
     targetDaysPerWeek Int?
     ...
   }
   ```
   There is **no column** for `weekdays`, `daysOfWeek`, or schedule bitmasks.
2. **Frontend UI:** In [HabitsView.tsx](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/frontend/src/components/HabitsView.tsx#L709-L730), the frequency picker is a binary toggle: `[ Daily | Weekly ]`. There are no weekday selector chips (M, T, W, T, F, S, S).
3. **Backend Logic:** In [habitUtils.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/lib/habitUtils.ts#L134-L228), `calculateWeeklyStreak` treats a `WEEKLY` habit simply as *"did the user log $\ge \text{targetDaysPerWeek}$ distinct days between Monday and Sunday?"*.
4. **Dashboard Inaccuracy:** The Dashboard "Habits Snapshot" displays all active habits every day. If a user has a habit intended only for Mon/Wed/Fri, it still appears as an unchecked obligation on Tuesday, Thursday, Saturday, and Sunday, distorting daily focus.

#### C. Proposed Compatible Implementation (Zero Schema Migration)
To align with the product vision without altering database schema:
1. **Metadata Storage:** Use the existing optional `description: String? @db.Text` field on `Habit` to store schedule configuration as structured metadata (e.g., JSON prefix: `{"days": [1, 3, 5]}` where 1 = Monday).
2. **UI Update:** Add a 7-day weekday selector chip row in `HabitsView.tsx` when frequency is set to `Weekly`.
3. **Daily Filtering:** In `GET /api/dashboard`, filter the daily habits snapshot so weekly scheduled habits only appear on their active weekdays.
4. **Streak Calculation:** Update `habitUtils.ts` to evaluate compliance strictly against scheduled days, ignoring non-scheduled rest days.

---

### 6. Deep-Dive Audit: Analytics Recovery & Historical Preservation

#### A. Archeological Discovery from Git History
Inspection of git history (`git log -p frontend/src/components/AnalyticsView.tsx`) revealed:
- **Initial Baseline (Commit `cdd688e` / `46e007c`):**
  - Created a massive 1,033-line component defining **9 Bento cards**:
    1. *Life Focus:* Area progress bars.
    2. *Momentum:* Dynamic velocity wave with time-range controls (7D, 14D, 1M, 3M).
    3. *Active Projects:* Project progress meters.
    4. *Why Am I Stuck?:* Identifies the project with the lowest completion rate and lists blocking incomplete tasks with 1-click completion.
    5. *Habit Consistency:* Dot matrix heatmap.
    6. *Unassigned Thoughts:* Tally of raw captures + unassigned tasks + unassigned notes.
    7. *This Week:* Velocity summary (completed, created, habit rate).
    8. *Attention Required:* Alerts for projects/habits cold for $\ge 3$ or $\ge 7$ days.
    9. *Next Week:* Forward-looking prescriptive actions (Schedule, Delegate, Focus).
  - *The Limitation:* Because backend APIs were not yet built, the component relied on hardcoded simulated data (`simulatedBlockers`, `Math.sin(...)` waves, `fallbackProjects = ['Frontend', 'Backend']`).
- **Milestone 2.6 Refactoring (Commit `0d757c0` & `0d2f2f7`):**
  - Built a comprehensive backend aggregation engine in [backend/app/api/analytics/route.ts](file:///C:/Users/bhave/OneDrive/Documents/GitHub/AMBIT-UNI/backend/app/api/analytics/route.ts) that executes real PostgreSQL queries across `tasks`, `habits`, `habit_logs`, `areas`, `projects`, and `captures`.
  - Replaced fake sine-wave math with true `completedAt` timestamps grouped by user timezone.
  - Replaced hardcoded project fallbacks with real user projects.

#### B. Preservation Status
The **entire previous 9-Bento Card Analytics concept is intact and fully preserved** in the current codebase. It has been successfully upgraded from a mock visual prototype into a real data-driven analytics engine.

#### C. Remaining Analytical Gaps
1. **Cold Item Thresholds:** "Attention Required" (Card 8) currently checks if a project has had no completions in the past 7 days. If a user is on a legitimate break, it flags false-positive cold alerts.
2. **Next Week Recommendations:** Card 9 currently generates recommendations using simple rule-based heuristics based on unassigned count and stuck projects. Future iterations should connect this to Gemini AI synthesis.

---

### 7. Prioritized Gap List

To achieve complete alignment between the original product vision and the production codebase, the following prioritized roadmap is established:

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                           PRIORITIZED ALIGNMENT ROADMAP                          │
├──────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│  [ Priority 1: Core Capture & Promotion Reliability ]                            │
│  • Add intended type persistence to captures table / intake endpoint.            │
│  • Preselect intended type in PromoteCaptureModal.                               │
│  • Fix sidebar Area deletion 409 error swallowing (display user feedback).       │
│  • Fix sidebar Project creation folder collapse inversion bug.                   │
│                                                                                  │
│  [ Priority 2: Hierarchy & Workspace Completeness ]                              │
│  • Render Project cards inside Area workspaces in WorkspaceView.                 │
│  • Make sidebar action buttons permanently accessible on touch/mobile devices.   │
│                                                                                  │
│  [ Priority 3: Recurring Habit Scheduling ]                                      │
│  • Add weekday selector chips (M, T, W, T, F, S, S) to HabitsView.              │
│  • Store schedule metadata and evaluate compliance against scheduled days.       │
│  • Filter Dashboard habits snapshot so habits only appear on active days.        │
│                                                                                  │
│  [ Priority 4: Analytics Polish & Zero-State UX ]                                │
│  • Improve empty-state onboarding graphics for fresh workspaces in AnalyticsView.│
│  • Tune cold-item thresholds and advance Next Week heuristic intelligence.       │
│                                                                                  │
│  [ Priority 5: Secondary Enhancements ]                                          │
│  • Global spotlight search dialog (Cmd+K).                                       │
│  • Project promotion directly from Inbox captures.                               │
│                                                                                  │
└──────────────────────────────────────────────────────────────────────────────────┘
```


---

## S. Future Intelligence & Product Evolution

> **Classification:** Long-Term Vision, Architectural Roadmap, and Strategic Intelligence Blueprint  
> **Status:** Conceptual & Forward-Looking Reference (Distinguishes between implemented baseline and planned/exploratory capabilities)

---

### 1. AMBIT's Long-Term Vision

AMBIT aims to evolve from a personal productivity and organization system into an **intelligent personal operating system**.

Its fundamental purpose is not merely to store tasks, notes, habits, and projects. It should understand how these entities relate to each other and actively help users **capture, organize, plan, execute, reflect, and adapt**.

#### The Core Philosophy
> **"AMBIT should not simply store information. It should understand the relationships between that information and help users act on it."**

In standard productivity software, tools function as passive, static databases. The user must supply 100% of the cognitive overhead: remembering where a note was filed, determining which project a new task belongs to, noticing that a daily habit has slipped for two weeks, recognizing that three different tasks across two projects are redundant, and manually rescheduling overdue tasks when life disrupts a rigid weekly plan.

AMBIT is designed to systematically dismantle this cognitive overhead. By combining structured domain modeling (Areas, Projects, Tasks, Notes, Habits) with contextual intelligence, AMBIT transforms from a passive storage bin into an active cognitive partner. It preserves user agency and human judgment while eliminating the manual friction of organizing, synthesizing, and reconciling commitments.

---

### 2. The AMBIT Intelligence Loop

The cognitive architecture of AMBIT is structured around a continuous six-stage feedback loop:

1. **CAPTURE** — Rapid, frictionless intake of raw thoughts, commitments, ideas, reference notes, tasks, and habit intentions across mobile, desktop, voice, and web inputs.
2. **UNDERSTAND** — Contextual AI analysis that parses unstructured input, detects user intent, infers entity types (Task vs. Note vs. Habit vs. Project), extracts deadlines, and discovers relationships with existing workspace data.
3. **ORGANIZE** — Information is structured into first-class domain models (Tasks, Notes, Habits) and mapped to the user's hierarchy (Areas, Projects, and optional Subprojects) with human-in-the-loop confirmation.
4. **EXECUTE** — The system assists the user during active focus: prioritizing daily actions, providing focused time blocks, surfacing contextual reference notes, and tracking habit completion.
5. **LEARN** — Behavioral analytics continuously examine historical activity, completion velocity, overdue rates, habit adherence curves, and time allocation across life Areas.
6. **ADAPT** — Armed with historical patterns and current constraints, AMBIT suggests intelligent schedule adjustments, reconciles missed commitments, highlights decaying projects, and refines future planning recommendations.

```mermaid
flowchart TD
    C["1. CAPTURE: Thoughts, commitments, ideas, notes, tasks, habits"]
    U["2. UNDERSTAND: Intent, context, entity types, relationships"]
    O["3. ORGANIZE: Tasks, Notes, Habits, Areas, Projects"]
    E["4. EXECUTE: Prioritization, scheduling, execution, completion"]
    L["5. LEARN: Activity analysis, recurring patterns, velocity"]
    A["6. ADAPT: Plan reconciliation, recommendations, adaptive schedules"]

    C --> U
    U --> O
    O --> E
    E --> L
    L --> A
    A -.->|"Continuous Feedback"| C
    A -.->|"Plan Reconciliation"| E
```

> [!IMPORTANT]
> **Architectural Clarity:** The Intelligence Loop represents the **long-term conceptual target** of AMBIT's architecture. It is not a claim that every stage is currently automated. In the current production baseline (`3b8c7b6`), stages 1, 3, and 4 are driven by deterministic human workflows, stage 5 is powered by deterministic PostgreSQL analytics queries, and stage 2 has an early experimental prototype (`/api/brain/ask`). Automation of the full loop is planned across the intelligence roadmap.

---

### 3. Future Product Capabilities

The future intelligence layer of AMBIT comprises ten specialized capability domains (A through J). Each capability is grounded in real workspace data and designed with strict boundaries to preserve user trust.

#### A. AMBIT Brain — Context-Aware AI Assistant
- **Concept:** A centralized, workspace-aware AI assistant that understands the user's complete AMBIT environment.
- **Context Boundaries:** The assistant reasons across the full spectrum of user data:
  - Tasks and deadlines (including priority, status, and historical completion times).
  - Notes and stored knowledge artifacts (including tags and pinned items).
  - Habits and recurring routines (including compliance streaks and schedule patterns).
  - Areas and enduring life responsibilities.
  - Projects and Subprojects (milestones, active vs. stuck states).
  - Calendar horizons and activity history.
  - Previous decisions, meeting notes, and unfinished commitments.
- **Representative User Interactions:**
  - *"I have too much going on this week. What can I safely push back without derailing active projects?"*
  - *"What should I focus on today given my energy, deadlines, and habit schedule?"*
  - *"What is blocking my active Projects in the 'Engineering' Area?"*
  - *"Summarize everything related to my 'Career' Area from the last 90 days."*
- **Grounding Principle:** The assistant must construct answers strictly from real workspace data via retrieval-augmented generation (RAG). It must never hallucinate commitments, fabricate dates, or invent context.
- **Current vs. Planned Status:** Currently, `/api/brain/ask` provides a basic prototype that retrieves limited Task and Note records for Gemini Q&A. The full multi-entity, relational reasoning brain described here is a **Planned (P1)** capability.

#### B. Intelligent Capture
- **Concept:** Evolution of thought intake far beyond basic single-line text entry, turning capture into a zero-friction ingestion funnel.
- **Multi-Modal Input Channels:**
  - Natural-language quick text entry (with inline date, priority, and hierarchy parsing).
  - Voice capture with automated server-side transcription and semantic structuring.
  - System-level share extensions (sharing web pages, text snippets, or links from iOS/Android/macOS/Windows into AMBIT).
  - Clipboard paste and document ingestion (pasting meeting notes, email threads, or markdown drafts).
- **Automated Entity Classification:** The system determines whether incoming unstructured content represents an actionable Task, a reference Note, a recurring Habit, a multi-step Project candidate, or an ephemeral reminder.
- **Hierarchy Proposal:** The capture engine proposes the most probable Area, Project, or Subproject placement based on semantic similarity to existing workspace nodes. If ambiguous, it queues the item for user clarification in the Inbox rather than guessing incorrectly.
- **Human-in-the-Loop Safeguard:** Users maintain ultimate authority. Classification and hierarchy proposals are presented as smart pre-selections during promotion or quick-capture confirmation.

#### C. Contextual Intelligence
- **Concept:** Automated discovery of relational links between disparate entities across the user's workspace, breaking down organizational silos.
- **Relational Discovery Patterns:**
  - **Notes to Projects:** Automatically surfaces meeting notes, research snippets, or reference documents that mention or relate to an active Project.
  - **Tasks from Note Decisions:** Identifies action items embedded within note markdown and prompts the user to convert them into linked Tasks.
  - **Habits Supporting Areas:** Maps recurring routines (e.g., "Daily Code Review", "Morning Workout") to their parent Areas (e.g., "Craft & Career", "Health & Vitality"), measuring how habits reinforce life responsibilities.
  - **Deduplication & Collision Detection:** Detects duplicate or near-identical commitments created across different Projects or Inbox captures.
  - **Dormancy & Decay Detection:** Identifies Projects that have had zero task activity or note updates for 30+ days while remaining marked "ACTIVE".
  - **Capture Association:** Connects incoming raw captures to ongoing initiatives before they are promoted.
- **Safeguard:** Contextual links are suggested as non-intrusive annotations; the system never alters user-defined hierarchy or creates duplicate entities without explicit consent.

#### D. Personal Planner
- **Concept:** An adaptive planning engine that transforms static task lists into realistic, achievable execution plans.
- **Core Capabilities:**
  - **Weekly Plan Generation:** Synthesizes deadlines, project milestones, and recurring habits into a coherent, balanced weekly itinerary.
  - **Intelligent Time Blocking:** Suggests realistic time allocations for high-priority tasks based on historical completion velocity.
  - **Overload & Bottleneck Detection:** Alerts the user when a single day has accumulated more estimated task hours than available working capacity.
  - **Habit Integration:** Automatically reserves space for scheduled recurring habits (e.g., gym sessions on Mon/Wed/Fri) so tasks are not scheduled over personal routines.
  - **Dynamic Prioritization:** Re-ranks tasks by calculating composite urgency based on hard deadlines, project dependencies, and area importance.
- **Plan Reconciliation (Essential Capability):** When life intervenes and commitments slip, standard apps accumulate demoralizing piles of red overdue badges. AMBIT's planner performs **Plan Reconciliation**: it calculates the delta between intended commitments and actual execution, surfaces the realistic consequences, and proposes an adjusted, guilt-free recovery plan that redistributes slipped tasks across upcoming days.
- **Safeguard:** The planner is strictly advisory. It never rearranges user dates, reschedules commitments, or alters priorities without explicit user confirmation.

#### E. Adaptive Habit Intelligence
- **Concept:** Advancing the habit system from a binary checkbox logger into an adaptive behavioral intelligence framework.
- **Foundation:** Built directly upon the P0 requirement of robust recurring habit scheduling (supporting strict daily routines as well as selected-weekday schedules like Mon/Wed/Fri).
- **Behavioral Analysis Capabilities:**
  - **Consistency & Adherence Curves:** Measures completion consistency against scheduled target days, identifying sustained streaks versus sporadic bursts.
  - **Missed-Day Pattern Recognition:** Pinpoints recurring failure modes (e.g., detecting that a workout habit is consistently missed on Thursday afternoons or after late-running project deadlines).
  - **Frequency Optimization:** Recommends realistic frequency adjustments when a habit's target proves unsustainable (e.g., suggesting a reduction from 6 days/week to 4 days/week to build consistency before scaling up).
  - **Habit Drift Detection:** Alerts the user when a previously solid routine begins experiencing gradual micro-slippage before the streak fully collapses.
  - **Area Health Alignment:** Evaluates whether habit consistency correlates with project execution momentum within the same Area.
- **Concrete Example:** AMBIT notices that over the past four weeks, the user's 'Deep Work Meditation' habit has a 0% completion rate on Fridays. AMBIT displays the empirical chart, notes that Friday calendar load is 40% higher than average, and suggests shifting the Friday habit to Saturday morning or shortening its duration.
- **Safeguard:** Strict adherence to data-driven empirical observation. The system must never make unsupported psychological or emotional assertions; all recommendations must link directly to verifiable completion logs.

#### F. Analytics 2.0 — Behavioural Intelligence
- **Concept:** Elevating AMBIT's analytics from descriptive retrospection into explanatory, diagnostic, and prescriptive intelligence.
- **Preservation of Canonical Baseline:** Analytics 2.0 strictly preserves and builds upon the **9-Bento-Card architecture** established in Milestone 2.6 and verified in Section R:
  1. *Weekly Task Velocity* (Throughput trend)
  2. *Completion Rate & Execution Ratio* (Ratio of created vs. completed work)
  3. *Overdue Task Load & Lag* (Debt ratio)
  4. *Area Workload Distribution* (Life balance balance)
  5. *Habit Consistency & Recurrence Adherence* (Routine compliance)
  6. *High-Priority Focus Ratio* (Strategic vs. operational execution)
  7. *Task Priority Breakdown* (Urgent, High, Medium, Low composition)
  8. *Cold Items & Stuck Projects* (Dormancy and decay monitoring)
  9. *Next Week Predictive Recommendations* (Heuristic & AI planning horizon)
- **Behavioural Enhancements:**
  - **Velocity Trend Analysis:** Distinguishes between healthy sustainable throughput and unsustainable bursts that lead to fatigue.
  - **Debt Accumulation Tracking:** Tracks the rate at which overdue tasks are created versus resolved.
  - **Attention Heatmaps:** Visualizes where the user's actual time and task completions are allocated compared to their declared Area priorities.
  - **Decay Warnings:** Calculates the "half-life" of untouched projects and warns the user before strategic initiatives become permanently stalled.
  - **AI Explanations with Supporting Evidence:** When AMBIT identifies a trend (e.g., 'Velocity decreased by 25% this week'), it pairs the finding with verifiable causal evidence ('4 high-priority tasks in Project Alpha required 3x normal effort, and Habit compliance slipped by 30%').
- **Non-Negotiable Rule:** Never replace the existing Analytics implementation with a generic charting library or third-party dashboard template. The existing 9 Bento cards and their underlying PostgreSQL aggregation queries form the canonical identity of AMBIT Analytics.

#### G. Intelligent Inbox
- **Concept:** Transforming the Inbox from a passive holding queue into an intelligent, high-velocity decision-support clearinghouse.
- **Capabilities:**
  - **Duplicate Commitment Detection:** Flags when an incoming capture substantially overlaps with an existing task or project.
  - **Task Extraction from Unstructured Notes:** Analyzes long-form meeting notes or brainstorm captures in the Inbox and automatically extracts discrete action items for review.
  - **Contextual Target Suggestions:** Predicts the exact parent Project and Area for an incoming capture with confidence scoring.
  - **Project Incubation:** Identifies when an incoming capture is too complex to be a single Task and recommends promoting it into a full Project with sub-tasks.
  - **Habit Extraction:** Detects routine phrasing (e.g., 'Read 20 pages every night before bed') and suggests creating a recurring Habit rather than a one-off Task.
  - **Historical Cross-Referencing:** Alerts the user if a captured idea is similar to an idea captured and archived months earlier, resurfacing the previous context.

#### H. Project Intelligence
- **Concept:** A dedicated, contextual AI copilot embedded directly within individual Project workspaces.
- **Capabilities:**
  - **Project Status Synthesis:** Generates concise executive summaries of project status based on completed tasks, recent notes, and open commitments.
  - **Work Breakdown Structure (WBS) Generation:** Generates suggested task breakdowns for newly created projects or ambiguous milestones.
  - **Blocker & Dependency Diagnosis:** Identifies tasks that are blocking subsequent deliverables or tasks that have lingered in 'IN_PROGRESS' abnormally long.
  - **Associated Knowledge Synthesis:** Summarizes all meeting notes, design documents, and research records attached to the Project into a unified briefing.
  - **Automated Milestone Reports:** Generates structured progress updates formatted for external stakeholders or personal weekly reviews.
  - **Next-Action Recommendations:** Suggests the single most impactful next action to unblock a project.
- **Data Boundary:** Project Intelligence operates strictly within the context of the active Project and its parent Area; it does not leak unassociated project data.

#### I. Personal Memory and Knowledge Recall
- **Concept:** Associative semantic memory across the user's entire historical corpus of thoughts, decisions, notes, and completed work.
- **Natural Language Recall Queries:**
  - *"What was that business idea I had involving clothing and local manufacturing?"*
  - *"Find all notes and decisions related to our Q3 infrastructure migration."*
  - *"When was the last time I reviewed my personal financial plan, and what did I decide?"*
- **Underlying Capabilities:**
  - **Semantic Vector Search:** Deep embedding-based retrieval that finds relevant records even when exact keyword matches do not exist.
  - **Timeline-Based Recall:** Reconstructs the historical progression of an idea, project, or decision over time.
  - **Decision History Tracing:** Surfaces the recorded context, trade-offs, and rationale behind past architectural or personal decisions.
  - **Automated Topic Clustering:** Discovers emergent themes across unorganized notes and suggests structural groupings.
  - **Resurfacing Forgotten Commitments:** Surfaces high-value notes or non-urgent ideas that were captured months ago and never acted upon.
- **Epistemic Honesty:** The system must strictly distinguish between literal stored text (verbatim user quotes) and synthesized AI inferences.

#### J. What-if Planning
- **Concept:** A non-destructive hypothetical simulation sandbox that allows users to test schedule, habit, and project changes before committing them to real data.
- **Hypothetical Scenarios:**
  - *"What if I take on a new client project with a 3-week deadline starting Monday?"*
  - *"What happens if I increase my gym habit from 3 to 5 days a week?"*
  - *"What if I postpone Project Phoenix to next quarter?"*
  - *"What is the downstream impact if I move these four overdue tasks to next Tuesday?"*
- **Simulation Impact Analysis:** The simulator calculates the projected effect on:
  - Daily available time margins and focus bandwidth.
  - Deadlines and dependency collisions across other active projects.
  - Habit adherence feasibility and fatigue risk.
  - Overall Area balance and priority alignment.
- **Strict Sandbox Boundary:** What-if Planning operates entirely in client/ephemeral memory. It produces a comparative preview (e.g., 'Before vs. After') and never alters database records, schedules, or entities unless the user explicitly clicks 'Apply Plan'.

---

### 4. Experimental and Long-Term Possibilities

The following capabilities represent ambitious, long-term exploratory research directions for AMBIT. They are conceptual horizons rather than committed roadmaps:

1. **Life Timeline**
   - A panoramic, chronological visual tapestry charting major projects, key decisions, completed commitments, life transitions, and milestone achievements over months and years.
   - Allows users to zoom out from the daily weeds of task execution to view the broader arc of their personal and professional growth.

2. **Proactive AMBIT (Background Autonomous Agent)**
   - An intelligent background monitor that proactively identifies emerging bottlenecks, surfaces dormant high-value ideas, warns of impending habit drift, and flags scheduling conflicts *before* the user experiences friction.
   - Operates with strict notification throttling to prevent cognitive intrusion.

3. **Decision Journal**
   - A structured cognitive framework for documenting high-stakes decisions: capturing the initial problem statement, options considered, assumptions, emotional state, expected outcomes, and an automated prompt for retrospective review 30/90/180 days later.

4. **Spatial Workspace (Infinite Canvas)**
   - An alternative 2D visual layout engine where Areas, Projects, Notes, and Tasks exist as interconnected visual nodes on an infinite spatial plane.
   - Enables visual thinkers to organize their external brain through proximity, mind maps, and spatial clustering rather than hierarchical trees alone.

5. **Natural Language Operating System**
   - A unified conversational terminal interface where the entire AMBIT OS can be driven via fluid natural language commands (e.g., *"Archive all completed tasks in Project Web, promote the latest two Inbox captures into notes tagged #architecture, and clear my afternoon schedule"*).

6. **Personal Digital Twin**
   - A long-term probabilistic model of the user's personal productivity rhythm, daily energy curves, deep-work capacity, and task execution velocity.
   - Capable of running predictive simulations to determine optimal work rhythms and protect the user against chronic burnout.

---

### 5. Product Differentiation

AMBIT rejects the modern trend of superficial AI integration. It is not designed to be "another AI wrapper," a ChatGPT prompt pasted onto a to-do list, or a generic chatbot widget floating over an unorganized database.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                             AMBIT SYSTEM COHERENCE                               │
├──────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│   [ CONTEXT ] ────────── [ MEMORY ] ────────── [ HIERARCHY ]                     │
│         │                      │                      │                          │
│         ▼                      ▼                      ▼                          │
│   [ PLANNING ] ───────── [ EXECUTION ] ─────── [ INSIGHTS ]                      │
│         │                                             │                          │
│         └───────────────────► [ ADAPTATION ] ◄────────┘                          │
│                                                                                  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

#### The Seven Pillars of System Coherence
AMBIT's true differentiation lies in the tight, seamless integration across seven foundational dimensions:
1. **Context:** Awareness of the entire workspace state—tasks, notes, habits, deadlines, and life areas.
2. **Memory:** Long-term semantic recall of past ideas, decisions, and completed milestones.
3. **Hierarchy:** Disciplined structural organization connecting daily actions to enduring life responsibilities.
4. **Planning:** Realistic, capacity-aware schedule design that accounts for human limits.
5. **Execution:** Distraction-free daily focus interfaces that guide immediate action.
6. **Behavioural Insights:** Deep, empirical analytics that reveal actual operational patterns without judgment.
7. **Adaptation:** Dynamic plan reconciliation that adjusts commitments when reality diverges from expectations.

#### Unified Intelligence vs. Fragmented Point Solutions
In competing ecosystems, a user might use one app for habit tracking, a second for to-do lists, a third for project management, a fourth for markdown notes, and a fifth for conversational AI. This creates crippling context fragmentation. Even tools that combine features typically treat AI as an isolated side-panel feature that has no awareness of the user's habits or long-term areas.

AMBIT's intelligence operates **across the entire product as a cohesive nervous system**. When the AI helps you plan your day, it accounts for your habits, respects your project deadlines, references your meeting notes, and aligns with your life Areas—all within a single, unified data model.

---

### 6. The Nine Product Pillars

The architectural roadmap for AMBIT is organized into nine strategic pillars:

| # | Pillar Name | Core Purpose | Possible Capabilities | System Dependencies | Implementation Status |
|---|---|---|---|---|---|
| **1** | **AMBIT Brain** | Centralized workspace intelligence & reasoning | Cross-entity Q&A, context-aware focus briefing, area summaries, blocker identification | Core Data Model, Vector Embeddings, LLM Service | **Prototype** (`/api/brain/ask` baseline exists) |
| **2** | **Capture Intelligence** | Zero-friction multi-modal intake & classification | Voice capture, entity type detection, smart hierarchy suggestions, intent extraction | Audio Transcription API, NLP Classifier, Inbox API | **Planned (P1)** |
| **3** | **AMBIT Memory** | Long-term semantic recall & decision tracing | Semantic search, timeline recall, decision journal, topic clustering, forgotten item retrieval | Vector Database (pgvector), Embedding Model | **Planned (P1)** |
| **4** | **AMBIT Planner** | Adaptive schedule design & plan reconciliation | Weekly plan generation, time blocking, overload detection, guilt-free plan reconciliation | Task Scheduling Model, Habit Engine, Calendar API | **Planned (P2)** |
| **5** | **AMBIT Habits** | Recurring routines & behavioral adherence | Selected-weekday scheduling, streak tracking, drift detection, routine clustering | Habits DB Schema (P0 fix required), Habit Logs | **In Progress** (Daily/Weekly exists; Weekday schedule P0) |
| **6** | **Project Intelligence** | Project-scoped copilots & execution tracking | Status synthesis, work breakdown structure (WBS), blocker diagnosis, milestone reporting | Project Workspace Model, Task Tree, Note Associations | **Planned (P2)** |
| **7** | **AMBIT Insights** | Explanatory analytics & behavioral understanding | 9 Bento cards baseline, velocity curves, decay monitoring, data-grounded AI explanations | PostgreSQL Aggregations (Milestone 2.6 verified), Analytics API | **Baseline Implemented** (Explanatory AI planned) |
| **8** | **AMBIT Agent** | Autonomous background observation & recommendations | Proactive drift alerts, bottleneck warnings, stale capture reminders, conflict detection | Background Worker, Event Bus, Notification System | **Exploratory (P3)** |
| **9** | **AMBIT Simulation** | Non-destructive scenario modeling & digital twin | What-if plan testing, schedule impact analysis, capacity simulation, burn-out protection | In-Memory Sandbox Engine, Simulation Algorithms | **Exploratory (P3)** |

---

### 7. Suggested Development Priorities

The suggested development roadmap prioritizes core functional integrity before layering complex intelligence:

| Priority | Capability Domain | Architectural Rationale | Current Status |
|---|---|---|---|
| **P0** | **Reliable Capture & Hierarchy** | **Product Foundation:** Users must trust that captured thoughts are never lost, capture types are preserved, hierarchy placement is bulletproof, and deletion integrity is guaranteed. | *Partially Complete* (Capture type persistence & sidebar fixes identified in Section R) |
| **P0** | **Daily & Selected-Weekday Habits** | **Core Recurring Behaviour:** Recurring habits form the daily foundation of life operating systems. Supporting specific active weekdays (Mon/Wed/Fri) is essential for real human routines. | *In Progress* (Daily/Weekly exists; specific weekday scheduling urgently required) |
| **P0** | **Preserve Previous Analytics** | **Product Identity:** The 9-Bento-card Analytics experience established in Milestone 2.6 is central to AMBIT's value proposition and must be protected from regressions or generic replacements. | *Verified & Restored* (All 9 Bento cards verified against real PostgreSQL queries) |
| **P1** | **Context-Aware AI Brain** | **First Major Intelligence Layer:** Deliver genuine cross-entity conversational reasoning over Tasks, Notes, Habits, and Projects, upgrading `/api/brain/ask`. | *Planned* (Experimental prototype exists) |
| **P1** | **Intelligent Capture** | **Friction Reduction:** Automatic entity classification, voice intake, and smart hierarchy proposals to maximize intake velocity. | *Planned* |
| **P1** | **Semantic Search & Recall** | **Knowledge Utility:** Make historical notes, captures, and decisions instantly discoverable via semantic vector search. | *Planned* |
| **P2** | **Project Intelligence** | **Contextual Reasoning:** Embed dedicated AI copilots within Project workspaces to assist with breakdowns, summaries, and blockers. | *Planned* |
| **P2** | **Weekly Planning & Reconciliation** | **Bridging Planning and Execution:** Intelligent weekly time-blocking and automated recovery plans for slipped commitments. | *Planned* |
| **P2** | **Behavioural Insights (Analytics 2.0)** | **Intelligent Analytics:** Layer data-grounded AI explanations on top of the 9 Bento cards with verifiable evidence links. | *Planned* |
| **P3** | **Proactive Agent** | **Moving Beyond Reactive Software:** Autonomous background monitoring for bottlenecks, drift, and conflicts. | *Exploratory* |
| **P3** | **What-if Planning & Digital Twin** | **Long-Term Differentiation:** Simulation sandboxes allowing users to test major life and project changes before committing. | *Exploratory* |

> [!NOTE]
> These priorities represent a **recommended technical sequencing**, not rigid commercial release promises. P0 items establish absolute baseline stability; P1 unlocks primary intelligence; P2 unifies planning with execution; and P3 explores future horizons.

---

### 8. Implementation and Architecture Guardrails

To ensure that AMBIT remains robust, trustworthy, and performant as intelligence features are introduced, all future development must adhere to ten strict architectural guardrails:

1. **Strict Entity Ownership & Tenant Isolation**
   - Every AI query, retrieval step, and recommendation must be strictly filtered by the authenticated user's `userId`.
   - Data must never leak across user boundaries, and multi-tenant isolation must be enforced at the database and retrieval layers.

2. **Server-Side AI Integrations Only**
   - All interactions with LLMs, embedding models, and transcription APIs must occur exclusively within server-side API routes or backend services.
   - The frontend must never communicate directly with AI provider APIs.

3. **Zero Frontend Credential Exposure**
   - API keys (such as `GEMINI_API_KEY`, OpenAI keys, or cloud credentials) must never be bundled into client-side code, exposed in JavaScript artifacts, or transmitted to the browser.
   - All secret variables must remain scoped to secure server environments.

4. **Grounded in Actual User Data (Zero Hallucination Tolerance)**
   - All AI responses must be strictly grounded in actual user records retrieved from the database.
   - The model must be explicitly instructed: *"If the user's workspace does not contain the requested information, state clearly that it is not found. Do not invent tasks, notes, dates, or projects."*

5. **Epistemic Honesty & Clear Visual Provenance**
   - The UI must distinctly separate human-authored data from AI-generated suggestions, summaries, or classifications.
   - AI-proposed fields (such as suggested hierarchy, extracted tasks, or inferred deadlines) must feature clear visual cues (e.g., badges, subtle borders) until explicitly approved by the user.

6. **Mandatory Human-in-the-Loop Confirmation**
   - The AI must never perform consequential, destructive, or structural mutations without explicit user consent.
   - Deleting entities, moving projects, rescheduling tasks, altering habit frequencies, and archiving areas require manual user confirmation.

7. **Entity Deduplication & Integrity**
   - Automated ingestion and task extraction systems must include deduplication heuristics to prevent polluting the user's workspace with redundant records.

8. **Historical Preservation & Non-Destructive Auditing**
   - AI features must never silently overwrite or purge historical data.
   - Promoted captures must remain archived; completed habits must preserve historical completion timestamps; and revised plans must retain previous commitments for retrospective learning.

9. **Graceful Degradation & Network Resilience**
   - If AI services (e.g., Gemini API, embedding servers) experience downtime, rate limits, or network timeouts, the application must degrade gracefully.
   - Fallbacks to deterministic heuristics (e.g., rule-based search, simple date sorting) must trigger silently without breaking the UI.

10. **Absolute Independence of Core CRUD**
    - The core productivity system (creating tasks, organizing notes, checking habits, managing projects, navigating hierarchy) must remain **100% operational** even if AI services are completely disabled or API keys are unconfigured.
    - AI is an empowering accelerator, never an operational single-point-of-failure.

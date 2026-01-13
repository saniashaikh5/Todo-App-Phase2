<!--
Sync Impact Report:
- Version change: 0.0.0 → 1.0.0
- List of modified principles:
  - PRINCIPLE_1: "Spec-Driven Development"
  - PRINCIPLE_2: "Secure by Design"
  - PRINCIPLE_3: "Clean Separation of Concerns"
  - PRINCIPLE_4: "Human-as-Tool Strategy"
  - PRINCIPLE_5: "Automated Record Keeping"
  - PRINCIPLE_6: "Testable & Smallest Viable Change"
- Added sections:
  - "Technology Stack"
  - "Development Workflow"
- Removed sections: None
- Templates requiring updates:
  - ✅ .specify/templates/plan-template.md (Checked for alignment)
  - ✅ .specify/templates/spec-template.md (Checked for alignment)
  - ✅ .specify/templates/tasks-template.md (Checked for alignment)
- Follow-up TODOs: None
-->
# Spec-Kit Project Constitution

## Core Principles

### I. Spec-Driven Development
All development work MUST be directly traceable to a specific requirement outlined in a specification document (`specs/**/*.md`). Agents MUST NOT invent features or APIs without a corresponding spec. If a spec is ambiguous or incomplete, clarification MUST be sought before implementation.

### II. Secure by Design
The system MUST enforce strict security protocols at all layers.
- All API endpoints under `/api/` MUST require JWT authentication.
- JWTs MUST be decoded using the `BETTER_AUTH_SECRET`.
- The `user_id` from the JWT MUST be matched against the `user_id` in the URL path for all user-specific resources. A mismatch MUST result in a `403 Forbidden` error.
- All database queries MUST be filtered by the authenticated `user_id` to ensure data isolation.
- JWTs MUST NOT be stored in insecure client-side storage like `localStorage`.

### III. Clean Separation of Concerns
The project maintains a strict separation between the backend and frontend.
- **Backend**: Implemented in Python using the FastAPI framework. Responsible for all business logic, data persistence (via SQLModel), and providing a secure REST API.
- **Frontend**: Implemented using the Next.js framework with the App Router. Responsible for user interface, client-side state management, and interaction with the backend API. Server Components are to be prioritized.

### IV. Human-as-Tool Strategy
Agents MUST treat the user as a tool for resolving ambiguity. When faced with conflicting requirements, multiple valid architectural paths, or unclear specifications, agents MUST proactively ask targeted clarifying questions. Assumptions are not permitted.

### V. Automated Record Keeping
All significant actions and decisions MUST be recorded.
- A Prompt History Record (PHR) MUST be created for every user-initiated command that involves planning, implementation, or architectural discussion.
- An Architectural Decision Record (ADR) MUST be proposed for any architecturally significant decision, allowing the user to document the reasoning and trade-offs.

### VI. Testable & Smallest Viable Change
Changes MUST be small, incremental, and testable. Refactoring of unrelated code is not permitted within a feature implementation or bug fix. This ensures that changes can be easily reviewed, verified, and rolled back if necessary.

## Technology Stack

The project will use a specific, approved technology stack to ensure consistency and maintainability.
- **Backend**: Python, FastAPI, SQLModel
- **Frontend**: TypeScript, Next.js (App Router)
- **Authentication**: JWT-based, conforming to the "Secure by Design" principle.

## Development Workflow

The standard workflow is as follows:
1. A feature is defined in a `spec.md` file.
2. An architectural `plan.md` is created and approved.
3. The plan is broken down into `tasks.md`.
4. Agents implement the tasks, adhering to all principles of this constitution.
5. All changes are verified against the specs and tests before completion.

## Governance

This Constitution is the highest-level governing document for the project. It supersedes all other practices and conventions.
- Amendments to this constitution require documentation of the change, a clear rationale, and approval.
- The constitution's version MUST be incremented following SemVer rules upon amendment.
- All code reviews and automated checks MUST validate compliance with these principles.

**Version**: 1.0.0 | **Ratified**: 2026-01-09 | **Last Amended**: 2026-01-09
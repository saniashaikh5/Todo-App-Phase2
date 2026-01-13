# Tasks: Task Management API

**Input**: Design documents from `specs/001-task-crud-api/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/openapi.yaml, quickstart.md

## Phase 1: Setup

**Purpose**: Project initialization and basic structure as per `plan.md` and `quickstart.md`.

- [ ] T001 Create the backend project structure: `backend/src`, `backend/tests`
- [ ] T002 Create a `pyproject.toml` for Poetry in the `backend/` directory
- [ ] T003 Add initial dependencies to `pyproject.toml`: `fastapi`, `sqlmodel`, `uvicorn`, `psycopg2-binary`, `pytest`
- [ ] T004 Create `backend/.env` from the template in `quickstart.md` for environment variables

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented.

- [ ] T005 [P] Implement JWT token creation and validation logic in `backend/src/services/auth.py`
- [ ] T006 [P] Create a reusable FastAPI dependency to get the current user from a token in `backend/src/services/auth.py`
- [ ] T007 Define a placeholder `User` model in `backend/src/models/user.py` as it is an assumed dependency
- [ ] T008 [P] Configure the database connection and session management in `backend/src/services/db.py`
- [ ] T009 [P] Create the main FastAPI app instance and include basic table creation logic in `backend/src/main.py`
- [ ] T010 [P] Create a unit test for the auth service in `backend/tests/unit/test_auth.py`

**Checkpoint**: Foundation ready. JWT authentication and database connectivity are in place.

---

## Phase 3: User Story 1 - Task Creation (Priority: P1) 🎯 MVP

**Goal**: As a user, I want to create a new task so that I can track my to-do items.
**Independent Test**: Send a `POST` request to `/api/tasks/` with a valid JWT and task data. Verify a `201` response and that the task is in the database.

### Implementation for User Story 1

- [ ] T011 [US1] Implement the `Task` SQLModel schema in `backend/src/models/task.py` based on `data-model.md`
- [ ] T012 [US1] Create the API router for tasks in `backend/src/api/tasks.py`
- [ ] T013 [US1] Implement the `POST /api/tasks/` endpoint in `backend/src/api/tasks.py`
- [ ] T014 [US1] Add the tasks router to the main FastAPI application in `backend/src/main.py`

**Checkpoint**: User Story 1 is functional. Users can create tasks.

---

## Phase 4: User Story 2 - Task Listing (Priority: P1)

**Goal**: As a user, I want to see a list of all my tasks so that I can see what I need to do.
**Independent Test**: Send a `GET` request to `/api/tasks/` with a valid JWT. Verify a `200` response containing a list of the user's tasks.

### Implementation for User Story 2

- [ ] T015 [US2] Implement the `GET /api/tasks/` endpoint in `backend/src/api/tasks.py`
- [ ] T016 [US2] Implement the `GET /api/tasks/{task_id}` endpoint in `backend/src/api/tasks.py`

**Checkpoint**: User Story 2 is functional. Users can list and retrieve their tasks.

---

## Phase 5: User Story 3 - Task Modification (Priority: P2)

**Goal**: As a user, I want to update a task's title or description, and mark it as complete.
**Independent Test**: Send `PUT` and `DELETE` requests to a specific task URL (`/api/tasks/{task_id}`) with a valid JWT. Verify the database record is updated or deleted.

### Implementation for User Story 3

- [ ] T017 [US3] Implement the `PUT /api/tasks/{task_id}` endpoint in `backend/src/api/tasks.py`
- [ ] T018 [US3] Implement the `DELETE /api/tasks/{task_id}` endpoint in `backend/src/api/tasks.py`

**Checkpoint**: User Story 3 is functional. Users can update and delete their tasks.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Finalize the feature with integration tests and documentation.

- [ ] T019 [P] Create integration tests for the full CRUD lifecycle in `backend/tests/integration/test_tasks_api.py`
- [ ] T020 [P] Update `README.md` with instructions from `quickstart.md`
- [ ] T021 Final validation of all API endpoints using the OpenAPI docs at `/docs`

---

## Dependencies & Execution Order

- **Setup (Phase 1)** -> **Foundational (Phase 2)**
- **Foundational (Phase 2)** -> **User Story 1 (Phase 3)**
- **Foundational (Phase 2)** -> **User Story 2 (Phase 4)**
- **Foundational (Phase 2)** -> **User Story 3 (Phase 5)**
- All User Stories -> **Polish (Phase 6)**

### User Story Dependencies

- User stories are largely independent but share the `Task` model and `tasks` API router. They should be implemented in priority order (US1 -> US2 -> US3) to build upon each other logically.

### Parallel Opportunities

- Within Phase 2, auth (`T005`, `T006`, `T010`) and database setup (`T008`) can be worked on in parallel.
- Once the Foundational phase is complete, a team could potentially split work on the different endpoints within the `tasks.py` file, but it's simpler to do them sequentially.
- Polish tasks (`T019`, `T020`) can be done in parallel.

## Suggested MVP Scope

- Complete **Phase 1, 2, and 3**. This will deliver a functional API for creating tasks, which is the core of the feature.

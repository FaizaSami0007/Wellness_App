# Project Tracker

**Project:** Wellness Companion  
**Current phase:** Phase 8.0 — Engineering Foundation: Step Counter Feasibility Prototype (`DOC-20`)  
**Product status:** Feasibility Prototype Implemented (`PARTIAL PASS` — Android SDK & physical device verification pending)  
**Last updated:** 2026-12-19

---

## Phase-Tracking Convention
Every phase must document:
1. **Objective**
2. **Scope**
3. **Dependencies**
4. **Implementation or documentation tasks**
5. **Acceptance criteria**
6. **Verification**
7. **Deliverables**
8. **Remaining issues**

A phase must not be marked approved merely because its files exist; acceptance criteria and verification must be satisfied.

---

## Phase 0 — Workspace Audit, Project Initialization & Engineering Standards
**Status:** Completed pending user sign-off

1. **Objective:** Inspect the workspace, validate the React Native / Expo / TypeScript foundation, establish engineering standards and project management baselines, and verify build/test tooling.
2. **Scope:** Root workspace, configuration files, `app/` routes, `src/` structure, `modules/` placeholders, `documentation/` templates, and PM artifacts. No product feature implementation.
3. **Dependencies:** Node.js v22 LTS, npm, Expo SDK 54 toolchain.
4. **Tasks:**
   - [x] Inspect entire workspace structure and git status
   - [x] Audit React Native, Expo, TypeScript, ESLint, Jest, and SQLite configuration
   - [x] Resolve `jest` / `@types/jest` / `babel-preset-expo` / `react-dom` compatibility issues (`ADR-004`)
   - [x] Establish `ENGINEERING_STANDARDS.md`
   - [x] Create `RISK_REGISTER.md` and update `DECISIONS.md`, `CHANGELOG.md`, `PROJECT_TRACKER.md`
   - [x] Run `npm run typecheck`, `npm run lint`, `npm test -- --runInBand`, `npx expo install --check`, and `npx expo config --type public`
5. **Acceptance criteria:**
   - [x] Dependency installation completes without `ERESOLVE` errors
   - [x] `npx expo install --check` reports compatible Expo SDK 54 dependencies
   - [x] `typecheck`, `lint`, and `jest` pass
   - [x] Engineering standards, risk register, and ADR-004 are documented
   - [ ] User/stakeholder review and approval to proceed to Phase 1
6. **Verification:** Verified via `npm run typecheck`, `npm run lint`, `npm test -- --runInBand`, `npx expo install --check`, and `npx expo config --type public`.
7. **Deliverables:** Workspace Audit Report, Architecture & Dependency Report, `ENGINEERING_STANDARDS.md`, `RISK_REGISTER.md`, `DECISIONS.md` (`ADR-004`), `CHANGELOG.md`, `PROJECT_TRACKER.md`.
8. **Remaining issues:**
   - No Git repository initialized yet (`git` CLI not available on PATH; `.git` absent).
   - Placeholder app identifiers (`com.example.wellnesscompanion`) in `app.json`.
   - Minor doc/route discrepancies noted in audit (`app/onboarding` vs `onboarding/index`, `PROJECT_STRUCTURE.md` listing `app/reminders/` & `app/insights/`, `README.md` pointing technical decisions to `documentation/decisions/DECISIONS.md`).

---

## Phase 1.1 — Document 01: Product Vision & Strategy (`DOC-01`)
**Status:** Draft complete; pending Product Owner approval

1. **Objective:** Define the complete product vision, strategy, target audience, 3-release scope, KPI framework, risks, and roadmap for Wellness Companion.
2. **Scope:** `documentation/01-product-vision/README.md`, `documentation/decisions/DECISIONS.md`, `CHANGELOG.md`, `PROJECT_TRACKER.md`. Documentation only; no application code changes.
3. **Dependencies:** Phase 0 foundation audit.
4. **Tasks:**
   - [x] Author all 18 sections of `DOC-01`
   - [x] Separate confirmed decisions, hypotheses, assumptions, and pending decisions
   - [x] Record `PD-001` and pending product decisions in `documentation/decisions/DECISIONS.md`
   - [x] Update `CHANGELOG.md` and `PROJECT_TRACKER.md`
5. **Acceptance criteria:**
   - [x] All 18 required sections present and consistent with approved product decisions
   - [x] No unsupported medical claims, invented market statistics, or fake completion claims
   - [x] No source code, database, native module, or Expo config modifications
   - [ ] Product Owner review and approval of `DOC-01`
6. **Verification:** Manual structural and quality review of `DOC-01` and confirmation that no code/config files were modified.
7. **Deliverables:** `documentation/01-product-vision/README.md`, updated `documentation/decisions/DECISIONS.md`, `CHANGELOG.md`, `PROJECT_TRACKER.md`.
8. **Remaining issues:**
   - Pending Product Owner sign-off on `DOC-01` (`PD-001`), final product name, app identifiers, and proposed KPI targets.

---

## Phase 1.2 — Document 02: Market Research & Competitor Analysis (`DOC-02`)
**Status:** Draft complete; pending Product Owner approval

1. **Objective:** Investigate the competitive landscape, user sentiment, market gaps, ASO keyword strategy, and Pakistan/international opportunities using real web sources.
2. **Scope:** `documentation/02-market-research/` (`README.md`, `COMPETITOR_MATRIX.md`, `ASO_KEYWORD_RESEARCH.md`, `RESEARCH_LIMITATIONS.md`), `documentation/research/SOURCES.md`, `documentation/decisions/DECISIONS.md`, `CHANGELOG.md`, `PROJECT_TRACKER.md`.
3. **Dependencies:** Phase 1.1 (`DOC-01`) strategic baseline (`PD-001` remains pending).
4. **Tasks:**
   - [x] Research 14 competitors and platform transitions (Google Fit -> Health Connect, Fitbit -> Google Health)
   - [x] Document 10 detailed competitor profiles and 14-feature comparison matrix
   - [x] Synthesize 34 public user review observations and 7 market gaps
   - [x] Complete Google Play ASO keyword research and store listing blueprint
   - [x] Assess Pakistan and international Android market opportunity
   - [x] Update `SOURCES.md` (`SRC-001`–`SRC-018`) and record `PD-002` (pending approval)
5. **Acceptance criteria:**
   - [x] >= 12 competitors investigated and >= 8 detailed profiles completed
   - [x] >= 30 user feedback observations recorded without fabrication
   - [x] All claims grounded in `SOURCES.md` with access dates; no invented statistics
   - [x] No application source code, database, native module, or Expo config modified
   - [ ] Product Owner review and approval of `DOC-02` (`PD-002`)
6. **Verification:** Structural and source-reference verification across all `DOC-02` deliverables.
7. **Deliverables:** `documentation/02-market-research/README.md`, `COMPETITOR_MATRIX.md`, `ASO_KEYWORD_RESEARCH.md`, `RESEARCH_LIMITATIONS.md`, `documentation/research/SOURCES.md`.
8. **Remaining issues:**
   - Pending Product Owner sign-off on `DOC-01` (`PD-001`) and `DOC-02` (`PD-002`).
   - Primary user research (Pakistan Urdu vs. English preference, older-adult prototype usability) and paid ASO search-volume checks remain open.

---

## Phase 1.3 — Document 03: Target Audience & User Personas (`DOC-03`)
**Status:** Draft complete; pending Product Owner review

1. **Objective:** Define the target audience, segmentation, 7 distinct persona hypotheses, JTBD, accessibility needs, and a practical user-research validation plan.
2. **Scope:** `documentation/03-user-personas/` (`README.md`, `PERSONA_COMPARISON_MATRIX.md`, `JTBD_AND_USER_NEEDS.md`, `USER_RESEARCH_VALIDATION_PLAN.md`, `PERSONA_ASSUMPTIONS_REGISTER.md`), `documentation/research/SOURCES.md`, `CHANGELOG.md`, `PROJECT_TRACKER.md`.
3. **Dependencies:** Phase 1.1 (`DOC-01`) and Phase 1.2 (`DOC-02`) (`PD-001` & `PD-002` remain pending).
4. **Tasks:**
   - [x] Review `DOC-01`, `DOC-02`, and governance files
   - [x] Research Android accessibility guidelines, older-adult mHealth barriers, and notification fatigue (`SRC-019`–`SRC-021`)
   - [x] Author 18-section `DOC-03` with 7 distinct persona hypotheses (`P-01`–`P-07`)
   - [x] Create supporting matrix, JTBD, validation plan, and assumptions register
   - [x] Update `SOURCES.md`, `CHANGELOG.md`, and `PROJECT_TRACKER.md`
5. **Acceptance criteria:**
   - [x] All 18 sections and 4 supporting deliverables present
   - [x] 6–8 distinct personas documented with explicit evidence/validation status
   - [x] No fabricated interviews, survey responses, or user quotations
   - [x] Consistent with `DOC-01`, `DOC-02`, and pending decisions (`PD-001`, `PD-002`)
   - [x] No application code or configuration files modified
   - [ ] Product Owner review and approval of `DOC-03`
6. **Verification:** Structural, link, and consistency verification across `DOC-03` and supporting files.
7. **Deliverables:** `documentation/03-user-personas/README.md`, `PERSONA_COMPARISON_MATRIX.md`, `JTBD_AND_USER_NEEDS.md`, `USER_RESEARCH_VALIDATION_PLAN.md`, `PERSONA_ASSUMPTIONS_REGISTER.md`, updated `SOURCES.md`.
8. **Remaining issues:**
   - Pending Product Owner sign-off on `DOC-01`, `DOC-02`, and `DOC-03`.
   - Exploratory interviews, survey, and prototype usability tests in `USER_RESEARCH_VALIDATION_PLAN.md` not yet executed.

---

## Phase 2.1 — Document 04: Software Requirements Specification (`DOC-04`)
**Status:** Draft complete; pending review and approval

1. **Objective:** Convert `DOC-01`, `DOC-02`, and `DOC-03` into a testable, implementation-ready Software Requirements Specification (`DOC-04`).
2. **Scope:** `documentation/04-srs/` (`README.md`, `FUNCTIONAL_REQUIREMENTS.md`, `NON_FUNCTIONAL_REQUIREMENTS.md`, `REQUIREMENTS_TRACEABILITY_MATRIX.md`, `ASSUMPTIONS_CONSTRAINTS_DEPENDENCIES.md`, `OPEN_ISSUES_AND_DECISIONS.md`), `CHANGELOG.md`, `PROJECT_TRACKER.md`.
3. **Dependencies:** `DOC-01` (`PD-001` pending), `DOC-02` (`PD-002` pending), `DOC-03`.
4. **Tasks:**
   - [x] Author 17-section main SRS (`README.md`)
   - [x] Author 42 Functional Requirements (`FR-*`) across 11 modules and 12 Business / 5 Validation rules
   - [x] Author 22 Non-Functional Requirements (`NFR-*`) across 10 categories
   - [x] Build end-to-end Traceability Matrix (`OBJ-*`, `P-*`, `JTBD-*` -> `FR-*`, `NFR-*`)
   - [x] Register Assumptions, Constraints, Dependencies, Risk links, and Open Issues (`OI-001`–`OI-010`)
   - [x] Update `CHANGELOG.md` and `PROJECT_TRACKER.md`
5. **Acceptance criteria:**
   - [x] All 17 sections and 6 SRS deliverables present
   - [x] Every `Must` requirement has a unique ID, acceptance criteria, and verification method
   - [x] PPG gated behind validation (`PD-002`, `RSK-001`); no diagnostic claims; pending decisions preserved
   - [x] No application code or technical configuration modified
   - [ ] Stakeholder / Product Owner review and approval of `DOC-04`
6. **Verification:** Structural, ID-consistency, and file-completeness verification across all 6 SRS files.
7. **Deliverables:** `documentation/04-srs/README.md`, `FUNCTIONAL_REQUIREMENTS.md`, `NON_FUNCTIONAL_REQUIREMENTS.md`, `REQUIREMENTS_TRACEABILITY_MATRIX.md`, `ASSUMPTIONS_CONSTRAINTS_DEPENDENCIES.md`, `OPEN_ISSUES_AND_DECISIONS.md`.
8. **Remaining issues:**
   - Open issues `OI-001`–`OI-010` (including `PD-001`, `PD-002`, `PD-006`, min Android API, SQLite encryption, PPG validation protocol).

---

## Phase 2.2 — Document 05: Detailed Functional Requirements (`DOC-05`)
**Status:** Draft complete; pending review and approval

1. **Objective:** Expand all 42 `DOC-04` parent functional requirements into detailed, testable child requirements, workflows, validation rules, and state specifications.
2. **Scope:** `documentation/05-functional-requirements/` (`README.md`, `DETAILED_REQUIREMENTS_CATALOGUE.md`, `USER_WORKFLOWS.md`, `VALIDATION_AND_ERROR_CATALOGUE.md`, `FUNCTIONAL_TRACEABILITY_MATRIX.md`, `FEATURE_BEHAVIOR_SPECIFICATIONS.md`), `CHANGELOG.md`, `PROJECT_TRACKER.md`.
3. **Dependencies:** `DOC-04` SRS (`Draft`), `PD-001`, `PD-002`, `PD-006`, `OI-001`–`OI-010`.
4. **Tasks:**
   - [x] Verify all 42 `DOC-04` parent `FR-*` IDs
   - [x] Decompose all 42 parents into 87 child `FR-*-XXX.YY` requirements
   - [x] Document 15 end-to-end workflows (`WF-01`–`WF-15`) with Mermaid overview
   - [x] Document 14 validation/error cases (`VAL-ERR-001`–`014`) and feature state matrix
   - [x] Complete `FUNCTIONAL_TRACEABILITY_MATRIX.md` and 21-section `README.md`
   - [x] Update `CHANGELOG.md` and `PROJECT_TRACKER.md`
5. **Acceptance criteria:**
   - [x] All 21 sections and 6 deliverables present
   - [x] All 42 parent FRs preserved; 0 orphaned requirements; every child references its parent
   - [x] Offline, permission denial/recovery, sensor limits, and conditional PPG gating explicit
   - [x] No application code or technical configuration modified
   - [ ] Stakeholder / Product Owner review and approval of `DOC-05`
6. **Verification:** Structural, requirement-count, parent-child ID, and workflow-count verification across all 6 files.
7. **Deliverables:** `documentation/05-functional-requirements/` (6 files).
8. **Remaining issues:**
   - Upstream pending decisions (`PD-001`, `PD-002`, `PD-006`) and `OI-003`–`OI-010` remain open.

---

## Phase 2.3 — Document 06: Non-Functional Requirements Specification (`DOC-06`)
**Status:** Draft complete; pending review and approval

1. **Objective:** Expand all 22 `DOC-04` parent NFRs into measurable, verifiable quality requirements, targets, test plans, traceability, and open technical dependencies.
2. **Scope:** `documentation/06-non-functional-requirements/` (`README.md`, `DETAILED_NFR_CATALOGUE.md`, `QUALITY_TARGETS_REGISTER.md`, `NFR_VERIFICATION_AND_TEST_PLAN.md`, `NFR_TRACEABILITY_MATRIX.md`, `NFR_OPEN_ISSUES_AND_DEPENDENCIES.md`), `CHANGELOG.md`, `PROJECT_TRACKER.md`.
3. **Dependencies:** `DOC-04`, `DOC-05`, `PD-001`, `PD-002`, `PD-006`, `OI-003`–`OI-008`.
4. **Tasks:**
   - [x] Verify all 22 `DOC-04` parent `NFR-*` IDs
   - [x] Decompose all 22 parents into 50 child `NFR-*-XXX.YY` requirements across 10 categories
   - [x] Create `QUALITY_TARGETS_REGISTER.md` (`QT-001`–`QT-017`) separating proposed vs. mandatory vs. unspecified targets
   - [x] Create `NFR_VERIFICATION_AND_TEST_PLAN.md`, `NFR_TRACEABILITY_MATRIX.md`, and `NFR_OPEN_ISSUES_AND_DEPENDENCIES.md`
   - [x] Author 22-section `DOC-06` `README.md` and update `CHANGELOG.md` / `PROJECT_TRACKER.md`
5. **Acceptance criteria:**
   - [x] All 22 sections and 6 deliverables present
   - [x] All 22 parent NFRs preserved; 0 orphaned NFRs; every child references its parent
   - [x] Proposed targets explicitly labeled; privacy & security clearly distinguished; PPG remains conditional
   - [x] No application code or technical configuration modified
   - [ ] Stakeholder / Product Owner review and approval of `DOC-06`
6. **Verification:** Structural, requirement-count, parent-child ID, and deliverable verification across all 6 files.
7. **Deliverables:** `documentation/06-non-functional-requirements/` (6 files).
8. **Remaining issues:**
   - `NFR-OI-001`–`NFR-OI-007` (SQLite encryption/backup, min Android API, reference-device matrix, PPG thresholds, PO target approval, R3 languages, export format) remain open.

---

## Phase 2.4 — Document 07: User Stories & Acceptance Criteria (`DOC-07`)
**Status:** Draft complete; pending review and approval

1. **Objective:** Translate `DOC-01`–`DOC-06` into INVEST-evaluated user stories, Given/When/Then acceptance criteria, story map, planned acceptance tests, and end-to-end traceability.
2. **Scope:** `documentation/07-user-stories/` (7 files), `CHANGELOG.md`, `PROJECT_TRACKER.md`.
3. **Dependencies:** `DOC-04`, `DOC-05`, `DOC-06`, `PD-001`, `PD-002`, `PD-006`, `OI-003`–`OI-010`.
4. **Tasks:**
   - [x] Author 40 user stories (32 R1, 3 Conditional PPG, 5 Deferred R2/R3)
   - [x] Write 38 Given/When/Then acceptance criteria (`AC-*`)
   - [x] Create `USER_STORY_MAP.md` and `STORY_DEPENDENCIES_AND_PRIORITIZATION.md`
   - [x] Document 35 planned acceptance tests (`AT-*`) in `ACCEPTANCE_TEST_SCENARIOS.md`
   - [x] Complete `REQUIREMENTS_TO_STORIES_TRACEABILITY.md`, `README.md`, `CHANGELOG.md`, and `PROJECT_TRACKER.md`
5. **Acceptance criteria:**
   - [x] All 7 deliverables present with unique Story, AC, and AT IDs
   - [x] R1 boundaries preserved; PPG remains Conditional; R2/R3 remain Deferred
   - [x] All `Must` R1 requirements mapped with zero orphaned stories or tests
   - [x] No application code or technical configuration modified
   - [ ] Product Owner & QA review and approval of `DOC-07`
6. **Verification:** Structural, ID-count, and deliverable verification across all 7 files.
7. **Deliverables:** `documentation/07-user-stories/` (7 files).
8. **Remaining issues:**
   - Pending Product Owner sign-off on `DOC-01`–`DOC-07`, `PD-001`, `PD-002`, `PD-006`, and open technical issues (`OI-003`–`OI-010`).

---

## Phase 3.1 — Document 08: Information Architecture (`DOC-08`)
**Status:** Draft complete; pending review and approval

1. **Objective:** Define the application sitemap, navigation model, 28-screen inventory, dashboard content hierarchy, 16 user navigation flows, route matrix, traceability, and open IA issues.
2. **Scope:** `documentation/08-information-architecture/` (9 files), `CHANGELOG.md`, `PROJECT_TRACKER.md`.
3. **Dependencies:** `DOC-01`–`DOC-07`, `PD-001`, `PD-002`, `PD-006`.
4. **Tasks:**
   - [x] Define 4-tab primary navigation (`Home`, `Water`, `Routines`, `History`) and secondary stack/modal hierarchy
   - [x] Author 3 Mermaid sitemaps (R1, Conditional PPG, Deferred R2/R3)
   - [x] Build 28-screen inventory (`15` R1, `4` R1-Gated, `6` R2, `3` R3) and 28-route matrix
   - [x] Document 16 navigation flows, dashboard content hierarchy, and terminology standards
   - [x] Complete `IA_VALIDATION_AND_TRACEABILITY.md` (40 stories mapped) and `IA_OPEN_ISSUES_AND_DECISIONS.md` (`IA-OI-001`–`004`)
   - [x] Update `CHANGELOG.md` and `PROJECT_TRACKER.md`
5. **Acceptance criteria:**
   - [x] All 9 deliverables present in `Draft` status with unique `SCR-*` IDs
   - [x] `29/29` R1 `Must` stories covered; zero orphan screens; PPG gated; R2/R3 separated
   - [x] No application code or technical configuration modified
   - [ ] Product Owner & UX review and approval of `DOC-08` (`IA-OI-001`–`004`)
6. **Verification:** Structural, ID-uniqueness, route-count, and traceability verification across all 9 files.
7. **Deliverables:** `documentation/08-information-architecture/` (9 files).
8. **Remaining issues:**
   - `IA-OI-001` (Tab 4 `History` vs. scaffold `Insights`), `IA-OI-002` (Home Pulse card visibility while PPG gated), `IA-OI-003` (notification tap routing), `IA-OI-004` (`app/_layout.tsx` route naming reconciliation in `DOC-12`), plus pending `PD-001`, `PD-002`, `PD-006`.

---

## Phase 3.2 — Document 09: User Journeys & Screen-by-Screen Workflows (`DOC-09`)
**Status:** Draft complete; pending review and approval

1. **Objective:** Translate `DOC-01`–`DOC-08` into end-to-end user journeys, screen-by-screen actions, interaction/feedback rules, validation/error flows, permission lifecycles, empty/offline/error states, and destructive-action safeguards.
2. **Scope:** `documentation/09-user-workflows/` (10 files), `CHANGELOG.md`, `PROJECT_TRACKER.md`.
3. **Dependencies:** `DOC-01`–`DOC-08`, `PD-001`, `PD-002`, `PD-006`, `IA-OI-001`–`004`.
4. **Tasks:**
   - [x] Author 20 user journeys (`18` R1, `2` Conditional R1-Gated PPG) with Mermaid diagrams
   - [x] Specify 15 R1 screen workflows + 4 Conditional PPG screens + R2/R3 deferrals
   - [x] Document interaction/feedback rules, 13 validation/error flows, 3 permission lifecycles, 8 screen-state rows, and destructive-action safety
   - [x] Complete `WORKFLOW_TRACEABILITY_MATRIX.md` and `WORKFLOW_OPEN_ISSUES_AND_DECISIONS.md` (`WF-OI-001`–`004`)
   - [x] Update `CHANGELOG.md` and `PROJECT_TRACKER.md`
5. **Acceptance criteria:**
   - [x] All 10 deliverables present in `Draft` status with unique `UJ-*` and `ACT-*` IDs
   - [x] `29/29` R1 `Must` stories covered; PPG gated; R2/R3 deferred; destructive actions Cancel-first
   - [x] No application code or technical configuration modified
   - [ ] Product Owner & UX review and approval of `DOC-09`
6. **Verification:** Structural, ID-uniqueness, action-count, and traceability verification across all 10 files.
7. **Deliverables:** `documentation/09-user-workflows/` (10 files).
8. **Remaining issues:**
   - `WF-OI-001` (2 proposed error cases for `DOC-05`), `WF-OI-002` (notification tap routing), `WF-OI-003` (debounce/Undo timing), `WF-OI-004` (upstream pending decisions).

---

## Phase 3.3 — Document 10: UI/UX Design System (`DOC-10`)
**Status:** Draft complete; pending review and approval

1. **Objective:** Define the visual identity, design principles, color/typography/spacing/motion tokens, 20 reusable components, accessibility rules, and screen-specific guidelines for Wellness Companion.
2. **Scope:** `documentation/10-ui-ux-design/` (13 files), `CHANGELOG.md`, `PROJECT_TRACKER.md`.
3. **Dependencies:** `DOC-01`–`DOC-09`, `PD-001`, `PD-002`, `PD-006`, `IA-OI-001`–`004`.
4. **Tasks:**
   - [x] Calculate WCAG 2.1/2.2 contrast ratios on established palette and document AA remediations (`DES-OI-002`)
   - [x] Define 6 design principles, 20 color tokens, 11 typography tokens, 9 spacing/radius tokens, and 6 motion specs
   - [x] Specify 20 reusable components (`CMP-*`), iconography, accessibility checklist, and RN token mapping
   - [x] Author screen design guidelines for all 15 R1 screens, 4 gated PPG screens, and R2/R3 deferrals
   - [x] Complete traceability and `DES-OI-001`–`006`, plus update `CHANGELOG.md` and `PROJECT_TRACKER.md`
5. **Acceptance criteria:**
   - [x] All 13 deliverables present in `Draft` status with unique `DP-*` and `CMP-*` IDs
   - [x] Established palette preserved; contrast failures documented honestly with proposed fixes
   - [x] `48dp+` targets, `200%` font scaling, TalkBack, PPG gating, and R2/R3 separation enforced
   - [x] No application code, theme files, or `package.json` modified
   - [ ] Product Owner & Design review and approval of `DOC-10` (`DES-OI-001`–`006`)
6. **Verification:** Structural, token/component-count, contrast-calculation, and deliverable verification across all 13 files.
7. **Deliverables:** `documentation/10-ui-ux-design/` (13 files).
8. **Remaining issues:**
   - `DES-OI-001` (System vs. Inter font), `DES-OI-002` (WCAG AA hex updates to `src/theme/colors.ts`), `DES-OI-003` (light-first vs. dark mode), `DES-OI-004` (icon library), `DES-OI-005` (custom primitives vs. UI kit), `DES-OI-006` (upstream pending decisions).

---

## Phase 3.4 — Document 11: Accessibility & Usability Specification (`DOC-11`)
**Status:** Draft complete; pending review and approval

1. **Objective:** Define measurable accessibility requirements, HCI usability heuristics, screen-reader/motor/cognitive/dynamic-text/motion rules, test plans, and acceptance criteria.
2. **Scope:** `documentation/11-accessibility/` (15 files), `CHANGELOG.md`, `PROJECT_TRACKER.md`.
3. **Dependencies:** `DOC-01`–`DOC-10`, `PD-001`, `PD-002`, `PD-006`, `DES-OI-001`–`006`.
4. **Tasks:**
   - [x] Author 24 accessibility requirements (`14` existing `DOC-06` + `10` proposed)
   - [x] Re-audit WCAG AA contrast calculations and non-color visual cues
   - [x] Specify TalkBack/VoiceOver semantics, motor (`48dp+`), cognitive, dynamic text (`200%`), and motion rules
   - [x] Complete 15 R1 + 4 gated PPG screen matrix, 10 heuristics, 13-task usability plan (`UT-01`–`13`), 15 test cases (`A11Y-TC-001`–`015`), and 18 acceptance criteria (`A11Y-AC-001`–`018`)
   - [x] Complete traceability, `A11Y-OI-001`–`005`, `CHANGELOG.md`, and `PROJECT_TRACKER.md`
5. **Acceptance criteria:**
   - [x] All 15 deliverables present in `Draft` status with unique `A11Y-*`, `A11Y-AC-*`, `A11Y-TC-*`, `UT-*` IDs
   - [x] Existing vs. proposed requirements separated; zero unexecuted compliance claims
   - [x] No application code, theme files, or `package.json` modified
   - [ ] Product Owner, Design & QA review and approval of `DOC-11` (`A11Y-OI-001`–`005`)
6. **Verification:** Structural, ID-count, contrast-audit, and deliverable verification across all 15 files.
7. **Deliverables:** `documentation/11-accessibility/` (15 files).
8. **Remaining issues:**
   - `A11Y-OI-001` (`DES-OI-002` contrast fixes), `A11Y-OI-002` (font & dark mode), `A11Y-OI-003` (approval of 10 proposed `A11Y-*` & 8 `A11Y-AC-*`), `A11Y-OI-004` (physical TalkBack devices & recruitment), `A11Y-OI-005` (iOS VoiceOver parity).

---

### Phase 4.1 — Document 12: System Architecture & Technology Stack (`DOC-12`) — `Draft / Pending Review`

1. **Objective:** Translate `DOC-01` through `DOC-11` into a practical, modular, offline-first, privacy-first System Architecture and Technology Stack specification (`DOC-12`) preserving the Expo SDK 54 baseline and `PD-001`/`PD-002`/`PD-006` governance.
2. **Scope:** System context, 5-layer application architecture, 11 feature modules (`MOD-ONB`–`MOD-SET`, isolated `MOD-PPG`), 7 Mermaid diagrams, technology stack evaluation, project structure, native device adapters, data flow/state management, offline-first/background execution, 6 build/deployment stages, security/privacy boundaries, 10 ADRs (`ADR-ARCH-001`–`010`), traceability matrix, and 8 open issues (`ARCH-OI-001`–`008`). Documentation-only; no code or dependency changes.
3. **Dependencies:** `DOC-01`–`DOC-11`, `DECISIONS.md` (`ADR-001`–`004`), `RISK_REGISTER.md` (`RSK-001`–`007`), `package.json`, `app.json`, `tsconfig.json`.
4. **Documentation tasks:**
   - Author `README.md` and 14 supporting architecture specifications in `documentation/12-system-architecture/`.
   - Update `CHANGELOG.md` and `PROJECT_TRACKER.md`.
5. **Acceptance criteria:** All 15 `DOC-12` files authored in `Draft` status; Expo SDK 54 preserved (`ADR-ARCH-003`); `MOD-PPG` isolated behind `PD-002`; all pending decisions and open issues preserved; zero source/config/dependency files modified.
6. **Verification:** File-count, Mermaid diagram, module, ADR, traceability, and open-issue verification in `documentation/12-system-architecture/` plus `git status --short` check confirming no source/config files changed.
7. **Deliverables:** 15 files in `documentation/12-system-architecture/` (`README.md`, `SYSTEM_CONTEXT_AND_ARCHITECTURE.md`, `ARCHITECTURE_DIAGRAMS.md`, `APPLICATION_LAYER_ARCHITECTURE.md`, `MODULE_AND_FEATURE_ARCHITECTURE.md`, `TECHNOLOGY_STACK_EVALUATION.md`, `PROJECT_STRUCTURE_AND_CODE_ORGANIZATION.md`, `NATIVE_DEVICE_INTEGRATION_ARCHITECTURE.md`, `APPLICATION_DATA_FLOW_AND_STATE_MANAGEMENT.md`, `OFFLINE_FIRST_AND_BACKGROUND_EXECUTION.md`, `BUILD_DEPLOYMENT_AND_ENVIRONMENT_ARCHITECTURE.md`, `ARCHITECTURE_SECURITY_AND_PRIVACY_BOUNDARIES.md`, `ARCHITECTURE_DECISION_RECORDS.md`, `ARCHITECTURE_VALIDATION_AND_TRACEABILITY.md`, `ARCHITECTURE_OPEN_ISSUES_AND_DECISIONS.md`).
8. **Remaining issues:**
   - `ARCH-OI-001`–`008`, `PD-001`, `PD-002`, `PD-006`, plus unresolved `OI-003`–`010`, `IA-OI-001`–`004`, `WF-OI-001`–`004`, `DES-OI-001`–`006`, and `A11Y-OI-001`–`005`.

---

### Phase 4.2 — Document 13: Database Design & Data Dictionary (`DOC-13`) — `Draft / Pending Review`

1. **Objective:** Produce a complete, internally consistent, offline-first SQLite Database Design and Data Dictionary (`DOC-13`) grounded in `DOC-01`–`DOC-12` and `src/database/schema.ts`.
2. **Scope:** 16 deliverables in `documentation/13-database-design/` covering database architecture, ER model, proposed SQLite DDL (`9` R1 tables + isolated `pulse_readings`), Data Dictionary, domain data models, indexing & queries, UTC/`local_date` & retention, forward-only migrations, export/wipe recovery, traceability, `ADR-DB-001`–`006`, and `DB-OI-001`–`006`. Documentation-only; no code or dependency changes.
3. **Dependencies:** `DOC-01`–`DOC-12`, `src/database/index.ts`, `src/database/schema.ts`, `src/types/wellness.ts`.
4. **Documentation tasks:**
   - Author `README.md` and 15 supporting database specifications in `documentation/13-database-design/`.
   - Validate proposed SQLite DDL, constraints, cascades, and queries in an isolated in-memory SQLite database.
   - Update `CHANGELOG.md` and `PROJECT_TRACKER.md`.
5. **Acceptance criteria:** All 16 `DOC-13` files authored in `Draft` status; valid SQLite syntax; `pulse_readings` isolated behind `PD-002`; all pending decisions and open issues preserved; zero source/config/dependency files modified.
6. **Verification:** 16-file deliverable audit + isolated in-memory Python `sqlite3` DDL/constraint/cascade/query validation.
7. **Deliverables:** `documentation/13-database-design/` (16 files).
8. **Remaining issues:**
   - `DB-OI-001`–`006`, `PD-001`, `PD-002`, `PD-006`, and prior open issues (`OI-003`–`010`, `ARCH-OI-001`–`008`).

---

### Phase 4.3 — Document 14: Sensor Processing & Health Algorithms (`DOC-14`) — `Draft / Pending Review`

1. **Objective:** Create a scientifically cautious, technically detailed Sensor Processing & Health Algorithms specification (`DOC-14`) covering R1 step/wellness algorithms and conditional validation-gated PPG (`PD-002`).
2. **Scope:** 16 deliverables in `documentation/14-sensor-processing/` (`DOC14-01`–`DOC14-16`). Documentation-only; no sensor/PPG implementation, no dependency/SDK changes.
3. **Dependencies:** `DOC-01`–`DOC-13`, `modules/step-sensors/README.md`, `modules/ppg-camera/README.md`, Android Developers & PubMed/PMC references.
4. **Documentation tasks:**
   - Author `README.md` (`DOC14-01`) and 15 supporting specifications (`DOC14-02`–`DOC14-16`).
   - Update `CHANGELOG.md` and `PROJECT_TRACKER.md`.
5. **Acceptance criteria:** All 16 `DOC-14` files authored in `Draft` status; PPG isolated & gated (`PD-002`, `OI-007`); zero raw frames persisted; all tests marked `Not Tested`; Expo SDK 54 preserved; zero source/config/dependency files modified.
6. **Verification:** 16-file deliverable, `Draft`-status, Mermaid, ADR, open-issue, and `git status` audit.
7. **Deliverables:** `documentation/14-sensor-processing/` (16 files).
8. **Remaining issues:**
   - `SEN-OI-001`–`006`, `PD-001`, `PD-002`, `PD-006`, and prior open issues (`OI-003`–`010`, `ARCH-OI-001`–`008`, `DB-OI-001`–`006`).

---

### Phase 5.1 — Document 15: Privacy, Security & Compliance (`DOC-15`) — `Draft / Pending Review`

1. **Objective:** Produce a comprehensive, evidence-based Privacy, Security & Compliance specification (`DOC-15`) covering data classification, STRIDE threat modeling, SQLite encryption/backup options, permissions, PPG privacy, security testing, and legal/Google Play compliance research.
2. **Scope:** 18 deliverables in `documentation/15-privacy-security-compliance/` (`DOC15-01`–`DOC15-18`). Documentation-only; no encryption, backup, auth, telemetry, or code changes.
3. **Dependencies:** `DOC-01`–`DOC-14`, `SECURITY.md`, `PRIVACY_NOTES.md`, `.github/workflows/ci.yml`, `.gitignore`, official MoITT/FTC/Google Play/Android/Expo sources.
4. **Documentation tasks:**
   - Author `README.md` (`DOC15-01`) and 17 supporting privacy/security/compliance specifications (`DOC15-02`–`DOC15-18`).
   - Update `CHANGELOG.md` and `PROJECT_TRACKER.md`.
5. **Acceptance criteria:** All 18 `DOC-15` files authored in `Draft` status; `OI-005`/`OI-006`/`PD-002` preserved unresolved; zero unverified encryption/compliance claims; zero source/config/dependency/Git-history changes.
6. **Verification:** 18-file deliverable, `Draft`-status, Mermaid, ADR, open-issue, and read-only `git status` audit.
7. **Deliverables:** `documentation/15-privacy-security-compliance/` (18 files).
8. **Remaining issues:**
   - `SEC-OI-001`–`007`, `PD-001`, `PD-002`, `PD-006`, and prior open issues (`OI-003`–`010`, `ARCH-OI-001`–`008`, `DB-OI-001`–`006`, `SEN-OI-001`–`006`).

---

### Phase 5.2 — Document 16: Engineering Quality, Testing & Release Strategy (`DOC-16`) — `Draft / Pending Review`

1. **Objective:** Define a practical, risk-based QA, testing, Android compatibility, CI/CD, and Go/No-Go release strategy (`DOC-16`) grounded in `DOC-01`–`DOC-15` and verified repository CI/scripts.
2. **Scope:** 18 deliverables in `documentation/16-testing-and-release/` (`DOC16-01`–`DOC16-18`). Documentation-only; no source, CI, Jest, ESLint, or dependency changes.
3. **Dependencies:** `DOC-01`–`DOC-15`, `package.json`, `.github/workflows/ci.yml`, `RELEASE_CHECKLIST.md`, `RISK_REGISTER.md`.
4. **Documentation tasks:**
   - Author `README.md` (`DOC16-01`) and 17 supporting QA/testing/release specifications (`DOC16-02`–`DOC16-18`).
   - Update `CHANGELOG.md` and `PROJECT_TRACKER.md`.
5. **Acceptance criteria:** All 18 `DOC-16` files authored in `Draft` status; all unexecuted tests marked `Not Tested`; Expo SDK 54 preserved; `PD-001`/`PD-002`/`PD-006` preserved; zero code/CI/Git-history changes.
6. **Verification:** 18-file deliverable, `Draft`-status, Mermaid, coverage-gap, and read-only `git status` audit.
7. **Deliverables:** `documentation/16-testing-and-release/` (18 files).
8. **Remaining issues:**
   - `GAP-01`–`04`, `REL-RSK-01`–`06`, `PD-001`, `PD-002`, `PD-006`, and prior open issues (`OI-003`–`010`, `ARCH-OI-*`, `DB-OI-*`, `SEN-OI-*`, `SEC-OI-*`).

---

### Phase 6.1 — Document 17: Deployment, ASO, Maintenance & Growth (`DOC-17`) — `Draft / Pending Review`

1. **Objective:** Complete the pre-implementation documentation foundation with a practical Deployment, ASO, Maintenance & Growth specification (`DOC-17`) grounded in `DOC-01`–`DOC-16` and current Google Play Console policies.
2. **Scope:** 18 deliverables in `documentation/17-deployment-aso-maintenance-growth/` (`DOC17-01`–`DOC17-18`). Documentation-only; no source, CI, EAS, signing, or dependency changes.
3. **Dependencies:** `DOC-01`–`DOC-16`, `package.json`, `app.json`, `.github/workflows/ci.yml`, official Google Play / Android Developers sources (`SRC-GP-002`–`004`).
4. **Documentation tasks:**
   - Author `README.md` (`DOC17-01`) and 17 supporting deployment/ASO/maintenance/growth specifications (`DOC17-02`–`DOC17-18`).
   - Update `CHANGELOG.md` and `PROJECT_TRACKER.md`.
5. **Acceptance criteria:** All 18 `DOC-17` files authored in `Draft` status; Expo SDK 54 preserved; `PD-001`/`PD-002`/`PD-006` preserved; zero unverified production-readiness claims; zero code/config/Git-history changes.
6. **Verification:** 18-file deliverable, `Draft`-status, Mermaid, launch-risk, and read-only `git status` audit.
7. **Deliverables:** `documentation/17-deployment-aso-maintenance-growth/` (18 files).
8. **Remaining issues:**
   - `LCH-RSK-01`–`07`, `PD-001`, `PD-002`, `PD-006`, `OI-003`–`010`, `ARCH-OI-*`, `DB-OI-*`, `SEN-OI-*`, `SEC-OI-*`, `GAP-01`–`04`.
   - **Recommended next activity:** Product Owner & Engineering review/sign-off of pending governance decisions, followed by Feasibility Prototyping & Phase 5 Implementation Planning.

---

### Phase 7.0 — Master Governance Audit & Implementation Readiness Gate (`DOC-18`) — `Draft / Conditionally Ready`

1. **Objective:** Audit `DOC-01`–`DOC-17` and the actual repository to establish an implementation baseline, consolidate open decisions, and define the first feasibility prototype.
2. **Scope:** 8 deliverables in `documentation/18-governance-and-readiness/`. Assessment only; zero code, config, dependency, or Git-history changes.
3. **Dependencies:** `DOC-01`–`DOC-17`, `app/`, `src/`, `modules/`, `tests/`, `package.json`, `.github/workflows/ci.yml`.
4. **Documentation tasks:**
   - Author 8 governance & readiness documents (`README.md`, `MASTER_DOCUMENTATION_AUDIT.md`, `REQUIREMENTS_AND_TRACEABILITY_AUDIT.md`, `MASTER_OPEN_DECISION_REGISTER.md`, `IMPLEMENTATION_READINESS_ASSESSMENT.md`, `IMPLEMENTATION_PHASE_AND_TASK_PLAN.md`, `FIRST_FEASIBILITY_PROTOTYPE_PLAN.md`, `PRODUCT_OWNER_DECISION_BRIEF.md`).
   - Update `CHANGELOG.md` and `PROJECT_TRACKER.md`.
5. **Acceptance criteria:** All 8 `DOC-18` files authored in `Draft` status; honest readiness verdict (`CONDITIONALLY READY`); Group 1 blockers identified; Expo SDK 54 preserved; zero source/config/Git changes.
6. **Verification:** 8-file deliverable, `Draft`-status, and read-only `git status` audit.
7. **Deliverables:** `documentation/18-governance-and-readiness/` (8 files).
8. **Remaining issues:**
   - **Critical Group 1 Blockers:** `PD-001`, `PD-002`, `OI-003`, `OI-005`, `ARCH-OI-002`, `DES-OI-002`.
   - **Recommended next activity:** Product Owner sign-off on Group 1 decisions, then execute First Feasibility Prototype (`DOC18-07`: Expo SDK 54 Custom Android Dev Build + `TYPE_STEP_COUNTER` probe).

---

### Phase 7.1 — Product Governance & Decision Resolution (`DOC-19`) — `Draft / Pending Product Owner Approval`

1. **Objective:** Prepare a concise, option-analyzed decision-resolution package for the 6 Group 1 blockers (`PD-001`, `PD-002`, `OI-003`, `OI-005`, `ARCH-OI-002`, `DES-OI-002`) without silently approving any decision.
2. **Scope:** 6 deliverables in `documentation/19-product-owner-decisions/`. Decision preparation only; zero source, config, theme, schema, or Git-history changes.
3. **Dependencies:** `DOC-01`–`DOC-18`, `src/theme/colors.ts`, `app.json`, `package.json`.
4. **Documentation tasks:**
   - Author `README.md` and 5 decision briefs (`PD-001`, `PD-002`, `OI-003`/`OI-005`, `ARCH-OI-002`, `DES-OI-002`).
   - Recalculate exact WCAG 2.1 contrast ratios for `src/theme/colors.ts` and proposed replacements.
   - Update `CHANGELOG.md` and `PROJECT_TRACKER.md`.
5. **Acceptance criteria:** All 6 `DOC-19` files authored in `Draft` status; zero decisions marked `Approved`; Expo SDK 54 preserved; zero source/config/Git changes.
6. **Verification:** 6-file deliverable, `Draft`-status, WCAG math, and read-only `git status` audit.
7. **Deliverables:** `documentation/19-product-owner-decisions/` (6 files).
8. **Remaining issues:**
   - **Approved (`2026-12-16`):** `PD-001`, `PD-002`, `OI-003`, `OI-005`, `ARCH-OI-002`, `DES-OI-002`.
   - **Remaining Pre-Test / Pre-Release Decisions:** `OI-006` (export format), `OI-008` (device matrix), `OI-010` (R1 symptoms), `PD-006` (commercial name & package ID), `SEC-OI-003`–`006`, `OI-007` (PPG validation).
   - **Next Authorized Activity:** Stage 1 Engineering Foundation (`DOC18-06`) & First Feasibility Prototype (`DOC18-07`), awaiting user go-ahead.

---

### Phase 8.0 — Engineering Foundation: Step Counter Feasibility Prototype (`DOC-20`) — `PARTIAL PASS`

1. **Objective:** Prove Expo SDK `54` custom Android native module integration with `Sensor.TYPE_STEP_COUNTER` and `ACTIVITY_RECOGNITION` (API 29+).
2. **Scope:** Isolated `modules/step-sensors/` Kotlin module, `src/domain/stepProbe.ts`, `src/platform/stepSensorsAdapter.ts`, `app/step-probe.tsx`, `tests/unit/stepProbe.test.ts`, and 6 prototype docs in `documentation/20-step-counter-feasibility-prototype/`. Stage 1 full app foundation and daily step engine remain unimplemented.
3. **Dependencies:** Approved Group 1 decisions (`OI-003`, `ARCH-OI-002`, `DES-OI-002`), Expo SDK `54`, `expo-modules-core@3.0.30`.
4. **Tasks:**
   - Implemented Kotlin `StepSensorsModule.kt`, TS adapter, `stepProbe.ts`, `app/step-probe.tsx`, and `stepProbe.test.ts`.
   - Documented architecture, build prerequisites, and `Not Tested` physical matrix (`DOC-20`).
5. **Acceptance criteria:** `tsc`, `eslint`, `jest` (`8/8`), `expo config`, and `expo install --check` pass; physical `STEP-P01`–`P14` pending Android SDK & connected phone.
6. **Verification:** Automated JS/TS/Expo checks passed (`2026-12-19`); Android Gradle build & physical tests `Not Tested` (missing Android Studio/SDK/`adb`).
7. **Deliverables:** `modules/step-sensors/*`, `src/domain/stepProbe.ts`, `src/platform/stepSensorsAdapter.ts`, `app/step-probe.tsx`, `tests/unit/stepProbe.test.ts`, `documentation/20-step-counter-feasibility-prototype/` (6 files).
8. **Remaining issues:**
   - Install Android Studio / Android SDK / `adb` (or configure EAS Dev Build) and execute `STEP-P01`–`P14` on a physical Android device (API 29+).

---

## Milestones
- [ ] Phase 1: Confirm product vision and scope (`DOC-01`)
- [ ] Complete market and competitor research (`DOC-02`)
- [ ] Approve SRS and acceptance criteria (`DOC-04`)
- [ ] Approve user journeys and information architecture (`DOC-08`, `DOC-09`)
- [ ] Approve UI design system and Figma prototype (`DOC-10`)
- [ ] Approve technical architecture (`DOC-12`)
- [ ] Validate step sensor feasibility on target Android devices
- [ ] Validate camera PPG feasibility and reference protocol
- [ ] Implement MVP foundation
- [ ] Complete QA and release readiness

## Current known decisions
- Android first; keep iOS architecture possible.
- React Native + Expo + TypeScript (`ADR-001`).
- Local-first SQLite storage; no mandatory account (`ADR-002`).
- Free product; no advertisements.
- Health/wellness positioning, not diagnosis (`ADR-003`).
- Expo SDK 54 dependency alignment for Jest, Babel, and React DOM (`ADR-004`).

## Blockers / open decisions
- Git repository initialization (requires user authorization and `git` CLI)
- Final product name and app identifier
- Supported Android minimum version and device matrix
- Expo SDK and dependency versions to lock after compatibility review
- Native sensor implementation approach
- Camera frame-processing implementation and validation protocol
- Data encryption implementation and threat model
- Localization priorities and language rollout
- Legal/privacy review for launch markets

## Update rule
Update this file whenever a milestone is completed, a blocker changes, or a major decision is made.

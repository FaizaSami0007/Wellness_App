# Changelog

All notable project changes should be recorded here.

## [Unreleased]
- Created initial project workspace and documentation scaffold.
- Added Expo/React Native application shell.
- Added placeholder feature modules, architecture records, and test structure.
- **Phase 0 (Workspace Audit & Foundation):**
  - Audited workspace structure, Expo/TypeScript/ESLint/Jest configurations, and dependency compatibility.
  - Aligned `jest` (`~29.7.0`), `@types/jest` (`~29.5.14`), `babel-preset-expo` (`~54.0.12`), and `react-dom` (`19.1.0`) with Expo SDK 54 (`ADR-004`).
  - Added `ENGINEERING_STANDARDS.md` and `RISK_REGISTER.md`.
  - Standardized 8-part phase tracking in `PROJECT_TRACKER.md`.
- **Phase 1.1 (`DOC-01` — Product Vision & Strategy):**
  - Authored complete 18-section Product Vision & Strategy in `documentation/01-product-vision/README.md`.
  - Recorded `PD-001` and pending product decisions in `documentation/decisions/DECISIONS.md`.
- **Phase 1.2 (`DOC-02` — Market Research & Competitor Analysis):**
  - Completed web-backed market research across 14 competitors (`COMPETITOR_MATRIX.md`), 34 public review observations, ASO keyword research (`ASO_KEYWORD_RESEARCH.md`), and research limitations (`RESEARCH_LIMITATIONS.md`).
  - Updated `documentation/research/SOURCES.md` (`SRC-001`–`SRC-018`) and recorded `PD-002` (pending approval).
- **Phase 1.3 (`DOC-03` — Target Audience & User Personas):**
  - Authored complete 18-section audience strategy and 7 distinct persona hypotheses (`P-01`–`P-07`) in `documentation/03-user-personas/README.md`.
  - Created `PERSONA_COMPARISON_MATRIX.md`, `JTBD_AND_USER_NEEDS.md`, `USER_RESEARCH_VALIDATION_PLAN.md`, and `PERSONA_ASSUMPTIONS_REGISTER.md`.
  - Added accessibility and mHealth retention sources (`SRC-019`–`SRC-021`) to `documentation/research/SOURCES.md`.
- **Phase 2.1 (`DOC-04` — Software Requirements Specification):**
  - Authored 17-section SRS in `documentation/04-srs/README.md` (`Draft`, pending review/approval).
  - Created `FUNCTIONAL_REQUIREMENTS.md` (42 requirements across 11 modules), `NON_FUNCTIONAL_REQUIREMENTS.md` (22 NFRs across 10 categories), `REQUIREMENTS_TRACEABILITY_MATRIX.md`, `ASSUMPTIONS_CONSTRAINTS_DEPENDENCIES.md`, and `OPEN_ISSUES_AND_DECISIONS.md` (`OI-001`–`OI-010`).
- **Phase 2.2 (`DOC-05` — Detailed Functional Requirements Specification):**
  - Authored 21-section `DOC-05` specification in `documentation/05-functional-requirements/README.md` (`Draft`).
  - Decomposed all 42 parent FRs into 87 child FRs in `DETAILED_REQUIREMENTS_CATALOGUE.md`.
  - Created `USER_WORKFLOWS.md` (15 workflows), `VALIDATION_AND_ERROR_CATALOGUE.md` (14 cases), `FUNCTIONAL_TRACEABILITY_MATRIX.md`, and `FEATURE_BEHAVIOR_SPECIFICATIONS.md`.
- **Phase 2.3 (`DOC-06` — Non-Functional Requirements Specification):**
  - Authored 22-section `DOC-06` specification in `documentation/06-non-functional-requirements/README.md` (`Draft`).
  - Decomposed all 22 parent NFRs into 50 child NFRs in `DETAILED_NFR_CATALOGUE.md`.
  - Created `QUALITY_TARGETS_REGISTER.md` (`QT-001`–`QT-017`), `NFR_VERIFICATION_AND_TEST_PLAN.md`, `NFR_TRACEABILITY_MATRIX.md`, and `NFR_OPEN_ISSUES_AND_DEPENDENCIES.md` (`NFR-OI-001`–`007`).
- **Phase 2.4 (`DOC-07` — User Stories & Acceptance Criteria):**
  - Authored `DOC-07` specification in `documentation/07-user-stories/README.md` (`Draft`).
  - Created `USER_STORIES_CATALOGUE.md` (40 stories: 32 R1, 3 Conditional PPG, 5 Deferred R2/R3), `ACCEPTANCE_CRITERIA_CATALOGUE.md` (38 Given/When/Then scenarios), `USER_STORY_MAP.md`, `ACCEPTANCE_TEST_SCENARIOS.md` (35 planned tests), `STORY_DEPENDENCIES_AND_PRIORITIZATION.md`, and `REQUIREMENTS_TO_STORIES_TRACEABILITY.md`.
- **Phase 3.1 (`DOC-08` — Information Architecture):**
  - Authored 9-file Information Architecture specification in `documentation/08-information-architecture/` (`Draft`): 4-tab primary navigation, 28 screens (`15` R1, `4` R1-Gated PPG, `6` R2, `3` R3), 16 navigation flows, route matrix, terminology standards, full traceability, and `IA-OI-001`–`004`.

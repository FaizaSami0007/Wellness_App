# User Journeys & Screen-by-Screen Workflows Specification (DOC-09)

**Document ID:** DOC-09  
**Version:** 1.0  
**Status:** **Draft** *(Pending Product Owner & UX Review)*  
**Date:** 2026-12-14  
**Purpose:** Specify end-to-end user journeys, screen-by-screen actions, interaction/feedback rules, permission/onboarding flows, empty/loading/offline/error states, and destructive-action safeguards for Wellness Companion.  
**Scope:** Release 1 MVP (`15` screens, `18` journeys), Conditional R1-Gated PPG (`4` screens, `2` journeys), and Deferred R2/R3 boundaries (`9` screens). Documentation only; defines user-visible behavior, not final visual design or technical implementation.  
**Supporting Deliverables:** [USER_JOURNEY_CATALOGUE.md](./USER_JOURNEY_CATALOGUE.md) \| [SCREEN_BY_SCREEN_WORKFLOWS.md](./SCREEN_BY_SCREEN_WORKFLOWS.md) \| [INTERACTION_AND_FEEDBACK_SPECIFICATION.md](./INTERACTION_AND_FEEDBACK_SPECIFICATION.md) \| [VALIDATION_AND_ERROR_HANDLING_FLOWS.md](./VALIDATION_AND_ERROR_HANDLING_FLOWS.md) \| [PERMISSION_AND_ONBOARDING_FLOWS.md](./PERMISSION_AND_ONBOARDING_FLOWS.md) \| [EMPTY_LOADING_OFFLINE_AND_ERROR_STATES.md](./EMPTY_LOADING_OFFLINE_AND_ERROR_STATES.md) \| [DESTRUCTIVE_ACTIONS_AND_RECOVERY.md](./DESTRUCTIVE_ACTIONS_AND_RECOVERY.md) \| [WORKFLOW_TRACEABILITY_MATRIX.md](./WORKFLOW_TRACEABILITY_MATRIX.md) \| [WORKFLOW_OPEN_ISSUES_AND_DECISIONS.md](./WORKFLOW_OPEN_ISSUES_AND_DECISIONS.md)  
**Upstream Baselines:** [DOC-01](../01-product-vision/README.md) \| [DOC-02](../02-market-research/README.md) \| [DOC-03](../03-user-personas/README.md) \| [DOC-04](../04-srs/README.md) \| [DOC-05](../05-functional-requirements/README.md) \| [DOC-06](../06-non-functional-requirements/README.md) \| [DOC-07](../07-user-stories/README.md) \| [DOC-08](../08-information-architecture/README.md)

---

## 1. Executive Summary
`DOC-09` bridges Information Architecture (`DOC-08`) and UI/UX Design (`DOC-10`) by defining **20 end-to-end user journeys** (`UJ-*`), **19 detailed screen workflows** (`15` R1 + `4` R1-Gated PPG) with **35 unique actions** (`ACT-*`), **13 validation/error flows**, **3 permission lifecycles**, and explicit **destructive-action safeguards**.

## 2. Purpose, Scope & Relationship to DOC-01–DOC-08
Translates `DOC-01`–`DOC-07` requirements and `DOC-08` screen inventory into observable user interactions. Preserves all pending decisions (`PD-001`, `PD-002`, `PD-006`) and `Draft` statuses.

## 3. Target User Groups & Release Boundaries
Serves `P-01`–`P-06` in R1 (offline-first, no login, no ads, `>= 48dp` targets, `200%` text scaling), isolates `P-07` Camera PPG as **Conditional R1-Gated**, and keeps R2/R3 workflows **Deferred**.

## 4. Journey-Design Principles & Main User Journeys
Zero-login entry, `<= 2`-tap water logging, `< 30s` check-ins, non-punitive feedback, and honest unavailable/empty states. Full 20-journey catalogue (`UJ-ONB-001`–`UJ-PPG-002`) with Mermaid diagrams is in [USER_JOURNEY_CATALOGUE.md](./USER_JOURNEY_CATALOGUE.md).

## 5. Screen-Level Workflows & Interaction/Feedback Rules
Every R1 screen (`SCR-ONB-001`–`SCR-PRV-002`) and gated PPG screen (`SCR-PPG-001`–`004`) is specified with purpose, entry/exit, displayed info, actions, and accessibility in [SCREEN_BY_SCREEN_WORKFLOWS.md](./SCREEN_BY_SCREEN_WORKFLOWS.md). Shared navigation, button hierarchy, numeric input, anti-duplication, and feedback rules are in [INTERACTION_AND_FEEDBACK_SPECIFICATION.md](./INTERACTION_AND_FEEDBACK_SPECIFICATION.md).

## 6. Permission, Validation, Error, Offline & Destructive-Action Handling
- **Permissions & Onboarding:** Just-in-time rationales, non-blocking denials, and OS Settings recovery in [PERMISSION_AND_ONBOARDING_FLOWS.md](./PERMISSION_AND_ONBOARDING_FLOWS.md).
- **Validation & Errors:** `VAL-ERR-001`–`014` + 2 proposed error flows (`WF-ERR-001`–`002`) with retained input and plain language in [VALIDATION_AND_ERROR_HANDLING_FLOWS.md](./VALIDATION_AND_ERROR_HANDLING_FLOWS.md).
- **Empty, Loading & Offline States:** Complete R1 screen-state matrix (zero fake data, zero network banners) in [EMPTY_LOADING_OFFLINE_AND_ERROR_STATES.md](./EMPTY_LOADING_OFFLINE_AND_ERROR_STATES.md).
- **Destructive Actions:** Explicit confirmation, safe Cancel default focus, atomic SQLite wipe, and zero unverified claims in [DESTRUCTIVE_ACTIONS_AND_RECOVERY.md](./DESTRUCTIVE_ACTIONS_AND_RECOVERY.md).

## 7. Accessibility, Traceability, Open Issues & Review Criteria
- **Accessibility:** `>= 48dp` targets, `200%` font scaling, TalkBack reading order, non-color cues, and Cancel-first destructive dialogs enforced on every screen.
- **Traceability & Open Issues:** Full mapping (`29/29` R1 `Must` stories covered) in [WORKFLOW_TRACEABILITY_MATRIX.md](./WORKFLOW_TRACEABILITY_MATRIX.md); open items (`WF-OI-001`–`004`) in [WORKFLOW_OPEN_ISSUES_AND_DECISIONS.md](./WORKFLOW_OPEN_ISSUES_AND_DECISIONS.md).
- **Next Phase:** Informs [DOC-10 (UI/UX Design System)](../10-ui-ux-design/README.md) for visual components, typography, spacing, and wireframes.

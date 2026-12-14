# User Stories & Acceptance Criteria Specification

---

## SECTION 01 — Document Control

| Field | Value |
|---|---|
| **Document ID** | DOC-07 |
| **Document Title** | User Stories & Acceptance Criteria Specification |
| **Product** | Wellness Companion *(working name; final name pending `PD-001` / `OI-004`)* |
| **Version** | 1.0 |
| **Status** | **Draft** *(All stories remain `Draft` pending Product Owner & QA review)* |
| **Creation Date** | 2026-12-14 |
| **Last Updated** | 2026-12-14 |
| **Prepared For** | Product Owner, UX/UI, Development, and QA Teams |
| **Approval Status** | Pending Product Owner & QA Review |
| **Supporting Deliverables** | [USER_STORIES_CATALOGUE.md](./USER_STORIES_CATALOGUE.md) \| [ACCEPTANCE_CRITERIA_CATALOGUE.md](./ACCEPTANCE_CRITERIA_CATALOGUE.md) \| [USER_STORY_MAP.md](./USER_STORY_MAP.md) \| [ACCEPTANCE_TEST_SCENARIOS.md](./ACCEPTANCE_TEST_SCENARIOS.md) \| [STORY_DEPENDENCIES_AND_PRIORITIZATION.md](./STORY_DEPENDENCIES_AND_PRIORITIZATION.md) \| [REQUIREMENTS_TO_STORIES_TRACEABILITY.md](./REQUIREMENTS_TO_STORIES_TRACEABILITY.md) |
| **Upstream Baselines** | [DOC-01](../01-product-vision/README.md) \| [DOC-02](../02-market-research/README.md) \| [DOC-03](../03-user-personas/README.md) \| [DOC-04](../04-srs/README.md) \| [DOC-05](../05-functional-requirements/README.md) \| [DOC-06](../06-non-functional-requirements/README.md) |

### Revision History
| Version | Date | Status | Summary |
|---|---|---|---|
| 0.1 | 2026-12-10 | Draft template | Initial documentation scaffold. |
| 1.0 | 2026-12-14 | **Draft** | Complete 40-story package, 38 acceptance criteria, 35 planned acceptance tests, story map, and full traceability. |

---

## SECTION 02 — Purpose and Scope

`DOC-07` translates the system requirements in `DOC-04`, detailed functional behaviors in `DOC-05`, and quality obligations in `DOC-06` into user-centered stories, observable Given/When/Then acceptance criteria, and planned acceptance tests for sprint planning, development, and QA.

- **Artifact Distinction:**
  - *Functional Requirement (`FR-*` in `DOC-04`):* High-level system obligation.
  - *Detailed Functional Requirement (`FR-*-XXX.YY` in `DOC-05`):* Granular behavioral rule and edge-case behavior.
  - *User Story (`US-*` in `DOC-07`):* Coherent user-facing outcome framed around persona value (evaluated with **INVEST**).
  - *Acceptance Criterion (`AC-*`):* Observable Given/When/Then pass condition for a story.
  - *Acceptance Test (`AT-*`):* Planned QA test scenario with preconditions, steps, and physical-device/automation classification.
- **Release Scope:** Covers Release 1 MVP (`R1`), Conditional R1-Gated Camera PPG (`Conditional`), and exploratory/deferred Release 2–3 (`R2`/`R3`) stories without promoting deferred features into R1.

---

## SECTION 03 — Product and Audience Context

Grounded in `DOC-01`, `DOC-02`, and `DOC-03`:
- **Positioning:** *"Your everyday health companion — no smartwatch required."* / *"Private, offline-first, and free — designed for real life."*
- **MVP Primary Audience (`DOC-03`):** Everyday wearable-free Android users (`P-01` Desk Professional, `P-02` University Student, `P-03` Privacy-First User, `P-05` Budget-Android/Low-Connectivity User, `P-06` Everyday Routine Maintainer).
- **Secondary Audiences:** `P-04` Older Adult / Accessibility Baseline (48dp+ touch targets, 200% font scaling, TalkBack semantics) and `P-07` Pulse-Curious User (Conditional PPG gate). All personas remain unvalidated research hypotheses.

---

## SECTION 04 — User Story Structure and Conventions

- **ID Prefixes:** `US-ONB`, `US-DASH`, `US-ACT`, `US-HYD`, `US-REM`, `US-WEL`, `US-SLP`, `US-PPG`, `US-HIS`, `US-PRV`, `US-SET`, `US-ACC`, `US-OFF`, `US-REL`.
- **Format:** *As a [user/persona], I want [action/capability], so that [benefit/outcome].*
- **Priority (MoSCoW):** `Must` | `Should` | `Could` | `Won't now`.
- **Release:** `R1` | `R2` | `R3` | `Conditional` | `Deferred`.
- **Status:** All stories are currently **Draft** (never marked `Approved`, `In progress`, or `Done` merely by being documented).

---

## SECTION 05 — Release 1 Feature User Stories (`28` Stories)

Full story definitions are in [USER_STORIES_CATALOGUE.md](./USER_STORIES_CATALOGUE.md#1-release-1-feature-user-stories-28-stories):
- **5.1 Onboarding (`US-ONB-001`–`003`, 3 stories):** Account-free welcome & disclaimer, units/goals/permission rationale with skip, returning-user direct dashboard.
- **5.2 Home Dashboard (`US-DASH-001`–`003`, 3 stories):** Daily overview cards & navigation, quick water-add, honest empty/no-permission/unavailable-sensor states (zero fake PPG/steps).
- **5.3 Activity & Steps (`US-ACT-001`–`003`, 3 stories):** Offline hardware step counting, reboot-safe & midnight-rollover continuity, missing-sensor & permission-denial fallback.
- **5.4 Hydration (`US-HYD-001`–`004`, 4 stories):** Preset/custom water logging, undo/delete entry, conservative adjustable goal with disclaimer, `ml`/`oz` unit switching & history.
- **5.5 Reminders (`US-REM-001`–`004`, 4 stories):** Hydration schedules, overnight quiet hours & conflict cooldown, sedentary movement-break reminders, restart/timezone reconciliation & denied-permission recovery.
- **5.6 Wellness Check-ins (`US-WEL-001`–`002`, 2 stories):** `< 30s` daily check-in with optional notes, edit/delete & unsaved-exit guard.
- **5.7 Sleep & Energy (`US-SLP-001`–`002`, 2 stories):** Manual self-reported sleep duration (`0–24h`), accessible labeled `1–5` energy scale (non-color-only).
- **5.8 History (`US-HIS-001`–`002`, 2 stories):** Reverse-chronological daily history by date, `"No data"` empty days & unit consistency (no R2 stubs).
- **5.9 Privacy & Data Management (`US-PRV-001`–`003`, 3 stories):** Offline Privacy Summary & local-only SQLite, local export with warning, confirmed irreversible full data wipe (SQLite encryption remains `OI-005`).
- **5.10 Settings (`US-SET-001`–`002`, 2 stories):** Non-destructive units/goals management, live permission status, OS Settings shortcut, battery guidance & disclaimers.

---

## SECTION 06 — Non-Functional and Cross-Cutting User Stories (`4` Stories)

Only user-visible quality outcomes are represented as stories in [USER_STORIES_CATALOGUE.md](./USER_STORIES_CATALOGUE.md#2-cross-cutting-quality-user-stories-4-stories) (system-level constraints remain in `DOC-06`):
- **`US-ACC-001`:** `200%` font scaling without clipping & `>= 48dp` touch targets (`NFR-ACC-001.01`, `002.01`).
- **`US-ACC-002`:** TalkBack/VoiceOver semantics & non-color status cues (`NFR-ACC-003.01`, `004.01`–`.02`).
- **`US-OFF-001`:** 100% offline R1 operation without misleading network errors (`NFR-OFF-001.01`–`.02`).
- **`US-REL-001`:** Persistence across force-close/reboot & safe DB error recovery (`NFR-REL-001.01`, `002.01`–`.02`, `003.01`).

---

## SECTION 07 — Conditional Camera PPG Stories (`3` Stories — *Conditional — R1-Gated*)

Documented in [USER_STORIES_CATALOGUE.md](./USER_STORIES_CATALOGUE.md#3-conditional-camera-ppg-stories-3-stories--conditional--r1-gated) (`US-PPG-001`–`003`):
- Covers PPG gate notice & camera permission rationale, fingertip placement + safe cancel/torch release + strict poor-signal rejection, and non-diagnostic BPM estimate with context tag & `algorithm_version`.
- Explicitly linked to `FR-PPG-001`–`005`, `PD-002`, `OI-007`, and `NFR-PRV-002.01` / `NFR-BAT-001.02`. Does **not** block R1 MVP launch if unvalidated.

---

## SECTION 08 — Future Release Exploratory / Deferred Stories (`5` Stories)

Documented in [USER_STORIES_CATALOGUE.md](./USER_STORIES_CATALOGUE.md#4-future-release-stories-5-exploratory--deferred-stories):
- **Release 2 (`Won't now` in R1):** `US-REM-005` (medication, vitamin & eye-strain reminders), `US-HIS-003` (trends, correlations, breathing & PDF reports), `US-PRV-004` (encrypted local backup/restore).
- **Release 3 (`Won't now` in R1):** `US-ACT-004` (optional Health Connect & Apple Health), `US-SET-003` (optional E2E cloud sync & multilingual/Urdu RTL support per `PD-006`).

---

## SECTION 09 — Acceptance Criteria, Prioritization, Dependencies, Story Map & Planned Tests

- **Acceptance Criteria:** **38** Given/When/Then scenarios (`AC-*`) covering positive, negative, boundary, permission, and offline cases in [ACCEPTANCE_CRITERIA_CATALOGUE.md](./ACCEPTANCE_CRITERIA_CATALOGUE.md).
- **Prioritization & Dependencies:** **29 Must**, **3 Should**, **3 Conditional**, and **5 Won't now (R2/R3)** stories mapped with justified dependencies in [STORY_DEPENDENCIES_AND_PRIORITIZATION.md](./STORY_DEPENDENCIES_AND_PRIORITIZATION.md).
- **User Story Map:** 7 user activities mapped across R1, Conditional, R2, and R3 slices in [USER_STORY_MAP.md](./USER_STORY_MAP.md).
- **Planned Acceptance Tests:** **35** planned test scenarios (`AT-*`)—none claimed executed—in [ACCEPTANCE_TEST_SCENARIOS.md](./ACCEPTANCE_TEST_SCENARIOS.md).
- **Full Traceability:** End-to-end mapping from `DOC-01` objectives to `AT-*` tests with zero orphaned stories or unmapped R1 `Must` requirements in [REQUIREMENTS_TO_STORIES_TRACEABILITY.md](./REQUIREMENTS_TO_STORIES_TRACEABILITY.md).
- **Next Phase:** Informs [DOC-08 (Information Architecture)](../08-information-architecture/README.md) for navigation hierarchy, screen inventory, and content grouping.

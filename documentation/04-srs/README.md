# Software Requirements Specification (SRS)

---

## SECTION 01 — Document Control

| Field | Value |
|---|---|
| **Document ID** | DOC-04 |
| **Document Title** | Software Requirements Specification (SRS) |
| **Product Name** | Wellness Companion *(working name; final commercial name pending `PD-001` / `OI-004`)* |
| **Version** | 1.0 |
| **Status** | **Draft** *(Not yet Reviewed or Approved)* |
| **Prepared For** | Product Owner, Engineering, UX/UI, and QA Teams |
| **Prepared By** | Product and Engineering Team |
| **Creation Date** | 2026-12-11 |
| **Last Updated** | 2026-12-11 |
| **Approval Status** | Pending Product Owner & Architecture Review |
| **Supporting Catalogues** | [FUNCTIONAL_REQUIREMENTS.md](./FUNCTIONAL_REQUIREMENTS.md) \| [NON_FUNCTIONAL_REQUIREMENTS.md](./NON_FUNCTIONAL_REQUIREMENTS.md) \| [REQUIREMENTS_TRACEABILITY_MATRIX.md](./REQUIREMENTS_TRACEABILITY_MATRIX.md) \| [ASSUMPTIONS_CONSTRAINTS_DEPENDENCIES.md](./ASSUMPTIONS_CONSTRAINTS_DEPENDENCIES.md) \| [OPEN_ISSUES_AND_DECISIONS.md](./OPEN_ISSUES_AND_DECISIONS.md) |
| **Related Documents** | [DOC-01](../01-product-vision/README.md) \| [DOC-02](../02-market-research/README.md) \| [DOC-03](../03-user-personas/README.md) \| [ENGINEERING_STANDARDS.md](../../ENGINEERING_STANDARDS.md) \| [RISK_REGISTER.md](../../RISK_REGISTER.md) \| [DECISIONS.md](../../DECISIONS.md) \| [Product Decisions](../decisions/DECISIONS.md) |

### Revision History
| Version | Date | Status | Summary |
|---|---|---|---|
| 0.1 | 2026-12-10 | Draft template | Initial documentation scaffold. |
| 1.0 | 2026-12-11 | **Draft** | Complete SRS baseline derived from `DOC-01`, `DOC-02`, and `DOC-03`. Pending review and approval. |

---

## SECTION 02 — Introduction

### 2.1 Purpose & Intended Audience
This SRS defines the verifiable functional, non-functional, data, interface, permission, business-rule, and error-handling requirements for **Wellness Companion**. It serves as the authoritative bridge between product/UX discovery (`DOC-01`–`DOC-03`) and detailed functional specs (`DOC-05`), architecture (`DOC-12`), database design (`DOC-13`), health algorithms (`DOC-14`), security (`DOC-15`), and QA (`DOC-17`).

### 2.2 Scope & Usage
Covers Release 1 (Core Wellness MVP), conditional/gated Release 1 capabilities (Camera PPG), and explicit deferral boundaries for Releases 2–3. Requirements use `shall` (mandatory), `should` (recommended), and `may` (optional). Pending decisions (`PD-001`, `PD-002`, `PD-006`) remain open; dependent requirements are explicitly flagged.

### 2.3 Definitions & Acronyms
- **BPM (Beats Per Minute):** Estimated pulse rate derived from fingertip camera PPG.
- **Expo:** React Native development platform and toolchain (currently Expo SDK 54 in `package.json`).
- **Health Connect:** Android's on-device, permissioned health data hub replacing deprecated Google Fit APIs (`SRC-001`).
- **iOS-Ready Architecture:** Shared TypeScript/React Native codebase isolating Android-specific native modules (`modules/`) so iOS support can be added without rewriting core logic.
- **MVP (Minimum Viable Product):** Release 1 scope delivering core everyday wellness value safely offline.
- **Notification:** Local OS-scheduled alert delivered via `expo-notifications` without a remote push server.
- **Offline-First:** Architecture where all core features operate completely on-device without internet connectivity.
- **PPG (Photoplethysmography):** Optical fingertip pulse estimation using rear camera and torch.
- **SensorManager:** Android framework service providing access to hardware motion sensors (e.g., `TYPE_STEP_COUNTER`).
- **SQLite:** Embedded local relational database (`expo-sqlite`) storing user records on-device.
- **SRS:** Software Requirements Specification (`DOC-04`).
- **Accessibility:** Designing UI/UX for screen readers (TalkBack/VoiceOver), scalable text, motor ergonomics (`>= 48dp` targets), and non-color cues (`SRC-019`).

---

## SECTION 03 — Product Overview

- **Product Background & Problem:** Many smartphone users without smartwatches face fragmented single-purpose wellness apps filled with ads, subscription paywalls, forced cloud accounts, or complex athletic dashboards (`DOC-02`).
- **Vision & Mission (`DOC-01`):** Deliver a free, ad-free, offline-first everyday wellness companion (*"Your everyday health companion — no smartwatch required."* / *"Private, offline-first, and free — designed for real life."*) that supports sustainable movement, hydration, gentle reminders, and daily reflection.
- **Wellness vs. Clinical Medical Application:** Wellness Companion is **strictly a general wellness and habit-support tool** (`ADR-003`). It does **not** diagnose, treat, cure, or prevent disease, does not provide emergency monitoring, and labels all sensor/camera measurements as estimates.
- **Platforms & Stack:** Android-first (iOS-ready), React Native + Expo + TypeScript, local SQLite (`ADR-001`, `ADR-002`).

---

## SECTION 04 — Product Scope

### A. In Scope — Release 1 (Core Wellness MVP)
- Account-free onboarding & preferences (`FR-ONB-001`–`004`)
- Calm daily Home dashboard (`FR-DASH-001`–`003`)
- Hardware-sensor step tracking & graceful fallback (`FR-ACT-001`–`005`)
- Hydration logging, adjustable goals, `ml`/`oz` units (`FR-HYD-001`–`005`)
- Local hydration & sedentary reminders with quiet hours (`FR-REM-001`–`005`)
- Daily wellness check-ins, sleep duration, and energy logging (`FR-WEL-001`–`003`, `FR-SLP-001`–`002`)
- Offline daily history (`FR-HIS-001`–`002`)
- Local-only privacy controls, data export, and full deletion (`FR-PRV-001`–`004`, `FR-SET-001`–`003`)
- Accessibility & offline-first foundation (`NFR-ACC-*`, `NFR-OFF-001`)

### B. Conditional / Gated Features
- **Camera-Based PPG Pulse Estimation (`FR-PPG-001`–`005`):** Subject to `PD-002` and `RSK-001`. Must remain disabled/gated until a written validation protocol (`DOC-14`) is completed on physical devices and passes approved error and signal-quality rejection criteria. Must **not** block Release 1 MVP launch if incomplete.

### C. Future Releases (Out of R1 Scope)
- **Release 2:** Weekly/monthly trend charts, resting pulse trends, descriptive wellness correlations, guided breathing, medication & vitamin reminders, eye-strain (20-20-20) reminders, doctor-ready PDF summaries, encrypted local backup/restore (`FR-HIS-003`).
- **Release 3:** Optional Health Connect (Android), optional Apple Health (iOS), advanced analytics, optional E2E encrypted cloud sync, improved activity recognition, multilingual localization (`PD-006`).

### D. Explicitly Out of Scope
Medical diagnosis; clinical treatment recommendations; emergency/life-safety monitoring; clinical-grade ECG/pulse-oximeter claims; hospital/EHR management; mandatory wearables; mandatory cloud accounts; advertisements; subscriptions; social competitions in MVP; unvalidated AI medical predictions.

---

## SECTION 05 — Stakeholders and User Classes

- **Internal & Platform Stakeholders:** Product Owner (approves `PD-001`, `PD-002`, `PD-006`), Development Team, QA/Testing Team, UX/UI Designer, App Store Reviewers (Google Play Health/Data Safety), External Platform Providers (Expo, Android OS), Privacy/Regulatory Reviewers.
- **User Classes (`DOC-03`):**
  1. *Desk-based professionals (`P-01`) & Students (`P-02`):* Primary MVP — quick 1–2 tap logging, quiet-hours reminders, zero cost.
  2. *Privacy-conscious (`P-03`) & Budget-Android/Low-connectivity users (`P-05`):* Primary MVP — 100% offline SQLite, zero login, zero ads, low battery/RAM.
  3. *Everyday routine maintainers (`P-06`):* Primary MVP — calm unified dashboard, non-punitive goals, daily check-ins.
  4. *Older adults & accessibility-focused users (`P-04`):* Secondary (UX Baseline) — 48dp+ touch targets, 200% font scaling, TalkBack, flat navigation.
  5. *Pulse-curious users (`P-07`):* Secondary (Gated) — honest camera PPG spot-checks with strict quality rejection.

---

## SECTION 06 — Operating Environment

- **Confirmed Baseline:** Android-first deployment (`ADR-001`), iOS-ready shared codebase, React Native `0.81.5`, Expo SDK `~54.0.0`, TypeScript `~5.9.2` (`strict: true`), `expo-router`, `expo-sqlite`, `expo-notifications`.
- **Hardware & OS Dependencies:** Device hardware step counter (`TYPE_STEP_COUNTER` where present), rear camera + torch (for gated PPG), local flash storage, device local clock/timezone, OS notification scheduler, and runtime permission model.
- **Open Specifications:** Exact minimum Android API level (`OI-003`) and physical supported-device matrix (`OI-008`) remain open for `DOC-12` / `DOC-17`—never invented here. Custom native modules (`modules/step-sensors`, `modules/ppg-camera`) require Expo development builds rather than Expo Go (`RSK-003`).

---

## SECTION 07 — Functional Requirements

*(Full 42-requirement catalogue with Actor, Preconditions, Main/Alternative Behavior, Acceptance Criteria, Verification, and Dependencies is in [FUNCTIONAL_REQUIREMENTS.md](./FUNCTIONAL_REQUIREMENTS.md).)*

| Module | ID Range | Count | Release Allocation | Summary of Obligations |
|---|---|---|---|---|
| **7.1 Onboarding** | `FR-ONB-001`–`004` | 4 | R1 (Must) | Account-free intro & disclaimer; unit/goal setup; just-in-time permission rationale; editable later. |
| **7.2 Home Dashboard** | `FR-DASH-001`–`003` | 3 | R1 (Must) | Daily overview cards; explicit empty/no-permission/unavailable-sensor/offline states; live focus refresh. |
| **7.3 Activity & Steps** | `FR-ACT-001`–`005` | 5 | R1 (4 Must, 1 Should) | Capability & permission check; offline hardware step counting; local midnight & reboot handling; missing-sensor fallback; carry/background notice. |
| **7.4 Hydration** | `FR-HYD-001`–`005` | 5 | R1 (Must) | Predefined/custom intake (`<= 2` taps); adjustable conservative goal; undo/delete; `ml`/`oz` conversion; offline persistence. |
| **7.5 Reminders** | `FR-REM-001`–`005` | 5 | R1 (3 Must, 2 Should) | Hydration & sedentary schedules; overnight quiet hours; duplicate suppression; local reboot/timezone rescheduling; OEM battery guidance. |
| **7.6 Wellness Check-ins** | `FR-WEL-001`–`003` | 3 | R1 (Must) | Quick offline check-in creation (`< 30s`); edit/delete; neutral non-diagnostic display. |
| **7.7 Sleep & Energy** | `FR-SLP-001`–`002` | 2 | R1 (Must) | Self-reported sleep duration (`0–24h`) and accessible labeled energy scale (non-color-only). |
| **7.8 Camera PPG** | `FR-PPG-001`–`005` | 5 | **Conditional (R1-Gated)** | Feature gate & hardware check; placement/overheating guidance; strict poor-signal rejection; "Wellness Estimate" + context tag; in-memory privacy & mandatory validation gate. |
| **7.9 History & Insights** | `FR-HIS-001`–`003` | 3 | R1 (2 Must), R2 (1 Won't now) | Daily reverse-chronological history; unit-consistent empty states; R2 deferral of charts/PDFs. |
| **7.10 Privacy & Settings** | `FR-PRV-001`–`004`, `FR-SET-001`–`003` | 7 | R1 (5 Must, 2 Should) | Local SQLite, zero login; local export; confirmed full data wipe; privacy summary; permission status & disclaimers. |

---

## SECTION 08 — Non-Functional Requirements

*(Full 22-item NFR catalogue is in [NON_FUNCTIONAL_REQUIREMENTS.md](./NON_FUNCTIONAL_REQUIREMENTS.md).)*

- **Performance (`NFR-PERF-001`–`002`):** `< 2.0s` cold start *(Proposed Target)*; `< 150ms` local SQLite read/write *(Proposed Target)*.
- **Reliability (`NFR-REL-001`–`003`):** Zero data loss across restarts/reboots; safe DB migration/error handling; graceful sensor/notification degradation.
- **Security & Privacy (`NFR-SEC-001`–`003`, `NFR-PRV-001`–`002`):** Encryption-at-rest & backup policy (`OI-005`), zero health data in logs/secrets, zero unconsented network calls, in-memory-only PPG frames.
- **Usability & Accessibility (`NFR-USE-001`–`002`, `NFR-ACC-001`–`004`):** `<= 2` taps for water log, plain non-diagnostic copy, `>= 48dp` touch targets, `200%` font scaling without clipping, TalkBack/VoiceOver semantics, WCAG contrast + non-color cues.
- **Compatibility, Maintainability, Offline & Battery (`NFR-COMP-001`–`002`, `NFR-MNT-001`–`002`, `NFR-OFF-001`, `NFR-BAT-001`):** Android hardware adaptation, iOS-ready isolation, strict TS + CI green, versioned migrations, 100% offline R1 core, `< 2%` daily background battery *(Proposed Target)*.

---

## SECTION 09 — Data Requirements

*(Conceptual data categories only; full schema belongs in `DOC-13`.)*

| Data Category | Source | Purpose | Req/Opt | Storage | Sensitivity | User Control | Release |
|---|---|---|---|---|---|---|---|
| **User Preferences** (units, goals, onboarding flag) | User input | Personalize UI & targets | Required (defaults) | Local SQLite | Low | Editable in Settings; wiped on Delete All | R1 |
| **Daily Activity** (`steps`, `local_date`, `source`) | Hardware sensor | Daily movement progress | Optional | Local SQLite | Medium | Viewable; wiped on Delete All | R1 |
| **Hydration Records** (`amount_ml`, `logged_at`, `source`) | User / notification action | Track daily fluid intake | Optional | Local SQLite | Low-Med | Add, undo, delete, export, wipe | R1 |
| **Reminder Rules** (`kind`, `enabled`, `schedule_json`) | User config | Schedule local notifications | Optional | Local SQLite | Low | Toggle, edit, wipe | R1 |
| **Wellness Check-ins, Sleep & Energy** | User input | Daily reflection & history | Optional | Local SQLite | High | Add, edit, delete, export, wipe | R1 |
| **Pulse Estimates & Context** (`bpm`, `signal_quality`, `algorithm_version`) | Gated Camera PPG | Spot-check pulse log | Optional (Gated) | Local SQLite | High | Save/discard, delete, export, wipe | Conditional |

---

## SECTION 10 — External Interface Requirements

- **User Interface:** Expo Router 4-tab layout (`Home`, `Water`, `Routines`, `Insights`) + stack flows (`onboarding`, `heart-rate`, `settings`), supporting TalkBack/VoiceOver and 200% font scaling.
- **Hardware Interfaces:** Android `SensorManager` step counter (`modules/step-sensors`), rear camera & torch (`modules/ppg-camera`, gated), local system clock/timezone, internal flash storage.
- **Software Interfaces:** `expo-sqlite` local DB, `expo-notifications` local scheduler, Android OS runtime permissions. Future Health Connect (`R3`) is **not** implemented or enabled in R1.
- **Communication Interfaces:** Zero mandatory internet connection or remote backend in R1.

---

## SECTION 11 — Permission Requirements Matrix

| Permission | Feature | When Requested | Works Without It? | User-Facing Rationale | Denial / Revocation Behavior | Privacy Implication |
|---|---|---|---|---|---|---|
| **`ACTIVITY_RECOGNITION`** *(Android API-dependent; verify in `DOC-12`)* | Step Tracking | When user enables steps in onboarding or Activity card | Yes (rest of app works; steps show unavailable) | *"Allow activity access so your phone can count daily steps offline."* | Displays fallback state + OS Settings link (`FR-ACT-004`) | Processed locally; never transmitted |
| **`POST_NOTIFICATIONS`** *(Android 13+)* | Hydration & Sedentary Reminders | When user enables a reminder rule | Yes (manual logging & tracking unaffected) | *"Allow notifications to receive your chosen water and movement reminders."* | Saves rule disabled/pending; prompts OS Settings link | Local OS alarms only; no remote push token |
| **`CAMERA` (+ Torch)** | Camera PPG Pulse Check | **Only** when PPG is enabled and user starts a pulse check | Yes (core R1 works fully without Camera) | *"Camera & flash are used only while your finger covers the lens to estimate pulse on-device."* | Explains feature requires camera; safe exit (`FR-PPG-001`) | Frames processed in-memory only (`FR-PPG-005`) |

---

## SECTION 12 — Business Rules (`BR`) & Validation Rules (`VR`)

- **`BR-001` (Local Day Boundary):** Daily totals for steps, water, and check-ins are grouped by the device's local calendar date (`YYYY-MM-DD`).
- **`BR-002` (Hydration Progress):** `progress = sum(today water_logs.amount_ml) / daily_goal_ml`.
- **`BR-003` (Goal Adjustability):** Step and hydration goals are user-editable at any time; hydration targets carry a conservative non-medical estimate notice.
- **`BR-004` (Reminder Suppression):** Sedentary alerts may be suppressed when recent step delta indicates active movement; disabled rules cancel pending OS notifications.
- **`BR-005` (Overnight Quiet Hours):** If `quiet_start > quiet_end` (e.g., `22:00` to `07:00`), quiet hours span midnight and suppress all notifications in that window.
- **`BR-006` (Step Reboot Delta):** If `current_sensor_value < last_sensor_value` (device reboot), treat `current_sensor_value` as new post-boot steps rather than subtracting or resetting today's stored total.
- **`BR-007` (Account-Free Core):** Zero features in R1 may block on login, sign-up, or internet.
- **`BR-008` (Offline Persistence):** All writes commit to local SQLite synchronously/atomically without awaiting network state.
- **`BR-009` (PPG Quality Rejection):** Signals classified as `insufficient` or `rejected` must never produce or store a BPM estimate.
- **`BR-010` (PPG Non-Diagnostic Labeling):** Every displayed/stored PPG result must carry `algorithm_version` and an explicit "Wellness Estimate — Not a Medical Diagnosis" label.
- **`BR-011` (Canonical Metric Storage):** Store water in `ml` and distance in `m`/`km` in SQLite; convert at presentation layer for `oz`/`mi`.
- **`BR-012` (Complete Data Wipe):** "Delete All My Data" removes all user rows across all tables and cancels all scheduled local notifications.
- **`VR-001` (Water Intake Bounds):** `amount_ml` must be an integer `> 0` and `<= 5000` per single entry.
- **`VR-002` (Hydration Goal Bounds):** Daily hydration goal must be between `500 ml` and `6000 ml` *(conservative bounds; review in `DOC-14`)*.
- **`VR-003` (Sleep Duration Bounds):** `sleep_minutes` must be an integer `>= 0` and `<= 1440` (24 hours).
- **`VR-004` (Energy Scale Bounds):** `energy_level` must be an integer in `1..5` (or `null` if omitted).
- **`VR-005` (Notes Length):** Optional check-in notes capped at a safe UI/storage limit (e.g., `500` characters) to prevent layout/export issues.

---

## SECTION 13 — Error Handling & Exception Scenarios

| Scenario / Trigger | Expected Behavior | User-Facing Feedback | Recovery Path | Data Loss? | Related IDs |
|---|---|---|---|---|---|
| **Motion sensor missing** | Disable step reader cleanly | *"Step sensor unavailable on this device"* | User uses hydration/check-ins normally | No | `FR-ACT-004`, `NFR-REL-003` |
| **Camera or torch unavailable** | Block PPG capture safely | *"Camera/flash required for pulse estimate is unavailable"* | Return to Home/Dashboard | No | `FR-PPG-001` |
| **Permission denied / revoked** | Degrade only dependent feature | Plain rationale + *"Open Settings"* button | Grant in OS Settings; auto-refresh on return | No | `FR-ONB-003`, `FR-SET-002` |
| **Notification permission off** | Save rule disabled/pending | *"Notifications are off — enable in Settings"* | Enable in OS Settings -> reschedule | No | `FR-REM-004` |
| **SQLite write/init failure** | Catch error, avoid crash/fake UI | *"Could not save/load local data. Please retry."* | Retry action; preserve existing DB | No (if caught) | `NFR-REL-002` |
| **App force-closed / reboot** | Persisted SQLite intact; reconcile steps & reminders on next launch | Seamless resume | Automatic reconciliation on launch | No | `NFR-REL-001`, `FR-ACT-003` |
| **Background / battery restriction** | Reconcile hardware counter on open | Helpful battery-optimization note in Settings | User may exempt app in OS battery settings | No (steps) / Delayed alerts | `FR-REM-005`, `RSK-002` |
| **Internet unavailable (offline)** | Operate normally | Zero error banners | None needed | No | `NFR-OFF-001` |
| **Poor PPG signal / invalid input** | Reject scan / block invalid save | *"Signal insufficient — hold still"* / inline validation error | Retry scan or correct input | No | `FR-PPG-003`, `VR-001`–`005` |

---

## SECTION 14 — Requirements Prioritization & Traceability

- **Prioritization Framework:** `Must` (R1 blocker), `Should` (R1 important, non-blocker), `Could` (R1 optional), `Won't now` (deferred to R2/R3). Product priority never overrides safety gates (`FR-PPG-*` remains Conditional regardless of user curiosity).
- **Traceability Matrix:** Full end-to-end mapping from `OBJ-01`–`OBJ-08`, `P-01`–`P-07`, and `JTBD-01`–`JTBD-08` to `FR-*`, `NFR-*`, `BR-*`/`VR-*`, and planned verification is in [REQUIREMENTS_TRACEABILITY_MATRIX.md](./REQUIREMENTS_TRACEABILITY_MATRIX.md).

---

## SECTION 15 — Assumptions, Constraints, Dependencies & Risks

- **Registers:** Full separated registers (`SRS-A-001`–`005`, `CON-001`–`006`, `DEP-001`–`005`) and links to [RISK_REGISTER.md](../../RISK_REGISTER.md) (`RSK-001`–`006`) are maintained in [ASSUMPTIONS_CONSTRAINTS_DEPENDENCIES.md](./ASSUMPTIONS_CONSTRAINTS_DEPENDENCIES.md).

---

## SECTION 16 — Acceptance, Verification & Open Issues

### 16.1 Verification Strategy
Every `Must` requirement has an assigned verification method in `FUNCTIONAL_REQUIREMENTS.md` and `NON_FUNCTIONAL_REQUIREMENTS.md`: requirement review, Jest unit/integration tests, physical Android device matrix testing, airplane-mode offline QA, permission-denial/revocation QA, TalkBack & 200% font-scale QA, Android battery profiling, DB wipe/migration QA, network-proxy privacy audit, and—for PPG—the mandatory reference-device validation protocol (`DOC-14`). *No tests are claimed passed merely by being specified.*

### 16.2 Open Issues & Pending Decisions
Full 10-item register (`OI-001`–`OI-010`, including pending `PD-001`, `PD-002`, `PD-006`) is in [OPEN_ISSUES_AND_DECISIONS.md](./OPEN_ISSUES_AND_DECISIONS.md). All pending items remain **Pending** pending Product Owner or technical-phase authorization.

---

## SECTION 17 — Final SRS Summary

- **R1 Functional Scope:** 37 active R1 requirements across Onboarding, Dashboard, Steps, Hydration, Reminders, Check-ins, Sleep/Energy, History, Privacy, and Settings, plus **5 Conditional/Gated** Camera PPG requirements (`FR-PPG-001`–`005`), and explicit R2/R3 deferrals (`FR-HIS-003`).
- **Non-Functional Baseline:** 22 NFRs enforcing strict offline-first operation, privacy/log hygiene, 48dp+ touch targets, 200% font scaling, TalkBack semantics, and CI quality gates.
- **How `DOC-04` Informs `DOC-05`:** [DOC-05 (Functional Requirements)](../05-functional-requirements/README.md) will expand each `FR-*` and `BR-*`/`VR-*` into detailed screen-level interaction rules, edge cases, and state transitions.

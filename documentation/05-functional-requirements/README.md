# Detailed Functional Requirements Specification

---

## SECTION 01 — Document Control

| Field | Value |
|---|---|
| **Document ID** | DOC-05 |
| **Title** | Detailed Functional Requirements Specification |
| **Product** | Wellness Companion *(working name; final name pending `PD-001` / `OI-004`)* |
| **Version** | 1.0 |
| **Status** | **Draft** *(Not yet Reviewed or Approved)* |
| **Creation Date** | 2026-12-11 |
| **Last Updated** | 2026-12-11 |
| **Prepared For** | Product Owner, UX/UI, Engineering, and QA Teams |
| **Approval Status** | Pending Product Owner & Engineering Review |
| **Supporting Deliverables** | [DETAILED_REQUIREMENTS_CATALOGUE.md](./DETAILED_REQUIREMENTS_CATALOGUE.md) \| [USER_WORKFLOWS.md](./USER_WORKFLOWS.md) \| [VALIDATION_AND_ERROR_CATALOGUE.md](./VALIDATION_AND_ERROR_CATALOGUE.md) \| [FUNCTIONAL_TRACEABILITY_MATRIX.md](./FUNCTIONAL_TRACEABILITY_MATRIX.md) \| [FEATURE_BEHAVIOR_SPECIFICATIONS.md](./FEATURE_BEHAVIOR_SPECIFICATIONS.md) |
| **Upstream Baselines** | [DOC-01](../01-product-vision/README.md) \| [DOC-02](../02-market-research/README.md) \| [DOC-03](../03-user-personas/README.md) \| [DOC-04 SRS](../04-srs/README.md) \| [OPEN_ISSUES_AND_DECISIONS.md](../04-srs/OPEN_ISSUES_AND_DECISIONS.md) |

### Revision History
| Version | Date | Status | Summary |
|---|---|---|---|
| 0.1 | 2026-12-10 | Draft template | Initial documentation scaffold. |
| 1.0 | 2026-12-11 | **Draft** | Complete functional decomposition of all 42 `DOC-04` parent requirements into 87 child requirements, 15 workflows, validation/error catalogue, and state matrices. |

---

## SECTION 02 — Purpose and Scope

`DOC-05` expands the high-level functional obligations in [DOC-04 (SRS)](../04-srs/README.md) into observable, testable screen-and-behavior specifications for designers, developers, and QA engineers. It **does not replace `DOC-04`** or alter its scope:
- **Release 1 (Active MVP Scope):** 10 core modules (`FR-ONB`, `FR-DASH`, `FR-ACT`, `FR-HYD`, `FR-REM` hydration/sedentary, `FR-WEL`, `FR-SLP`, `FR-HIS` R1 daily history, `FR-PRV`, `FR-SET`).
- **Conditional / Gated:** Camera PPG (`FR-PPG-001`–`005`) remains disabled until validated (`PD-002`, `OI-007`).
- **Deferred (Release 2–3):** Medication/vitamin reminders, eye-strain reminders, longitudinal trend charts, correlations, guided breathing, PDF summaries, encrypted backup/restore, Health Connect, Apple Health, E2E sync, and localization (`FR-HIS-003`).

---

## SECTION 03 — Functional Architecture Overview

From the user's perspective, Wellness Companion organizes into 11 cohesive logical modules:
1. **Onboarding & Preferences** sets conservative defaults, disclaimers, and optional initial permissions without login.
2. **Home Dashboard** aggregates today's Steps, Hydration, Check-in status, and (only if validated/enabled) latest Pulse estimate.
3. **Activity & Steps** reads local hardware step deltas and reports availability honestly.
4. **Hydration** provides `<= 2`-tap water logging, adjustable goals, and `ml`/`oz` conversion.
5. **Reminders** schedules local hydration and sedentary movement-break notifications around quiet hours.
6. **Wellness Check-ins** and **7. Sleep & Energy** capture brief daily self-reported reflections (`< 30s`).
8. **Camera PPG** *(Conditional)* performs gated, in-memory fingertip pulse estimation with strict signal-quality rejection.
9. **History & Insights** surfaces reverse-chronological daily logs in R1 while keeping R2 charts/PDFs cleanly deferred.
10. **Privacy & Data Management** and **11. Settings** govern offline SQLite persistence, local export, confirmed full data wipe, permission status, and disclaimers.

---

## SECTION 04 — User Roles and Actors

| Actor | Role & Initiated / Influenced Behaviors |
|---|---|
| **Application User** | Single local user (no admin or backend operator role exists); initiates onboarding, logging, goal/reminder configuration, check-ins, optional PPG scans, data export, and full data wipe. |
| **Android Operating System** | Grants/revokes runtime permissions, enforces Doze/battery-optimization policies, hosts App Settings, and executes OS share/save sheets. |
| **Motion Sensor** | Provides hardware step-counter events (`TYPE_STEP_COUNTER`) where supported; resets on device reboot. |
| **Camera & Flash** | Supplies temporary in-memory optical frames and torch illumination solely during gated PPG scans. |
| **Local Notification System** | Schedules, delivers, and cancels local alerts (`expo-notifications`) without remote push servers. |
| **Local Database (SQLite)** | Persists all preferences, activity, water logs, reminder rules, check-ins, and saved pulse estimates atomically on-device. |
| **Device Clock & Timezone** | Determines local calendar date (`YYYY-MM-DD`) boundaries, overnight quiet-hour windows, and timezone rescheduling. |

---

## SECTION 05 — Global Functional Behavior

All modules adhere to shared cross-cutting rules (detailed per feature in [FEATURE_BEHAVIOR_SPECIFICATIONS.md](./FEATURE_BEHAVIOR_SPECIFICATIONS.md)):
- **Zero-Login & Offline Parity:** First launch, returning use, logging, reminders, history, export, and deletion work 100% offline with zero network spinners or login walls (`BR-007`, `BR-008`).
- **State Honesty:** Loading, empty (`"—"` / `"No data"`), permission-denied, unavailable-sensor, and DB-error states are always visually distinct; never display fabricated metrics (`FR-DASH-002.01`).
- **Restarts, Midnight & Timezone:** All saved data survives force-close/reboot (`NFR-REL-001`); local midnight rolls daily cards cleanly (`BR-001`); timezone changes reconcile reminder schedules on launch (`FR-REM-004.01`).
- **Accessibility & Non-Diagnostic Framing:** Minimum `48dp` touch targets, `200%` font scaling, TalkBack labels, non-color status cues, and plain non-diagnostic copy apply globally (`NFR-ACC-*`, `ADR-003`).

---

## SECTION 06 — Detailed Onboarding Requirements (`FR-ONB-001`–`004`)

Decomposed into **9 child requirements** (`FR-ONB-001.01`–`FR-ONB-004.02`) in [DETAILED_REQUIREMENTS_CATALOGUE.md](./DETAILED_REQUIREMENTS_CATALOGUE.md#1-onboarding-fr-onb-001004---9-child-requirements):
- **First-launch flow:** 3–4 readable screens introducing everyday wellness, offline privacy, and the mandatory non-diagnostic disclaimer (`FR-ONB-001.01`), followed by unit/goal selection (`FR-ONB-002.01`) or skip-with-defaults (`FR-ONB-002.02`). No account registration is requested.
- **Returning-user & recovery:** Persisted `onboarding_completed` routes directly to Home (`FR-ONB-001.02`); mid-onboarding force-close resumes cleanly (`FR-ONB-001.03`).
- **Permissions:** Plain-language rationale precedes any OS prompt (`FR-ONB-003.01`); Camera is not requested in onboarding when PPG is gated; denying any permission never blocks completion (`FR-ONB-003.02`). Preferences remain editable in Settings (`FR-ONB-004.01`–`.02`).

---

## SECTION 07 — Detailed Dashboard Requirements (`FR-DASH-001`–`003`)

Decomposed into **7 child requirements** (`FR-DASH-001.01`–`FR-DASH-003.02`) in [DETAILED_REQUIREMENTS_CATALOGUE.md](./DETAILED_REQUIREMENTS_CATALOGUE.md#2-home-dashboard-fr-dash-001003---7-child-requirements):
- Renders daily Steps, Hydration (with `<= 2`-tap quick-add access), and Check-in status (`FR-DASH-001.01`–`.02`).
- Pulse card hides or shows `"Not enabled / validation pending"` while PPG is gated (`FR-DASH-001.03`).
- Explicitly renders empty, no-permission, unavailable-sensor, and offline states without fake numbers (`FR-DASH-002.01`–`.02`).
- Refreshes immediately on tab focus/foreground resume and resets daily counters at local midnight (`FR-DASH-003.01`–`.02`).

---

## SECTION 08 — Detailed Activity and Step Tracking (`FR-ACT-001`–`005`)

Decomposed into **10 child requirements** (`FR-ACT-001.01`–`FR-ACT-005.02`) in [DETAILED_REQUIREMENTS_CATALOGUE.md](./DETAILED_REQUIREMENTS_CATALOGUE.md#3-activity--step-tracking-fr-act-001005---10-child-requirements):
- **Initialization:** Detects hardware sensor capability first (`FR-ACT-001.01`) and requests OS activity permission with rationale where required (`FR-ACT-001.02`).
- **Recording:** Accumulates hardware step-counter deltas offline without GPS (`FR-ACT-002.01`), calculates goal progress (`FR-ACT-002.02`), partitions by local date (`FR-ACT-003.01`), and handles device reboots & repeated reads without loss or double-counting (`FR-ACT-003.02`).
- **Limitations & Fallbacks:** Displays honest unavailable-sensor fallback without fake `"0 steps"` (`FR-ACT-004.01`), provides OS Settings recovery for denied permissions (`FR-ACT-004.02`), and communicates carry-location and OEM background-restriction effects (`FR-ACT-005.01`–`.02`).

---

## SECTION 09 — Detailed Hydration Requirements (`FR-HYD-001`–`005`)

Decomposed into **11 child requirements** (`FR-HYD-001.01`–`FR-HYD-005.02`) in [DETAILED_REQUIREMENTS_CATALOGUE.md](./DETAILED_REQUIREMENTS_CATALOGUE.md#4-hydration-fr-hyd-001005---11-child-requirements):
- **Logging:** Preset quick-add in `<= 2` taps (`FR-HYD-001.01`), custom amount validation (`VR-001`: `1..5000 ml`, documented in `DOC-04` pending review, `FR-HYD-001.02`), immediate progress update (`FR-HYD-001.03`), undo (`FR-HYD-003.01`), and entry edit/delete (`FR-HYD-003.02`).
- **Goals & Safety:** User-adjustable daily goal (`VR-002`: `500..6000 ml`) in `<= 3` taps (`FR-HYD-002.01`), paired with a non-medical estimate disclaimer and calm neutral completion when exceeded (`FR-HYD-002.02`).
- **Units & History:** Canonical `amount_ml` storage with lossless `ml`/`oz` display conversion (`FR-HYD-004.01`–`.02`) and 100% offline CRUD & daily history (`FR-HYD-005.01`–`.02`).

---

## SECTION 10 — Detailed Reminder Requirements (`FR-REM-001`–`005`)

Decomposed into **10 child requirements** (`FR-REM-001.01`–`FR-REM-005.02`) in [DETAILED_REQUIREMENTS_CATALOGUE.md](./DETAILED_REQUIREMENTS_CATALOGUE.md#5-preventive-reminders-fr-rem-001005---10-child-requirements):
- Covers **only** Release 1 Hydration (`FR-REM-001.01`–`.02`) and Sedentary movement-break reminders (`FR-REM-002.01`–`.02`)—medication and eye-strain reminders remain deferred to Release 2.
- Enforces overnight quiet hours (`BR-005`, `FR-REM-003.01`), staggers/deduplicates conflicting hydration + sedentary triggers (`FR-REM-003.02`), reconciles schedules on launch/timezone/reboot (`FR-REM-004.01`), handles denied/revoked permission cleanly (`FR-REM-004.02`), and communicates Android Doze/battery-saver limits honestly (`FR-REM-005.01`–`.02`).

---

## SECTION 11 — Detailed Wellness Check-In Requirements (`FR-WEL-001`–`003`)

Decomposed into **6 child requirements** (`FR-WEL-001.01`–`FR-WEL-003.02`) in [DETAILED_REQUIREMENTS_CATALOGUE.md](./DETAILED_REQUIREMENTS_CATALOGUE.md#6-wellness-check-ins-fr-wel-001003---6-child-requirements):
- Supports `< 30s` offline check-in creation with optional notes (`<= 500` chars `VR-005`), unsaved-changes exit confirmation (`FR-WEL-001.01`), empty-submission prevention (`FR-WEL-001.02`), editing (`FR-WEL-002.01`), confirmed deletion (`FR-WEL-002.02`), neutral non-diagnostic display (`FR-WEL-003.01`), and empty-date prompts (`FR-WEL-003.02`).
- Optional symptom/tag inclusion beyond energy, sleep, and notes remains open in `OI-010`.

---

## SECTION 12 — Detailed Sleep and Energy Requirements (`FR-SLP-001`–`002`)

Decomposed into **4 child requirements** (`FR-SLP-001.01`–`FR-SLP-002.02`) in [DETAILED_REQUIREMENTS_CATALOGUE.md](./DETAILED_REQUIREMENTS_CATALOGUE.md#7-sleep--energy-fr-slp-001002---4-child-requirements):
- Manual sleep-duration entry validated to `0..1440` minutes (`FR-SLP-001.01`) and explicitly labeled as self-reported without automatic sleep-stage claims (`FR-SLP-001.02`).
- Accessible `1–5` energy scale with explicit text labels, `>= 48dp` targets, and non-color-only indicators (`FR-SLP-002.01`), optional alongside sleep (`FR-SLP-002.02`).

---

## SECTION 13 — Conditional Camera PPG Functional Requirements (`FR-PPG-001`–`005`)

Decomposed into **10 child requirements** (`FR-PPG-001.01`–`FR-PPG-005.02`) in [DETAILED_REQUIREMENTS_CATALOGUE.md](./DETAILED_REQUIREMENTS_CATALOGUE.md#8-conditional-camera-ppg-fr-ppg-001005---10-child-requirements-gated):
- **Gated by default (`FR-PPG-001.01`):** Remains disabled until reference-device validation (`DOC-14`, `OI-007`) is signed off (`PD-002`). Never blocks R1 MVP.
- **Session & Safety:** Verifies rear camera + torch + Camera permission (`FR-PPG-001.02`), guides fingertip placement (`FR-PPG-002.01`), enforces bounded capture & immediate torch release on cancel/background (`FR-PPG-002.02`), evaluates signal quality continuously (`FR-PPG-003.01`), and strictly rejects poor signals without guessing BPM (`FR-PPG-003.02`).
- **Presentation & Privacy:** Displays BPM as a **"Wellness Estimate — Not a Medical Diagnosis"** with context tag and `algorithm_version` (`FR-PPG-004.01`–`.02`), processes frames strictly in-memory with zero disk/network persistence (`FR-PPG-005.01`), and requires pre-release reference validation (`FR-PPG-005.02`).

---

## SECTION 14 — History and Insights Requirements (`FR-HIS-001`–`003`)

Decomposed into **6 child requirements** (`FR-HIS-001.01`–`FR-HIS-003.02`) in [DETAILED_REQUIREMENTS_CATALOGUE.md](./DETAILED_REQUIREMENTS_CATALOGUE.md#9-history--insights-fr-his-001003---6-child-requirements):
- R1 provides reverse-chronological daily history (`FR-HIS-001.01`), date-level drill-down (`FR-HIS-001.02`), explicit `"No data"` empty-period display (`FR-HIS-002.01`), and unit-consistent formatting (`FR-HIS-002.02`).
- R1 Insights tab shows only R1-supported data without stubbed PDF/chart UI (`FR-HIS-003.01`); longitudinal charts, correlations, and PDFs remain deferred to R2 (`FR-HIS-003.02`).

---

## SECTION 15 — Privacy and Data Management Requirements (`FR-PRV-001`–`004`)

Decomposed into **8 child requirements** (`FR-PRV-001.01`–`FR-PRV-004.02`) in [DETAILED_REQUIREMENTS_CATALOGUE.md](./DETAILED_REQUIREMENTS_CATALOGUE.md#10-privacy--data-management-fr-prv-001004---8-child-requirements):
- **Local-only:** 100% offline SQLite persistence without login (`FR-PRV-001.01`); encryption-at-rest & backup policy tracked as open requirement `OI-005` (`FR-PRV-001.02`, never claiming SQLite encrypts automatically).
- **Export:** User-initiated local export with sensitive-data warning and OS share/save (`FR-PRV-002.01`), plus empty/cancel handling (`FR-PRV-002.02`); final format pending `OI-006`.
- **Full Deletion:** Confirmed irreversible wipe of all user tables (`FR-PRV-003.01`) and cancellation of all scheduled local notifications (`FR-PRV-003.02`).
- **Transparency:** Offline Privacy Summary & per-permission/camera explanations (`FR-PRV-004.01`–`.02`).

---

## SECTION 16 — Settings Requirements (`FR-SET-001`–`003`)

Decomposed into **6 child requirements** (`FR-SET-001.01`–`FR-SET-003.02`) in [DETAILED_REQUIREMENTS_CATALOGUE.md](./DETAILED_REQUIREMENTS_CATALOGUE.md#11-settings-fr-set-001003---6-child-requirements):
- Persists units, daily goals, and accessibility preferences (`FR-SET-001.01`) with non-destructive propagation across screens (`FR-SET-001.02`).
- Displays live OS permission status (`FR-SET-002.01`) with OS Settings shortcut & battery guidance (`FR-SET-002.02`), offline version/support info (`FR-SET-003.01`), and `<= 2`-tap access to the Wellness Disclaimer (`FR-SET-003.02`).

---

## SECTION 17 — Cross-Module Workflows

All **15 required end-to-end workflows** (`WF-01` through `WF-15`)—covering onboarding, dashboard return, water logging, step review, hydration goal change, hydration/sedentary reminders, wellness check-in, history review, data export, full data wipe, denied permissions, offline airplane mode, missing motion sensor, and gated PPG pulse measurement—are documented in [USER_WORKFLOWS.md](./USER_WORKFLOWS.md).

---

## SECTION 18 — Validation and Error Handling Catalogue

All **14 validation and exception scenarios** (`VAL-ERR-001` through `VAL-ERR-014`)—covering invalid hydration amounts/goals, invalid reminder windows, overnight quiet hours, invalid sleep duration, empty/oversized check-ins, corrupt units, duplicate reminders, missing step sensor, poor PPG signal, SQLite failure, export failure, and deletion failure—are documented in [VALIDATION_AND_ERROR_CATALOGUE.md](./VALIDATION_AND_ERROR_CATALOGUE.md).

---

## SECTION 19 — Acceptance Criteria and Test Scenarios

Every child requirement in `DETAILED_REQUIREMENTS_CATALOGUE.md` includes testable acceptance criteria and a verification method. Representative Given/When/Then scenarios:

- **Scenario 1 (Positive — Logging Hydration):** *Given* onboarding is complete and the user is on Home/Hydration, *When* the user logs `250 ml`, *Then* `water_logs` persists `amount_ml = 250`, today's total increases by `250 ml`, and the total remains after app restart (`FR-HYD-001.01`, `FR-HYD-001.03`).
- **Scenario 2 (Negative — Invalid Custom Hydration):** *Given* the user opens custom water input, *When* the user enters `-50` or `6000`, *Then* the app blocks saving, displays an inline range error, and preserves the prior total (`FR-HYD-001.02`, `VAL-ERR-001`).
- **Scenario 3 (Boundary — Overnight Quiet Hours & Midnight Steps):** *Given* quiet hours are `22:00–07:00` and local clock crosses `00:00`, *Then* zero notifications fire between `22:00` and `07:00` (`FR-REM-003.01`), and steps on the new date start a fresh daily row without erasing yesterday (`FR-ACT-003.01`).
- **Scenario 4 (Permission Denial — Non-Blocking Degradation):** *Given* the user denies `ACTIVITY_RECOGNITION` and `POST_NOTIFICATIONS`, *Then* onboarding completes, Home shows clear permission-needed status for steps, and Hydration/Check-ins operate normally (`FR-ONB-003.02`, `WF-12`).
- **Scenario 5 (Offline — Airplane Mode Parity):** *Given* the device is in airplane mode, *When* the user completes onboarding, logs water, edits goals, saves a check-in, and browses history, *Then* all operations succeed with zero network errors (`NFR-OFF-001`, `WF-13`).
- **Scenario 6 (Recovery & Safety — PPG Signal Rejection & Full Wipe):** *Given* PPG is enabled and the user shakes their finger, *Then* `FR-PPG-003.02` rejects the scan with 0 saved BPM rows; and *Given* the user confirms "Delete All My Data", *Then* 0 user rows and 0 scheduled notifications remain (`FR-PRV-003.01`–`.02`).

---

## SECTION 20 — Functional Requirements Traceability

[FUNCTIONAL_TRACEABILITY_MATRIX.md](./FUNCTIONAL_TRACEABILITY_MATRIX.md) maps all **42 parent `FR-*` IDs** and **87 child `FR-*-XXX.YY` IDs** to `DOC-03` personas (`P-01`–`P-07`), `JTBD-01`–`JTBD-08`, `BR-*`/`VR-*`/`VAL-ERR-*`, acceptance test focus, and release labels. Zero orphaned requirements exist.

---

## SECTION 21 — Functional Scope Summary

- **Release 1 Functional Scope:** 10 core modules (37 parent FRs -> **77 child FRs**).
- **Conditional Module:** Camera PPG (5 parent FRs -> **10 child FRs**) gated behind `PD-002` and `OI-007`.
- **Deferred Features:** R2/R3 capabilities (`FR-HIS-003.02`, medication/eye-strain reminders, PDF reports, Health Connect, Apple Health, E2E sync, localization) remain excluded from R1.
- **Open Dependencies:** `PD-001`, `PD-002`, `PD-006`, plus `OI-003`–`OI-010` in [OPEN_ISSUES_AND_DECISIONS.md](../04-srs/OPEN_ISSUES_AND_DECISIONS.md).
- **Implications for `DOC-06` (Non-Functional Requirements Specification):** [DOC-06](../06-non-functional-requirements/README.md) will expand the 22 `DOC-04` NFRs (performance, SQLite encryption `OI-005`, 48dp+/200% accessibility, offline parity, and battery budgets) into measurable engineering verification criteria.

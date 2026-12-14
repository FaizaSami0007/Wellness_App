# User Stories Catalogue

**Document ID:** DOC-07-SUP-1  
**Parent Document:** [DOC-07 User Stories & Acceptance Criteria](./README.md)  
**Status:** Draft (All stories remain `Draft` until Product Owner & QA review)  
**Last updated:** 2026-12-14

> **Summary:** **40** INVEST-evaluated user stories (**32** R1, **3** Conditional — R1-Gated, **5** Deferred R2/R3). Detailed Given/When/Then scenarios are in [ACCEPTANCE_CRITERIA_CATALOGUE.md](./ACCEPTANCE_CRITERIA_CATALOGUE.md).

---

## 1. Release 1 Feature User Stories (28 Stories)

### Onboarding (`US-ONB`)
- **US-ONB-001 — Account-Free Welcome, Privacy & Wellness Disclaimer**
  - **Story:** As a privacy-conscious new user (`P-03`), I want to understand Wellness Companion's purpose, local-only privacy, and non-diagnostic disclaimer without creating an account, so that I can start safely and confidently.
  - **Need / Value:** Eliminates sign-up friction (`GAP-02`) and sets honest health boundaries (`ADR-003`).
  - **Refs:** Parent `FR-ONB-001` | Child `FR-ONB-001.01`, `.02`, `.03` | NFR `NFR-USE-002.02`, `NFR-PRV-001.01` | `JTBD-06`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `PD-001` (pending)
  - **Verification:** UI walkthrough & restart recovery QA (`AT-ONB-001`)

- **US-ONB-002 — Initial Units, Conservative Goals & Permission Rationale**
  - **Story:** As an everyday user (`P-02`, `P-06`), I want to choose my units and review conservative daily goals—with clear explanations before any permission prompt—or skip with defaults, so that setup feels effortless and respectful.
  - **Need / Value:** Prevents onboarding drop-off and permission shock.
  - **Refs:** Parent `FR-ONB-002`, `FR-ONB-003` | Child `FR-ONB-002.01`, `.02`, `FR-ONB-003.01`, `.02` | NFR `NFR-PRV-001.02` | `JTBD-02`, `JTBD-06`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-ONB-001`
  - **Verification:** Unit/integration test & permission-denial QA (`AT-ONB-002`)

- **US-ONB-003 — Returning-User Direct Dashboard Entry**
  - **Story:** As a returning user (`P-01`), I want the app to open directly to my daily dashboard once onboarding is complete, so that I don't repeat setup screens every day.
  - **Need / Value:** Supports fast daily check-ins.
  - **Refs:** Parent `FR-ONB-001`, `FR-ONB-004` | Child `FR-ONB-001.02`, `FR-ONB-004.01` | NFR `NFR-PERF-001.01` | `JTBD-03`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-ONB-001`, `US-ONB-002`
  - **Verification:** Integration & cold-start test (`AT-ONB-003`)

### Home Dashboard (`US-DASH`)
- **US-DASH-001 — View Daily Wellness Overview & Navigate**
  - **Story:** As an everyday user (`P-06`), I want to see today's steps, water intake, and check-in status on one calm Home screen with direct links to each area, so that I can understand my day at a glance.
  - **Need / Value:** Reduces cognitive load and app fragmentation.
  - **Refs:** Parent `FR-DASH-001`, `FR-DASH-003` | Child `FR-DASH-001.01`, `FR-DASH-003.01`, `.02` | NFR `NFR-PERF-002.01` | `JTBD-03`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-ONB-003`
  - **Verification:** UI integration & midnight-rollover test (`AT-DASH-001`)

- **US-DASH-002 — Quick Water-Add Action from Dashboard**
  - **Story:** As a busy desk worker (`P-01`), I want to log a standard glass of water directly from the dashboard in 1–2 taps, so that tracking hydration never interrupts my focus.
  - **Need / Value:** Minimizes manual entry friction (`SRC-021`).
  - **Refs:** Parent `FR-DASH-001`, `FR-HYD-001` | Child `FR-DASH-001.02`, `FR-HYD-001.01` | NFR `NFR-USE-001.01` | `JTBD-02`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-DASH-001`, `US-HYD-001`
  - **Verification:** Usability & UI integration test (`AT-DASH-002`)

- **US-DASH-003 — Honest Empty, No-Permission & Unavailable-Sensor States**
  - **Story:** As a user (`P-04`, `P-05`), I want the dashboard to clearly distinguish empty logs, denied permissions, and unavailable sensors instead of showing fake zeros or gated pulse numbers, so that I can trust what I see.
  - **Need / Value:** Prevents misleading health/sensor displays.
  - **Refs:** Parent `FR-DASH-002`, `FR-DASH-001` | Child `FR-DASH-001.03`, `FR-DASH-002.01`, `.02` | NFR `NFR-USE-002.02` | `JTBD-07`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-DASH-001`
  - **Verification:** State-rendering QA (`AT-DASH-003`)

### Activity & Steps (`US-ACT`)
- **US-ACT-001 — Passive Offline Step Tracking & Goal Progress**
  - **Story:** As a wearable-free user (`P-02`, `P-05`), I want my phone to count my daily steps offline using built-in motion sensors without GPS battery drain, so that I can track my daily movement goal.
  - **Need / Value:** Core phone-first movement tracking (`OBJ-03`).
  - **Refs:** Parent `FR-ACT-001`, `FR-ACT-002` | Child `FR-ACT-001.01`, `.02`, `FR-ACT-002.01`, `.02` | NFR `NFR-BAT-001.01` | `JTBD-01`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-ONB-002`, `OI-003`
  - **Verification:** Physical walk test & unit tests (`AT-ACT-001`)

- **US-ACT-002 — Reboot-Safe & Midnight-Rollover Step Continuity**
  - **Story:** As a daily user (`P-01`), I want my step count to reset cleanly at local midnight and preserve today's pre-reboot steps if my phone restarts, so that my daily totals stay accurate.
  - **Need / Value:** Prevents data loss or double-counting on Android `TYPE_STEP_COUNTER`.
  - **Refs:** Parent `FR-ACT-003` | Child `FR-ACT-003.01`, `.02` | NFR `NFR-REL-001.01` | `JTBD-01`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-ACT-001`
  - **Verification:** Unit & physical reboot QA (`AT-ACT-002`)

- **US-ACT-003 — Graceful Missing-Sensor & Permission-Denial Fallback**
  - **Story:** As a budget-Android user (`P-05`), I want clear feedback if my phone lacks a step sensor or I denied permission—plus a plain explanation of carry/background limits—so that the rest of the app still works normally.
  - **Need / Value:** Handles Android hardware fragmentation honestly (`RSK-002`).
  - **Refs:** Parent `FR-ACT-004`, `FR-ACT-005` | Child `FR-ACT-004.01`, `.02`, `FR-ACT-005.01`, `.02` | NFR `NFR-COMP-001.02` | `JTBD-01`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-ACT-001`
  - **Verification:** Unsupported-device & permission-denial QA (`AT-ACT-003`)

### Hydration (`US-HYD`)
- **US-HYD-001 — Log Water Intake via Presets or Custom Amount**
  - **Story:** As an everyday user (`P-01`, `P-02`), I want to log water using quick presets or a validated custom amount, so that my daily hydration progress updates immediately and persists offline.
  - **Need / Value:** High-frequency core habit (`GAP-01`).
  - **Refs:** Parent `FR-HYD-001`, `FR-HYD-005` | Child `FR-HYD-001.01`, `.02`, `.03`, `FR-HYD-005.01` | NFR `NFR-PERF-002.02` | `JTBD-02`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-ONB-003`
  - **Verification:** Unit (`VR-001`) & UI integration test (`AT-HYD-001`)

- **US-HYD-002 — Undo or Delete Water Log Entry**
  - **Story:** As a user (`P-04`, `P-06`), I want to undo a just-added water entry or delete an entry from today's log, so that accidental taps are easy to fix.
  - **Need / Value:** Forgiving interaction design (`SRC-020`).
  - **Refs:** Parent `FR-HYD-003` | Child `FR-HYD-003.01`, `.02` | NFR `NFR-USE-001.02` | `JTBD-02`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-HYD-001`
  - **Verification:** Repository & UI test (`AT-HYD-002`)

- **US-HYD-003 — Set & Adjust Conservative Daily Hydration Goal**
  - **Story:** As a user (`P-06`), I want to adjust my daily hydration goal within safe bounds and see clearly that it is a general estimate rather than medical advice, so that my target fits my real life.
  - **Need / Value:** Respects individual needs (`ADR-003`).
  - **Refs:** Parent `FR-HYD-002` | Child `FR-HYD-002.01`, `.02` | NFR `NFR-USE-002.02` | `JTBD-02`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-HYD-001`
  - **Verification:** Unit (`VR-002`) & copy review (`AT-HYD-003`)

- **US-HYD-004 — Choose Hydration Units (`ml` / `oz`) & View Daily Intake**
  - **Story:** As a user (`P-01`–`P-06`), I want to switch between `ml` and `oz` and review today's and past days' intake logs without losing precision, so that numbers match my preference.
  - **Need / Value:** Supports Pakistan & international users (`PD-002`).
  - **Refs:** Parent `FR-HYD-004`, `FR-HYD-005` | Child `FR-HYD-004.01`, `.02`, `FR-HYD-005.02` | NFR `NFR-REL-001.01` | `JTBD-02`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-HYD-001`
  - **Verification:** Unit conversion & integration test (`AT-HYD-004`)

### Reminders (`US-REM`)
- **US-REM-001 — Enable, Schedule & Disable Hydration Reminders**
  - **Story:** As a desk worker (`P-01`), I want to turn hydration reminders on or off and set my interval and waking hours, so that I receive timely nudges without nagging.
  - **Need / Value:** Reinforces consistent hydration (`OBJ-04`).
  - **Refs:** Parent `FR-REM-001` | Child `FR-REM-001.01`, `.02` | NFR `NFR-BAT-001.03` | `JTBD-02`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-ONB-002`
  - **Verification:** Scheduler unit & device notification test (`AT-REM-001`)

- **US-REM-002 — Configure Overnight Quiet Hours & Conflict Cooldown**
  - **Story:** As a student (`P-02`), I want quiet hours (including overnight windows like 10 PM–7 AM) and alert spacing respected across all reminders, so that notifications never wake me or spam me.
  - **Need / Value:** Prevents notification fatigue (`SRC-021`).
  - **Refs:** Parent `FR-REM-003` | Child `FR-REM-003.01`, `.02` | NFR `NFR-USE-001.02` | `JTBD-02`, `JTBD-04`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-REM-001`
  - **Verification:** Overnight wrap-around & cooldown unit tests (`AT-REM-002`)

- **US-REM-003 — Enable & Adjust Sedentary Movement Reminders**
  - **Story:** As a desk worker (`P-01`), I want optional movement-break reminders during active hours (falling back cleanly to time intervals if no step sensor exists), so that I remember to stretch during long desk sessions.
  - **Need / Value:** Addresses sedentary work rhythms without false posture claims.
  - **Refs:** Parent `FR-REM-002` | Child `FR-REM-002.01`, `.02` | NFR `NFR-REL-003.01` | `JTBD-04`
  - **Priority / Release / Status:** **Should** / **R1** / **Draft**
  - **Dependencies:** `US-REM-002`
  - **Verification:** Scheduler & copy QA (`AT-REM-003`)

- **US-REM-004 — Recover Schedules After Restart & Handle Denied Permission**
  - **Story:** As an Android user (`P-05`), I want my reminder rules to reconcile after timezone/reboot changes and show clear OS-settings/battery-saver guidance if permission is denied or Doze delays alerts, so that reminders stay reliable.
  - **Need / Value:** Addresses OEM Android notification failures (`SRC-016`, `RSK-002`).
  - **Refs:** Parent `FR-REM-004`, `FR-REM-005` | Child `FR-REM-004.01`, `.02`, `FR-REM-005.01`, `.02` | NFR `NFR-REL-003.02`, `.03` | `JTBD-02`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-REM-001`
  - **Verification:** Permission-revocation & timezone/reboot QA (`AT-REM-004`)

### Wellness Check-Ins & Sleep/Energy (`US-WEL`, `US-SLP`)
- **US-WEL-001 — Create Daily Wellness Check-In with Optional Notes**
  - **Story:** As an everyday user (`P-02`, `P-06`), I want to record a quick daily check-in with optional brief notes in under 30 seconds offline, so that I can capture how my day felt.
  - **Need / Value:** Lightweight personal reflection (`OBJ-02`).
  - **Refs:** Parent `FR-WEL-001`, `FR-WEL-003` | Child `FR-WEL-001.01`, `.02`, `FR-WEL-003.01` | NFR `NFR-USE-001.01` | `JTBD-03`, `JTBD-05`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-ONB-003`
  - **Verification:** Form validation & integration test (`AT-WEL-001`)

- **US-WEL-002 — Edit, Delete & Safely Exit Incomplete Check-Ins**
  - **Story:** As a user (`P-04`, `P-06`), I want to edit or delete a saved check-in—and be warned before losing unsaved notes if I tap Back—so that my journal stays accurate and forgiving.
  - **Need / Value:** Error prevention and user control.
  - **Refs:** Parent `FR-WEL-002`, `FR-WEL-001`, `FR-WEL-003` | Child `FR-WEL-001.01`, `FR-WEL-002.01`, `.02`, `FR-WEL-003.02` | NFR `NFR-USE-001.02` | `JTBD-05`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-WEL-001`
  - **Verification:** UI & repository QA (`AT-WEL-002`)

- **US-SLP-001 — Log Self-Reported Sleep Duration Manually**
  - **Story:** As a student (`P-02`), I want to manually log my sleep duration (`0–24h`) inside my daily check-in with clear framing that it is self-reported, so that I can track sleep alongside energy without expecting automatic sleep-staging.
  - **Need / Value:** Honest wearable-free sleep logging.
  - **Refs:** Parent `FR-SLP-001` | Child `FR-SLP-001.01`, `.02` | NFR `NFR-USE-002.02` | `JTBD-05`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-WEL-001`
  - **Verification:** Validation (`VR-003`) & copy review (`AT-SLP-001`)

- **US-SLP-002 — Log Accessible Energy Level & View Saved Entries**
  - **Story:** As an older or accessibility-focused user (`P-04`), I want to pick my energy level on a clearly labeled `1–5` scale (with text labels, not colors alone) and view saved entries, so that logging is effortless.
  - **Need / Value:** Accessible subjective tracking (`SRC-019`).
  - **Refs:** Parent `FR-SLP-002` | Child `FR-SLP-002.01`, `.02` | NFR `NFR-ACC-001.01`, `NFR-ACC-004.02` | `JTBD-05`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-WEL-001`
  - **Verification:** Accessibility & integration QA (`AT-SLP-002`)

### History (`US-HIS`)
- **US-HIS-001 — Browse Reverse-Chronological Daily History by Date**
  - **Story:** As a user (`P-04`, `P-06`), I want to browse past dates in reverse chronological order and inspect my recorded steps, water logs, and check-ins, so that I can recall how my recent days went.
  - **Need / Value:** Personal trend recall (`DOC-01`).
  - **Refs:** Parent `FR-HIS-001` | Child `FR-HIS-001.01`, `.02` | NFR `NFR-PERF-002.03` | `JTBD-05`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-ACT-001`, `US-HYD-001`, `US-WEL-001`
  - **Verification:** Integration & seeded-DB test (`AT-HIS-001`)

- **US-HIS-002 — Understand Empty History Days & Unit Consistency**
  - **Story:** As a user (`P-06`), I want days without logs to clearly show "No data" (rather than fake zeros) and all past entries to reflect my current unit setting, so that history is never confusing.
  - **Need / Value:** Data clarity & honest R1 Insights boundary.
  - **Refs:** Parent `FR-HIS-002`, `FR-HIS-003` | Child `FR-HIS-002.01`, `.02`, `FR-HIS-003.01` | NFR `NFR-USE-002.01` | `JTBD-05`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-HIS-001`, `US-HYD-004`
  - **Verification:** Unit & UI audit (`AT-HIS-002`)

### Privacy & Data Management (`US-PRV`)
- **US-PRV-001 — Review Offline Privacy Summary & Local-Only Storage**
  - **Story:** As a privacy-first user (`P-03`), I want to read a plain-language privacy summary offline confirming my data stays on-device with zero accounts or ad SDKs, so that I can verify how my data is handled.
  - **Need / Value:** Trust & transparency (`OBJ-06`).
  - **Refs:** Parent `FR-PRV-001`, `FR-PRV-004` | Child `FR-PRV-001.01`, `.02`, `FR-PRV-004.01`, `.02` | NFR `NFR-PRV-001.01`, `.02` | `JTBD-06`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `OI-005` (encryption policy before production)
  - **Verification:** Privacy & network proxy audit (`AT-PRV-001`)

- **US-PRV-002 — Export Personal Local Wellness Records**
  - **Story:** As a user (`P-03`, `P-04`), I want to export my local wellness records via the OS share/save sheet after a clear sensitive-data warning, so that I can keep a personal backup offline.
  - **Need / Value:** Portability without cloud lock-in (`PA-003`).
  - **Refs:** Parent `FR-PRV-002` | Child `FR-PRV-002.01`, `.02` | NFR `NFR-SEC-001.02`, `NFR-PRV-001.03` | `JTBD-06`
  - **Priority / Release / Status:** **Should** / **R1** / **Draft**
  - **Dependencies:** `OI-006` (export format)
  - **Verification:** Offline export & cancel QA (`AT-PRV-002`)

- **US-PRV-003 — Confirm & Execute Irreversible Full Local Data Deletion**
  - **Story:** As a user (`P-03`), I want a confirmed "Delete All My Data" option that permanently wipes all local records and cancels all reminders, so that I have complete control over my data.
  - **Need / Value:** Verified user deletion (`OBJ-06`).
  - **Refs:** Parent `FR-PRV-003` | Child `FR-PRV-003.01`, `.02` | NFR `NFR-PRV-001.03`, `NFR-REL-002.02` | `JTBD-06`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-HYD-001`, `US-WEL-001`, `US-REM-001`
  - **Verification:** Post-wipe DB & notification-queue QA (`AT-PRV-003`)

### Settings (`US-SET`)
- **US-SET-001 — Manage Units, Goals & Preferences in Settings**
  - **Story:** As a returning user (`P-01`–`P-06`), I want to update my units and daily goals in Settings without losing or corrupting past records, so that the app adapts as my routine changes.
  - **Need / Value:** Ongoing configurability.
  - **Refs:** Parent `FR-SET-001`, `FR-ONB-004` | Child `FR-SET-001.01`, `.02`, `FR-ONB-004.01`, `.02` | NFR `NFR-USE-001.02` | `JTBD-03`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Dependencies:** `US-ONB-003`
  - **Verification:** Integration & unit test (`AT-SET-001`)

- **US-SET-002 — View Live Permission Status, Battery Guidance & Disclaimers**
  - **Story:** As a user (`P-01`, `P-05`), I want to see my current permission statuses, open OS App Settings, read battery-saver guidance, and view the wellness disclaimer in Settings, so that I can troubleshoot issues easily.
  - **Need / Value:** Reduces support friction & OEM confusion.
  - **Refs:** Parent `FR-SET-002`, `FR-SET-003` | Child `FR-SET-002.01`, `.02`, `FR-SET-003.01`, `.02` | NFR `NFR-COMP-001.03` | `JTBD-02`, `JTBD-08`
  - **Priority / Release / Status:** **Should** / **R1** / **Draft**
  - **Dependencies:** `US-ONB-003`
  - **Verification:** Device permission-toggle & UI QA (`AT-SET-002`)

---

## 2. Cross-Cutting Quality User Stories (4 Stories)

- **US-ACC-001 — Readable 200% Font Scaling & >=48dp Touch Targets**
  - **Story:** As a user needing larger text or easier tapping (`P-04`), I want all screens to scale cleanly up to 200% system font size and provide generous touch targets (`>= 48dp`), so that I can read and tap accurately without clipping or mis-taps.
  - **Refs:** `NFR-ACC-001.01`, `.02`, `NFR-ACC-002.01` | `FR-DASH-001`, `FR-HYD-001`, `FR-SLP-002` | `JTBD-02`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Verification:** Layout bounds & 200% font-scale visual QA (`AT-ACC-001`)

- **US-ACC-002 — TalkBack/VoiceOver Semantics & Non-Color Status Cues**
  - **Story:** As a screen-reader or color-vision-deficient user (`P-04`), I want every control, progress indicator, and error message to have clear semantic labels and non-color-only cues, so that I can navigate independently.
  - **Refs:** `NFR-ACC-003.01`, `NFR-ACC-004.01`, `.02` | `FR-SLP-002.01`, `FR-DASH-001` | `JTBD-05`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Verification:** Manual TalkBack/VoiceOver & contrast audit (`AT-ACC-002`)

- **US-OFF-001 — 100% Offline Core Operation Without Network Errors**
  - **Story:** As a user with limited or disabled internet (`P-03`, `P-05`), I want every Release 1 feature to work normally offline without connection-error pop-ups, so that my wellness routine never depends on Wi-Fi or mobile data.
  - **Refs:** `NFR-OFF-001.01`, `.02` | `FR-PRV-001.01`, `FR-DASH-002.02`, `FR-HYD-005.01` | `JTBD-07`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Verification:** Airplane-mode E2E & network proxy QA (`AT-OFF-001`)

- **US-REL-001 — Data Persistence Across Force-Close, Reboot & DB Errors**
  - **Story:** As a daily user (`P-03`, `P-05`), I want my logged data to survive force-closes and reboots—and any storage error to recover safely without corrupting existing records—so that I never lose my personal history.
  - **Refs:** `NFR-REL-001.01`, `NFR-REL-002.01`, `.02`, `NFR-REL-003.01` | `FR-PRV-001` | `JTBD-07`
  - **Priority / Release / Status:** **Must** / **R1** / **Draft**
  - **Verification:** Restart/reboot & DB fault-injection QA (`AT-REL-001`)

---

## 3. Conditional Camera PPG Stories (3 Stories — *Conditional — R1-Gated*)

> **Release Gate (`PD-002`, `OI-007`, `RSK-001`):** All PPG stories below are **Conditional — R1-Gated**. They are NOT approved for general release until reference-device validation passes.

- **US-PPG-001 — Understand PPG Gate, Limitations & Grant Camera Permission**
  - **Story:** As a pulse-curious user (`P-07`), I want to see an honest notice if camera pulse estimation is not yet enabled—and when enabled, see clear limitations, privacy reassurance (in-memory only), and a camera permission rationale—so that I understand how it works before scanning.
  - **Refs:** Parent `FR-PPG-001`, `FR-PPG-005` | Child `FR-PPG-001.01`, `.02`, `FR-PPG-005.01`, `.02` | NFR `NFR-PRV-002.01`, `NFR-SEC-003.03` | `PD-002`, `OI-007` | `JTBD-08`
  - **Priority / Release / Status:** **Conditional — R1-Gated** / **Conditional** / **Draft**
  - **Verification:** Feature-flag, permission-denial & privacy audit (`AT-PPG-001`)

- **US-PPG-002 — Follow Finger Placement, Cancel Safely & Reject Poor Signal**
  - **Story:** As a pulse-curious user (`P-07`), I want clear fingertip-placement guidance, the ability to cancel anytime (turning off the torch immediately), and strict rejection of noisy scans rather than guessed numbers, so that poor signals never mislead me.
  - **Refs:** Parent `FR-PPG-002`, `FR-PPG-003` | Child `FR-PPG-002.01`, `.02`, `FR-PPG-003.01`, `.02` | NFR `NFR-BAT-001.02` | `PD-002`, `OI-007` | `JTBD-08`
  - **Priority / Release / Status:** **Conditional — R1-Gated** / **Conditional** / **Draft**
  - **Dependencies:** `US-PPG-001`
  - **Verification:** Physical-device artifact & lifecycle QA (`AT-PPG-002`)

- **US-PPG-003 — View Non-Diagnostic BPM Estimate with Context Tag**
  - **Story:** As a pulse-curious user (`P-07`), I want a valid scan to show BPM clearly labeled as a "Wellness Estimate — Not a Medical Diagnosis" with an optional context tag to save or discard, so that I keep honest context around my readings.
  - **Refs:** Parent `FR-PPG-004` | Child `FR-PPG-004.01`, `.02` | NFR `NFR-USE-002.02` | `PD-002`, `OI-007` | `JTBD-08`
  - **Priority / Release / Status:** **Conditional — R1-Gated** / **Conditional** / **Draft**
  - **Dependencies:** `US-PPG-002`
  - **Verification:** UI, disclaimer & repository QA (`AT-PPG-003`)

---

## 4. Future Release Stories (5 Exploratory / Deferred Stories)

> **Scope Guardrail:** Excluded from Release 1. Listed for roadmap alignment (`DOC-01` Section 07, `FR-HIS-003.02`) without detailed implementation commitments.

- **US-REM-005 — *(R2 Deferred)* Medication, Vitamin & Eye-Strain Reminders**
  - **Story:** As a routine/desk user (`P-01`, `P-04`), I want scheduled medication/vitamin and 20-20-20 eye-strain reminders in Release 2, so that I can manage additional daily habits in one place.
  - **Priority / Release / Status:** **Won't now (R1)** / **R2 (Deferred)** / **Draft**

- **US-HIS-003 — *(R2 Deferred)* Longitudinal Trends, Correlations, Guided Breathing & PDF Summaries**
  - **Story:** As a returning user (`P-04`, `P-06`, `P-07`), I want weekly/monthly charts, descriptive correlations, guided breathing, and printable doctor-ready PDF summaries in Release 2, so that I can review long-term patterns.
  - **Priority / Release / Status:** **Won't now (R1)** / **R2 (Deferred)** / **Draft**

- **US-PRV-004 — *(R2 Deferred)* Encrypted Local Backup & Restore**
  - **Story:** As a user switching phones (`P-03`, `P-05`), I want encrypted local backup and restore in Release 2, so that I can transfer records safely without a cloud account.
  - **Priority / Release / Status:** **Won't now (R1)** / **R2 (Deferred)** / **Draft**

- **US-ACT-004 — *(R3 Deferred)* Optional Health Connect & Apple Health Integration**
  - **Story:** As a user with ecosystem apps, I want optional opt-in Health Connect (Android) or Apple Health (iOS) sync in Release 3, so that I can share data only when I choose.
  - **Priority / Release / Status:** **Won't now (R1)** / **R3 (Deferred)** / **Draft**

- **US-SET-003 — *(R3 Deferred)* Optional Encrypted Cloud Sync & Multilingual/Urdu RTL Support**
  - **Story:** As a multilingual or multi-device user (`P-05`), I want Urdu/RTL and additional languages plus optional E2E encrypted sync in Release 3 (`PD-006`), so that the app fits my language and device setup.
  - **Priority / Release / Status:** **Won't now (R1)** / **R3 (Deferred)** / **Draft**

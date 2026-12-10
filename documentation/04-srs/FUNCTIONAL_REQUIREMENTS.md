# Functional Requirements Catalogue

**Document ID:** DOC-04-SUP-1  
**Parent Document:** [DOC-04 Software Requirements Specification](./README.md)  
**Status:** Draft (Pending Review)  
**Last updated:** 2026-12-11

> **Obligation Key:** `shall` = mandatory requirement | `should` = recommended requirement | `may` = optional behavior.  
> **Release Labels:** `R1` = Release 1 MVP | `Conditional (R1-Gated)` = Release 1 only if validation gate passes | `R2` = Release 2 | `R3` = Release 3.

---

## 1. Onboarding (`FR-ONB`)

### FR-ONB-001 — First-Launch Welcome & Wellness Disclaimer
- **Description:** On first launch, the application shall present a concise welcome flow explaining its everyday wellness purpose and displaying a non-diagnostic wellness disclaimer before entering the Home dashboard, without requiring account registration.
- **Actor:** First-time End User.
- **Preconditions:** Application has not completed initial onboarding locally.
- **Main Behavior:** Displays 3–4 readable screens covering purpose, offline-first privacy, and the non-diagnostic notice; stores completion flag locally in SQLite/preferences upon completion.
- **Alternative / Failure Behavior:** If onboarding is interrupted by app close, the flow resumes from the start or last saved step without creating partial corrupt records.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:**
  - User can complete onboarding without entering an email, password, or phone number.
  - Non-diagnostic wellness disclaimer is visible and acknowledged before accessing the Home dashboard.
  - Reopening the app after completion navigates directly to `/(tabs)` Home.
- **Verification Method:** Functional & UI test; manual onboarding walkthrough.
- **Dependencies:** `FR-PRV-001`, `PD-001`.

### FR-ONB-002 — Initial Units & Daily Goal Preferences
- **Description:** During onboarding, the application shall allow the user to select measurement units (`ml`/`oz`, `km`/`mi`) and review or adjust default daily step and hydration goals, or skip with conservative defaults.
- **Actor:** First-time End User.
- **Preconditions:** User is in the onboarding flow.
- **Main Behavior:** Provides selectable unit options and adjustable daily targets; persists choices locally.
- **Alternative / Failure Behavior:** If user skips, conservative non-medical defaults are applied and can be changed later in Settings.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:**
  - Selected units and goals persist across app restarts.
  - Hydration default includes a note that targets are general estimates and user-adjustable.
- **Verification Method:** Unit & integration test for preference persistence.
- **Dependencies:** `FR-HYD-002`, `FR-SET-001`.

### FR-ONB-003 — Just-in-Time Permission Rationale
- **Description:** The application shall display a plain-language explanation of purpose before requesting any OS permission (Activity Recognition, Notifications, or Camera) and shall not request Camera permission during general onboarding when Camera PPG is disabled or not yet invoked.
- **Actor:** End User.
- **Preconditions:** Feature requiring a runtime permission is initiated.
- **Main Behavior:** Shows rationale modal/screen -> triggers OS permission prompt on user confirmation.
- **Alternative / Failure Behavior:** If user declines rationale or denies OS prompt, app records preference and continues operating all non-dependent features.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:**
  - Zero runtime permission prompts fire unannounced on cold start before user explanation.
  - Denying any single permission does not block access to the Home dashboard or unrelated features.
- **Verification Method:** Android permission-denial test suite.
- **Dependencies:** `FR-ACT-001`, `FR-REM-004`, `FR-PPG-001`.

### FR-ONB-004 — Reopen or Edit Preferences Post-Onboarding
- **Description:** The application shall allow the user to modify all onboarding preferences (units, daily goals, reminder opt-ins) from Settings at any time after onboarding.
- **Actor:** Returning End User.
- **Preconditions:** Onboarding completed.
- **Main Behavior:** Settings reflects current stored values and updates SQLite on change.
- **Alternative / Failure Behavior:** Invalid numeric inputs are rejected with inline guidance, leaving prior valid values intact.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Updating units or goals in Settings immediately updates Home dashboard displays.
- **Verification Method:** Integration test.
- **Dependencies:** `FR-SET-001`.

---

## 2. Home Dashboard (`FR-DASH`)

### FR-DASH-001 — Daily Wellness Overview Cards
- **Description:** The Home dashboard shall display the current local day's step count vs. goal, hydration intake vs. goal with quick-add actions, daily check-in status, and—only if PPG is enabled and validated—the latest pulse estimate.
- **Actor:** End User.
- **Preconditions:** App launched and onboarding completed.
- **Main Behavior:** Queries local SQLite repositories for the current local date and renders summary cards with navigation links to detail tabs.
- **Alternative / Failure Behavior:** If PPG is disabled/unvalidated, the pulse card either remains hidden or displays an explicit "Not enabled / validation pending" state without fake BPM numbers.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:**
  - All primary cards are readable without horizontal scrolling.
  - Water quick-add is accessible within 1–2 taps from Home or Hydration tab.
- **Verification Method:** UI component & integration test.
- **Dependencies:** `FR-ACT-002`, `FR-HYD-001`, `FR-WEL-001`.

### FR-DASH-002 — Empty, Offline, No-Permission, and Unavailable-Sensor States
- **Description:** The Home dashboard shall render explicit, distinct UI states for empty logs, denied permissions, unavailable hardware sensors, and database errors without displaying placeholder numbers as live measurements.
- **Actor:** End User.
- **Preconditions:** One or more data sources are empty, denied, or unsupported.
- **Main Behavior:** Displays clear non-alarming status text (e.g., `"—"`, `"Permission needed"`, `"Step sensor unavailable on this device"`) with a direct recovery action where applicable.
- **Alternative / Failure Behavior:** Offline state operates identically to online state with zero network error banners.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:**
  - Zero fabricated or stale previous-day values appear as today's live metrics.
  - Offline airplane-mode launch produces zero network error states.
- **Verification Method:** Manual & automated state-rendering tests.
- **Dependencies:** `FR-ACT-004`, `NFR-OFF-001`.

### FR-DASH-003 — Dashboard Data Refresh & Consistency
- **Description:** The Home dashboard shall reflect updates from Hydration, Activity, Check-in, or Settings immediately upon focus or foreground resume.
- **Actor:** End User.
- **Preconditions:** User logs data in another tab or returns to app after midnight.
- **Main Behavior:** Re-queries current local-date totals on screen focus and app foreground transition.
- **Alternative / Failure Behavior:** If local-date rollover occurred while backgrounded, dashboard resets daily progress views to the new local date while preserving prior day history.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Logging 250 ml in Hydration tab updates Home card on return without manual app restart.
- **Verification Method:** Integration test.
- **Dependencies:** `BR-001`, `FR-HYD-001`.

---

## 3. Activity & Step Tracking (`FR-ACT`)

### FR-ACT-001 — Motion Sensor Capability & Permission Check
- **Description:** Before enabling passive step tracking, the application shall detect whether the device exposes a supported hardware step sensor and request the required Android activity-recognition permission with rationale.
- **Actor:** End User / System.
- **Preconditions:** Step tracking feature initialized or enabled.
- **Main Behavior:** Checks hardware sensor availability -> requests `ACTIVITY_RECOGNITION` (where required by OS API) -> starts step tracking service.
- **Alternative / Failure Behavior:** If permission is denied or hardware sensor is absent, transitions cleanly to `FR-ACT-004` fallback state.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** App never crashes on devices lacking hardware step counters.
- **Verification Method:** Physical-device matrix & mocked sensor unit tests.
- **Dependencies:** `FR-ONB-003`, `modules/step-sensors`.

### FR-ACT-002 — Passive Daily Step Tracking & Goal Progress
- **Description:** On supported devices with permission granted, the application shall record daily step counts locally using hardware step-counter events without requiring GPS or internet connectivity, and compute progress toward the user's daily step goal.
- **Actor:** System / End User.
- **Preconditions:** Supported sensor available and permission granted.
- **Main Behavior:** Reads cumulative step-counter delta, persists daily totals to `daily_activity` in SQLite, and displays steps and percentage toward goal.
- **Alternative / Failure Behavior:** If background execution is restricted by OS, reconciles available hardware step counter delta on next app foreground open.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:**
  - Step count persists across app restarts.
  - Zero GPS/location permission is requested for basic step counting.
- **Verification Method:** Physical Android walk test & repository unit tests.
- **Dependencies:** `BR-001`, `NFR-BAT-001`.

### FR-ACT-003 — Local Day Boundary, Reboot & Duplicate Prevention
- **Description:** The application shall partition step counts by local calendar date (`YYYY-MM-DD`), handle Android `TYPE_STEP_COUNTER` resets on device reboot, and prevent duplicate step counting across reads.
- **Actor:** System.
- **Preconditions:** Active step tracking.
- **Main Behavior:** Tracks last-observed hardware counter baseline and device boot/reset detection so reboots do not produce negative or doubled daily totals.
- **Alternative / Failure Behavior:** If counter delta is negative (reboot detected), treats new counter value as post-boot increment added to today's stored total.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:**
  - Simulated or real device reboot preserves pre-reboot steps for the current local day.
  - Multiple foreground refreshes do not double-count steps.
- **Verification Method:** Unit tests for reboot/timezone edge cases + physical reboot test.
- **Dependencies:** `BR-001`, `BR-006`.

### FR-ACT-004 — Unavailable Sensor or Denied Permission Fallback
- **Description:** When a device lacks a supported step sensor or the user denies activity permission, the application shall clearly inform the user, avoid displaying "0 steps" as if tracking were active, and allow the rest of the app to function normally.
- **Actor:** End User.
- **Preconditions:** Sensor missing or permission denied/revoked.
- **Main Behavior:** Displays clear explanatory status and, if permission was denied, a link to re-enable or open OS app settings.
- **Alternative / Failure Behavior:** Manual step entry may be considered only if separately approved; no fabricated automatic steps are generated.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** No misleading "0 steps" active-tracking indicator when sensor/permission is unavailable.
- **Verification Method:** Permission-denial & unsupported-device QA.
- **Dependencies:** `FR-DASH-002`.

### FR-ACT-005 — Honest Step Accuracy & Background Limitation Notice
- **Description:** The application shall communicate that phone-based step counts are estimates affected by carry location (pocket/bag vs. desk) and OEM background restrictions.
- **Actor:** End User.
- **Preconditions:** User views step details or settings help.
- **Main Behavior:** Displays concise, plain-language note explaining phone-carry and battery-saver effects.
- **Alternative / Failure Behavior:** N/A.
- **Priority / Release:** Should / R1.
- **Acceptance Criteria:** Accuracy/carry note is accessible from the Activity view or Settings help.
- **Verification Method:** Content & UI review.
- **Dependencies:** `FR-SET-002`.

---

## 4. Hydration Tracking (`FR-HYD`)

### FR-HYD-001 — Predefined & Custom Water Intake Logging
- **Description:** The application shall allow the user to record a water intake entry using predefined quick-add amounts (e.g., 250 ml, 500 ml) or a valid custom amount.
- **Actor:** End User.
- **Preconditions:** App open on Home or Hydration tab.
- **Main Behavior:** Validates `amount > 0` within reasonable upper bound (`VR-001`), inserts row into `water_logs` with timestamp and `source`, and updates today's total immediately.
- **Alternative / Failure Behavior:** Invalid or non-positive custom input displays inline validation error without saving.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:**
  - Predefined log completes in <= 2 taps.
  - Entry persists after app restart.
  - Invalid custom amounts (<= 0, non-numeric, extreme bound) are rejected with clear feedback.
- **Verification Method:** Unit tests (`VR-001`) + UI integration test.
- **Dependencies:** `BR-002`, `VR-001`.

### FR-HYD-002 — Adjustable Daily Hydration Goal & Conservative Framing
- **Description:** The application shall provide an adjustable daily hydration goal and display a clear notice that hydration targets are general wellness estimates rather than medical prescriptions.
- **Actor:** End User.
- **Preconditions:** Hydration settings or onboarding accessible.
- **Main Behavior:** Allows user to edit daily target within safe bounds (`VR-002`) and updates progress ratio immediately.
- **Alternative / Failure Behavior:** Out-of-bounds values are rejected with guidance.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:**
  - User can adjust daily goal in <= 3 taps from Hydration or Settings.
  - Disclaimer states target is adjustable and not medical advice.
- **Verification Method:** Functional test + copy review.
- **Dependencies:** `BR-003`, `VR-002`.

### FR-HYD-003 — Undo, Edit, or Delete Water Log Entry
- **Description:** The application shall allow the user to undo a recent water log or delete an individual entry from today's log list.
- **Actor:** End User.
- **Preconditions:** At least one `water_logs` entry exists.
- **Main Behavior:** Removes or updates entry in SQLite and recalculates daily total immediately.
- **Alternative / Failure Behavior:** If deletion fails at DB layer, retains entry and informs user.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Undoing/deleting an entry updates today's hydration total and persists after restart.
- **Verification Method:** Repository unit test & UI test.
- **Dependencies:** `FR-HYD-001`.

### FR-HYD-004 — Hydration Unit Conversion (`ml` / `oz`)
- **Description:** The application shall support displaying and logging hydration in milliliters (`ml`) or fluid ounces (`oz`) based on user preference while storing canonical metric values (`amount_ml`) in SQLite.
- **Actor:** End User.
- **Preconditions:** User selects unit preference.
- **Main Behavior:** Converts display and custom input between `ml` and US fl `oz` (`BR-011`).
- **Alternative / Failure Behavior:** Switching units does not corrupt historical records.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Toggling `ml` <-> `oz` updates displayed totals and presets consistently.
- **Verification Method:** Unit tests for conversion & rounding.
- **Dependencies:** `BR-011`, `FR-SET-001`.

### FR-HYD-005 — Offline Hydration Persistence & Daily History
- **Description:** All hydration logging, goal updates, and daily log history shall operate 100% offline in local SQLite.
- **Actor:** End User / System.
- **Preconditions:** Device offline or online.
- **Main Behavior:** Reads/writes local `water_logs` table without network calls.
- **Alternative / Failure Behavior:** N/A.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Full hydration workflow succeeds in airplane mode.
- **Verification Method:** Offline integration test.
- **Dependencies:** `NFR-OFF-001`.

---

## 5. Preventive Reminders (`FR-REM`)

### FR-REM-001 — Hydration Reminder Configuration
- **Description:** The application shall allow the user to enable/disable hydration reminders and configure reminder interval and active hours.
- **Actor:** End User.
- **Preconditions:** User opens Routines/Reminders settings.
- **Main Behavior:** Persists `reminder_rules` (`kind = 'hydration'`) in SQLite and schedules local notifications within active hours.
- **Alternative / Failure Behavior:** If notification permission is denied, saves rule as disabled/pending and prompts user with permission rationale.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Disabling hydration reminders cancels all pending hydration notifications immediately.
- **Verification Method:** Notification scheduler unit & device test.
- **Dependencies:** `FR-REM-004`, `BR-004`.

### FR-REM-002 — Sedentary Movement Reminder Configuration
- **Description:** The application shall allow the user to enable/disable periodic sedentary movement reminders during configured active hours without claiming to detect sitting posture with certainty.
- **Actor:** End User.
- **Preconditions:** User configures Routines.
- **Main Behavior:** Schedules gentle interval movement prompts during active hours; if step data is available and recent step activity exceeds a basic threshold, may suppress redundant alert (`BR-004`).
- **Alternative / Failure Behavior:** If step sensor is unavailable, falls back to user-configured time-interval reminders only and labels them as scheduled break reminders.
- **Priority / Release:** Should / R1.
- **Acceptance Criteria:**
  - Sedentary reminders respect quiet hours and can be snoozed or dismissed.
  - Copy does not claim clinical posture detection.
- **Verification Method:** Scheduler unit test & copy review.
- **Dependencies:** `FR-REM-003`, `FR-REM-004`.

### FR-REM-003 — Quiet Hours & Duplicate Suppression
- **Description:** The application shall enforce user-configured quiet hours (e.g., sleep window) across all reminder types and prevent overlapping duplicate notifications.
- **Actor:** System / End User.
- **Preconditions:** Quiet hours configured.
- **Main Behavior:** Excludes quiet-hour windows when scheduling local notifications and deduplicates triggers within configured cooldown.
- **Alternative / Failure Behavior:** If start/end times span midnight (e.g., 22:00–07:00), handles overnight wrap-around accurately (`BR-005`).
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Zero reminders fire during configured quiet hours across midnight boundaries.
- **Verification Method:** Unit tests for overnight quiet-hour math.
- **Dependencies:** `BR-005`.

### FR-REM-004 — Local Notification Scheduling, Timezone & Reboot Recovery
- **Description:** The application shall schedule reminders locally via OS notification APIs and reschedule active rules upon app launch, preference change, or timezone/boot events where supported by OS.
- **Actor:** System.
- **Preconditions:** Notification permission granted and at least one reminder enabled.
- **Main Behavior:** Uses `expo-notifications` local scheduling; reconciles scheduled notifications with `reminder_rules` on app startup.
- **Alternative / Failure Behavior:** If permission is revoked in OS settings, updates UI status honestly without crashing.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Toggling a reminder updates OS scheduled queue; revoked permission surfaces clear recovery prompt.
- **Verification Method:** Device notification & permission-revocation test.
- **Dependencies:** `FR-ONB-003`.

### FR-REM-005 — Honest Delivery Limitation & Battery-Saver Guidance
- **Description:** The application shall inform users that Android battery optimization/Doze mode may delay or suppress background notifications and provide plain-language guidance to adjust OS settings if needed.
- **Actor:** End User.
- **Preconditions:** User enables reminders or views troubleshooting in Settings.
- **Main Behavior:** Displays concise explanation without promising exact-second delivery.
- **Alternative / Failure Behavior:** N/A.
- **Priority / Release:** Should / R1.
- **Acceptance Criteria:** Guidance is visible in Reminder/Settings help without requiring external links.
- **Verification Method:** UI & content review.
- **Dependencies:** `FR-SET-002`.

---

## 6. Wellness Check-Ins (`FR-WEL`)

### FR-WEL-001 — Daily Wellness Check-In Creation
- **Description:** The application shall allow the user to record a daily wellness check-in associated with a local date, including optional brief personal notes, entirely offline.
- **Actor:** End User.
- **Preconditions:** App open.
- **Main Behavior:** Persists check-in to `wellness_checkins` in SQLite (`checkin_date`, `energy_level`, `sleep_minutes`, `notes`, `created_at`).
- **Alternative / Failure Behavior:** Empty submission (all fields blank) is prevented with gentle prompt.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Check-in can be completed in < 30 seconds and persists across restarts.
- **Verification Method:** Repository & UI integration test.
- **Dependencies:** `FR-SLP-001`, `FR-SLP-002`.

### FR-WEL-002 — Edit & Delete Wellness Check-In Entries
- **Description:** The application shall allow the user to edit or delete previously saved wellness check-in entries.
- **Actor:** End User.
- **Preconditions:** Check-in entry exists in `wellness_checkins`.
- **Main Behavior:** Updates or deletes the selected row in SQLite and refreshes history/dashboard.
- **Alternative / Failure Behavior:** Deletion prompts simple confirmation to prevent accidental data loss.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Edited/deleted entries reflect immediately in history and persist after restart.
- **Verification Method:** Repository & UI test.
- **Dependencies:** `FR-WEL-001`.

### FR-WEL-003 — Non-Diagnostic Check-In Boundary & Empty States
- **Description:** The application shall store and display check-in entries neutrally without generating medical diagnoses, disease risk scores, or treatment advice.
- **Actor:** System.
- **Preconditions:** User views check-in or history.
- **Main Behavior:** Shows logged values and supportive non-clinical wording; shows inviting empty state when no check-in exists for a date.
- **Alternative / Failure Behavior:** N/A.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Zero diagnostic/treatment claims appear in check-in UI or copy.
- **Verification Method:** Copy & QA review.
- **Dependencies:** `ADR-003`.

---

## 7. Sleep & Energy Logging (`FR-SLP`)

### FR-SLP-001 — Sleep-Duration Logging
- **Description:** The application shall allow the user to log self-reported sleep duration (hours/minutes) as part of a daily check-in, without claiming automated sleep-stage detection.
- **Actor:** End User.
- **Preconditions:** User opens Daily Check-in.
- **Main Behavior:** Validates non-negative duration within 0–24 hours (`VR-003`) and stores `sleep_minutes` in `wellness_checkins`.
- **Alternative / Failure Behavior:** Invalid duration (> 24h or negative) is rejected with inline message.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Valid sleep duration saves in minutes, displays in readable hours/minutes, and persists offline.
- **Verification Method:** Unit test (`VR-003`) & UI test.
- **Dependencies:** `FR-WEL-001`.

### FR-SLP-002 — Energy-Level Logging
- **Description:** The application shall allow the user to log a subjective daily energy level using an accessible, labeled scale (with text labels in addition to any color/icon).
- **Actor:** End User.
- **Preconditions:** User opens Daily Check-in.
- **Main Behavior:** Stores integer `energy_level` (e.g., 1–5 with clear text labels such as Very Low to High) in `wellness_checkins`.
- **Alternative / Failure Behavior:** Optional field may be skipped if user only logs sleep or notes.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Every scale option has an accessible label and does not rely on color alone.
- **Verification Method:** Accessibility & UI test.
- **Dependencies:** `FR-WEL-001`, `NFR-ACC-004`.

---

## 8. Camera-Based Pulse Measurement (`FR-PPG`) — *Conditional / Gated*

> **Release Gate (`PD-002`, `RSK-001`):** This entire module is **Conditional**. It shall remain disabled/hidden or explicitly gated behind a feature flag until the written PPG validation protocol (`DOC-14`) is executed on physical devices and passes approved accuracy and rejection criteria.

### FR-PPG-001 — Feature Gate, Hardware & Camera Permission Check
- **Description:** When enabled, the pulse check screen shall verify camera and rear-flash/torch availability and request Camera permission with plain-language explanation before starting capture; when unvalidated, the app shall display a clear notice that camera pulse measurement is not yet enabled.
- **Actor:** End User / System.
- **Preconditions:** User navigates to Pulse Check (`/heart-rate`).
- **Main Behavior:** Checks validation feature flag -> checks camera/torch hardware -> requests Camera permission -> opens measurement view.
- **Alternative / Failure Behavior:** If hardware/torch is missing or permission is denied, displays clear unavailable message and safe exit without crashing.
- **Priority / Release:** Conditional / R1-Gated.
- **Acceptance Criteria:** Core MVP launches and passes all checks even when PPG feature flag is `false`.
- **Verification Method:** Feature-flag & permission-denial test.
- **Dependencies:** `PD-002`, `FR-ONB-003`.

### FR-PPG-002 — Finger Placement, Lighting & Overheating Guidance
- **Description:** During active PPG capture, the application shall provide clear visual, text, and accessible instructions for gentle fingertip placement over the rear camera/torch, bounded capture duration, and safe cancellation if torch heating or movement occurs.
- **Actor:** End User.
- **Preconditions:** PPG enabled, camera permission granted.
- **Main Behavior:** Displays step-by-step placement instructions, live signal-quality indicator, and prominent Cancel button.
- **Alternative / Failure Behavior:** Automatically stops torch/camera on cancellation, backgrounding, or timeout.
- **Priority / Release:** Conditional / R1-Gated.
- **Acceptance Criteria:** Torch and camera stream always release cleanly on screen exit or app background.
- **Verification Method:** Physical-device lifecycle test.
- **Dependencies:** `NFR-BAT-001`.

### FR-PPG-003 — Signal-Quality Assessment & Poor-Signal Rejection
- **Description:** The application shall evaluate signal quality continuously during capture and reject insufficient-quality measurements (due to movement, poor lighting, cold finger, or uncovered lens) rather than displaying an estimated BPM.
- **Actor:** System.
- **Preconditions:** Active PPG capture.
- **Main Behavior:** Classifies quality (`good` vs. `insufficient`/`rejected`); only `good` signals above protocol threshold produce a BPM result.
- **Alternative / Failure Behavior:** Displays clear retry guidance (*"Signal quality insufficient — hold still and cover camera gently"*) and does not save a misleading BPM.
- **Priority / Release:** Conditional / R1-Gated (Safety-Critical).
- **Acceptance Criteria:** Covering/uncovering or shaking device during test triggers rejection rather than fabricated BPM.
- **Verification Method:** Physical-device artifact & validation protocol test (`DOC-14`).
- **Dependencies:** `BR-009`, `RSK-001`.

### FR-PPG-004 — Non-Diagnostic BPM Result & Context Tagging
- **Description:** When a valid signal produces a result, the application shall display the value in BPM, allow optional context tagging (`resting`, `post_walk`, `stressed`, `morning`, `other`), label it explicitly as a **Wellness Estimate (Not a Medical Diagnosis)**, and store `algorithm_version` and `signal_quality` in `pulse_readings`.
- **Actor:** End User / System.
- **Preconditions:** Capture passed `FR-PPG-003` quality gate.
- **Main Behavior:** Presents BPM + disclaimer + context selector; saves to SQLite on user save/confirm.
- **Alternative / Failure Behavior:** User may discard reading without saving.
- **Priority / Release:** Conditional / R1-Gated.
- **Acceptance Criteria:** Result screen always displays non-diagnostic estimate label and stores `algorithm_version`.
- **Verification Method:** UI & repository test.
- **Dependencies:** `BR-010`, `ADR-003`.

### FR-PPG-005 — In-Memory Camera Frame Privacy & Mandatory Validation Gate
- **Description:** The application shall process PPG camera frames strictly in-memory on-device, shall never persist or transmit raw camera video/frames, and shall not be released for general user reliance until validated against an approved reference device protocol.
- **Actor:** System / QA & Engineering.
- **Preconditions:** PPG module built.
- **Main Behavior:** Extracts red-channel/signal summary in memory and discards frame buffer immediately.
- **Alternative / Failure Behavior:** If validation protocol is incomplete, PPG remains gated off in production builds.
- **Priority / Release:** Conditional / R1-Gated (Safety & Privacy Critical).
- **Acceptance Criteria:** Code audit confirms zero disk/network persistence of camera frames; validation report signed off before enabling flag.
- **Verification Method:** Code/security audit + reference validation study.
- **Dependencies:** `NFR-PRV-002`, `PD-002`.

---

## 9. History & Insights (`FR-HIS`)

### FR-HIS-001 — Daily History Browsing
- **Description:** The application shall allow the user to view their recorded daily steps, water logs, wellness check-ins, and (if enabled) pulse estimates by local date in reverse chronological order.
- **Actor:** End User.
- **Preconditions:** User navigates to history/insights views.
- **Main Behavior:** Queries SQLite by date and displays readable daily summaries.
- **Alternative / Failure Behavior:** Dates with no records display a clear empty state (`FR-HIS-002`).
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** All locally saved records appear accurately under their local date.
- **Verification Method:** Integration test.
- **Dependencies:** `FR-ACT-002`, `FR-HYD-001`, `FR-WEL-001`.

### FR-HIS-002 — Empty-Period & Unit-Consistent Display
- **Description:** History views shall display clear empty states for days without data (never filling gaps with zeros unless zero was meaningfully tracked, or clearly distinguishing "No data") and respect current unit preferences.
- **Actor:** End User.
- **Preconditions:** History viewed for sparse dates or after unit change.
- **Main Behavior:** Formats stored metric values using active display units.
- **Alternative / Failure Behavior:** N/A.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Toggling `ml` <-> `oz` updates historical water displays accurately.
- **Verification Method:** Unit & UI test.
- **Dependencies:** `FR-HYD-004`.

### FR-HIS-003 — Longitudinal Trends, Correlations & Doctor-Ready PDF (Deferred)
- **Description:** Weekly/monthly trend charts, resting pulse trends, descriptive wellness correlations, and doctor-ready PDF exports shall be deferred to Release 2 and excluded from Release 1 MVP scope.
- **Actor:** End User.
- **Preconditions:** Release 2 development phase.
- **Main Behavior:** Release 1 Insights tab displays a clear, honest status or basic R1 summary without fake charts or unimplemented PDF buttons.
- **Alternative / Failure Behavior:** N/A.
- **Priority / Release:** Won't now (R1) / R2.
- **Acceptance Criteria:** Release 1 contains zero broken/stubbed "Export PDF" or fake correlation UI.
- **Verification Method:** Release 1 UI audit.
- **Dependencies:** `DOC-01` Section 07.

---

## 10. Privacy & Data Management (`FR-PRV`)

### FR-PRV-001 — Local-Only Persistence & Account-Free Operation
- **Description:** The application shall store all user wellness records locally in SQLite and shall operate all Release 1 features without requiring user registration, login, or internet connectivity.
- **Actor:** End User / System.
- **Preconditions:** App installed.
- **Main Behavior:** Initializes local SQLite database (`src/database/`) on startup and performs all CRUD locally.
- **Alternative / Failure Behavior:** If DB initialization fails, displays recoverable error state without crashing silently.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Zero network requests are required or made during normal R1 usage.
- **Verification Method:** Network-proxy inspection in airplane & online modes.
- **Dependencies:** `ADR-002`, `NFR-OFF-001`.

### FR-PRV-002 — User-Initiated Local Data Export
- **Description:** The application shall allow the user to export their locally stored wellness records in a human-readable/structured format (e.g., JSON or CSV) via OS share/save sheet.
- **Actor:** End User.
- **Preconditions:** User opens Privacy/Settings.
- **Main Behavior:** Serializes local tables into a portable export file and invokes OS save/share dialog on explicit user request.
- **Alternative / Failure Behavior:** If no records exist, informs user clearly rather than exporting an empty broken file.
- **Priority / Release:** Should / R1 *(exact format `JSON`/`CSV` tracked in `OI-006`)*.
- **Acceptance Criteria:** Exported file contains all user-logged records and can be saved locally without internet.
- **Verification Method:** Integration & file-inspection test.
- **Dependencies:** `OI-006`, `SECURITY.md`.

### FR-PRV-003 — User-Initiated Full Local Data Deletion
- **Description:** The application shall provide a confirmed "Delete All My Data" action that permanently removes all user wellness records from local SQLite storage and cancels active reminder schedules.
- **Actor:** End User.
- **Preconditions:** User opens Settings -> Data Management.
- **Main Behavior:** Requests explicit confirmation -> truncates/deletes all user data tables -> cancels scheduled notifications -> resets app state cleanly.
- **Alternative / Failure Behavior:** If user cancels confirmation, zero data is modified.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:**
  - After confirmation and restart, 0 rows remain in all user data tables.
  - Zero active scheduled notifications remain.
- **Verification Method:** Database & notification-queue QA test.
- **Dependencies:** `BR-012`, `OBJ-06`.

### FR-PRV-004 — In-App Privacy Summary & Data Inventory
- **Description:** The application shall provide an accessible in-app Privacy Summary explaining what data is stored on-device, why each permission is used, and that zero data is sold or shared with ad networks.
- **Actor:** End User.
- **Preconditions:** User opens Settings -> Privacy.
- **Main Behavior:** Displays plain-language privacy summary aligned with `PRIVACY_NOTES.md`.
- **Alternative / Failure Behavior:** N/A.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Privacy summary is readable offline and matches actual app behavior.
- **Verification Method:** Content & privacy audit.
- **Dependencies:** `PRIVACY_NOTES.md`.

---

## 11. Settings (`FR-SET`)

### FR-SET-001 — Preferences & Accessibility Settings
- **Description:** The application shall allow the user to configure units (`ml`/`oz`, `km`/`mi`), daily step and hydration goals, and any supported appearance/accessibility preferences.
- **Actor:** End User.
- **Preconditions:** User opens `/settings`.
- **Main Behavior:** Loads and persists settings locally.
- **Alternative / Failure Behavior:** Invalid goal inputs are rejected with clear validation messages.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** All changes persist across app restarts and update dependent screens.
- **Verification Method:** Integration test.
- **Dependencies:** `FR-ONB-004`.

### FR-SET-002 — Permission Status & OS Settings Shortcut
- **Description:** The application shall display the current status of relevant permissions (Activity, Notifications, and Camera if enabled) and provide a direct button to open OS App Settings when a permission is denied or battery optimization affects reminders.
- **Actor:** End User.
- **Preconditions:** User opens `/settings`.
- **Main Behavior:** Queries current OS permission statuses and renders clear status text + action button.
- **Alternative / Failure Behavior:** N/A.
- **Priority / Release:** Should / R1.
- **Acceptance Criteria:** Revoking a permission in OS settings updates the displayed status on return to the app.
- **Verification Method:** Device permission-toggle test.
- **Dependencies:** `FR-ACT-004`, `FR-REM-005`.

### FR-SET-003 — Disclaimers & Application Information
- **Description:** The application shall display its app version, non-diagnostic wellness disclaimer, and support/feedback contact details (when established before store launch) in Settings.
- **Actor:** End User.
- **Preconditions:** User opens `/settings`.
- **Main Behavior:** Renders version and disclaimer offline.
- **Alternative / Failure Behavior:** N/A.
- **Priority / Release:** Must / R1.
- **Acceptance Criteria:** Non-diagnostic disclaimer is accessible from Settings in <= 2 taps.
- **Verification Method:** UI & Release Checklist verification.
- **Dependencies:** `RELEASE_CHECKLIST.md`.

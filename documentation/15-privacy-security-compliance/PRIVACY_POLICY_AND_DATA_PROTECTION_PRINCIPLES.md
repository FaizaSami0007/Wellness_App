# Privacy Policy and Data Protection Principles

**Document ID:** DOC-15-SUP-01 (`DOC15-02`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** Privacy-by-design principles, data collection boundaries, and proposed Privacy Policy content outline.

---

## 1. Privacy-by-Design Principles

1. **Data Minimization:** Collect only data strictly required for R1 wellness tracking (`DOC-13`). No contacts, GPS location, email, phone number, birth date, or medical history.
2. **Purpose Limitation:** Data is used solely to display the user's own local wellness tracking, reminders, and history.
3. **Transparency & Honest Claims:** Clear permission rationales; honest distinction between current local-only R1 behavior and any future optional R3 cloud sync.
4. **User Control & Local Ownership:** No mandatory account (`PD-001`), user-initiated export (`FR-PRV-002`), and full local wipe (`FR-PRV-003`).
5. **Privacy by Default:** All reminders OFF by default (`DOC-05`), conditional PPG disabled (`ppg_feature_enabled = 0`), zero third-party analytics/ad SDKs.
6. **Storage Limitation & Accuracy:** Raw camera frames and high-frequency accelerometer streams are never persisted; canonical units (`ml`, UTC + `local_date`) preserve accuracy.

---

## 2. What Is Collected vs. Deliberately Not Collected

- **Collected Locally (R1):** Local preferences/goals (`user_preferences`, `daily_goal_snapshots`), hydration logs (`water_logs`), daily step totals (`daily_activity`), subjective check-ins (`wellness_checkins`), reminder schedules (`reminder_rules`, `scheduled_notifications`), and runtime sync flags (`app_runtime_state`). Conditional `pulse_readings` only if `PD-002` is enabled and user saves.
- **Deliberately Not Collected:** Account credentials, contacts, GPS/location history, advertising IDs, raw camera frames/video, or third-party behavioral analytics.
- **If Future Cloud Sync (R3) Is Introduced:** Would require explicit opt-in, end-to-end or transport/at-rest encryption design, authentication, updated Privacy Policy, and Google Play Account Deletion compliance before launch.

---

## 3. Proposed Privacy Policy Content Outline *(Draft — Pending Legal Entity & Counsel Review)*

1. **Product Identity & Contact:** Commercial name (`PD-006`), developer/legal entity name, and private support/privacy contact email *(placeholder — do not invent)*.
2. **Data Categories & Collection Purposes:** Plain-language table of local-only R1 data vs. optional conditional PPG.
3. **Storage Location & Offline Operation:** On-device SQLite (`wellness-companion.db`); zero developer server transmission in R1.
4. **Third-Party Processing:** None in R1 (no ads, no analytics SDKs).
5. **Permissions:** Optional `ACTIVITY_RECOGNITION`, `POST_NOTIFICATIONS`, and gated `CAMERA` with feature-level timing.
6. **User Rights, Export & Deletion:** How to export data, wipe all local data, or uninstall; note on OS backups and external share destinations.
7. **Retention & Security Measures:** Local retention until deleted/wiped; honest statement of local protection without claiming unverified encryption.
8. **Children's Privacy / Age Eligibility:** Target general audience; age-eligibility policy pending legal review (`OI-LEG-001`).
9. **Policy Changes & Effective Date:** Versioning and in-app notice mechanism.

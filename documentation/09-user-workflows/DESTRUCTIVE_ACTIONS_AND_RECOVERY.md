# Destructive Actions and Recovery

**Document ID:** DOC-09-SUP-7  
**Parent Document:** [DOC-09 User Journeys & Screen-by-Screen Workflows](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Define safe confirmation, cancellation, and recovery workflows for destructive and data-management actions.  
**References:** `DOC-05` (`FR-HYD-003`, `FR-WEL-002`, `FR-PRV-002`, `FR-PRV-003`), `DOC-06` (`NFR-REL-002.02`), `DOC-08` (`SCR-PRV-002`).  
**Assumptions & Limitations:** No cloud account or server backup exists in R1; full deletion is permanently irreversible.

---

## 1. Summary of Destructive & Data-Control Actions

| Action | Screen | Confirmation / Safeguard | Safe Cancellation | Recovery on Failure |
|---|---|---|---|---|
| **Delete / Undo Water Entry** | `SCR-HYD-001` | Brief inline Undo after log; clear delete tap on log row (`FR-HYD-003`) | Re-log if deleted; Undo removes accidental tap | Retain row if DB delete fails (`VAL-ERR-012`) |
| **Delete Wellness Check-in** | `SCR-WEL-001` | Explicit confirmation dialog (`FR-WEL-002.02`) | Cancel (default) preserves entry | Retain row + retry notice |
| **Export Personal Data** | `SCR-PRV-001` | Sensitive-data warning before OS share/save sheet (`FR-PRV-002.01`) | Cancel share sheet cleans temp file | Clean temp file + retry (`VAL-ERR-013`) |
| **Delete All Personal Data** | `SCR-PRV-001` -> `SCR-PRV-002` | Dedicated confirmation dialog with irreversibility warning | **Cancel (default focus)** preserves 100% data | Atomic rollback / retry (`VAL-ERR-014`) |

## 2. Full Data Deletion 8-Step Specification (`UJ-PRV-002`)
1. **Entry Point:** User taps *"Delete All My Data"* (spatially separated at bottom of `SCR-PRV-001`).
2. **Clear Explanation:** `SCR-PRV-002` lists exact categories to be wiped: all steps, water logs, check-ins, preferences, and all scheduled reminders.
3. **Confirmation Step:** User must tap explicit destructive *"Delete Everything"* button (never the default focus; visually distinct).
4. **Safe Cancellation Path:** Tapping *"Cancel"* (default button) or Android Back returns to `SCR-PRV-001` with zero data touched.
5. **Execution State:** Non-dismissible brief progress state while SQLite transaction truncates/deletes all user tables and cancels all OS notifications (`FR-PRV-003.01`–`.02`).
6. **Success State:** Only after SQLite commit and notification cancellation succeed, app resets `onboarding_completed = false` and routes to `SCR-ONB-001`.
7. **Failure State:** If deletion fails (`VAL-ERR-014`), app **does not** claim data is deleted; shows honest retry error.
8. **Verification Expectations:** Tested via `AT-PRV-003` verifying `0` rows in all user tables and `0` pending OS notifications.

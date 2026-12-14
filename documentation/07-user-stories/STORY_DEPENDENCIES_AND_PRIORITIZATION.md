# Story Dependencies and Prioritization

**Document ID:** DOC-07-SUP-5  
**Parent Document:** [DOC-07 User Stories & Acceptance Criteria](./README.md)  
**Last updated:** 2026-12-14

---

## 1. Story Dependency Table

| Story ID | Depends On | Dependency Rationale |
|---|---|---|
| `US-ONB-002`, `US-ONB-003` | `US-ONB-001` | Disclaimer and local-only welcome must precede preference setup and Home entry. |
| `US-DASH-001`–`003` | `US-ONB-003` | Dashboard renders after onboarding completes. |
| `US-ACT-001`, `US-ACT-003` | `US-ONB-002`, `OI-003` | Step service uses initial goal/permission flow and target Android API baseline. |
| `US-ACT-002` | `US-ACT-001` | Reboot/midnight handling extends active step tracking. |
| `US-HYD-002`–`004` | `US-HYD-001` | Undo, goals, and unit conversion operate on hydration logging. |
| `US-REM-002`–`004` | `US-REM-001` | Quiet hours, sedentary scheduling, and reconciliation build on local reminder engine. |
| `US-WEL-002`, `US-SLP-001`–`002` | `US-WEL-001` | Sleep, energy, edit, and delete live inside the daily check-in workflow. |
| `US-HIS-001`–`002` | `US-ACT-001`, `US-HYD-001`, `US-WEL-001` | History displays persisted activity, hydration, and check-in records. |
| `US-PRV-002` | `OI-006` | Export requires approved `JSON`/`CSV` format decision. |
| `US-PRV-003` | `US-HYD-001`, `US-WEL-001`, `US-REM-001` | Full wipe must clear all tables and cancel all scheduled notifications. |
| `US-PPG-001`–`003` | `PD-002`, `OI-007`, `RSK-001` | **Strictly gated:** Independent of R1 core; must not block R1 launch. |

---

## 2. MoSCoW & Release Breakdown

- **Release 1 — Must (`29` stories):** Core onboarding (`US-ONB-001`–`003`), dashboard (`US-DASH-001`–`003`), steps (`US-ACT-001`–`003`), hydration (`US-HYD-001`–`004`), core reminders (`US-REM-001`, `US-REM-002`, `US-REM-004`), check-ins & sleep/energy (`US-WEL-001`–`002`, `US-SLP-001`–`002`), history (`US-HIS-001`–`002`), privacy/wipe (`US-PRV-001`, `US-PRV-003`), settings (`US-SET-001`), and cross-cutting quality (`US-ACC-001`–`002`, `US-OFF-001`, `US-REL-001`).
- **Release 1 — Should (`3` stories):** Sedentary reminders (`US-REM-003`), local export (`US-PRV-002`), and live permission/battery/disclaimer settings (`US-SET-002`).
- **Conditional — R1-Gated (`3` stories):** Camera PPG (`US-PPG-001`–`003`)—enabled only if `OI-007` validation passes.
- **Won't now / Deferred (`5` stories):** R2 (`US-REM-005`, `US-HIS-003`, `US-PRV-004`) and R3 (`US-ACT-004`, `US-SET-003`).

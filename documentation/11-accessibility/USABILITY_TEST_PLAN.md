# Usability Test Plan

**Document ID:** DOC-11-SUP-10  
**Parent Document:** [DOC-11 Accessibility & Usability Specification](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Define a practical, ethical usability evaluation plan across **13** core tasks using `DOC-03` persona hypotheses as recruitment guides (not real participants).  
**References:** `DOC-03` (`USER_RESEARCH_VALIDATION_PLAN.md`), `DOC-08`, `DOC-09`.  
**Honesty Note:** Proposed participant counts and success metrics are *research recommendations*—no usability testing has been executed yet.

---

## 1. Research Approach *(Proposed)*
- **Participants:** `10–15` voluntarily recruited Android users spanning everyday users, users with lower technical confidence, voluntarily recruited older adults, assistive-tech/large-font users, and varied phone sizes.
- **Format & Consent:** 30–45 min moderated think-aloud sessions (in-person or remote screen-share) on prototype/dev build; informed consent, zero collection of personal medical diagnoses, anonymized IDs (`UT-P01`, etc.).
- **Recorded Metrics:** Task completion rate (`>= 85%` *proposed*), time on task, critical errors, assistance needed, 1–5 SEQ difficulty, and severity rating (`Critical / Major / Minor`).

## 2. Core Usability Tasks (13 Tasks)

| Task ID | Task & Starting State | Instruction Summary | Expected Completion | Potential Failure Points | Screens & Stories | Proposed Success Metric |
|---|---|---|---|---|---|---|
| **UT-01** | **Complete onboarding** (`SCR-ONB-001`) | Set up the app with preferred units without creating an account. | Reaches `SCR-HOME-001`; understands disclaimer. | Confusion on permission skips. | `SCR-ONB-001`–`003` / `US-ONB-001`–`002` | `>= 90%` unassisted, `<= 90s` |
| **UT-02** | **Understand dashboard** (`SCR-HOME-001`) | Explain what today's screen shows and what is missing. | Identifies water, steps, check-in, and empty/unavailable states. | Misreading `"—"` as `0`. | `SCR-HOME-001` / `US-DASH-001`, `003` | `>= 90%` comprehension |
| **UT-03** | **Record water** (`SCR-HOME-001`) | Log `250 ml` of water. | Logs via quick-add or Water tab (`<= 2` taps). | Missing preset button. | `SCR-HOME-001`, `SCR-HYD-001` / `US-DASH-002`, `US-HYD-001` | `100%` completion, `<= 2` taps |
| **UT-04** | **Change hydration goal** (`SCR-HYD-001`) | Change daily water goal to `2,500 ml`. | Saves new goal in `SCR-HYD-002` / Settings. | Input validation confusion. | `SCR-HYD-002`, `SCR-SET-001` / `US-HYD-003` | `>= 85%` unassisted |
| **UT-05** | **Create a reminder** (`SCR-HOME-001`) | Set a hydration reminder with quiet hours `10 PM–7 AM`. | Enables & saves schedule in `SCR-REM-001`–`002`. | Overnight quiet-hours confusion. | `SCR-REM-001`–`002` / `US-REM-001`–`002` | `>= 80%` unassisted |
| **UT-06** | **Disable a reminder** (`SCR-REM-001`) | Turn off your hydration reminder. | Toggles switch OFF; sees disabled state. | Unsure if saved automatically. | `SCR-REM-001` / `US-REM-001` | `>= 95%` unassisted |
| **UT-07** | **Complete wellness check-in** (`SCR-HOME-001`) | Log today's energy level and a short note. | Saves in `SCR-WEL-001` in `< 30s`. | Unsaved-exit accidental loss. | `SCR-WEL-001` / `US-WEL-001` | `>= 90%`, `< 30s` |
| **UT-08** | **Record sleep duration** (`SCR-WEL-001`) | Log `7 hours 30 minutes` of sleep. | Enters `h`/`m` and sees self-reported label. | Expecting automatic sleep tracking. | `SCR-WEL-001` / `US-SLP-001` | `>= 90%` unassisted |
| **UT-09** | **View previous records** (`SCR-HOME-001`) | Check what was logged yesterday. | Opens Tab 4 `SCR-HIS-001` -> `SCR-HIS-002`. | Confusing `"No data"` vs `0`. | `SCR-HIS-001`–`002` / `US-HIS-001`–`002` | `>= 85%` unassisted |
| **UT-10** | **Find privacy settings** (`SCR-HOME-001`) | Find where data storage & privacy info live. | Opens Settings gear -> `SCR-PRV-001`. | Looking for Settings in bottom tabs. | `SCR-SET-001`, `SCR-PRV-001` / `US-PRV-001` | `>= 85%` unassisted |
| **UT-11** | **Export personal data** (`SCR-PRV-001`) | Export your saved records. | Reads warning & triggers OS share sheet. | Uncertainty on file location. | `SCR-PRV-001` / `US-PRV-002` | `>= 85%` unassisted |
| **UT-12** | **Understand full data deletion** (`SCR-PRV-001`) | Open Delete All Data and explain what happens if confirmed vs canceled. | Correctly states permanent local wipe; cancels safely. | Tapping Confirm accidentally. | `SCR-PRV-002` / `US-PRV-003` | `100%` safe comprehension |
| **UT-13** | **Use core features offline** (Airplane mode) | Log water and view history with Wi-Fi/data off. | Completes without hesitation or network errors. | Assuming app needs internet. | `SCR-HOME-001`, `SCR-HYD-001`, `SCR-HIS-001` / `US-OFF-001` | `100%` completion |

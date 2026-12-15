# Screen-by-Screen Accessibility Matrix

**Document ID:** DOC-11-SUP-8  
**Parent Document:** [DOC-11 Accessibility & Usability Specification](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Specify screen-level accessibility obligations across all **15** R1 screens and **4** Conditional R1-Gated PPG screens using exact `DOC-08` `SCR-*` IDs.  
**References:** `DOC-08` (`SCREEN_INVENTORY.md`), `DOC-09`, `DOC-10`, `DOC-07` (`US-*`, `AT-*`).

---

## 1. Release 1 Active Screens (15 Screens)

| Screen ID | Name | Text (`200%`) & Contrast | Touch (`>=48dp`) & Gestures | Screen Reader & Reading Order | Focus & Error Accessibility | Motion & Journeys / Stories / Tests |
|---|---|---|---|---|---|---|
| `SCR-ONB-001` | Welcome & Disclaimer | Flexible scroll; `#173D32`/`#20332B` on `#F6F4EC` | `48dp+` Next/Back; single-tap | Heading -> Privacy -> Disclaimer -> Next | Focus title on load; DB retry announced | `ReduceMotion` instant / `UJ-ONB-001` / `US-ONB-001` / `AT-ONB-001` |
| `SCR-ONB-002` | Units & Daily Goals | Labels above inputs; `tabular-nums` | `48dp+` `UnitSelector`, `8dp+` gap | Title -> Units -> Goals -> Estimate note -> Save/Skip | Focus invalid field on `VAL-ERR-002` | Instant / `UJ-ONB-002` / `US-ONB-002` / `AT-ONB-002` |
| `SCR-ONB-003` | Permission Rationale | Wrapping rationale cards; AA `#1E5F74` info | `48dp+` Allow / Finish | Card-by-card logical order; no Camera | Non-blocking skip focus | Instant / `UJ-ONB-002` / `US-ONB-002` / `AT-ONB-002` |
| `SCR-HOME-001` | Home Dashboard | Unequal cards wrap cleanly; no truncation | `48dp+` Gear, Quick-Add, Cards, Tabs | Greeting -> Gear -> Water -> Steps -> Check-in -> Footer -> Tabs | Avoid spamming passive step ticks | Smooth/instant bar / `UJ-DASH-001`, `HYD-001` / `US-DASH-001`–`003` / `AT-DASH-001`–`003` |
| `SCR-ACT-001` | Steps & Activity | `tabular-nums` steps; readable carry note | `48dp+` Back & OS Settings CTA | Title -> Steps + Goal % -> Sensor status -> Notes | Announce permission/sensor status clearly | Instant / `UJ-ACT-001`, `002` / `US-ACT-001`–`003` / `AT-ACT-001`–`003` |
| `SCR-HYD-001` | Water Overview | Presets wrap on small screens; `#526059` hints | `48dp+` presets, Undo & Delete icons | Title -> Total + Progress -> Presets -> Log list | Live polite announce on add/undo | Calm bar/banner / `UJ-HYD-001` / `US-HYD-001`–`004` / `AT-HYD-001`–`004` |
| `SCR-HYD-002` | Custom & Goal Sheet | Scrollable modal at `200%`; unit suffix | `48dp+` Save/Cancel; `8dp+` gap | Trap focus in modal; Title -> Input -> Note -> Actions | Focus input on open; retain & announce error | Instant/fade / `UJ-HYD-001`, `002` / `US-HYD-001`, `003` / `AT-HYD-001`, `003` |
| `SCR-REM-001` | Routines & Reminders | Wrapping schedule summaries; AA warning | `48dp+` switches & Edit rows | Title -> Banner -> Hydration switch -> Movement switch | Announce switch ON/OFF state | Instant / `UJ-REM-001`–`004` / `US-REM-001`–`004` / `AT-REM-001`–`004` |
| `SCR-REM-002` | Schedule & Quiet Hours | Clear AM/PM or 24h labels; no clipping | `48dp+` pickers, Save/Cancel | Title -> Interval -> Active -> Quiet Hours -> Actions | Announce `VAL-ERR-003` (`start==end`) | Instant / `UJ-REM-001`, `002` / `US-REM-001`–`003` / `AT-REM-001`–`002` |
| `SCR-WEL-001` | Daily Wellness Check-in | Energy labels + non-color cues; `h`/`m` above | `48dp+` `1–5` options; single-tap | Title -> Energy `1–5` -> Sleep -> Notes -> Save/Delete | Unsaved-exit `ConfirmDialog`; `VAL-ERR-005`–`007` | Instant / `UJ-WEL-001`, `SLP-001` / `US-WEL-001`–`002`, `SLP-001`–`002` / `AT-WEL-001`–`002` |
| `SCR-HIS-001` | Daily History List | Multi-line date summaries; `"No data"` clear | `48dp+` list rows; vertical scroll | Title -> Reverse-chronological date rows | Focus title; DB retry announced | Instant / `UJ-HIS-001` / `US-HIS-001`–`002` / `AT-HIS-001`–`002` |
| `SCR-HIS-002` | History Day Detail | Unit-consistent metrics; clear empty states | `48dp+` Back & Edit Check-in | Date -> Steps -> Water entries -> Check-in | Focus Back to `SCR-HIS-001` | Instant / `UJ-HIS-001` / `US-HIS-001`–`002` / `AT-HIS-001` |
| `SCR-SET-001` | Settings Overview | Grouped readable rows; `#526059` subtitles | `48dp+` rows & `UnitSelector` | Units -> Goals -> Permissions -> Privacy -> About/Disclaimer | Live permission refresh announced if changed | Instant / `UJ-SET-001` / `US-SET-001`–`002` / `AT-SET-001`–`002` |
| `SCR-PRV-001` | Privacy & Data | Readable prose; `>=24dp` gap before Delete | `48dp+` Export & Delete buttons | Privacy Summary -> Export -> Delete All | Live export result (`VAL-ERR-013`) | Instant / `UJ-PRV-001`, `002` / `US-PRV-001`–`003` / `AT-PRV-001`–`003` |
| `SCR-PRV-002` | Delete All Confirm | High-contrast `#9E3535` warning; clear list | `48dp+` Cancel & Confirm; `>=8dp` gap | Trap focus; **initial focus on Cancel** | Announce wipe success/failure (`VAL-ERR-014`) | Instant / `UJ-PRV-002` / `US-PRV-003` / `AT-PRV-003` |

## 2. Conditional R1-Gated PPG Screens (`SCR-PPG-001`–`004` — *Separate & Gated*)
- **`SCR-PPG-001`–`004`:** All placement instructions, signal-quality status, and BPM results must be communicated in text and TalkBack semantics (never relying only on waveform or color, `A11Y-SR-004`). `SCR-PPG-002` provides a `48dp+` Cancel button at bottom; `SCR-PPG-003` announces *"Wellness Estimate — Not a Medical Diagnosis"*. Remains gated behind `PD-002` and `OI-007`.

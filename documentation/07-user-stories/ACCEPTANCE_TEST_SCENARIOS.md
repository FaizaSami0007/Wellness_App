# Planned Acceptance Test Scenarios

**Document ID:** DOC-07-SUP-4  
**Parent Document:** [DOC-07 User Stories & Acceptance Criteria](./README.md)  
**Last updated:** 2026-12-14

> **Honesty Rule:** All scenarios below are **planned** acceptance tests; none have been executed for MVP features yet.

| Test ID | Story ID | Scenario & Steps | Preconditions | Expected Result | Priority | Physical Device? | Mode |
|---|---|---|---|---|---|---|---|
| **AT-ONB-001** | `US-ONB-001` | Complete welcome & disclaimer; test mid-flow force-close recovery | Fresh install | Zero login fields; disclaimer acknowledged; mid-flow restart recovers cleanly | Must | No | Automated + Manual |
| **AT-ONB-002** | `US-ONB-002` | Select `oz`/`mi` or skip; deny permissions after rationale | On preferences step | Defaults/choices persist; Camera not asked; denial non-blocking | Must | Yes (Permissions) | Automated + Manual |
| **AT-ONB-003** | `US-ONB-003` | Reopen app after onboarding completion | `onboarding_completed = true` | Routes directly to `/(tabs)` Home | Must | No | Automated |
| **AT-DASH-001** | `US-DASH-001` | Verify Home cards, tab switch refresh, and midnight date rollover | Onboarding done | Cards reflect today's totals; midnight resets daily view preserving history | Must | No | Automated |
| **AT-DASH-002** | `US-DASH-002` | Log water from Home quick-add | On Home | Logs in `<= 2` taps and updates progress immediately | Must | No | Automated + Usability |
| **AT-DASH-003** | `US-DASH-003` | Render Home with gated PPG, missing sensor, denied perm, airplane mode | Sensor missing/denied; PPG off | Honest status text; zero fake BPM/steps; zero network errors | Must | Yes (Device matrix) | Automated + Manual |
| **AT-ACT-001** | `US-ACT-001` | Walk 100+ steps offline with hardware counter | Supported sensor + permission | Steps increment offline without GPS; goal % updates | Must | **Yes** | Physical Walk + Unit |
| **AT-ACT-002** | `US-ACT-002` | Reboot device mid-day and trigger repeated foreground refreshes | Pre-reboot steps > 0 | Pre-reboot steps preserved; post-boot steps added; 0 duplicates | Must | **Yes** | Unit + Physical Reboot |
| **AT-ACT-003** | `US-ACT-003` | Run on sensor-less device and permission-denied state | No `TYPE_STEP_COUNTER` or denied | Clear unavailable message + OS Settings link; rest of app works | Must | **Yes** | Device Matrix |
| **AT-HYD-001** | `US-HYD-001` | Log `250 ml` preset and test invalid custom (`0`, `-50`, `6000`) | Airplane mode | Valid log persists after restart; invalid rejected with 0 DB rows | Must | No | Automated |
| **AT-HYD-002** | `US-HYD-002` | Tap Undo after log; delete specific log from today's list | Existing `water_logs` | Entry removed and daily total recalculated | Must | No | Automated |
| **AT-HYD-003** | `US-HYD-003` | Update goal (`500..6000 ml`) and test out-of-bounds (`200 ml`) | On goal editor | Valid goal updates ratio + disclaimer shown; invalid rejected | Must | No | Automated |
| **AT-HYD-004** | `US-HYD-004` | Toggle `ml` <-> `oz` and inspect today + prior days | Logged `water_logs` | Canonical `amount_ml` unchanged; display converts accurately | Must | No | Automated |
| **AT-REM-001** | `US-REM-001` | Enable hydration reminder, verify OS queue, then toggle OFF | Notification permission granted | Alerts scheduled in window; toggling OFF cancels queue immediately | Must | **Yes** | Unit + Device |
| **AT-REM-002** | `US-REM-002` | Set `22:00–07:00` quiet hours with hydration + sedentary active | Both reminders enabled | 0 alerts in `22:00–07:00`; close triggers staggered | Must | No | Automated |
| **AT-REM-003** | `US-REM-003` | Enable sedentary reminder on sensor-less device | No step sensor | Runs time-interval break prompt with non-posture copy | Should | Yes | Unit + Copy Audit |
| **AT-REM-004** | `US-REM-004` | Shift timezone, reboot, and revoke notification permission | Enabled rules | Schedules reconcile on launch; revocation shows Settings/Doze help | Must | **Yes** | Device QA |
| **AT-WEL-001** | `US-WEL-001` | Save check-in (`< 30s`); submit blank form; exceed `500` chars | Offline | Valid saves; blank blocked; `> 500` chars blocked | Must | No | Automated |
| **AT-WEL-002** | `US-WEL-002` | Edit check-in, confirm delete, and tap Back with unsaved note | Existing & unsaved check-in | Edit/delete persist; unsaved exit prompts confirmation | Must | No | Automated + Manual |
| **AT-SLP-001** | `US-SLP-001` | Enter `7h 30m` and invalid `25h` sleep duration | Check-in open | `450` min saves with self-reported label; `25h` rejected | Must | No | Automated |
| **AT-SLP-002** | `US-SLP-002` | Select energy `1–5` with TalkBack and grayscale mode | Check-in open | Text labels announced; `>= 48dp` targets; non-color cues clear | Must | **Yes** | Accessibility QA |
| **AT-HIS-001** | `US-HIS-001` | Browse reverse-chronological history and drill into past date | Multi-day seeded DB | Exact local dates show steps, water, and check-ins | Must | No | Automated |
| **AT-HIS-002** | `US-HIS-002` | View empty past date and Insights tab | Sparse DB | `"No data"` shown (no fake zeros); no stubbed PDF/charts | Must | No | Automated + UI Audit |
| **AT-PRV-001** | `US-PRV-001` | Run full R1 journey behind network proxy & read Privacy Summary | Proxy active | `0` unconsented external calls; Privacy Summary readable offline | Must | **Yes** | Proxy + Manual Audit |
| **AT-PRV-002** | `US-PRV-002` | Export data offline; test empty DB and canceled share sheet | Local records / empty DB | Warning shown; file exported; cancel/empty leaves 0 temp files | Should | **Yes** | Integration + Device |
| **AT-PRV-003** | `US-PRV-003` | Confirm "Delete All My Data" and inspect SQLite & notification queue | Populated DB + active alerts | `0` rows in all user tables and `0` scheduled notifications | Must | **Yes** | Automated + Device |
| **AT-SET-001** | `US-SET-001` | Change units/goals in Settings and restart app | Historical records exist | Updates persist and propagate non-destructively | Must | No | Automated |
| **AT-SET-002** | `US-SET-002` | Toggle permission in OS Settings; open Disclaimer from Settings | In Settings | Live status updates on return; Disclaimer reachable in `<= 2` taps | Should | **Yes** | Device QA |
| **AT-ACC-001** | `US-ACC-001` | Inspect all R1 screens at `200%` font scale and layout bounds | Android font scale `200%` | `0` clipped/overlapping texts; `100%` controls `>= 48dp` | Must | **Yes** | Visual + Layout QA |
| **AT-ACC-002** | `US-ACC-002` | Traverse all R1 flows with TalkBack + contrast check | TalkBack ON | `0` critical/high blockers; WCAG AA contrast + non-color cues | Must | **Yes** | Manual TalkBack QA |
| **AT-OFF-001** | `US-OFF-001` | Execute all R1 workflows in airplane mode | Airplane mode ON | `100%` pass with `0` network errors | Must | **Yes** | Offline E2E QA |
| **AT-REL-001** | `US-REL-001` | Run 10 force-close/reboot cycles + simulated SQLite write error | Seeded DB | `0%` committed data loss; DB error shows retry without crash | Must | **Yes** | Fault-Injection QA |
| **AT-PPG-001** | `US-PPG-001` | Test `/heart-rate` with flag `false`, and flag `true` + denied Camera | PPG gated / enabled | Flag `false` shows gate notice; denial exits safely; 0 saved frames | Cond. | **Yes** | Device + Privacy Audit |
| **AT-PPG-002** | `US-PPG-002` | Shake finger / uncover lens / background app mid-scan | PPG flag `true` | Poor signal rejected (0 BPM saved); torch off `< 500ms` | Cond. | **Yes** | Physical PPG QA |
| **AT-PPG-003** | `US-PPG-003` | Complete valid scan against `OI-007` criteria and save/discard | PPG validated (`OI-007`) | Shows "Wellness Estimate — Not a Medical Diagnosis" + `algorithm_version` | Cond. | **Yes** | Reference Study QA |

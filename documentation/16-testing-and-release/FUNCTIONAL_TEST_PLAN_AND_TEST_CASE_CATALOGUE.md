# Functional Test Plan and Test Case Catalogue

**Document ID:** DOC-16-SUP-04 (`DOC16-05`)  
**Parent Document:** [DOC-16 Engineering Quality, Testing & Release Strategy](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Execution Status:** **All test cases below are `Not Tested`** in this documentation-only phase.

---

## 1. Functional Test Case Catalogue

| Test ID | Req ID | Feature | Preconditions & Test Data | Steps & Expected Result | Priority | Automation | Status |
|---|---|---|---|---|---|---|---|
| **FT-ONB-01** | `FR-ONB-001`–`004` | Onboarding | Fresh install (`onboarding_completed = 0`) | Complete slides, accept disclaimer, deny step permission -> lands on Dashboard; prefs saved; denial non-blocking | P0 | E2E / Unit | **Not Tested** |
| **FT-ONB-02** | `FR-ONB-001` | Onboarding | `onboarding_completed = 1` | Relaunch app -> routes directly to Dashboard (never re-shows onboarding) | P0 | E2E | **Not Tested** |
| **FT-DASH-01** | `FR-DASH-001`–`003` | Dashboard | Sensor unavailable (`"unavailable"`), `0` water | Open Dashboard -> shows `"—"` for steps (not `"0"`), `0 ml` water, quick-add works in `<= 2` taps | P0 | Component / E2E | **Not Tested** |
| **FT-ACT-01** | `FR-ACT-001`–`004` | Activity | `TYPE_STEP_COUNTER` active, `prev = 5000` | Walk -> counter `5300` -> `daily_activity.steps` increments `+300`; reboot (`120`) -> `+120`, `quality = 'reboot_adjusted'` | P0 | Unit + Device | **Not Tested** |
| **FT-ACT-02** | `FR-ACT-005` | Activity | Historical day `2026-12-14` (`goal = 8000`) | Change today's goal to `10000` -> `2026-12-14` retains `8000` snapshot; today uses `10000` | P1 | Integration | **Not Tested** |
| **FT-HYD-01** | `FR-HYD-001`–`005` | Hydration | Goal `2000 ml`, unit `oz` | Add `8 oz` -> stores `237 ml`; edit/delete entry -> daily `SUM` updates; `0` or `5001 ml` rejected (`VAL-ERR-001`) | P0 | Unit + Integration | **Not Tested** |
| **FT-REM-01** | `FR-REM-001`–`005` | Reminders | Quiet hours `22:00–07:00`, perm denied | Create/edit/delete rule -> quiet hours suppress overnight slots; permission denial preserves rule & shows OS Settings link | P0 | Unit + Device | **Not Tested** |
| **FT-WEL-01** | `FR-WEL-001`–`003`, `FR-SLP-001`–`002` | Wellness & Sleep | Today's date | Log sleep `450` min + energy `4`, then second check-in same day -> both saved; empty submit (`VAL-ERR-006`) or `> 1440` min (`VAL-ERR-005`) blocked | P1 | Unit + E2E | **Not Tested** |
| **FT-HIS-01** | `FR-HIS-001`–`002` | History | Seeded 14-day SQLite | Open History -> reverse-chronological list; untracked days show `"No data"` | P1 | Integration | **Not Tested** |
| **FT-PRV-01** | `FR-PRV-001`–`003` | Privacy | Seeded data + active reminders | Export -> temp file created, shared, deleted; Full Wipe -> all tables reset, OS notifications cancelled (`pending_notification_wipe` tested on simulated fail) | P0 | Integration + E2E | **Not Tested** |
| **FT-PPG-01** | `FR-PPG-001`–`005`, `PD-002` | PPG *(Gated)* | `ppg_feature_enabled = 0` (default) | Verify PPG inaccessible in R1 UI; when flag enabled in dev, poor signal rejects with `0` BPM & `0` DB rows (`VAL-ERR-011`) | P0 | Unit + Device | **Not Tested** |

# IA Open Issues and Decisions

**Document ID:** DOC-08-SUP-8  
**Parent Document:** [DOC-08 Information Architecture](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Record IA-specific open questions and scaffold inconsistencies without silently resolving pending Product Owner or technical decisions.  
**References:** `DECISIONS.md`, `OPEN_ISSUES_AND_DECISIONS.md` (`OI-001`–`OI-010`), `PROJECT_STRUCTURE.md`, `app/(tabs)/_layout.tsx`.

| Issue ID | Question / Discrepancy | Why It Matters | Options | Recommended Approach *(Unapproved)* | Dependencies | Impact if Unresolved | Owner | Status |
|---|---|---|---|---|---|---|---|---|
| **IA-OI-001** | **Tab 4 Label & Scaffold Alignment:** Current `app/(tabs)/insights.tsx` is labeled `Insights` while `PROJECT_STRUCTURE.md` lists `app/reminders/` & `app/insights/`, and R1 scope only includes daily History (`FR-HIS-003.01`). | Prevents promising R2 charts/insights in R1 navigation. | A) Label Tab 4 **History** in R1 and rename/expand to Insights in R2; B) Keep **Insights** label in R1 with History-only content. | **Option A:** Label Tab 4 **History** (`SCR-HIS-001`) in R1 so navigation matches actual R1 capability. | `FR-HIS-003.01`, `DOC-09` | Minor user expectation mismatch in R1 | Product Owner & UX | **Open** |
| **IA-OI-002** | **Home Pulse Card Visibility While PPG is Gated (`PD-002`):** Existing scaffold `app/(tabs)/index.tsx` shows a `"Latest pulse"` placeholder card, while `FR-DASH-001.03` allows hiding or showing `"Not enabled"`. | Avoids confusing users with a non-functional card in R1 MVP. | A) Hide Pulse card completely while PPG flag is `false`; B) Show subtle `"Not enabled"` card. | **Option A:** Hide the Pulse card on `SCR-HOME-001` until `OI-007` validation passes (`PD-002`). | `PD-002`, `OI-007` | Cluttered or confusing Home card if left as placeholder | Product Owner | **Pending (`PD-002`)** |
| **IA-OI-003** | **Future Deep Linking & Notification Tap Routing:** `DOC-04`–`07` do not specify deep-link URLs, though tapping a hydration/sedentary notification should open the relevant screen. | Defines notification-tap landing behavior in `DOC-09`/`DOC-12`. | A) Route notification taps to `SCR-HYD-001` / `SCR-HOME-001`; B) Defer external URL deep links to R2/R3. | Route local notification taps to `SCR-HYD-001` (water) or `SCR-HOME-001` (sedentary); defer external deep links. | `DOC-09`, `DOC-12` | Notification taps land on generic Home only | Architect & UX | **Open** |
| **IA-OI-004** | **Settings Entry Point & `app/_layout.tsx` Route Consistency:** Existing `app/_layout.tsx` registers `name="onboarding"` vs. `heart-rate/index` and `settings/index`, and Settings is reached from Home header. | Ensures implementation matches IA in `DOC-12` without modifying `app/` now. | Reconcile route naming during `DOC-12` / implementation phase. | Keep `SCR-SET-001` in Home header and resolve `app/_layout.tsx` route naming in `DOC-12`. | `DOC-12` | Potential dev-time route warning | Mobile Architect | **Open** |

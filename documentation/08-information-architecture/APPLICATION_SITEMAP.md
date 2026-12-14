# Application Sitemap

**Document ID:** DOC-08-SUP-1  
**Parent Document:** [DOC-08 Information Architecture](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Define the complete hierarchical structure of Wellness Companion across Release 1, Conditional R1-Gated PPG, and Deferred R2/R3 releases.  
**Scope:** Entry routing, primary tabs, secondary stacks/modals, gated PPG branch, and deferred destinations.  
**References:** `DOC-01`, `DOC-04`, `DOC-05`, `DOC-07`, `APP_SHELL` (`app/_layout.tsx`).  
**Assumptions:** `IA-A-001` (4-tab primary navigation), `PD-001` & `PD-002` pending.

---

## A. Release 1 Sitemap (Active MVP)

```mermaid
flowchart TB
    Entry["App Entry"] --> Check{"Onboarding Complete?"}
    Check -- "No" --> ONB1["SCR-ONB-001: Welcome & Disclaimer"]
    ONB1 --> ONB2["SCR-ONB-002: Units & Daily Goals"]
    ONB2 --> ONB3["SCR-ONB-003: Permission Rationale"]
    ONB3 --> Tabs["Primary Bottom Tabs"]
    Check -- "Yes" --> Tabs

    Tabs --> Home["Tab 1: SCR-HOME-001 Home"]
    Tabs --> Water["Tab 2: SCR-HYD-001 Water"]
    Tabs --> Routines["Tab 3: SCR-REM-001 Routines"]
    Tabs --> History["Tab 4: SCR-HIS-001 History"]

    Home --> Act["SCR-ACT-001: Steps & Activity"]
    Home --> Checkin["SCR-WEL-001: Daily Check-in (Sleep, Energy, Notes)"]
    Home --> Settings["SCR-SET-001: Settings"]
    Water --> HydModal["SCR-HYD-002: Custom Intake & Goal Sheet"]
    Routines --> RemEdit["SCR-REM-002: Reminder & Quiet Hours Editor"]
    History --> DayDetail["SCR-HIS-002: Day Detail View"]
    History --> Checkin
    Settings --> Privacy["SCR-PRV-001: Privacy & Data Controls"]
    Privacy --> Wipe["SCR-PRV-002: Delete All Confirmation"]
```

## B. Conditional PPG Sitemap (Isolated & R1-Gated)

```mermaid
flowchart LR
    Home["SCR-HOME-001: Home (Only if PPG Flag = true)"] -. "Gated Entry" .-> PPG1["SCR-PPG-001: Gate / Intro & Camera Permission"]
    PPG1 -- "Flag = false" --> GateMsg["Validation-Pending Notice (No Capture)"]
    PPG1 -- "Permission Denied / No Hardware" --> PPG4["SCR-PPG-004: Error / Unavailable"]
    PPG1 -- "Ready" --> PPG2["SCR-PPG-002: Camera PPG Scanner"]
    PPG2 -- "Poor Signal / Cancel" --> PPG4
    PPG2 -- "Quality Passed (OI-007)" --> PPG3["SCR-PPG-003: BPM Estimate & Context Tag"]
```

## C. Future-Release Sitemap (Deferred — Excluded from R1)

```mermaid
flowchart TB
    RoutinesR1["Existing Tab: Routines (SCR-REM-001)"] -. "R2 Extension" .-> Meds["SCR-REM-003: Medication & Vitamin Reminders (R2)"]
    RoutinesR1 -. "R2 Extension" .-> Eye["SCR-REM-004: Eye-Strain 20-20-20 (R2)"]
    RoutinesR1 -. "R2 Extension" .-> Breath["SCR-WEL-002: Guided Breathing (R2)"]

    HistoryR1["Existing Tab: History (SCR-HIS-001)"] -. "R2 Extension" .-> Trends["SCR-HIS-003: Trends & Correlations (R2)"]
    HistoryR1 -. "R2 Extension" .-> PDF["SCR-HIS-004: Doctor-Ready PDF Export (R2)"]

    PrivacyR1["Existing Stack: Privacy (SCR-PRV-001)"] -. "R2 Extension" .-> Backup["SCR-PRV-003: Encrypted Local Backup/Restore (R2)"]
    SettingsR1["Existing Stack: Settings (SCR-SET-001)"] -. "R3 Extension" .-> HealthSync["SCR-SET-002: Health Connect / Apple Health (R3)"]
    SettingsR1 -. "R3 Extension" .-> CloudSync["SCR-SET-003: Optional E2E Cloud Sync (R3)"]
    SettingsR1 -. "R3 Extension" .-> Lang["SCR-SET-004: Language & Urdu RTL (R3)"]
```

> **Extensibility Principle:** R2 and R3 features extend existing tabs (`Routines`, `History`) and secondary stacks (`Privacy`, `Settings`) rather than adding extra bottom tabs.

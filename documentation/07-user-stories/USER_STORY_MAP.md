# User Story Map

**Document ID:** DOC-07-SUP-3  
**Parent Document:** [DOC-07 User Stories & Acceptance Criteria](./README.md)  
**Last updated:** 2026-12-14

> **Sprint Planning Guide:** Release 1 MVP (`Must` + `Should` + Cross-Cutting Quality) forms the walking skeleton. **Conditional** (`US-PPG-*`) executes in parallel only after `OI-007` validation passes, without blocking R1. **R2/R3** slices remain deferred.

```mermaid
flowchart TB
    A1["1. Start & Orient"] --> A2["2. Track Movement"]
    A2 --> A3["3. Stay Hydrated"]
    A3 --> A4["4. Manage Reminders"]
    A4 --> A5["5. Daily Check-in"]
    A5 --> A6["6. Review & Control Data"]
    A6 -. "Conditional Gate" .-> A7["7. Spot-Check Pulse"]
```

| User Activity | User Tasks | Release 1 MVP (`Must` / `Should`) | Conditional (`R1-Gated`) | Release 2 (`Deferred`) | Release 3 (`Deferred`) |
|---|---|---|---|---|---|
| **1. Start & Orient** | Welcome, disclaimer, units/goals, return to Home | `US-ONB-001`, `US-ONB-002`, `US-ONB-003`, `US-DASH-001`, `US-DASH-003` | — | — | `US-SET-003` (Multilingual/Urdu RTL) |
| **2. Track Movement** | Passive phone steps, goal progress, reboot/fallback | `US-ACT-001`, `US-ACT-002`, `US-ACT-003` | — | — | `US-ACT-004` (Health Connect / Apple Health) |
| **3. Stay Hydrated** | Quick-add, custom log, undo/delete, goals, units | `US-DASH-002`, `US-HYD-001`, `US-HYD-002`, `US-HYD-003`, `US-HYD-004` | — | — | — |
| **4. Manage Reminders** | Hydration & sedentary alerts, quiet hours, recovery | `US-REM-001`, `US-REM-002`, `US-REM-003`, `US-REM-004` | — | `US-REM-005` (Meds, Vitamins, Eye-strain) | — |
| **5. Daily Check-in** | Sleep duration, energy scale, notes, edit/delete | `US-WEL-001`, `US-WEL-002`, `US-SLP-001`, `US-SLP-002` | — | `US-HIS-003` (Guided breathing) | — |
| **6. Review & Control Data** | Daily history, privacy summary, export, wipe, settings | `US-HIS-001`, `US-HIS-002`, `US-PRV-001`, `US-PRV-002`, `US-PRV-003`, `US-SET-001`, `US-SET-002` | — | `US-HIS-003` (Trends, PDF), `US-PRV-004` (Encrypted backup) | `US-SET-003` (Optional E2E cloud sync) |
| **7. Spot-Check Pulse** | Camera PPG education, scan, quality gate, estimate | — | `US-PPG-001`, `US-PPG-002`, `US-PPG-003` | `US-HIS-003` (Resting pulse trends) | — |
| **Cross-Cutting Quality** | 200% font, >=48dp, TalkBack, offline, persistence | `US-ACC-001`, `US-ACC-002`, `US-OFF-001`, `US-REL-001` | — | — | — |

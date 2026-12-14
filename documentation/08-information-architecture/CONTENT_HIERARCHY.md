# Content Hierarchy & Terminology

**Document ID:** DOC-08-SUP-4  
**Parent Document:** [DOC-08 Information Architecture](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Define information priority per area and standardize calm, non-medical user-facing terminology.  
**References:** `DOC-01`, `DOC-03` (`P-04`, `SRC-020`), `DOC-05`, `DOC-06`.

---

## 1. Home Dashboard (`SCR-HOME-001`) Information Hierarchy
Ordered top-to-bottom by daily frequency, habit value, and low cognitive load:
1. **Header & Context:** Concise greeting + today's local date + Settings icon button (`>= 48dp`, labeled *"Settings"*).
2. **Hydration Card (Highest Interaction Frequency):** Primary: Today's total / goal + quick-add button (`+250 ml` / `oz`). Supporting: Progress bar. Secondary: Open Water tab.
3. **Steps Card (Passive Daily Anchor):** Primary: Today's step count (or honest `"Sensor unavailable"` / `"Permission needed"`). Supporting: Goal progress. Secondary: Open `SCR-ACT-001`.
4. **Daily Check-in Card:** Primary: Today's status (*"Logged"* with energy label + sleep duration, or *"No check-in today"*). Primary Action: *"Log check-in"* / *"Edit"*.
5. **Conditional Pulse Card *(Hidden unless PPG validated & enabled)*:** Latest BPM estimate + timestamp + *"Wellness Estimate"*.
6. **Footer Notice:** Concise non-diagnostic wellness reminder.

*Hidden until requested:* Detailed water entry timestamps, reminder intervals, carry-location notes, privacy policy text, and export/wipe controls.

---

## 2. Content Priority Across Major Areas

| Area | Primary Information | Supporting Information | Primary Action | Secondary Actions | Hidden Until Requested |
|---|---|---|---|---|---|
| **Water (`SCR-HYD-001`)** | Today's total & goal % | Conservative goal note | Quick-add preset | Custom amount, Undo, Delete entry | Past days' logs (in History) |
| **Routines (`SCR-REM-001`)** | Hydration & Sedentary toggles | Active window & quiet-hours summary | Toggle reminder | Edit schedule (`SCR-REM-002`) | Battery-saver troubleshooting |
| **Check-in (`SCR-WEL-001`)** | Energy `1–5` labeled scale, Sleep `h/m` | Optional note (`<= 500` chars) | Save check-in | Edit, Delete, Discard | Historical check-ins (in History) |
| **History (`SCR-HIS-001`)** | Reverse-chronological date list | Daily step/water/check-in summary | Select a date | Open check-in for date | Raw JSON/CSV export |
| **Settings & Privacy** | Units, daily goals, Privacy entry | Live permission status, version | Edit preference / Open Privacy | Export, Delete All, OS Settings | Irreversible wipe confirmation |

---

## 3. Terminology & Label Standards

| Preferred Label | Meaning | Where It Appears | Labels to Avoid | Reason |
|---|---|---|---|---|
| **Home** | Main daily overview tab | Bottom Tab 1 | *Dashboard, Feed, Hub* | Simple, warm, universal (`P-04`) |
| **Water** | Hydration tracking tab | Bottom Tab 2 | *Fluid Balance, Intake Analytics* | Plain everyday word |
| **Routines** | Preventive reminders tab | Bottom Tab 3 | *Alarms, Alerts, Notifications* | Calm, habit-oriented tone |
| **History** | Daily past logs tab (`IA-OI-001`) | Bottom Tab 4 | *Insights (in R1), Biometrics* | Honest R1 scope (no R2 charts yet) |
| **Pulse Estimate** | Camera PPG BPM (when gated on) | PPG screens & Home card | *Heart Rate Diagnosis, ECG, Vitals* | Non-diagnostic safety (`ADR-003`) |
| **Daily Check-in** | Sleep, energy & notes entry | Home card, `SCR-WEL-001` | *Clinical Assessment, Symptom Log* | Avoids medicalized framing |
| **Movement Break** | Sedentary reminder prompt | `SCR-REM-001`, Notifications | *Sitting Detected, Posture Alert* | Honest when no posture sensor (`FR-REM-002.02`) |
| **No data** | Untracked past day | `SCR-HIS-001`, `SCR-HIS-002` | *0 ml, Failed, Missed* | Distinguishes untracked from zero (`FR-HIS-002.01`) |

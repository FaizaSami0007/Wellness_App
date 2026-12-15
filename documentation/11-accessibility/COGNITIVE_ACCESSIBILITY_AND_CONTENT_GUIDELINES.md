# Cognitive Accessibility and Content Guidelines

**Document ID:** DOC-11-SUP-5  
**Parent Document:** [DOC-11 Accessibility & Usability Specification](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Minimize cognitive load, memory burden, and digital anxiety across all age groups and technical comfort levels.  
**References:** `SRC-020`, `DOC-08` (`CONTENT_HIERARCHY.md`), `DOC-09`, `DOC-10`.

---

## 1. Language, Navigation, Memory & Decision Guidelines
- **Plain Language:** Short sentences, everyday terms (*Home, Water, Routines, History, Daily Check-in, Movement Break* per `DOC-08`), zero medical jargon or raw error codes.
- **Predictable Shallow Navigation:** Max 2 stack levels beneath the 4 bottom tabs; consistent primary/secondary button placement (`AppButton` Primary at bottom/card action, Cancel always safe).
- **Low Memory & Decision Load:** Sensible conservative defaults on `SCR-ONB-002`; never force users to recall yesterday's numbers to enter today's; retain typed input on validation errors.
- **Clear Feedback & Consequences:** Explain *what happened*, *what happens next*, and *how to fix it*; list exact deleted categories on `SCR-PRV-002` before confirmation.

## 2. Before-and-After Copy Examples *(Illustrative Only — Respects `DOC-08` Approved Terms)*

| Context | Confusing / Jargon (Avoid) | Clearer Plain Language (Recommended) |
|---|---|---|
| **Empty History Day** | *"0 ml logged — Daily Hydration Deficit"* | *"No data recorded for this day."* (`FR-HIS-002.01`) |
| **Missing Step Sensor** | *"Hardware TYPE_STEP_COUNTER unavailable (ERR_04)"* | *"Step tracking isn't available on this device. You can still log water and check-ins."* |
| **Invalid Water Input** | *"Constraint failed: amount_ml <= 0"* | *"Enter a water amount between 1 and 5,000 ml."* |
| **Sedentary Reminder** | *"Prolonged sitting posture detected"* | *"Time for a brief movement break."* (`FR-REM-002.02`) |
| **Full Data Deletion** | *"Truncate local SQLite database?"* | *"Delete all saved steps, water logs, check-ins, and reminders from this phone? This cannot be undone."* |

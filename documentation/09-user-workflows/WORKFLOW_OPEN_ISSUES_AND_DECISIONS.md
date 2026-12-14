# Workflow Open Issues and Decisions

**Document ID:** DOC-09-SUP-9  
**Parent Document:** [DOC-09 User Journeys & Screen-by-Screen Workflows](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Record unresolved workflow questions, proposed error cases, and upstream discrepancies without silently approving pending decisions.

| Issue ID | Description & Reference | Why It Matters | Options & Recommended Approach *(Unapproved)* | Dependencies & Release Impact | Status / Owner |
|---|---|---|---|---|---|
| **WF-OI-001** | **Proposed New Error Cases (`WF-ERR-001`, `WF-ERR-002`):** `VALIDATION_AND_ERROR_HANDLING_FLOWS.md` identifies OS reminder-scheduling failure and PPG camera/torch unavailable errors not explicitly numbered in `DOC-05` `VAL-ERR-*`. | Ensures QA and dev cover OS scheduling & camera faults cleanly. | *Recommend:* Add `VAL-ERR-015` / `016` in next `DOC-05` revision. | `DOC-05` / R1 & R1-Gated | **Open** / Product & QA |
| **WF-OI-002** | **Notification Tap Routing (`IA-OI-003`):** `UJ-REM-003` assumes tapping a hydration notification opens `SCR-HYD-001` and sedentary opens `SCR-HOME-001`. | Improves 1-tap reminder response (`OBJ-04`). | *Recommend:* Confirm notification-tap landing targets in `DOC-12`. | `IA-OI-003`, `DOC-12` / R1 | **Open** / Architect & UX |
| **WF-OI-003** | **Anti-Duplication Tap Debounce & Undo Window:** `INTERACTION_AND_FEEDBACK_SPECIFICATION.md` proposes ~300–500ms nav debounce and brief inline Undo banner. | Prevents duplicate hydration rows and double-pushed screens without slowing `P-01`. | *Recommend:* Validate exact Undo duration in `DOC-10` / usability testing. | `DOC-10`, `DOC-03` / R1 | **Open** / UX Designer |
| **WF-OI-004** | **Upstream Pending Decisions (`PD-001`, `PD-002`, `PD-006`, `IA-OI-001`, `IA-OI-002`, `OI-003`–`010`):** Tab 4 label (`History` vs `Insights`), Home Pulse card visibility while PPG gated, export format (`JSON`/`CSV`). | Governs final copy and screen visibility before implementation. | Preserve all pending statuses until Product Owner sign-off. | `DOC-01`, `DOC-04`, `DOC-08` / R1 | **Pending** / Product Owner |

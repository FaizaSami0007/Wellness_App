# Persona Assumptions Register

**Document ID:** DOC-03-SUP-4  
**Parent Document:** [DOC-03 Target Audience & User Personas](./README.md)  
**Last updated:** 2026-12-11

| Assumption ID | Persona ID | Assumption | Supporting Evidence | Evidence Type | Confidence | Validation Method | Impact if Incorrect | Status |
|---|---|---|---|---|---|---|---|---|
| **PA-001** | `P-01`, `P-02`, `P-06` | Everyday users prefer one calm app combining steps, water, reminders, and check-ins over separate single-purpose apps. | `DOC-02` `GAP-02` | Product inference | Moderate | Exploratory interviews + beta retention | High — may need sharper focus on 1–2 hero habits | Open |
| **PA-002** | `P-01`, `P-06` | Quiet-hours-aware reminders with <= 2-tap actions will avoid notification fatigue. | `SRC-009`, `SRC-021` (unobtrusiveness) | Research-backed inference | Moderate-High | Usability testing + beta disable-rate tracking | High — users mute notifications or uninstall | Open |
| **PA-003** | `P-03`, `P-05` | Users value zero-login offline SQLite enough to accept manual export/backup in Release 1. | `SRC-003`, `SRC-007`, `SRC-016` | Research-backed inference | Moderate | Interviews & survey Q5 | Medium — may pull encrypted local backup into R1 | Open |
| **PA-004** | `P-04` | 48dp+ touch targets, 200% font scaling, flat 4-tab navigation, and explicit labels make the app usable for older adults without a separate "senior mode". | `SRC-019`, `SRC-020` | Research-backed | High | TalkBack + older-adult usability testing | High — requires UI simplification before launch | Open |
| **PA-005** | `P-05` | English-first UI is sufficient for initial Pakistan + international launch before Urdu localization in R3. | `SRC-018` | Product inference (`PD-002`) | Low-Moderate | Local Pakistan user interviews | Medium-High — may limit non-English adoption in Pakistan | Open |
| **PA-006** | `P-07` | Users will trust a camera PPG feature more if it explicitly rejects poor-quality scans and labels BPM as an estimate. | `SRC-016` (erratic PPG complaints) | Product inference | Moderate | Prototype comprehension test + reference study | Critical — safety/trust risk if misunderstood | Open |
| **PA-007** | `P-02`, `P-05` | Budget/mid-range Android devices in target markets mostly include hardware step sensors or graceful fallbacks. | `SRC-007`, `SRC-018` | Product assumption | Moderate | Physical-device capability matrix | Medium — requires clear fallback messaging | Open |

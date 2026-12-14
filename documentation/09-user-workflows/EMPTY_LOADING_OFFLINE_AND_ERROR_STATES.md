# Empty, Loading, Offline, and Error States

**Document ID:** DOC-09-SUP-6  
**Parent Document:** [DOC-09 User Journeys & Screen-by-Screen Workflows](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Define exact UI state behavior for every major R1 area so no screen shows fake data or misleading network errors.  
**References:** `DOC-05` (`FEATURE_BEHAVIOR_SPECIFICATIONS.md`), `DOC-06` (`NFR-OFF-001`), `DOC-08`.

| Area / Screen | Empty State | Loading State | Offline State | Error State | Recovery Path |
|---|---|---|---|---|---|
| **Home (`SCR-HOME-001`)** | `"0 ml"` water, `"—"` steps if inactive, `"No check-in today"` | Lightweight skeleton only if local query `> 100ms` | 100% functional; 0 network banners | DB read error card | Tap Retry or open individual tabs |
| **Activity (`SCR-ACT-001`)** | `"0 steps"` only when active & 0 walked | Sensor capability check | 100% offline (no GPS) | `"Step sensor unavailable"` or `"Permission needed"` | Open OS Settings or continue without steps |
| **Hydration (`SCR-HYD-001`)** | `"0 ml"` + quick-add CTA | Instant local read | 100% offline | Inline `VR-001`/`002` error or DB retry | Correct input or tap Retry |
| **Reminders (`SCR-REM-001`)** | All toggles OFF by default | Instant local rule read | 100% offline local OS alerts | Permission-denied banner or schedule error | Open OS Settings / view Doze guidance |
| **Check-in (`SCR-WEL-001`)** | Unselected scale, empty sleep/notes | Instant local read | 100% offline | Inline `VR-003`–`005` / blank-save block | Fill >=1 field or Cancel safely |
| **History (`SCR-HIS-001`–`002`)** | `"No history yet"` / `"No data"` per empty day | Instant local query | 100% offline | DB read retry card | Tap Retry; browse other dates |
| **Settings (`SCR-SET-001`)** | Defaults pre-populated | Instant local read | 100% offline | Inline goal range error | Fix input or Cancel |
| **Privacy (`SCR-PRV-001`–`002`)** | `"No records to export yet"` if DB empty | Brief export prep indicator | 100% offline | Export/wipe failure notice (`VAL-ERR-013`, `014`) | Tap Retry or Cancel safely |

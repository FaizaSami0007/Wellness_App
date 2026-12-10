# NFR Verification and Test Plan

**Document ID:** DOC-06-SUP-3  
**Parent Document:** [DOC-06 Non-Functional Requirements Specification](./README.md)  
**Last updated:** 2026-12-11

> **Honesty Rule:** No test below has been executed for MVP features yet; this plan defines how each NFR category will be verified before release.

---

## 1. Test Environment & Reference-Device Strategy
- **Reference Devices (`OI-008`):** Must include at least (a) a budget/mid-range Android device (e.g., Infinix/Tecno/Xiaomi/Redmi class, `SRC-018`), (b) a mainstream Samsung/Pixel Android device, and (c) an emulator/device **without** a hardware step sensor or flash to test fallback paths.
- **Build Type:** Expo Development Builds (`expo-dev-client`) / release-like production builds (never Expo Go for native sensor/PPG/performance verification).

## 2. Verification Methods & Pass/Fail Criteria

| Category | Procedure | Required Evidence | Pass Criteria |
|---|---|---|---|
| **Performance** | Measure cold start, warm resume, and 90-day seeded SQLite reads/writes in airplane mode. | Profiler traces & timing logs (3-run median). | Meets `QT-001`–`QT-004` on reference mid-range device. |
| **Reliability & Data Integrity** | Execute 10 force-close/reboot cycles mid-session; inject simulated SQLite migration/write error; shift timezone and reboot. | QA log + DB row counts before/after. | `0%` committed data loss; `0` crashes on DB fault; reminders reconciled. |
| **Security** | Static grep for raw SQL interpolation & secrets; inspect runtime `logcat` during check-in/PPG; audit `package.json` & Android `allowBackup`. | Audit report + logcat capture + `npm audit` triage. | `0` secrets, `0` health records in logs, `0` ad SDKs, approved `OI-005` implemented. |
| **Privacy** | Run full R1 journey behind local HTTP/HTTPS proxy (e.g., mitmproxy/Charles) + airplane mode; execute Delete All Data. | Proxy traffic log + post-wipe SQLite/notification dump. | `0` unconsented external health transmissions; `0` rows & `0` alerts post-wipe. |
| **Accessibility** | Inspect touch target bounds (`>= 48dp`), run contrast analyzer, test all screens at `200%` Android font scale, and complete all core flows with **TalkBack** enabled. | Screenshots at `200%` + TalkBack walkthrough checklist. | `0` clipped critical elements; `0` critical/high TalkBack blockers. |
| **Compatibility** | Run core suite across `OI-008` Android matrix (varying screen sizes, Android 13+ permissions, sensor-absent device). | Matrix execution sign-off sheet. | `100%` core flows pass or degrade gracefully. |
| **Battery** | 24-hour background run with step tracking & reminders active (screen-off idle + normal walk) using Android Battery Historian. | Battery Historian summary report. | Meets `QT-013` (`< 2%` proposed) with zero continuous GPS/camera wake-locks. |

## 3. Known Limitations & Retesting
- **Limitations:** Android OEM battery savers vary by vendor; exact-second notification delivery cannot be guaranteed (`NFR-REL-003.03`).
- **Retesting:** Any change to SQLite schema, native modules, permissions, or UI layout triggers regression retesting of the affected NFR categories before release.

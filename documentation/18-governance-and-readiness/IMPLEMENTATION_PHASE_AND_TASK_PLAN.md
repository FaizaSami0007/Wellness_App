# Implementation Phase and Task Plan

**Document ID:** DOC-18-SUP-05  
**Parent Document:** [DOC-18 Governance Audit & Implementation Readiness](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Scope:** Sequenced Stage 0–6 implementation plan + separate conditional PPG track (zero arbitrary day/hour estimates).

---

## 1. Recommended Implementation Sequence

| Stage | Objective & Deliverables | Dependencies | Acceptance & Testing Requirements | Complexity |
|---|---|---|---|---|
| **Stage 0: Governance & Readiness** | Resolve Group 1 decisions (`PD-001`, `PD-002`, `OI-003`, `OI-005`, `ARCH-OI-002`, `DES-OI-002`, `ARCH-OI-008`) | PO & Tech Lead review | Signed `DECISIONS.md` entries | Low |
| **Stage 1: Engineering Foundation** | Reconcile `app/_layout.tsx` (`AUD-002`/`003`), fix contrast tokens, build accessible UI primitives, implement `src/database/` `v1 -> v2` migrations & repos, install RNTL | Stage 0 | `tsc`, `lint`, Jest unit + `DB-TC-01`–`05` pass | Medium |
| **Stage 2: Core Wellness Experience** | Onboarding, Dashboard (`MOD-DASH`), Hydration (`MOD-HYD`), Wellness Check-ins & Sleep (`MOD-WEL`, `MOD-SLP`), Daily History (`MOD-HIS`) | Stage 1 | `FT-ONB`, `FT-DASH`, `FT-HYD`, `FT-WEL`, `FT-HIS`, `A11Y-TC-014` pass | Medium |
| **Stage 3: Android Activity** | First Feasibility Prototype (`DOC18-07`), Kotlin `modules/step-sensors` (`TYPE_STEP_COUNTER`), `ACTIVITY_RECOGNITION` lifecycle, reboot delta & fallback | Stage 1 + `ARCH-OI-002` Dev Build | `TC-SEN-01`–`14` unit + physical Android walk/reboot verified | **High** |
| **Stage 4: Reminders** | Hydration & sedentary `reminder_rules`, `expo-notifications`, quiet hours (`BR-005`), launch/resume reconciliation | Stage 1 + Stage 2 | `FT-REM-01` + physical device notification/Doze checks | Medium |
| **Stage 5: Privacy & Accessibility** | `DataExportService` (`OI-006`), `DataWipeService` + `pending_notification_wipe`, `dataExtractionRules`, TalkBack & `200%` text audit | Stage 1–4 + `OI-005`, `OI-006` | `FT-PRV-01`, `SEC-TC-01`–`09`, `A11Y-TC-001`–`015`, `UT-01`–`13` | Medium |
| **Stage 6: QA & Release Prep** | Full `DOC16-11` device matrix, `DOC16-09` perf/battery, Play Store `PD-006` assets & `12`-tester/14-day closed test, Go/No-Go | Stage 1–5 + `PD-006`, `SEC-OI-004`–`006` | Signed Go/No-Go (`DOC16-15`) | **High** |
| **Conditional Track: Camera PPG** | `modules/ppg-camera` prototype + `OI-007` reference-device Bland–Altman study (`DOC14-11`) — **does NOT block R1** | `PD-002`, Custom Dev Build | `TC-PPG-01`–`13` + `PD-002` PO sign-off | **High (Gated)** |

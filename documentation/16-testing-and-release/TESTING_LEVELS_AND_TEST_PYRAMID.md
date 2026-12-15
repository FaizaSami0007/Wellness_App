# Testing Levels and Test Pyramid

**Document ID:** DOC-16-SUP-02 (`DOC16-03`)  
**Parent Document:** [DOC-16 Engineering Quality, Testing & Release Strategy](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Scope:** Five-tier test pyramid balancing fast automated Jest coverage against targeted physical Android device validation.

---

## 1. Test Pyramid Diagram

```mermaid
flowchart TB
    D["5. Physical Android Device & OEM Validation (Slow / Manual / Release Gate)"]
    E["4. End-to-End Critical User Journeys (Custom Dev Build / QA)"]
    I["3. Integration Tests: SQLite Repos, Migrations, Adapters (Jest + Test DB)"]
    C["2. Component & A11y Semantics Tests (Jest + RNTL when approved)"]
    U["1. Unit Tests: Domain Math, Step Delta, VR-*, Date/Time, PPG DSP (Fast Jest / CI)"]

    U --> C --> I --> E --> D
```

---

## 2. Level Responsibilities & Cadence

| Level | Scope | Cadence | Target Characteristics |
|---|---|---|---|
| **1. Unit Tests** | `src/domain/`: `ml`/`oz` (`BR-011`), `VR-001`–`005`, `StepNormalization` reboot delta (`BR-006`), quiet hours (`BR-005`), UTC/`local_date`, PPG DSP math | Every PR & local save (`jest`) | Sub-second, deterministic, zero native/RN mocks needed |
| **2. Component Tests** | Form validation, loading/empty/error states, `accessibilityLabel`/`Role` semantics (`A11Y-TC-014`) | Every PR (`jest` + RNTL per `ARCH-OI-008`) | Focused on behavior & semantics, avoiding brittle snapshot tests |
| **3. Integration Tests** | SQLite repositories, migrations (`v0->v2`, `v1->v2`), `NotificationAdapter` mock reconciliation, `StepSensorAdapter` boundary, export/wipe sequence | Every PR / main branch | Uses isolated test DB / deterministic clocks |
| **4. E2E Journeys** | Onboarding, Dashboard, Activity, Hydration, Reminders, Check-ins, History, Privacy export/wipe | Release candidates (Dev Build / Maestro or manual QA) | Covers happy paths + offline Airplane Mode + permission denial |
| **5. Device & Platform** | Physical Android OEMs, `TYPE_STEP_COUNTER`, `Camera2` PPG (`PD-002`), TalkBack, `200%` text, Doze/battery | Pre-release / Release Candidate | Mandatory for hardware, OEM, and accessibility sign-off |

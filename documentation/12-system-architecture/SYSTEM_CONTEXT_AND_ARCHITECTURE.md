# System Context and Architecture

**Document ID:** DOC-12-SUP-1  
**Parent Document:** [DOC-12 System Architecture & Technology Stack](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Define the system boundary, core architectural principles, and architectural style evaluation for Wellness Companion.  
**Scope:** Android-first R1 offline-first mobile app, Conditional R1-Gated PPG, and future R2/R3 extension boundaries.  
**References:** `DOC-01`–`DOC-11`, `DECISIONS.md` (`ADR-001`–`004`), `ENGINEERING_STANDARDS.md`.  
**Assumptions:** Expo SDK 54 baseline preserved; no backend server in R1.

---

## A. System Context & Boundaries
- **Inside the System (R1):** React Native + Expo mobile app on Android (iOS-ready shared layers) managing local SQLite persistence, UI/accessibility, domain validation, and local notification rules.
- **Device & OS Dependencies:** Android OS runtime permissions (`ACTIVITY_RECOGNITION`, `POST_NOTIFICATIONS`, gated `CAMERA`), hardware step counter (`TYPE_STEP_COUNTER` where present), rear camera + torch (gated PPG), local flash storage, device clock/timezone, and OS local notification scheduler.
- **100% Offline in R1:** Onboarding, dashboard, water logging, check-ins, sleep/energy, daily history, reminder configuration, local export (via OS share sheet), and full data deletion.
- **Unnecessary in R1:** User accounts, authentication servers, cloud databases, ad networks, or remote analytics.
- **Future Optional Integrations (Deferred R3 — Not Implemented):** Health Connect (Android), Apple Health (iOS), and optional E2E encrypted cloud sync.

## B. Core Architecture Principles
1. **Offline-First & Local-First:** SQLite is the single source of truth; zero network dependency for R1.
2. **Privacy by Design:** Zero unconsented external calls, in-memory-only PPG frames, verified full wipe.
3. **Separation of Concerns & Modularity:** UI (`app/`, `src/components/`) never executes raw SQL or calls native hardware directly.
4. **Accessibility by Design:** Shared primitives enforce `>= 48dp` targets, `200%` text scaling, TalkBack roles, and contrast tokens.
5. **Explicit Permissions & Graceful Failure:** Capability detection + non-blocking fallbacks on missing sensors or denied permissions.
6. **Minimal Dependencies:** Prefer built-in React/Expo/TypeScript capabilities over heavy third-party libraries.

## C. Architecture Style Evaluation

| Style | Advantages | Disadvantages | Verdict |
|---|---|---|---|
| **Strict Clean Architecture** | Maximum decoupling | Heavy boilerplate (mappers, ports, DI containers) for a small team | Overengineered for R1 |
| **MVVM** | Clear view/ViewModel separation | Often couples to specific observable/state libraries | Partial fit |
| **Feature-Based Modular** | High cohesion per domain (`hydration`, `activity`) | Risk of cross-feature circular imports if unguarded | Strong fit |
| **Pragmatic Modular Layered Architecture *(Recommended)*** | Combines 5 simple layers (Presentation, Application, Domain, Data, Platform) with feature-grouped folders; easy to test and maintain | Requires discipline in PR reviews to keep SQL/native calls out of UI | **Recommended (`ADR-ARCH-001`)** |

# DOC-12 — System Architecture & Technology Stack Specification

| Field | Value |
|---|---|
| **Document ID** | `DOC-12` |
| **Version** | `0.1.0` |
| **Status** | `Draft` |
| **Date** | `2026-12-15` |
| **Product** | Wellness Companion *(working name; final commercial branding pending `PD-006`)* |
| **Phase** | Phase 4.1 — System Architecture & Technology Stack |
| **Platform Direction** | Android-first, iOS-ready architecture |
| **Core Stack Baseline** | React Native `0.81.5`, Expo SDK `54` (`~54.0.0`), Expo Router (`~6.0.0`), TypeScript (`~5.9.2`, `strict: true`), `expo-sqlite` (`~16.0.0`), `expo-notifications` (`~0.32.0`) |

---

## 1. Purpose & Scope

This document defines the **System Architecture and Technology Stack Specification (`DOC-12`)** for **Wellness Companion**. It translates the product vision, market constraints, personas, requirements, information architecture, user workflows, UI/UX design system, and accessibility specification (`DOC-01` through `DOC-11`) into a modular, testable, privacy-first, offline-first software architecture.

- **In Scope:** System context and boundaries, architectural style, 5-layer application architecture, 11 feature modules (`MOD-ONB` through `MOD-SET`, plus isolated `MOD-PPG`), technology stack evaluation, repository and code organization, native device integration (`modules/step-sensors`, `modules/ppg-camera`), SQLite-centered data flow and state management, offline-first and background execution behavior, build/deployment stages, security/privacy boundaries, Architecture Decision Records (`ADR-ARCH-001`–`010`), traceability, and open issues (`ARCH-OI-001`–`008`).
- **Out of Scope:** Source-code implementation, database DDL/schema column definitions (deferred to `DOC-13`), upgrading Expo SDK `54`, modifying dependencies, or approving pending decisions (`PD-001`, `PD-002`, `PD-006`).
- **Governance Rule:** All `DOC-12` documents remain **`Draft`**. Pending decisions `PD-001`, `PD-002`, and `PD-006`, along with open issues from earlier phases (`OI-003`–`010`, `IA-OI-001`–`004`, `WF-OI-001`–`004`, `DES-OI-001`–`006`, `A11Y-OI-001`–`005`), remain unresolved.

---

## 2. Document Suite Map

| # | File | Focus |
|---|---|---|
| 1 | [`README.md`](./README.md) | Master overview, governance, architecture summary, and index |
| 2 | [`SYSTEM_CONTEXT_AND_ARCHITECTURE.md`](./SYSTEM_CONTEXT_AND_ARCHITECTURE.md) | System boundary, 6 architectural principles, and Pragmatic Modular Layered style |
| 3 | [`ARCHITECTURE_DIAGRAMS.md`](./ARCHITECTURE_DIAGRAMS.md) | 7 Mermaid diagrams (context, layers, hydration, steps, PPG, offline, build flow) |
| 4 | [`APPLICATION_LAYER_ARCHITECTURE.md`](./APPLICATION_LAYER_ARCHITECTURE.md) | 5 architectural layers, dependency direction, and scaffold vs. planned status |
| 5 | [`MODULE_AND_FEATURE_ARCHITECTURE.md`](./MODULE_AND_FEATURE_ARCHITECTURE.md) | 11 feature modules, ownership, dependencies, and isolation rules |
| 6 | [`TECHNOLOGY_STACK_EVALUATION.md`](./TECHNOLOGY_STACK_EVALUATION.md) | Stack evaluation and 9-row Technology Decision Matrix |
| 7 | [`PROJECT_STRUCTURE_AND_CODE_ORGANIZATION.md`](./PROJECT_STRUCTURE_AND_CODE_ORGANIZATION.md) | Current repo layout vs. proposed modular structure and naming conventions |
| 8 | [`NATIVE_DEVICE_INTEGRATION_ARCHITECTURE.md`](./NATIVE_DEVICE_INTEGRATION_ARCHITECTURE.md) | Native adapter boundary for `modules/step-sensors` and gated `modules/ppg-camera` |
| 9 | [`APPLICATION_DATA_FLOW_AND_STATE_MANAGEMENT.md`](./APPLICATION_DATA_FLOW_AND_STATE_MANAGEMENT.md) | SQLite source of truth, derived/UI/OS state, and core data flows |
| 10 | [`OFFLINE_FIRST_AND_BACKGROUND_EXECUTION.md`](./OFFLINE_FIRST_AND_BACKGROUND_EXECUTION.md) | 100% offline R1 parity, Android Doze/OEM limits, and 4-step reconciliation |
| 11 | [`BUILD_DEPLOYMENT_AND_ENVIRONMENT_ARCHITECTURE.md`](./BUILD_DEPLOYMENT_AND_ENVIRONMENT_ARCHITECTURE.md) | 6 environment stages, SDK 54 preservation, Dev Builds, and release tracks |
| 12 | [`ARCHITECTURE_SECURITY_AND_PRIVACY_BOUNDARIES.md`](./ARCHITECTURE_SECURITY_AND_PRIVACY_BOUNDARIES.md) | Local-only storage, in-memory PPG frames, export temp cleanup, wipe recovery |
| 13 | [`ARCHITECTURE_DECISION_RECORDS.md`](./ARCHITECTURE_DECISION_RECORDS.md) | 10 architecture decisions (`ADR-ARCH-001`–`010`) linked to `ADR-001`–`004` |
| 14 | [`ARCHITECTURE_VALIDATION_AND_TRACEABILITY.md`](./ARCHITECTURE_VALIDATION_AND_TRACEABILITY.md) | 12-row traceability matrix across `DOC-01`–`DOC-11` and open-issue status |
| 15 | [`ARCHITECTURE_OPEN_ISSUES_AND_DECISIONS.md`](./ARCHITECTURE_OPEN_ISSUES_AND_DECISIONS.md) | 8 architectural open issues (`ARCH-OI-001`–`008`) |

---

## 3. Relationship to Prior Documentation (`DOC-01` – `DOC-11`)

- **`DOC-01` (Product Vision):** Establishes wearable-free, free, ad-free, account-free, privacy-first positioning and R1/R2/R3 boundaries (`PD-001`).
- **`DOC-02` (Market Research):** Informs offline-first positioning, Google Play discoverability, and dual-track launch considerations (`PD-002`).
- **`DOC-03` (Target Audience & Personas):** Drives simplicity, low-end Android compatibility, and non-clinical language across personas `P-01`–`P-07`.
- **`DOC-04`, `DOC-05`, `DOC-06`, `DOC-07` (SRS, Detailed FRs, NFRs, User Stories):** Supply all functional (`FR-*`), non-functional (`NFR-*`), and story/acceptance requirements mapped in `ARCHITECTURE_VALIDATION_AND_TRACEABILITY.md`.
- **`DOC-08` & `DOC-09` (IA & User Workflows):** Define the navigation shell, screen inventory, permission/onboarding flows, empty/loading/offline/error states, and destructive-action recovery.
- **`DOC-10` & `DOC-11` (UI/UX Design System & Accessibility):** Constrain Presentation-layer components, design tokens, `48dp+` touch targets, `200%` text scaling, and TalkBack/VoiceOver semantics.

---

## 4. Current Project Baseline & Constraints

From `package.json`, `app.json`, `tsconfig.json`, `DECISIONS.md`, and `RISK_REGISTER.md`:

- **Scaffold Status:** Existing Expo Router (`~6.0.0`) workspace with TypeScript `strict: true` and `@/* -> src/*` path alias.
- **SDK 54 Preservation (`ADR-004` / `ADR-ARCH-003`):** Expo SDK `54` (`expo@~54.0.0`, `react@19.1.0`, `react-native@0.81.5`, `jest-expo@~54.0.0`) is preserved. An upgrade to SDK `58` to match Play Store Expo Go is explicitly **not** authorized.
- **Native Modules & Dev Builds (`RSK-003`):** Custom native integrations (`modules/step-sensors`, `modules/ppg-camera`) are currently placeholders and cannot run inside standard Expo Go; they require Expo Development Builds.
- **Unresolved Governance:** `PD-001`, `PD-002`, `PD-006`, final package ID (`com.example.wellnesscompanion` placeholder in `app.json`), minimum Android API level, SQLite encryption approach, and PPG accuracy thresholds remain open.

---

## 5. System Context & Boundaries

Wellness Companion operates entirely on the user's smartphone with **zero mandatory backend, zero analytics SDKs, zero ad networks, and zero mandatory user accounts**:

- **Internal Actors & Boundary:** User <-> Expo Router UI <-> Local Application/Domain/Data Layers <-> Local SQLite Database.
- **Device OS Boundaries:** Android `SensorManager` / step counter (`modules/step-sensors`), Camera2 / camera frames (`modules/ppg-camera`, strictly in-memory and validation-gated), OS local notifications (`expo-notifications`), and OS Share/File APIs (explicit user-initiated export only).
- **External Network:** Not required for any R1 capability (`100%` offline R1 parity).

See [`SYSTEM_CONTEXT_AND_ARCHITECTURE.md`](./SYSTEM_CONTEXT_AND_ARCHITECTURE.md) and [`ARCHITECTURE_DIAGRAMS.md`](./ARCHITECTURE_DIAGRAMS.md).

---

## 6. Architectural Principles

1. **Offline-First & Local Source of Truth:** SQLite is the authoritative store for persisted user wellness records and preferences.
2. **Privacy by Architecture:** No telemetry, no network transmission of health logs, in-memory-only PPG frame processing, and no PII/health data in logs.
3. **Strict Layer & Boundary Isolation:** Presentation never directly invokes SQLite or native sensor APIs; native modules sit behind typed JS/TS adapters.
4. **Conditional Feature Isolation:** `MOD-PPG` and `modules/ppg-camera` remain isolated behind `PD-002` validation gating and never block R1 core modules.
5. **Accessibility & Resilience by Default:** Every screen state (empty, loading, offline, permission-denied, error) is modeled explicitly at the application/domain boundary.
6. **Pragmatic Simplicity:** Avoid premature Redux/multi-package complexity in R1 while keeping clean module seams for R2/R3.

---

## 7. Architectural Style & 5-Layer Model

The recommended style is a **Pragmatic Modular Layered Architecture** (`ADR-ARCH-001`):

1. **Presentation Layer (`app/`, `src/components/`, `src/theme/`):** Expo Router screens, accessible UI components, design tokens, and view-local state.
2. **Application Layer (`src/features/*/hooks/`, `src/context/`):** Use-case orchestration, React Context + SQLite-backed hooks (`ADR-ARCH-005`), permission state coordination, and launch/resume reconciliation.
3. **Domain Layer (`src/domain/`):** Pure TypeScript models, goal calculations, streak/trend logic, validation rules, and PPG signal-quality thresholds (zero RN/SQLite imports).
4. **Data Layer (`src/data/`):** SQLite connection lifecycle, migrations, and typed repositories (only layer importing `expo-sqlite`).
5. **Platform Integration Layer (`src/platform/`, `modules/`):** Typed adapters over `expo-notifications`, file export, `modules/step-sensors`, and gated `modules/ppg-camera`.

**Dependency Rule:** Top-down only (`Presentation -> Application -> Domain` and `Application -> Data / Platform`). `Domain` has no infrastructure dependencies.

See [`APPLICATION_LAYER_ARCHITECTURE.md`](./APPLICATION_LAYER_ARCHITECTURE.md).

---

## 8. Feature Module Architecture (11 Modules)

| Module ID | Module Name | Release Scope | Primary Responsibility |
|---|---|---|---|
| `MOD-ONB` | Onboarding & Preferences | R1 | First-launch flow, disclaimers, initial goals, non-blocking permission prompts |
| `MOD-DASH` | Home Dashboard | R1 | Aggregated daily summary via repository-backed summary queries (`ADR-ARCH-002`) |
| `MOD-ACT` | Activity & Steps | R1 | Step sensor adapter, daily step totals, manual fallback/goals |
| `MOD-HYD` | Hydration | R1 | Water intake logging, quick-add presets, daily hydration goal progress |
| `MOD-REM` | Reminders & Routines | R1 | Hydration & sedentary reminder schedules, OS notification reconciliation |
| `MOD-WEL` | Wellness Check-Ins | R1 | Daily mood/wellness check-in entries |
| `MOD-SLP` | Sleep & Energy | R1 | Sleep duration and energy-level logging |
| `MOD-HIS` | History & Insights | R1 | Local daily/weekly history queries and non-diagnostic summaries |
| `MOD-PRV` | Privacy & Data Management | R1 | User-initiated local data export and full local data wipe |
| `MOD-SET` | Settings | R1 | Units, preferences, accessibility/notification settings, about/disclaimers |
| `MOD-PPG` | Camera PPG Pulse Estimation | Conditional R1 (`PD-002`) | Isolated fingertip camera pulse estimation; gated until validation passes |

See [`MODULE_AND_FEATURE_ARCHITECTURE.md`](./MODULE_AND_FEATURE_ARCHITECTURE.md).

---

## 9. Technology Stack Summary

- **Framework & Runtime:** React Native `0.81.5`, Expo SDK `~54.0.0`, Expo Router `~6.0.0`, TypeScript `~5.9.2` (`strict: true`).
- **Local Persistence:** `expo-sqlite` (`~16.0.0`) with versioned migrations and repository pattern.
- **Notifications:** `expo-notifications` (`~0.32.0`) reconciled with SQLite reminder definitions.
- **State Management:** React Context + custom SQLite-backed hooks (`ADR-ARCH-005`), avoiding heavy global state libraries in R1.
- **Testing:** `jest` (`~29.7.0`) and `jest-expo` (`~54.0.0`) for unit/domain/repository tests, plus future native/device verification.
- **Native Extensions:** Custom Expo native modules (`modules/step-sensors`, `modules/ppg-camera`) requiring Expo Development Builds.

See [`TECHNOLOGY_STACK_EVALUATION.md`](./TECHNOLOGY_STACK_EVALUATION.md).

---

## 10. Project Structure & Code Organization

- Preserves existing root files (`app.json`, `package.json`, `tsconfig.json`, `app/`, `modules/`).
- Separates route entrypoints (`app/`) from feature modules (`src/features/`), pure business logic (`src/domain/`), repositories (`src/data/`), and OS adapters (`src/platform/`).
- Enforces consistent TypeScript naming, strict typing, and zero direct SQLite/native calls from UI components.

See [`PROJECT_STRUCTURE_AND_CODE_ORGANIZATION.md`](./PROJECT_STRUCTURE_AND_CODE_ORGANIZATION.md).

---

## 11. Native Device Integration Architecture

- **`modules/step-sensors`:** Wraps Android step counter / `SensorManager` behind a typed adapter with graceful fallback when hardware step sensors or `ACTIVITY_RECOGNITION` permission are unavailable.
- **`modules/ppg-camera`:** Strictly isolated behind `PD-002`. Processes camera/torch frames in native memory only, returns pulse estimate + quality/confidence metadata (or insufficient-signal rejection), and never persists raw video/frames.

See [`NATIVE_DEVICE_INTEGRATION_ARCHITECTURE.md`](./NATIVE_DEVICE_INTEGRATION_ARCHITECTURE.md).

---

## 12. Data Flow & State Management

- **Persisted Domain State:** Stored exclusively in SQLite (hydration logs, steps, check-ins, sleep/energy, reminder rules, preferences).
- **Derived State:** Computed in Domain/Application layers (daily progress percentages, dashboard summaries).
- **Temporary UI State:** Kept local to screens/components (form inputs, loading spinners, modal visibility).
- **OS-Managed State:** Permissions and scheduled OS notification IDs, continuously reconciled against SQLite on launch and app foreground resume.

See [`APPLICATION_DATA_FLOW_AND_STATE_MANAGEMENT.md`](./APPLICATION_DATA_FLOW_AND_STATE_MANAGEMENT.md).

---

## 13. Offline-First & Background Execution

- **100% Offline R1 Parity:** All R1 features operate without network connectivity.
- **Android Background Limits:** Accounts for Android Doze mode, OEM battery optimizations, and exact-alarm/notification scheduling limits without claiming guaranteed background execution across all OEMs.
- **4-Step Launch/Resume Reconciliation:** (1) Check OS permissions, (2) Reconcile active SQLite reminder rules with OS scheduled notifications, (3) Sync/reconcile step sensor delta for current day, (4) Refresh Dashboard/active query state.

See [`OFFLINE_FIRST_AND_BACKGROUND_EXECUTION.md`](./OFFLINE_FIRST_AND_BACKGROUND_EXECUTION.md).

---

## 14. Build, Deployment & Environment Architecture

- **6 Environment Stages:** Local JS/TS Dev (Expo Go / Web where compatible), Local Lint/Typecheck/Jest, Custom Android Development Build (for native modules), Internal QA APK, Closed/Open Testing AAB, Production Google Play AAB.
- **SDK 54 Stability:** Retains SDK `54` until any explicit future upgrade decision is approved.
- **CI vs. Planned:** Distinguishes currently passing checks (`tsc`, `eslint`, `jest`, `expo-doctor` / config checks) from unbuilt native Dev Build and release pipelines.

See [`BUILD_DEPLOYMENT_AND_ENVIRONMENT_ARCHITECTURE.md`](./BUILD_DEPLOYMENT_AND_ENVIRONMENT_ARCHITECTURE.md).

---

## 15. Security & Privacy Boundaries

- **Local Data Protection:** Zero cloud transmission in R1; SQLite encryption approach tracked as an open decision (`ARCH-OI` / `OI`).
- **PPG Memory Boundary:** Raw camera frames never leave native memory or touch disk.
- **Export Cleanup (`FR-PRV-002`):** Temporary export files are written to app cache only on explicit user action and cleaned up after share/save completion.
- **Destructive Wipe Recovery (`FR-PRV-003`):** Non-atomic boundary between SQLite wipe and `expo-notifications.cancelAllScheduledNotificationsAsync()` is handled via explicit wipe-pending/reconciliation recovery so partial failure does not leave phantom reminders active.

See [`ARCHITECTURE_SECURITY_AND_PRIVACY_BOUNDARIES.md`](./ARCHITECTURE_SECURITY_AND_PRIVACY_BOUNDARIES.md).

---

## 16. Architecture Decision Records (`ADR-ARCH-001` – `010`)

`DOC-12` documents 10 architecture-level decisions (`ADR-ARCH-001` through `ADR-ARCH-010`) covering layered architecture, dashboard summary queries, SDK 54 preservation, SQLite repository isolation, React Context + hooks state management, custom native modules, PPG isolation, reminder reconciliation, export/wipe boundaries, and iOS-ready abstractions—referencing root `ADR-001`–`004` without altering them.

See [`ARCHITECTURE_DECISION_RECORDS.md`](./ARCHITECTURE_DECISION_RECORDS.md).

---

## 17. Traceability & Verification Status

`ARCHITECTURE_VALIDATION_AND_TRACEABILITY.md` provides a 12-row traceability matrix linking `DOC-01`–`DOC-11` requirements to `DOC-12` modules, layers, and data flows:
- `MOD-ACT` and `MOD-PRV` are marked **`Partial`** due to unresolved open issues (Android step sensor/background OEM variance, SQLite encryption/export format).
- `A11Y-*` architectural support is marked **`Partial`** pending `DES-OI-002` / `A11Y-OI-001` contrast and physical TalkBack verification.
- `MOD-PPG` is marked **`Gated`** pending `PD-002` validation.

---

## 18. Open Issues & Pending Decisions

`ARCHITECTURE_OPEN_ISSUES_AND_DECISIONS.md` tracks **8 architectural open issues (`ARCH-OI-001`–`008`)** alongside preserved pending decisions `PD-001`, `PD-002`, and `PD-006`.

---

## 19. Assumptions & Limitations

- No runtime execution of native step-sensor or PPG camera code has occurred in this phase.
- Existing `npm audit` findings and physical Android device preview/build setup remain open items outside `DOC-12`.
- Proposed technologies and patterns marked `Recommended` or `Pending Approval` require Product Owner / Engineering Lead sign-off before implementation.

---

## 20. Next Recommended Phase

Upon review of `DOC-12`, the next recommended phase is **Phase 4.2 — `DOC-13`: Database Design & Data Dictionary**, defining concrete SQLite tables, columns, constraints, indexes, migrations, and retention/export/wipe schemas.

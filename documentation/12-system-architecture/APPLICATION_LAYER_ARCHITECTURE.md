# Application Layer Architecture

**Document ID:** DOC-12-SUP-3  
**Parent Document:** [DOC-12 System Architecture & Technology Stack](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Define the 5 architectural layers, dependency direction, error boundaries, and current scaffold vs. planned status.

| Layer | Planned Responsibilities | Current Codebase Status | Allowed Dependencies |
|---|---|---|---|
| **1. Presentation Layer** | Expo Router screens (`app/`), reusable accessible components (`src/components/`), theme tokens (`src/theme/`), form input state, TalkBack/200% scaling UI. | **Scaffold exists:** `app/_layout.tsx`, `(tabs)/`, `src/theme/`, placeholder screens. | Application layer, Theme, Types. *(Never imports SQLite or native modules directly.)* |
| **2. Application Layer** | Use-case orchestration (`src/features/*`, `src/services/`), coordinating validation -> persistence -> OS scheduler -> accessible feedback. | **Planned:** `src/features/README.md`, `src/services/README.md` placeholders only. | Domain, Data interfaces/repos, Platform adapters. |
| **3. Domain Layer** | Pure TypeScript entities (`src/types/`), business & validation rules (`BR-001`–`012`, `VR-001`–`005`), unit conversions, overnight quiet-hour math, reboot delta logic. | **Partial:** `src/types/wellness.ts` exists; rules are planned. | Pure TypeScript only (zero React, zero Expo, zero SQLite). |
| **4. Data Layer** | SQLite initialization, versioned migrations, repositories, atomic transactions, local export serialization, full local wipe (`src/database/`). | **Initial scaffold:** `src/database/index.ts` & `schema.ts` (v1 tables). | `expo-sqlite`, Domain types. |
| **5. Platform Integration Layer** | Hardware step sensor adapter (`modules/step-sensors`), gated PPG adapter (`modules/ppg-camera`), `expo-notifications`, OS permissions & share sheet. | **Placeholders:** `modules/step-sensors/`, `modules/ppg-camera/` READMEs only. | Expo/Native APIs, Domain types. |

- **Dependency Direction:** `Presentation -> Application -> Domain <- Data / Platform`.
- **Error Boundaries:** Data/Platform failures return typed result objects or catchable errors to Application/Presentation so UI renders `StateNoticeCard` without crashing (`NFR-REL-003.01`).
- **Testability:** Keeping Domain pure TypeScript allows fast Jest unit tests without native mocks; Repositories and Platform adapters are mocked at clean interfaces.

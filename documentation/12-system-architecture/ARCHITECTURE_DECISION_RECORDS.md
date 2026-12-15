# Architecture Decision Records (DOC-12)

**Document ID:** DOC-12-SUP-12  
**Parent Document:** [DOC-12 System Architecture & Technology Stack](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Record proposed architectural decisions (`ADR-ARCH-001`–`010`) complementing root `DECISIONS.md` (`ADR-001`–`004`) without overwriting existing ADRs.

| ADR ID | Title | Context & Problem | Options Considered | Recommendation & Consequences | Dependencies / Related | Status |
|---|---|---|---|---|---|---|
| **ADR-ARCH-001** | **Pragmatic Modular Layered Architecture** | Need clear separation of UI, logic, SQLite, and native code without enterprise boilerplate. | Clean Architecture; MVVM; Pragmatic Modular Layered | **Recommend Pragmatic Modular Layered** (`SYSTEM_CONTEXT_AND_ARCHITECTURE.md`). Simple for small team; requires PR discipline. | `ENGINEERING_STANDARDS.md`, `NFR-MNT-001` | **Proposed** |
| **ADR-ARCH-002** | **Dashboard Consumes Repository Summaries** | Avoid circular imports between `MOD-DASH` and feature modules. | Direct cross-feature imports; Read-only repo summary queries | **Recommend Repo Summary Queries** (+ `MOD-HYD` quick-add). Keeps module graph acyclic. | `FR-DASH-001`–`003`, `MOD-DASH` | **Proposed** |
| **ADR-ARCH-003** | **Preserve Expo SDK 54 Baseline** | Play Store Expo Go is SDK 58; project is verified on SDK 54 (`ADR-004`). | Upgrade to SDK 58 now; Preserve SDK 54 & use Dev Builds later | **Preserve SDK 54** (`TECHNOLOGY_STACK_EVALUATION.md`). Avoids premature churn; native modules need Dev Builds anyway. | `ADR-004`, `RSK-003`, `ARCH-OI-001` | **Existing / Preserved** |
| **ADR-ARCH-004** | **Retain Expo Router as Single Navigation** | `expo-router ~6.0.0` is already configured in `app/`. | Keep Expo Router; Switch to raw React Navigation | **Keep Expo Router**. Zero migration cost; resolve `_layout.tsx` route names (`IA-OI-004`). | `DOC-08`, `IA-OI-004` | **Proposed** |
| **ADR-ARCH-005** | **SQLite Single Source of Truth + React Hooks/Context** | Need state management without duplicating SQLite rows in Redux/Zustand. | Redux Toolkit; Zustand; React Context + SQLite hooks | **Recommend React Context + SQLite hooks**. Minimal deps, zero sync drift (`APPLICATION_DATA_FLOW`). | `ADR-002`, `NFR-OFF-001` | **Proposed** |
| **ADR-ARCH-006** | **Expo SQLite with Versioned Migrations** | `expo-sqlite ~16.0.0` is installed in `src/database/`. | `expo-sqlite`; WatermelonDB; MMKV | **Keep `expo-sqlite`** with `PRAGMA user_version` migrations; encryption remains `OI-005`. | `NFR-MNT-002.01`, `OI-005` | **Existing + Proposed** |
| **ADR-ARCH-007** | **OS-Scheduled Local Notifications + SQLite Rule Sync** | Need offline reminders without background JS timers. | `expo-notifications` + launch reconciliation; Native alarm service | **Recommend `expo-notifications` + launch reconciliation**; document Doze limits honestly. | `FR-REM-004`, `RSK-002` | **Proposed** |
| **ADR-ARCH-008** | **Custom Native Step Adapter Boundary (`modules/step-sensors`)** | `TYPE_STEP_COUNTER` & reboot delta handling vary across Android OEMs. | `expo-sensors` only; Custom native adapter behind TS interface | **Recommend TS adapter interface** isolating native Android implementation (`NATIVE_DEVICE_INTEGRATION`). | `FR-ACT-001`–`004`, `RSK-002` | **Proposed** |
| **ADR-ARCH-009** | **Strict Isolation of Conditional PPG Module (`modules/ppg-camera`)** | PPG requires camera/torch frames & reference validation (`PD-002`, `OI-007`). | Couple into Core; Strict isolated gated module | **Recommend strict isolation & feature-flag gate**; zero disk/network frame storage. | `PD-002`, `OI-007`, `RSK-001` | **Proposed** |
| **ADR-ARCH-010** | **Expo Dev Build + CI Quality Gate Strategy** | Native modules cannot run in Expo Go (`RSK-003`). | Expo Go only; CI (`typecheck`/`lint`/`jest`) + Expo Dev Builds | **Recommend CI + Expo Dev Builds** (EAS or local Android Studio) + optional RNTL later. | `RSK-003`, `ARCH-OI-002` | **Proposed** |

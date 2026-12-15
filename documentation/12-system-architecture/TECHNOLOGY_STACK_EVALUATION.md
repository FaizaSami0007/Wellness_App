# Technology Stack Evaluation

**Document ID:** DOC-12-SUP-5  
**Parent Document:** [DOC-12 System Architecture & Technology Stack](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Evaluate existing and proposed technologies, justify preserving Expo SDK 54, and document trade-offs without modifying `package.json`.  
**References:** `package.json`, `DECISIONS.md` (`ADR-001`–`004`), `RISK_REGISTER.md` (`RSK-003`).

---

## 1. Key Evaluations
- **Framework & SDK Preservation (`Expo SDK ~54.0.0`, `React Native 0.81.5`):** Preserved per `ADR-001` and `ADR-004` (typecheck, lint, Jest, and `expo install --check` verified). **Do not upgrade to SDK 58** merely to match Play Store Expo Go; future native modules (`modules/step-sensors`, `modules/ppg-camera`) require **Expo Development Builds** regardless of Expo Go version (`RSK-003`).
- **Language (`TypeScript ~5.9.2`, `strict: true`):** Enforces compile-time domain safety and clean native-adapter interfaces; paired with runtime validation (`VR-001`–`005`) at user/DB boundaries.
- **Navigation (`expo-router ~6.0.0`):** Already configured in `package.json`, `app.json`, and `app/`. Keep as single navigation framework; do not add a second router.
- **Local Database (`expo-sqlite ~16.0.0`):** Already installed and initialized in `src/database/index.ts`. Supports transactions and `PRAGMA user_version` migrations; encryption-at-rest (`OI-005`) remains open for `DOC-13`/`DOC-15`.
- **State Management:** Use **React Context + lightweight custom hooks** backed by SQLite queries (`ADR-ARCH-005`). Avoid Redux Toolkit, Zustand, or TanStack Query in R1 to prevent duplicating SQLite data in memory stores or adding unneeded dependencies.
- **Forms & Validation:** Lightweight controlled React state + pure TypeScript validation functions (`VR-001`–`005`)—no heavy form library required in R1.
- **Notifications (`expo-notifications ~0.32.0`):** Already installed; handles local scheduling/cancellation, while `reminder_rules` in SQLite remains source of truth for reconciliation (`FR-REM-004`).
- **Sensors & Camera:** `expo-sensors` / Expo Go cannot cover Android `TYPE_STEP_COUNTER` background/reboot reliability or real-time PPG camera frame buffers; custom native modules in `modules/` with Expo dev builds are proposed (`DOC-14`).
- **Testing (`jest ~29.7.0`, `jest-expo ~54.0.0`):** Installed and passing; **React Native Testing Library (`@testing-library/react-native`)** is *proposed* (not installed) for component/accessibility assertions (`A11Y-TC-014`).

## 2. Technology Decision Matrix

| Area | Existing Technology | Alternatives Considered | Recommendation | Reason | Status |
|---|---|---|---|---|---|
| **Framework / SDK** | Expo SDK `~54.0.0` + RN `0.81.5` | Bare RN; Upgrade to SDK 58 | **Preserve Expo SDK 54** | Verified baseline (`ADR-004`); dev builds solve native modules (`RSK-003`) | **Existing / Preserved** |
| **Language** | TypeScript `~5.9.2` (`strict: true`) | JavaScript | **Keep TypeScript strict** | Type-safe domain & native interfaces | **Existing** |
| **Navigation** | `expo-router ~6.0.0` | React Navigation standalone | **Keep Expo Router** | Already wired in `app/` | **Existing** |
| **Local Database** | `expo-sqlite ~16.0.0` | WatermelonDB / MMKV | **Keep `expo-sqlite`** | Relational queries, transactions, zero extra deps (`OI-005` open) | **Existing** |
| **State Management** | React hooks + Context | Zustand / Redux / TanStack | **React Context + SQLite hooks** | Simplest; avoids duplicate stores | **Proposed (`ADR-ARCH-005`)** |
| **Notifications** | `expo-notifications ~0.32.0` | Custom native alarm bridge | **Keep `expo-notifications`** | Already installed; sufficient for R1 local alerts | **Existing** |
| **Step & PPG Native** | `modules/` placeholders | Expo Go sensors / WebView | **Custom native modules + Dev Build** | Required for `TYPE_STEP_COUNTER` & in-memory PPG frames | **Proposed (Gated)** |
| **Testing** | `jest ~29.7.0` + `jest-expo` | Vitest / Detox | **Keep Jest + add RNTL later** | Jest works; RNTL enables `A11Y-TC-014` | **Existing + Proposed** |
| **Build Tooling** | Expo CLI | EAS Build / Local Android Studio | **EAS Dev Build or Local Android Studio** | Needed for native modules & AAB/APK | **Pending (`ARCH-OI-002`)** |

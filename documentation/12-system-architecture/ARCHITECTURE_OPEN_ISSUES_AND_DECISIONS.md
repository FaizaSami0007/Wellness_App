# Architecture Open Issues and Decisions

**Document ID:** DOC-12-SUP-14  
**Parent Document:** [DOC-12 System Architecture & Technology Stack](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Track unresolved architectural, tooling, and platform decisions without prematurely resolving them.

| Issue ID | Description & Evidence | Why It Matters | Options & Recommendation *(Unapproved)* | Dependencies & Release Impact | Owner / Status |
|---|---|---|---|---|---|
| **ARCH-OI-001** | **Expo SDK Upgrade Timing:** Play Store Expo Go is SDK 58; project is verified on SDK 54 (`ADR-004`). | Upgrading mid-documentation risks dependency churn; keeping SDK 54 postpones Play Store Expo Go preview. | *Recommend:* Preserve SDK 54 through documentation/MVP setup; evaluate SDK upgrade only with explicit approval. | `ADR-004`, `RSK-003` / Dev workflow | Architect & PO / **Open** |
| **ARCH-OI-002** | **Android Dev Build Strategy (`eas.json` vs. Local Android Studio):** Native modules require dev builds (`RSK-003`), and Android SDK/`adb` is not yet installed locally. | Blocks building/testing `modules/step-sensors` & `modules/ppg-camera`. | *Recommend:* Use EAS Build (cloud dev client) or install Android Studio + SDK locally before Phase 5 implementation. | `RSK-003`, `OI-008` / Pre-native dev | Mobile Architect / **Open** |
| **ARCH-OI-003** (`OI-003`, `OI-008`) | **Minimum Android API Level & Physical Device Matrix:** Not yet locked (`OI-003`, `OI-008`). | Governs `ACTIVITY_RECOGNITION`, `POST_NOTIFICATIONS`, and OEM battery behavior. | *Recommend:* Lock API floor & test matrix in `DOC-17` before native implementation. | `NFR-COMP-001.01` / R1 | Architect & QA / **Open** |
| **ARCH-OI-004** | **Native Step Sensor Implementation (`modules/step-sensors`):** Exact Kotlin `SensorManager` + reboot persistence bridge not yet designed. | Core R1 step tracking accuracy & battery depend on it. | *Recommend:* Design minimal Kotlin Expo Module reading `TYPE_STEP_COUNTER` with capability fallback. | `FR-ACT-001`–`004` / R1 | Mobile Engineer / **Open** |
| **ARCH-OI-005** (`PD-002`, `OI-007`) | **Native Camera PPG Implementation (`modules/ppg-camera`):** Frame-processing library (e.g., VisionCamera vs. custom native) & validation protocol unselected. | High-risk health-safety feature (`RSK-001`). | *Recommend:* Evaluate in `DOC-14`; keep strictly gated off in R1 until validated. | `DOC-14`, `PD-002` / R1-Gated | Health / Mobile Eng / **Pending** |
| **ARCH-OI-006** (`OI-005`, `RSK-004`) | **SQLite Encryption-at-Rest & `allowBackup` Policy:** `expo-sqlite` does not encrypt by default. | Protects local health logs (`NFR-SEC-001.01`). | *Recommend:* Specify encryption & backup policy in `DOC-13` & `DOC-15`. | `DOC-13`, `DOC-15` / Pre-Release | Security / Architect / **Open** |
| **ARCH-OI-007** (`IA-OI-004`) | **`app/_layout.tsx` Route Naming & `insights` -> `History` Alignment:** `name="onboarding"` vs. `onboarding/index`; Tab 4 title `Insights` vs. `History`. | Prevents Expo Router route mismatch warnings and R1 scope confusion. | *Recommend:* Reconcile in implementation phase per `DOC-08`. | `DOC-08`, `IA-OI-001` / R1 | Mobile Architect / **Open** |
| **ARCH-OI-008** | **Testing Library & `npm audit` Triage:** `@testing-library/react-native` not yet installed; Phase 0 `npm audit` showed upstream transitive advisories. | Needed for `A11Y-TC-014` component tests and dependency hygiene (`NFR-SEC-003.02`). | *Recommend:* Triage `npm audit` advisories manually and approve RNTL addition at implementation start. | `NFR-SEC-003.02` / R1 CI | Engineering / **Open** |

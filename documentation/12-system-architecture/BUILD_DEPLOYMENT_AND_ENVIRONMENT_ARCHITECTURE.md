# Build, Deployment, and Environment Architecture

**Document ID:** DOC-12-SUP-10  
**Parent Document:** [DOC-12 System Architecture & Technology Stack](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Define local, CI, Android development build, physical-device QA, and release environments while preserving Expo SDK 54.  
**References:** `.github/workflows/ci.yml`, `package.json`, `app.json`, `.env.example`, `RISK_REGISTER.md` (`RSK-003`, `RSK-006`).

---

## 1. Environment Stages
1. **Local Development:** Node 22 LTS + Expo SDK 54 (`npx expo start`) for JS/TS UI & SQLite logic.
2. **Automated Validation *(Existing CI)*:** `.github/workflows/ci.yml` runs `npm install`, `npm run typecheck`, `npm run lint`, and `npm test -- --runInBand`. *(Note: `npm audit` vulnerabilities reported in Phase 0 require manual triage, not blind `--force`.)*
3. **Android Development Build *(Planned)*:** Custom `expo-dev-client` APK via EAS Build or local Android Studio (`npx expo run:android`)—required for `modules/step-sensors` and `modules/ppg-camera` (`RSK-003`).
4. **Physical-Device Matrix QA *(Planned)*:** Testing on representative budget/mid-range Android devices (`OI-008`).
5. **Release Candidate & Production Android Release *(Planned)*:** Signed AAB via EAS/Play Console after `RELEASE_CHECKLIST.md` passes and `com.example.wellnesscompanion` is replaced (`OI-004`).
6. **Future iOS Release *(Deferred)*:** Requires macOS/Xcode or EAS iOS builds and iOS native module adapters.

## 2. Expo Go vs. Development Build & SDK 54 Preservation
- **Expo Go:** Useful only for early compatible JS/UI previews; **cannot** load custom native modules (`RSK-003`).
- **SDK 54 Preservation:** Play Store Expo Go (SDK 58) is incompatible with SDK 54, and the user postponed phone preview changes. Preserve SDK 54 now; any future SDK upgrade requires a separate proposal and compatibility re-verification (`ARCH-OI-001`).

## 3. Environment & Secret Management
- `.env.example` remains free of secrets; no backend credentials exist in R1. `EXPO_PUBLIC_*` variables must never hold sensitive keys (`SECURITY.md`).

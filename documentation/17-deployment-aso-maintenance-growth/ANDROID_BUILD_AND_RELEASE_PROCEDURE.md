# Android Build and Release Procedure

**Document ID:** DOC-17-SUP-02 (`DOC17-03`)  
**Parent Document:** [DOC-17 Deployment, ASO, Maintenance & Growth](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Baseline:** Expo SDK `54` (`expo ~54.0.0`, `react-native 0.81.5`) — preserved untouched.

---

## 1. Pre-Build Governance Dependencies
- Final commercial name and reverse-domain `android.package` (`PD-006`; current `app.json` has `com.example.wellnesscompanion` placeholder).
- Minimum Android API (`OI-003`) and Google Play **Target API 36 (Android 16)** requirement (`SRC-GP-002`).
- `ppg_feature_enabled = 0` unless `PD-002` validation passes.

## 2. Step-by-Step Release Workflow *(Proposed)*
1. **Freeze & Verify:** Merge release PR; confirm CI green (`typecheck`, `lint`, `jest`), `DB-TC-01`–`05`, `A11Y-TC-001`–`015`, `SEC-TC-01`–`09`, and `DOC16-11` device matrix.
2. **Version Bump:** Update `version` (SemVer `MAJOR.MINOR.PATCH`) and increment monotonic `android.versionCode` in `app.json`, plus `CHANGELOG.md`.
3. **Build Signed AAB:** Generate Android App Bundle (`.aab`) via EAS Build or local Gradle release build signed with the developer **Upload Key** (Play App Signing manages the final App Signing Key, `SRC-GP-002`).
4. **Artifact Verification:** Verify AAB manifest permissions (`ACTIVITY_RECOGNITION`, `POST_NOTIFICATIONS`, no unintended `CAMERA` if PPG disabled), `dataExtractionRules` (`OI-005`), and test install on physical Android via `bundletool`.
5. **Play Console Upload:** Upload `.aab` to Internal -> Closed Testing (`12+` testers / `14` days for personal accounts) -> Production staged rollout (`10% -> 50% -> 100%`).
6. **Rollback Limitation:** Google Play **never** allows downgrading `versionCode`; rollback requires halting staged rollout and shipping a patched `.aab` with a higher `versionCode`.

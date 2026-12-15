# Release Strategy and Environments

**Document ID:** DOC-16-SUP-13 (`DOC16-14`)  
**Parent Document:** [DOC-16 Engineering Quality, Testing & Release Strategy](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Scope:** Release stages, artifact types, SDK 54 preservation, versioning, and `PD-006` identifier governance.

---

## 1. Environment & Artifact Progression

| Stage | Artifact / Runtime | Purpose |
|---|---|---|
| **1. Local Dev** | Expo Go (JS UI only) / Metro | Fast UI & Jest iteration on Expo SDK `54` |
| **2. Custom Dev Build** | Dev Client APK (`RSK-003`) | Testing `modules/step-sensors`, `modules/ppg-camera`, and native `expo-sqlite` |
| **3. Internal QA** | Release-like APK / Play Internal Track | Full functional, offline, and device matrix QA |
| **4. Closed Testing** | Signed AAB (Google Play Closed Track) | Beta / usability (`UT-01`–`13`) & staged feedback |
| **5. Production** | Signed AAB (Google Play Production Track) | Staged rollout (`10% -> 50% -> 100%`) after Go/No-Go sign-off |

- **Governance:** Final commercial name and reverse-domain package ID (`com.example.wellnesscompanion` placeholder in `app.json`) remain pending **`PD-006`**. Semantic versioning (`MAJOR.MINOR.PATCH`) + monotonic Android `versionCode` + `CHANGELOG.md` release notes.

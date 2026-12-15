# Deployment Architecture and Environments

**Document ID:** DOC-17-SUP-01 (`DOC17-02`)  
**Parent Document:** [DOC-17 Deployment, ASO, Maintenance & Growth](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Scope:** Environment separation, build profiles, signing architecture, and existing vs. proposed deployment pipeline.

---

## 1. Existing Repo State vs. Proposed Pipeline

- **Verified Existing Config:** `package.json` (`expo ~54.0.0`, `expo-router ~6.0.0`), `app.json` (`com.example.wellnesscompanion` placeholder), `.github/workflows/ci.yml` (`typecheck`, `lint`, `jest`), and `.gitignore` (excludes `.env*`, `*.keystore`, `*.jks`).
- **Not Yet Configured:** EAS (`eas.json`), production signing credentials, native Dev Builds, and Play Console release pipelines are **proposed**, not yet configured.

## 2. Deployment Lifecycle & Environments

```mermaid
flowchart LR
    DEV["1. Local Dev (Expo Go / Jest)"] --> DEVB["2. Custom Android Dev Build (Native Modules)"]
    DEVB --> INT["3. Internal QA (APK / Play Internal Track)"]
    INT --> CLS["4. Closed Testing (Signed AAB, 12+ Testers / 14 Days)"]
    CLS --> PROD["5. Production Staged Rollout (Signed AAB: 10% -> 50% -> 100%)"]
```

- **Environment Variables & Secrets:** R1 requires zero backend API keys. Future build-time config uses `.env` (gitignored) and `.env.example` template; release upload `.keystore` stays strictly outside Git (`DOC-15`).
- **iOS Readiness:** Deferred to post-R1 (`PD-001`); requires Apple Developer Program enrollment, `bundleIdentifier` (`PD-006`), `PrivacyInfo.xcprivacy`, and TestFlight before App Store submission.

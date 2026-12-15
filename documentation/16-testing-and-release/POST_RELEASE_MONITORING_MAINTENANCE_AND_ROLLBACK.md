# Post-Release Monitoring, Maintenance, and Rollback

**Document ID:** DOC-16-SUP-15 (`DOC16-16`)  
**Parent Document:** [DOC-16 Engineering Quality, Testing & Release Strategy](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Scope:** Privacy-preserving post-release monitoring, incident triage, and Play Store rollback.

---

## 1. Privacy-Preserving Monitoring & Maintenance

Because third-party crash/analytics SDKs are **not** approved (`DOC15-11`), post-release monitoring relies on:
- **Google Play Console Android Vitals** (OS-level anonymized crash/ANR rates, zero app health data).
- **Play Store Reviews & Private Support Email** (`SECURITY.md` / `SEC-OI-004`).
- **OS & Dependency Maintenance:** Periodic `npm audit` triage and Android API target-SDK updates.

## 2. Emergency Response & Rollback Playbook

- **Staged Rollout Halt:** Pause Google Play rollout (`10% -> halt`) immediately on `SEV-1`/`Critical` crash, migration failure, or privacy regression.
- **Critical Crash / Migration / Data Corruption:** Ship hotfix AAB with higher `versionCode` and defensive migration repair (Play Store does not allow downgrading `versionCode`, and SQLite migrations are forward-only).
- **PPG Defect:** Ship emergency patch forcing `ppg_feature_enabled = 0` (isolated `MOD-PPG` keeps core R1 unaffected).
- **Notification / Battery Regression:** Reconcile `reminder_rules` / step listener lifecycle in patch release.

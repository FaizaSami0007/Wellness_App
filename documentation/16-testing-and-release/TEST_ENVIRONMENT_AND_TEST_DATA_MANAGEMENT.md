# Test Environment and Test Data Management

**Document ID:** DOC-16-SUP-03 (`DOC16-04`)  
**Parent Document:** [DOC-16 Engineering Quality, Testing & Release Strategy](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Scope:** Test environments, isolated SQLite fixtures, deterministic clocks, and synthetic-only test data rules.

---

## 1. Environments

- **Local Dev:** Jest (`jest-expo ~54.0.0`), `tsc`, `eslint`, plus Expo Go for JS-only UI previews (subject to SDK compatibility).
- **Automated CI:** GitHub Actions `ubuntu-latest` (Node 22) running `typecheck`, `lint`, `test --runInBand`.
- **Android Emulator:** Useful for layout, `200%` text scaling, and basic SQLite/navigation flows; **cannot** validate real `TYPE_STEP_COUNTER` hardware, `Camera2` torch PPG, or OEM battery throttling.
- **Custom Development Build (`RSK-003`):** Required on physical Android devices to test `modules/step-sensors`, `modules/ppg-camera`, and native `expo-sqlite` runtime.
- **QA / Release Candidate (Internal / Closed Track AAB):** Production-signed (upload key) build for pre-release sign-off.

## 2. Test Data & Isolation Rules

- **Zero Real Personal Data:** Never commit real user health logs, real names, encryption keys, or production keystores to test fixtures.
- **SQLite Isolation:** Every integration test initializes a fresh in-memory or temporary SQLite DB, runs migrations from `v0` (fresh) or seeded `v1` fixtures, and tears down cleanly.
- **Deterministic Clocks & Timezones:** Inject clock/date providers into Domain/Reminder services to test midnight rollover (`23:59 -> 00:01`), DST transitions, and timezone travel (`PKT -> GMT`) deterministically.
- **Sensor Test Doubles:** Mock `StepSensorAdapter` and `NotificationAdapter` in Jest; explicitly label all simulated sensor/PPG outputs as **Simulated (Not Real Device Evidence)**.

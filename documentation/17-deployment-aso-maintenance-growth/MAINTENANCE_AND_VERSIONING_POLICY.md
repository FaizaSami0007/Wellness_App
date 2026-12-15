# Maintenance and Versioning Policy

**Document ID:** DOC-17-SUP-11 (`DOC17-12`)  
**Parent Document:** [DOC-17 Deployment, ASO, Maintenance & Growth](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Baseline:** Expo SDK `54` preserved (`ADR-004` / `ADR-ARCH-003`).

---

## 1. Versioning & Release Cadence

- **App Version (`SemVer`):** `MAJOR.MINOR.PATCH` (e.g., `1.0.0` R1 launch; `1.0.x` bug/security patches; `1.x.0` R2/feature releases; `2.0.0` major milestones).
- **Android `versionCode`:** Strictly monotonically increasing integer (`1, 2, 3, ...`) per Google Play requirement.
- **Database Compatibility:** Forward-only SQLite migrations (`PRAGMA user_version` + `schema_migrations`, `DOC-13`); every release must preserve prior user SQLite data.
- **Expo SDK Upgrade Policy:** Expo SDK `54` remains locked through R1 MVP; future SDK upgrades require a dedicated dependency-compatibility branch, `expo-doctor` verification, and full `DOC-16` regression testing before approval.
- **Changelog:** Every release updates `CHANGELOG.md` and Play Store "What's New" notes honestly.

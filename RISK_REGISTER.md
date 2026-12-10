# Risk Register

**Project:** Wellness Companion  
**Last updated:** 2026-12-10

| ID | Risk | Category | Likelihood | Impact | Mitigation / Action | Owner | Status |
|---|---|---|---|---|---|---|---|
| RSK-001 | Camera PPG accuracy varies across skin tones, lighting, motion, and device camera/torch hardware | Health & Safety / Technical | High | High | Require written validation protocol, reference device comparison, signal-quality rejection rules, and physical-device testing before release. | Engineering / QA | Open |
| RSK-002 | Android background step tracking inconsistency across OEMs (battery optimization, Doze mode, missing hardware step counter) | Technical / UX | High | Medium | Implement capability detection, fallback behavior, OEM battery-optimization guidance, and physical-device matrix testing. | Engineering | Open |
| RSK-003 | Expo Go does not support custom native modules (`ppg-camera`, `step-sensors`) or low-level frame processing | Tooling / Architecture | High | Medium | Use Expo Development Builds (`expo-dev-client`) for native sensor/camera phases; document in `README.md` and `DECISIONS.md`. | Engineering | Open |
| RSK-004 | Unencrypted local SQLite database exposes sensitive wellness records if device backups or rooted access occur | Security / Privacy | Medium | High | Define encryption-at-rest, OS keychain key lifecycle, and Android `allowBackup` policy before storing production health records. | Engineering / Security | Open |
| RSK-005 | No Git repository initialized in workspace; no local commit history or branch protection | Process / DevOps | High | Medium | Initialize Git repository with user authorization before Phase 1 documentation/implementation work. | Project Lead | Open |
| RSK-006 | Placeholder app identifiers (`com.example.wellnesscompanion`) in `app.json` | Release / Store | Medium | Low | Finalize product name and reverse-domain bundle/package identifiers before development build distribution. | Product | Open |
| RSK-007 | ESLint v9.39.5 deprecation warning during `npm install` (upstream `eslint-config-expo@~10.0.0` peer dependency) | Tooling / Maintenance | Low | Low | Monitor `eslint-config-expo` for ESLint v10 support; do not upgrade `eslint` prematurely if incompatible. | Engineering | Monitoring |

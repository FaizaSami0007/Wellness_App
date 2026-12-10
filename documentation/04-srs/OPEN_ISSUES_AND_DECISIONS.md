# Open Issues & Product Owner Decisions

**Document ID:** DOC-04-SUP-5  
**Parent Document:** [DOC-04 Software Requirements Specification](./README.md)  
**Last updated:** 2026-12-11

> **Control Rule:** None of the items below are resolved or approved in `DOC-04`. Resolution requires explicit Product Owner or technical-phase sign-off.

| Issue ID | Description | Why It Matters | Requirements Affected | Recommended Next Action | Decision Owner | Status |
|---|---|---|---|---|---|---|
| **OI-001** (`PD-001`) | Product Owner sign-off on `DOC-01` positioning, 3-release scope, and proposed KPI targets (`OBJ-01`–`OBJ-08`). | Locks MVP boundaries and success criteria. | All R1–R3 scope | Review `DOC-01` and approve or amend `PD-001`. | Product Owner | **Pending** |
| **OI-002** (`PD-002`) | Approval of Camera PPG R1 validation gate and dual-track English launch (Pakistan + International). | Prevents shipping unvalidated PPG and aligns launch QA/ASO. | `FR-PPG-001`–`005`, `FR-HIS-003` | Approve `PD-002` in `DECISIONS.md`. | Product Owner | **Pending** |
| **OI-003** | Final minimum supported Android API level. | Determines `expo-sqlite`, `expo-notifications`, and `ACTIVITY_RECOGNITION` behavior. | `NFR-COMP-001`, `FR-ACT-001` | Define in `DOC-12` (System Architecture). | Mobile Architect | **Open** |
| **OI-004** (`PD-006`, `RSK-006`) | Final commercial product name and reverse-domain Android `package` / iOS `bundleIdentifier`. | Required before Play Store setup and native dev builds. | `app.json`, `FR-SET-003` | Conduct naming/trademark check and approve. | Product Owner | **Pending** |
| **OI-005** (`RSK-004`) | SQLite encryption-at-rest strategy, OS keychain key lifecycle, and Android `allowBackup` policy. | Prevents local health data exposure in backups/rooted devices. | `NFR-SEC-001`, `FR-PRV-001` | Specify in `DOC-15` (Security & Privacy). | Security / Architect | **Open** |
| **OI-006** | Exact Release 1 local data export format (`JSON`, `CSV`, or both) and schema. | Needed to implement `FR-PRV-002` consistently. | `FR-PRV-002` | Confirm in `DOC-05` / `DOC-13`. | Product & Engineering | **Open** |
| **OI-007** (`RSK-001`) | PPG validation protocol, reference pulse oximeter, error thresholds, and minimum signal-quality score. | Mandatory gate before `FR-PPG-*` can be enabled. | `FR-PPG-003`, `FR-PPG-005` | Author in `DOC-14` (Health Algorithms). | Health / QA Lead | **Open** |
| **OI-008** | Physical Android test-device matrix (budget/mid-range OEMs such as Xiaomi, Infinix, Tecno, Samsung). | Validates step sensor, notification delivery, and battery targets. | `NFR-COMP-001`, `NFR-BAT-001` | Define in `DOC-17` (Testing & QA). | QA Lead | **Open** |
| **OI-009** (`PD-006`) | Priority languages for Release 3 localization (e.g., Urdu + international languages). | Informs future i18n and RTL layout planning. | `DOC-01` R3 | Validate via `DOC-03` local user research. | Product Owner | **Pending** |
| **OI-010** | Exact Release 1 inclusion of optional symptoms/tags inside daily check-ins vs. energy + sleep + notes only. | Keeps check-in < 30s (`NFR-USE-001`). | `FR-WEL-001` | Confirm in `DOC-05` (Functional Requirements). | Product Owner | **Open** |

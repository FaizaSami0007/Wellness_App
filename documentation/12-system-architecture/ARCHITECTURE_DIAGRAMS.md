# Architecture Diagrams

**Document ID:** DOC-12-SUP-2  
**Parent Document:** [DOC-12 System Architecture & Technology Stack](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Visual Mermaid diagrams matching the written architecture across context, layers, runtime flows, sensors, gated PPG, offline-first, and build pipeline.

---

### Diagram 1 — System Context
```mermaid
flowchart TB
    User["End User (Android-First)"] --> App["Wellness Companion Mobile App"]
    App --> DB[("Local SQLite DB")]
    App --> OSNotif["Android Local Notifications"]
    App --> Sensors["Hardware Step Sensor (Optional)"]
    App -. "Conditional R1-Gated" .-> Cam["Rear Camera & Torch"]
    App -. "R3 Deferred (Opt-in)" .-> HC["Health Connect / Apple Health"]
    App -. "R3 Deferred (Opt-in)" .-> Cloud["Optional E2E Sync"]
```

### Diagram 2 — High-Level Application Architecture
```mermaid
flowchart TB
    Pres["Presentation Layer (app/ Screens + src/components/ + Theme)"] --> AppL["Application Layer (Use-Case Services & Hooks)"]
    AppL --> Dom["Domain Layer (Entities, Business & Validation Rules)"]
    AppL --> Data["Data Layer (Repositories + SQLite Migrations)"]
    AppL --> Plat["Platform Integration Layer (Sensors, Notifications, Permissions)"]
    Plat -. "Isolated Gated Adapter" .-> PPGMod["modules/ppg-camera (Conditional)"]
    Plat --> StepMod["modules/step-sensors"]
    Data --> SQLite[("expo-sqlite")]
    Plat --> AndroidOS["Android OS Services"]
```

### Diagram 3 — Runtime Data Flow (Hydration Example)
```mermaid
flowchart LR
    UI["1. UI Input (SCR-HYD-001/002)"] --> AppLogic["2. Application Service"]
    AppLogic --> DomVal["3. Domain Validation (VR-001/BR-011)"]
    DomVal --> Repo["4. Hydration Repository"]
    Repo --> DB[("5. SQLite Commit")]
    DB --> State["6. Updated Hook / Context State"]
    State --> Feedback["7. UI Progress + Polite TalkBack Feedback"]
```

### Diagram 4 — Step Tracking Flow
```mermaid
flowchart TD
    ActScr["SCR-ACT-001 / Home"] --> Cap{"Hardware Sensor Present?"}
    Cap -- No --> Fallback["Show Sensor Unavailable (No Fake 0)"]
    Cap -- Yes --> Perm{"Activity Permission?"}
    Perm -- Denied --> PermUI["Show Settings Recovery CTA"]
    Perm -- Granted --> Adapter["Step Sensor Adapter"]
    Adapter --> Norm["Normalize Delta & Reboot Check (BR-006)"]
    Norm --> Repo["Activity Repository"]
    Repo --> DB[("SQLite daily_activity")]
    DB --> Dash["SCR-HOME-001 & SCR-ACT-001"]
```

### Diagram 5 — Conditional PPG Architecture *(Isolated & R1-Gated)*
```mermaid
flowchart TD
    Entry["SCR-PPG-001"] --> Gate{"Flag = true & OI-007 Validated?"}
    Gate -- No --> Notice["Show Validation-Pending Notice"]
    Gate -- Yes --> CamPerm{"Camera + Torch Ready?"}
    CamPerm -- No --> Err["SCR-PPG-004 Safe Exit"]
    CamPerm -- Yes --> Adapter["Camera/Torch Adapter (In-Memory Only)"]
    Adapter --> Quality{"Signal Quality Good?"}
    Quality -- No --> Reject["SCR-PPG-004 Reject Scan (0 BPM Saved)"]
    Quality -- Yes --> Est["BPM Estimate + Wellness Disclaimer"]
    Est --> Result["SCR-PPG-003 Save/Discard"]
```

### Diagram 6 — Offline-First Architecture
```mermaid
flowchart LR
    Airplane["Device Offline (Airplane Mode)"] --> Screens["All R1 Screens"]
    Screens --> Repos["Local Repositories"]
    Repos --> SQLite[("On-Device SQLite")]
    Screens --> LocalNotif["OS Local Notification Scheduler"]
    Screens --> OSShare["OS Share Sheet (Local Export)"]
```

### Diagram 7 — Planned Build & Deployment Flow *(Not Yet Automated End-to-End)*
```mermaid
flowchart LR
    Code["Source Control"] --> Install["npm install"]
    Install --> Checks["CI: typecheck + lint + jest (Existing)"]
    Checks --> DevBuild["Expo Dev Build (Planned for Native Modules)"]
    DevBuild --> DeviceQA["Physical Android Matrix QA (Planned)"]
    DeviceQA --> RelBuild["Production AAB/APK Build (Planned)"]
    RelBuild --> Internal["Internal Verification & Release Checklist"]
    Internal --> Prod["Google Play Production Release (Planned)"]
```

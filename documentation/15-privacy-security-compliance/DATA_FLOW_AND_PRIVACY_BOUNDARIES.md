# Data Flow and Privacy Boundaries

**Document ID:** DOC-15-SUP-03 (`DOC15-04`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** End-to-end data flows, trust boundaries, temporary memory boundaries, and export/deletion boundaries.

---

## 1. Local-Only Boundary Statement

Under the Release 1 architecture, **zero user wellness data, preferences, or sensor readings leave the device automatically**. Data leaves the app **only** when the user explicitly triggers **Data Export (`FR-PRV-002`)** and selects an external destination in the Android OS Share Sheet—at which point the exported copy is outside application control.

---

## 2. Privacy Boundary Diagrams

### A. Overall Application & Local Storage Boundary
```mermaid
flowchart LR
    subgraph Device["Android Device Sandbox"]
        UI["Presentation (app/, src/components/)"]
        APP["Application & Domain (hooks, VR-*)"]
        REPO["Repositories (src/database/)"]
        DB[("wellness-companion.db (SQLite)")]
        RAM["Native RAM (Step ticks, PPG frames)"]
        OSN["Android OS Notification Queue"]
        CACHE["App Cache (Temp Export File)"]
    end
    EXT["External Share Destination (User-Initiated Only)"]

    UI <--> APP <--> REPO <--> DB
    RAM --> APP
    APP <--> OSN
    REPO --> CACHE -. "OS Share Sheet" .-> EXT
```

### B. Sensor, PPG Temporary-Memory, Export & Deletion Boundaries
```mermaid
flowchart TD
    CAM["Camera2 YUV_420_888 + Torch (RAM)"] --> ROI["Native ROI Mean & DSP (RAM)"]
    ROI -->|"Poor signal: discard"| ZERO["0 DB Writes, Torch Released"]
    ROI -->|"Good + User Saves"| PR[("pulse_readings (SQLite)")]

    WIPE["User Confirms Full Wipe (FR-PRV-003)"] --> FLAG["Set pending_notification_wipe='1'"]
    FLAG --> TX["SQLite Tx: Delete & Reset All Tables"]
    TX --> OS["Notifications.cancelAllScheduledNotificationsAsync()"]
    OS -->|"Success"| CLR["Set pending_notification_wipe='0'"]
    OS -->|"Fail"| RETRY["Retry OS Cancel on Next Launch"]
```

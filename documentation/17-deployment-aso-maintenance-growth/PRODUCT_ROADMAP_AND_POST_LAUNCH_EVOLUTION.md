# Product Roadmap and Post-Launch Evolution

**Document ID:** DOC-17-SUP-14 (`DOC17-15`)  
**Parent Document:** [DOC-17 Deployment, ASO, Maintenance & Growth](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Governance:** Preserves R1 / R1-Gated / R2 / R3 boundaries (`PD-001`, `PD-002`).

---

## 1. Release Roadmap

| Release | Capability / Feature | Value & Problem | Dependencies & Complexity | Privacy & A11y Impact | Decision Status |
|---|---|---|---|---|---|
| **R1 (MVP)** | Steps, Hydration, Reminders, Check-ins, Sleep/Energy, History, Export/Wipe | Core wearable-free, offline-first wellness (`DOC-01`) | Expo SDK 54, SQLite, `modules/step-sensors` (Medium) | Local-only, TalkBack, `200%` text | **Pending Approval (`PD-001`)** |
| **R1-Gated** | Camera-based fingertip PPG pulse estimation | Wearable-free pulse estimate (`DOC-14`) | `modules/ppg-camera`, reference study (`OI-007`) (High) | RAM-only frames, strict SaMD boundary | **Gated (`PD-002`)** |
| **R2** | Trends & correlations, breathing exercises, medication/vitamin reminders, eye-strain routines, PDF reports, dark mode, biometric lock, encrypted backup | Deeper routine support & doctor-ready summaries (`DOC-01`) | SQLite migrations, `expo-print`, `DES-OI-004` (Medium) | Local PDF share hygiene, A11y contrast | **Deferred** |
| **R3** | Health Connect, Apple Health, optional encrypted cloud sync, multi-language localization (Urdu + international) | Ecosystem interoperability & multi-device sync | OAuth/E2EE backend, Play Account Deletion, iOS build (High) | Major threat-model shift (`DOC15-10`), RTL A11y | **Deferred (`PD-006`)** |

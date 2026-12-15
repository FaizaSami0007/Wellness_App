# Defect Management and Test Evidence

**Document ID:** DOC-16-SUP-12 (`DOC16-13`)  
**Parent Document:** [DOC-16 Engineering Quality, Testing & Release Strategy](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Scope:** Defect lifecycle, severity vs. priority, and privacy-safe bug reporting.

---

## 1. Lifecycle & Severity/Priority Definitions

- **Lifecycle:** `New -> Triaged -> Assigned -> Investigating -> Fixed -> Regression Tested -> Verified -> Closed` (or `Reopened`).
- **Severity (Impact):** `Critical` (data loss, crash on launch, privacy/frame leak, broken wipe), `High` (core R1 feature unusable, wrong step/hydration math, TalkBack blocker), `Medium` (non-blocking UI/edge defect), `Low` (minor copy/visual polish).
- **Priority (Urgency):** `P0` (fix immediately, blocks release), `P1` (fix before RC), `P2` (schedule in next sprint), `P3` (backlog).

## 2. Privacy-Safe Defect Report Template

- **Header:** Defect ID, Title, Severity, Priority, Build ID, Android Model & API Level, Related Requirement (`FR-*`/`NFR-*`).
- **Body:** Preconditions, Reproduction Steps, Expected vs. Actual Result, Regression Test ID, and **Redacted** Evidence (screenshots/logs with **zero** personal health notes, BPMs, or real user data).

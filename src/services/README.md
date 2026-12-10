# Application Services

Screens should call feature-level hooks or services rather than directly accessing platform APIs or SQLite.

Planned service boundaries:
- `stepTracking/`: platform adapter, permission checks, source reconciliation, daily aggregation.
- `ppg/`: camera session, signal pipeline, quality gate, BPM estimator, validation metadata.
- `hydration/`: configurable target estimator, water log repository, reminder integration.
- `reminders/`: scheduling, permissions, action handling, timezone and daylight-saving behavior.
- `reports/`: local aggregation and PDF generation.
- `privacy/`: consent, export, deletion, retention and secure-key lifecycle.

Do not implement medical claims or clinical interpretation in these services.

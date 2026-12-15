# Entity Relationship Model

**Document ID:** DOC-13-SUP-02  
**Parent Document:** [DOC-13 Database Design & Data Dictionary](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** Logical entities, relationships, keys, cardinality, and referential integrity for Wellness Companion.

---

## 1. Entity Inventory

| Entity / Table | Release | Role | Ownership & Lifecycle |
|---|---|---|---|
| `user_preferences` | R1 | Single-row local profile, units, goals, quiet hours, onboarding & feature flags | Created at DB init (`id = 'default'`); reset on full wipe |
| `daily_goal_snapshots` | R1 | Preserves effective daily step & hydration goals per `local_date` | Upserted on daily activity/hydration/goal change; wiped on full wipe |
| `water_logs` | R1 | Individual hydration intake entries (`amount_ml`, `local_date`) | User-created/edited/deleted; wiped on full wipe |
| `daily_activity` | R1 | Consolidated daily step & activity summary per `local_date` | Upserted by step-sensor sync or fallback; wiped on full wipe |
| `wellness_checkins` | R1 | Daily energy, sleep duration, optional notes/symptoms (`checkin_date`) | User-created/edited/deleted; multiple per day allowed; wiped on full wipe |
| `reminder_rules` | R1 | Hydration and sedentary reminder definitions | User-configured; wiped on full wipe |
| `scheduled_notifications` | R1 | Reconciliation mapping between `reminder_rules` and OS notification IDs | Managed by `NotificationAdapter`; `ON DELETE CASCADE` from `reminder_rules` |
| `app_runtime_state` | R1 | Non-health runtime flags (`pending_notification_wipe`, last hardware step counter) | System-managed; preserved briefly if needed to finish OS notification wipe |
| `schema_migrations` | R1 | Applied schema migration version audit log | System-managed during migrations |
| `pulse_readings` | **Conditional R1-Gated (`PD-002`)** | Isolated camera PPG pulse estimates & signal-quality metadata | Created only when `PD-002` gate passes & user saves; zero FKs from R1 tables |

---

## 2. Mermaid Entity Relationship Diagram

```mermaid
erDiagram
    user_preferences {
        TEXT id PK
        INTEGER onboarding_completed
        TEXT hydration_unit
        TEXT distance_unit
        INTEGER daily_step_goal
        INTEGER daily_hydration_goal_ml
        INTEGER quiet_hours_enabled
        INTEGER ppg_feature_enabled
    }

    daily_goal_snapshots {
        TEXT local_date PK
        INTEGER step_goal
        INTEGER hydration_goal_ml
        TEXT updated_at
    }

    water_logs {
        TEXT id PK
        INTEGER amount_ml
        TEXT logged_at
        TEXT local_date
        TEXT source
    }

    daily_activity {
        TEXT id PK
        TEXT local_date UK
        INTEGER steps
        REAL distance_m
        INTEGER active_minutes
        TEXT source
        TEXT data_quality
    }

    wellness_checkins {
        TEXT id PK
        TEXT checkin_date
        INTEGER energy_level
        INTEGER sleep_minutes
        TEXT notes
        TEXT created_at
    }

    reminder_rules {
        TEXT id PK
        TEXT kind
        INTEGER enabled
        INTEGER interval_minutes
        TEXT window_start
        TEXT window_end
    }

    scheduled_notifications {
        TEXT id PK
        TEXT reminder_rule_id FK
        TEXT os_notification_id UK
        TEXT scheduled_for
        TEXT status
    }

    app_runtime_state {
        TEXT key PK
        TEXT value
        TEXT updated_at
    }

    schema_migrations {
        INTEGER version PK
        TEXT name
        TEXT applied_at
    }

    pulse_readings {
        TEXT id PK
        REAL bpm
        TEXT measured_at
        TEXT local_date
        TEXT context_tag
        TEXT signal_quality
        TEXT validation_status
        TEXT algorithm_version
    }

    reminder_rules ||--o{ scheduled_notifications : "tracks OS queue (ON DELETE CASCADE)"
    daily_goal_snapshots ||..o{ water_logs : "logical date grouping (local_date)"
    daily_goal_snapshots ||..o| daily_activity : "logical date grouping (local_date)"
    daily_goal_snapshots ||..o{ wellness_checkins : "logical date grouping (checkin_date)"
```

---

## 3. Relationship & Referential Integrity Rules

1. **Direct Foreign Key (`reminder_rules` -> `scheduled_notifications`):**
   - Cardinality: `1` `reminder_rules` row to `0..N` `scheduled_notifications` rows.
   - Referential action: `ON DELETE CASCADE` (`REFERENCES reminder_rules(id) ON DELETE CASCADE`). Deleting a reminder rule automatically removes its stale OS tracking rows in SQLite, while `NotificationAdapter` cancels the OS notification IDs.
2. **Logical Date Grouping (`local_date` / `checkin_date` without hard FK):**
   - `water_logs.local_date`, `daily_activity.local_date`, and `wellness_checkins.checkin_date` share the `YYYY-MM-DD` local calendar date key with `daily_goal_snapshots.local_date`.
   - **Why logical rather than hard FK:** Users must be able to log water, steps, or check-ins without failing if a snapshot row has not yet been written, and deleting a day's water logs must not accidentally delete `daily_activity` or `daily_goal_snapshots`.
3. **Single-Row Local Profile (`user_preferences`):**
   - Enforced via `CHECK (id = 'default')`. There is no multi-user `users` table in R1 because accounts are not mandatory (`PD-001`).
4. **Conditional PPG Isolation (`pulse_readings`):**
   - `pulse_readings` has **zero foreign keys** to or from any R1 core table. If `PD-002` remains `false`, `pulse_readings` stays empty (or uncreated until enabled) with zero impact on R1.

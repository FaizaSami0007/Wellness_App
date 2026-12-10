# Feature Behavior Specifications (State Matrix)

**Document ID:** DOC-05-SUP-5  
**Parent Document:** [DOC-05 Detailed Functional Requirements Specification](./README.md)  
**Last updated:** 2026-12-11

| Feature | Normal Behavior | Empty State | Loading State | Error State | Permission State | Offline Behavior | Persistence | User Feedback | Navigation & Recovery |
|---|---|---|---|---|---|---|---|---|---|
| **Onboarding** | 3–4 slides, disclaimer, units/goals, rationales | N/A | Brief DB init check | Retry prompt if DB init fails | Optional grant; denial non-blocking | 100% offline | `onboarding_completed` + prefs in SQLite | Clear Next/Skip buttons | Resumes cleanly if closed mid-flow |
| **Dashboard** | Today's steps, water, check-in, quick water-add | `"—"` / *"No check-in today"* | Lightweight skeleton/spinner only if local query > 100ms | Error card + Retry | Shows permission-needed card for steps | 100% offline; 0 network banners | Reads SQLite on focus/resume | Immediate refresh after logging | Tap cards -> target tab |
| **Step Tracking** | Passive hardware counter delta | `"0"` only when active & 0 steps walked | Sensor init check | Fallback if sensor read fails | Shows OS Settings link if denied/revoked | 100% offline (no GPS) | `daily_activity` + `last_sensor_value` | Carry-location & battery notes | Settings shortcut for permissions |
| **Hydration** | <=2-tap presets, custom input, progress bar | `"0 ml"` + quick-add prompt | Instant local read | Inline validation (`VR-001`, `VR-002`) | None required | 100% offline | `water_logs` (`amount_ml`) | Immediate update + Undo option | Edit/delete from today's list |
| **Reminders** | Interval + active window + quiet hours | All toggles OFF by default | Instant local rule read | Invalid time range inline error | Pending state + OS Settings link if denied | 100% offline local OS alerts | `reminder_rules` in SQLite | Non-alarming battery-saver guidance | Cancel queue on disable; reconcile on launch |
| **Check-ins (Sleep & Energy)** | 1–5 labeled energy, 0–24h sleep, <=500c note | *"No check-in logged"* + CTA | Instant local read | Inline validation (`VR-003`–`005`) | None required | 100% offline | `wellness_checkins` in SQLite | Saved confirmation; unsaved-exit prompt | Edit or confirmed delete |
| **Camera PPG *(Gated)*** | Feature flag `false` -> "Not enabled" notice; if `true` -> guided scan | No prior readings message | Camera/torch init indicator | Rejects poor signal without BPM; releases torch | Rationale -> Camera prompt; safe exit on denial | 100% offline scan; 0 frame storage | `pulse_readings` only on user Save | Live signal quality + "Wellness Estimate" | Cancel anytime; auto-stop on background |
| **History & Insights** | Reverse-chronological daily summaries | `"No data"` for untracked dates | Instant local query | DB read retry card | None required | 100% offline | Reads `daily_activity`, `water_logs`, `wellness_checkins` | Unit-consistent formatting | Tap date -> day details |
| **Privacy & Settings** | Units, goals, privacy summary, export, wipe | `"No records to export"` if empty | Export prep indicator | Export/wipe failure notice + retry | Live permission status + OS Settings link | 100% offline | Updates prefs / wipes all tables | Explicit confirmation before Delete All | Cancel preserves data; wipe resets app |

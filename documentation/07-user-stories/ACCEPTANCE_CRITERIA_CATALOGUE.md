# Acceptance Criteria Catalogue

**Document ID:** DOC-07-SUP-2  
**Parent Document:** [DOC-07 User Stories & Acceptance Criteria](./README.md)  
**Last updated:** 2026-12-14

> **Format:** Given / When / Then observable scenarios covering positive, negative, boundary, permission, and offline cases.

---

## 1. Onboarding (`US-ONB`)
- **AC-ONB-001.1 (Account-free intro & disclaimer):** *Given* fresh install, *When* user opens the app, *Then* onboarding explains wellness purpose, local privacy, and non-diagnostic disclaimer with zero account/login fields (`FR-ONB-001.01`).
- **AC-ONB-001.2 (Interrupted recovery):** *Given* user is on slide 2 of onboarding, *When* user force-closes and reopens the app, *Then* onboarding resumes cleanly with zero partial corrupt records (`FR-ONB-001.03`).
- **AC-ONB-002.1 (Units & goals with skip):** *Given* user is on preferences step, *When* user selects `oz`/`mi` or taps Skip, *Then* selected or conservative default values persist locally (`FR-ONB-002.01`, `.02`).
- **AC-ONB-002.2 (Permission rationale & non-blocking denial):** *Given* user reaches permission step, *When* user declines Activity or Notifications, *Then* plain rationale was shown first, Camera was not requested, and onboarding still completes (`FR-ONB-003.01`, `.02`).
- **AC-ONB-003.1 (Returning launch):** *Given* `onboarding_completed = true`, *When* user reopens the app, *Then* app navigates directly to `/(tabs)` Home (`FR-ONB-001.02`).

## 2. Home Dashboard (`US-DASH`)
- **AC-DASH-001.1 (Overview cards & navigation):** *Given* onboarding complete, *When* user views Home, *Then* Steps, Water, and Check-in cards render without horizontal scroll and navigate on tap (`FR-DASH-001.01`).
- **AC-DASH-001.2 (Midnight rollover & focus refresh):** *Given* user logs water in Hydration tab or local date crosses midnight, *When* user returns to Home, *Then* today's totals update immediately for the current local date (`FR-DASH-003.01`, `.02`).
- **AC-DASH-002.1 (Quick water-add):** *Given* user is on Home, *When* user taps quick water-add, *Then* preset intake logs in `<= 2` taps and updates Home progress (`FR-DASH-001.02`).
- **AC-DASH-003.1 (Honest states & gated PPG):** *Given* PPG is gated off and step sensor is missing/denied, *When* Home renders, *Then* zero fake BPM numbers or active `"0 steps"` appear and offline mode shows zero network errors (`FR-DASH-001.03`, `FR-DASH-002.01`, `.02`).

## 3. Activity & Steps (`US-ACT`)
- **AC-ACT-001.1 (Offline hardware step count):** *Given* supported step sensor and granted permission in airplane mode, *When* user walks, *Then* steps increment locally without GPS and update goal progress (`FR-ACT-002.01`, `.02`).
- **AC-ACT-002.1 (Reboot & duplicate protection):** *Given* 2,000 steps recorded today, *When* device reboots (`sensor < last`) or foreground refreshes repeatedly, *Then* pre-reboot steps are preserved and zero steps are double-counted (`FR-ACT-003.01`, `.02`).
- **AC-ACT-003.1 (Missing sensor / denied permission):** *Given* device lacks `TYPE_STEP_COUNTER` or permission is denied, *When* user views Steps, *Then* clear fallback status (and OS Settings link if denied) appears while other tabs work normally (`FR-ACT-004.01`, `.02`, `FR-ACT-005.01`).

## 4. Hydration (`US-HYD`)
- **AC-HYD-001.1 (Preset log & offline persistence):** *Given* user is on Hydration tab offline, *When* user taps `250 ml` preset, *Then* `water_logs` persists `amount_ml = 250`, total updates immediately, and record survives restart (`FR-HYD-001.01`, `.03`, `FR-HYD-005.01`).
- **AC-HYD-001.2 (Invalid custom amount):** *Given* custom water input is open, *When* user enters `0`, `-50`, or `6000`, *Then* app rejects input with inline range error and writes `0` rows (`FR-HYD-001.02`, `VAL-ERR-001`).
- **AC-HYD-002.1 (Undo & delete entry):** *Given* user just logged `250 ml`, *When* user taps Undo or deletes an entry from today's list, *Then* entry is removed and today's total recalculates (`FR-HYD-003.01`, `.02`).
- **AC-HYD-003.1 (Goal adjustment & disclaimer):** *Given* user edits daily water goal, *When* user enters valid `500..6000 ml` (or invalid `200 ml`), *Then* valid goal updates progress with conservative estimate disclaimer while invalid value is rejected (`FR-HYD-002.01`, `.02`, `VAL-ERR-002`).
- **AC-HYD-004.1 (Unit conversion):** *Given* logged entries exist in `ml`, *When* user switches display unit to `oz`, *Then* totals and history convert cleanly without altering canonical `amount_ml` (`FR-HYD-004.01`, `.02`).

## 5. Reminders (`US-REM`)
- **AC-REM-001.1 (Enable & disable hydration reminders):** *Given* notification permission granted, *When* user enables hydration reminders (or toggles OFF), *Then* local alerts schedule within active window (or cancel immediately on OFF) (`FR-REM-001.01`, `.02`).
- **AC-REM-002.1 (Overnight quiet hours & cooldown):** *Given* quiet hours `22:00–07:00` and both hydration + sedentary enabled, *When* scheduler computes alerts, *Then* zero alerts schedule in `22:00–07:00` and close triggers stagger (`FR-REM-003.01`, `.02`, `VAL-ERR-004`).
- **AC-REM-003.1 (Sedentary fallback):** *Given* step sensor is unavailable, *When* user enables sedentary reminders, *Then* reminders run as time-interval break prompts with non-posture wording (`FR-REM-002.01`, `.02`).
- **AC-REM-004.1 (Reconciliation & denied permission):** *Given* timezone changes or notification permission is revoked, *When* app launches, *Then* active rules reconcile to new local time or show pending state + battery/Settings guidance (`FR-REM-004.01`, `.02`, `FR-REM-005.01`).

## 6. Wellness Check-Ins & Sleep/Energy (`US-WEL`, `US-SLP`)
- **AC-WEL-001.1 (Valid check-in & empty guard):** *Given* user opens Daily Check-in offline, *When* user saves energy `4` and/or note `<= 500` chars (or submits completely blank), *Then* valid entry persists in `< 30s` while blank submission is blocked (`FR-WEL-001.01`, `.02`, `VAL-ERR-006`, `.007`).
- **AC-WEL-002.1 (Edit, delete & unsaved exit):** *Given* saved check-in or unsaved typed note, *When* user edits, confirms delete, or taps Back mid-edit, *Then* edit/delete persists and unsaved exit prompts before discarding (`FR-WEL-001.01`, `FR-WEL-002.01`, `.02`).
- **AC-SLP-001.1 (Sleep duration validation):** *Given* sleep input in check-in, *When* user enters `7h 30m` (or `25h`), *Then* `450` minutes saves with self-reported label while `25h` is rejected (`FR-SLP-001.01`, `.02`, `VAL-ERR-005`).
- **AC-SLP-002.1 (Accessible energy scale):** *Given* user selects energy `1–5`, *When* navigating with TalkBack or without color cues, *Then* each option exposes text label, `>= 48dp` target, and non-color selection state (`FR-SLP-002.01`, `.02`).

## 7. History (`US-HIS`)
- **AC-HIS-001.1 (Reverse-chronological daily history):** *Given* multi-day logs exist, *When* user opens History and selects a date, *Then* steps, water entries, and check-in details display under exact local date (`FR-HIS-001.01`, `.02`).
- **AC-HIS-002.1 (Empty days & R1 boundary):** *Given* a past date has no logs, *When* user views that date or Insights tab, *Then* `"No data"` appears (no fake zeros) and zero stubbed PDF/chart buttons exist (`FR-HIS-002.01`, `.02`, `FR-HIS-003.01`).

## 8. Privacy, Data Management & Settings (`US-PRV`, `US-SET`)
- **AC-PRV-001.1 (Offline & zero-network privacy):** *Given* user runs full R1 flow behind network proxy, *When* all features are exercised, *Then* `0` unconsented external calls occur and Privacy Summary is readable offline (`FR-PRV-001.01`, `FR-PRV-004.01`, `.02`).
- **AC-PRV-002.1 (Local export & empty/cancel handling):** *Given* user taps Export Data, *When* records exist (or DB is empty / share canceled), *Then* warning precedes OS share sheet and empty/cancel exits cleanly without stray temp files (`FR-PRV-002.01`, `.02`, `VAL-ERR-013`).
- **AC-PRV-003.1 (Confirmed full data wipe):** *Given* user confirms "Delete All My Data" (or cancels), *When* confirmed, *Then* `0` user rows and `0` scheduled notifications remain (`FR-PRV-003.01`, `.02`).
- **AC-SET-001.1 (Non-destructive preference update):** *Given* historical logs exist, *When* user updates units/goals in Settings, *Then* UI updates immediately while historical values convert accurately (`FR-SET-001.01`, `.02`).
- **AC-SET-002.1 (Live permission status & disclaimers):** *Given* user toggles a permission in OS Settings, *When* user returns to Settings, *Then* live status updates and Wellness Disclaimer is reachable in `<= 2` taps (`FR-SET-002.01`, `.02`, `FR-SET-003.02`).

## 9. Cross-Cutting Quality (`US-ACC`, `US-OFF`, `US-REL`)
- **AC-ACC-001.1 (200% font scale & 48dp targets):** *Given* Android font scale `200%`, *When* inspecting all R1 screens, *Then* `0` critical texts clip/overlap and `100%` interactive controls are `>= 48dp x 48dp` (`NFR-ACC-001.01`, `NFR-ACC-002.01`).
- **AC-ACC-002.1 (TalkBack & non-color cues):** *Given* TalkBack enabled, *When* traversing core flows, *Then* all controls/errors announce semantic labels/roles and statuses include non-color cues (`NFR-ACC-003.01`, `NFR-ACC-004.02`).
- **AC-OFF-001.1 (Airplane-mode parity):** *Given* airplane mode ON, *When* user executes `WF-01`–`WF-14`, *Then* `100%` succeed with zero network error banners (`NFR-OFF-001.01`, `.02`).
- **AC-REL-001.1 (Restart & DB fault recovery):** *Given* committed logs or simulated DB write error, *When* app force-closes/reboots or write fails, *Then* committed data persists (`0%` loss) and DB error shows retry without crash (`NFR-REL-001.01`, `NFR-REL-002.01`).

## 10. Conditional Camera PPG (`US-PPG` — *Conditional — R1-Gated*)
- **AC-PPG-001.1 (Feature gate & permission):** *Given* PPG flag is `false` (or `true` with permission denied), *When* user opens `/heart-rate`, *Then* app shows honest "Not enabled / validation pending" notice (or safe denial exit) with zero crashes (`FR-PPG-001.01`, `.02`, `PD-002`).
- **AC-PPG-002.1 (Poor-signal rejection & torch release):** *Given* PPG flag is `true` and user shakes finger or backgrounds app, *When* scan runs or exits, *Then* poor signal is rejected with `0` BPM rows saved and torch turns off immediately (`FR-PPG-002.02`, `FR-PPG-003.02`, `VAL-ERR-011`).
- **AC-PPG-003.1 (Non-diagnostic estimate & frame privacy):** *Given* valid scan passes `OI-007` quality gate, *When* result displays, *Then* BPM shows "Wellness Estimate — Not a Medical Diagnosis", optional context tag, `algorithm_version`, and `0` saved raw camera frames (`FR-PPG-004.01`, `.02`, `FR-PPG-005.01`).

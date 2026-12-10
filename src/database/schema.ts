// Initial conceptual schema. Expand through versioned migrations before production.
export const DATABASE_SCHEMA_VERSION = 1;

export const initialSchema = [
  `CREATE TABLE IF NOT EXISTS water_logs (
    id TEXT PRIMARY KEY NOT NULL,
    amount_ml INTEGER NOT NULL CHECK (amount_ml > 0),
    logged_at TEXT NOT NULL,
    source TEXT NOT NULL DEFAULT 'manual'
  );`,
  `CREATE TABLE IF NOT EXISTS wellness_checkins (
    id TEXT PRIMARY KEY NOT NULL,
    checkin_date TEXT NOT NULL,
    energy_level INTEGER,
    sleep_minutes INTEGER,
    symptoms_json TEXT,
    notes TEXT,
    created_at TEXT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS pulse_readings (
    id TEXT PRIMARY KEY NOT NULL,
    bpm REAL NOT NULL CHECK (bpm > 0),
    measured_at TEXT NOT NULL,
    context_tag TEXT,
    signal_quality TEXT NOT NULL,
    algorithm_version TEXT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS daily_activity (
    id TEXT PRIMARY KEY NOT NULL,
    local_date TEXT NOT NULL,
    steps INTEGER NOT NULL DEFAULT 0 CHECK (steps >= 0),
    distance_m REAL,
    active_minutes INTEGER,
    source TEXT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS reminder_rules (
    id TEXT PRIMARY KEY NOT NULL,
    kind TEXT NOT NULL,
    enabled INTEGER NOT NULL DEFAULT 1,
    schedule_json TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );`
];

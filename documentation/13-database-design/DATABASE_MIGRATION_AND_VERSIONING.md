# Database Migration and Versioning

**Document ID:** DOC-13-SUP-13  
**Parent Document:** [DOC-13 Database Design & Data Dictionary](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Important Note:** All migration code below is **illustrative pseudocode only**. Do **not** modify `src/database/index.ts` or `src/database/schema.ts` during `DOC-13`.

---

## 1. Versioning Mechanism (`expo-sqlite ~16.0.0`)

`src/database/index.ts` already uses SQLite's built-in `PRAGMA user_version` (`DATABASE_SCHEMA_VERSION = 1`).
- **Proposed Strategy:** Combine `PRAGMA user_version` (fast integer header check on DB open) with a `schema_migrations (version, name, applied_at)` audit table.
- **Ordered Forward Migrations:** Define an immutable ordered registry `MIGRATIONS: Migration[]` (`version: 1, 2, 3, ...`). Never mutate an already-shipped migration; always add `version + 1`.

---

## 2. Fresh Install vs. Upgrade Execution Flow (Illustrative Pseudocode)

```ts
// ILLUSTRATIVE PSEUDOCODE — NOT EXECUTED
async function runMigrations(db: SQLiteDatabase): Promise<void> {
  await db.execAsync('PRAGMA foreign_keys = ON;');
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version;');
  const currentVersion = row?.user_version ?? 0;

  const pending = MIGRATIONS.filter((m) => m.version > currentVersion)
    .sort((a, b) => a.version - b.version);

  for (const migration of pending) {
    await db.withTransactionAsync(async () => {
      await migration.up(db);
      await db.runAsync(
        'INSERT INTO schema_migrations (version, name, applied_at) VALUES (?, ?, ?);',
        [migration.version, migration.name, new Date().toISOString()]
      );
      await db.execAsync(`PRAGMA user_version = ${migration.version};`);
    });
  }
}
```

- **Upgrading from Scaffold v1 (`src/database/schema.ts`):** Because existing `src/database/index.ts` sets `PRAGMA user_version = 1` with the 5 conceptual tables, Migration `2` (`002_r1_production_schema`) must use `ALTER TABLE ... ADD COLUMN` / table-rebuild steps where needed (or `CREATE TABLE IF NOT EXISTS` for new tables) inside a transaction so existing local dev/alpha data is preserved cleanly.
- **Transactional Rollback & Failure Recovery:** Each migration runs inside `db.withTransactionAsync(...)`. If any DDL/DML statement throws, SQLite rolls back that migration and `PRAGMA user_version` remains at the last successful version. App startup catches the error, avoids crashing, and displays a safe local recovery/retry screen (`VAL-ERR-012`).
- **Downgrade Policy:** **Forward-only** in production (`NFR-MNT-002`). App downgrades are not supported; if `currentVersion > LATEST_SUPPORTED_VERSION`, fail safely with a user-facing update prompt rather than corrupting data.
- **Pre-Migration Backup Consideration:** For major future schema upgrades (R2/R3), copying `wellness-companion.db` to a temporary rollback file before migrating can be evaluated once `OI-005` (encryption/backup policy) is resolved.
- **Migration Testing:** Every migration must have automated Jest tests verifying (a) fresh install from version `0` to `N`, and (b) upgrade from version `N-1` seeded with representative data to `N`.

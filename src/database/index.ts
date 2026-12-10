import * as SQLite from 'expo-sqlite';
import { DATABASE_SCHEMA_VERSION, initialSchema } from './schema';

let databasePromise: Promise<SQLite.SQLiteDatabase> | undefined;

export async function initializeDatabase() {
  if (!databasePromise) {
    databasePromise = (async () => {
      const db = await SQLite.openDatabaseAsync('wellness-companion.db');
      await db.execAsync('PRAGMA foreign_keys = ON;');
      for (const statement of initialSchema) {
        await db.execAsync(statement);
      }
      await db.execAsync(`PRAGMA user_version = ${DATABASE_SCHEMA_VERSION};`);
      return db;
    })();
  }
  return databasePromise;
}

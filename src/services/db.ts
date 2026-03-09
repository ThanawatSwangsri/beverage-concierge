import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';

let dbInstance: Database<sqlite3.Database, sqlite3.Statement> | null = null;

export async function getDb() {
  if (dbInstance) return dbInstance;

  dbInstance = await open({
    filename: './database.sqlite',
    driver: sqlite3.Database
  });

  await dbInstance.exec(`
    CREATE TABLE IF NOT EXISTS RecommendationHistory (
      id TEXT PRIMARY KEY,
      selectedPreferences TEXT NOT NULL,
      recommendedResults TEXT NOT NULL,
      selectedMenu TEXT,
      feedback TEXT,
      timeTakenMs INTEGER,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  return dbInstance;
}

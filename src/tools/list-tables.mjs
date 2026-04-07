import { tool } from 'ai'
import { z } from 'zod'

import db from '../db.mjs'

export const listTables = tool({
  description: 'List all tables in the database. Call this first to discover what data is available before writing any SQL.',
  inputSchema: z.object({}),
  execute: async () => {
    try {
      const rows = db
        .prepare(
          `SELECT name
            FROM sqlite_master
            WHERE type = 'table' AND name NOT LIKE 'sqlite_%'
            ORDER BY name`
        )
        .all()

      return { 
        tables: rows.map((row) => row.name) 
      }
    } catch (e) {
      return { 
        error: e.message 
      }
    }
  }
})
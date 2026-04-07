import { tool } from 'ai'
import { z } from 'zod'
import db from '../db.mjs'

export const describeTable = tool({
  description:
    'Get the column names, types, and constraints for a single table. Call this after listTables to understand a table\'s shape before querying it.',
  inputSchema: z.object({
    table: z.string().describe('The exact table name, as returned by listTables.'),
  }),
  execute: async ({ table }) => {
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(table)) {
      return { error: `Invalid table name: ${table}` }
    }

    try {
      const columns = db.prepare(`PRAGMA table_info(${table})`).all()

      if (columns.length === 0) {
        return { error: `Table "${table}" not found.` }
      }

      const foreignKeys = db.prepare(`PRAGMA foreign_key_list(${table})`).all()

      return {
        table,
        columns: columns.map((column) => ({
          name: column.name,
          type: column.type,
          nullable: column.notnull === 0,
          primaryKey: column.pk === 1,
        })),
        foreignKeys: foreignKeys.map((fk) => ({
          column: fk.from,
          references: `${fk.table}.${fk.to}`,
        })),
      }
    } catch (e) {
      return { 
        error: e.message 
      }
    }
  },
})
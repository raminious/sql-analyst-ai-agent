import Database from 'better-sqlite3'
import { resolve } from 'node:path'

const db = new Database(resolve('chinook.db'), {
  readonly: true,
  fileMustExist: true,
})

db.pragma('journal_mode = WAL')

export default db

import { generateText, stepCountIs } from 'ai'
import { openai } from '@ai-sdk/openai'
import dotenv from 'dotenv'

import { describeTable } from './tools/describe-table.mjs'
import { runSql } from './tools/run-sql.mjs'
import { listTables } from './tools/list-tables.mjs'
import { SystemPrompt } from './system.mjs'

dotenv.config()

const question = process.argv.slice(2).join(' ')

if (!question) {
  console.error('Usage: node src/main.mjs <question>')
  console.error('Example: node src/main.mjs "Which country has the highest average invoice total?"')
  process.exit(1)
}

const { text } = await generateText({
  model: openai('gpt-4.1-mini'),
  system: SystemPrompt,
  prompt: question,
  tools: { listTables, describeTable, runSql },
  stopWhen: stepCountIs(10),
})

console.log(text)

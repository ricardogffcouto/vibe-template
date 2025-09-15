import { execSync } from 'child_process'
import { readFileSync } from 'fs'
import path from 'path'
import axios from 'axios'
import dotenv from 'dotenv'

dotenv.config()

const API_KEY = process.env.OPENAI_API_KEY
const API_URL = 'https://api.openai.com/v1/chat/completions'

const SYSTEM_PROMPT = `
You are a Senior QA Engineer. Your task is to review the following Playwright test file to determine if it genuinely validates the described behavior or if it's "cheating" with trivial, hardcoded, or meaningless assertions.

Your criteria for a GOOD test are:
1. Real Interactions: The test must simulate actual user actions (e.g., page.fill(), page.click()).
2. Dynamic Assertions: It must check for outcomes that are a *result* of its actions, not hardcoded values like expect(true).toBe(true).
3. State Change Verification: It must verify a meaningful change has occurred (e.g., a URL change, new text on the page).

Review the code below. If it meets all criteria, respond with only the word: "APPROVED". If it fails, respond with "REJECTED:" followed by a one-sentence explanation of why it's a bad test.
`

async function reviewTestFile(filePath) {
  console.log(`🔍 Reviewing test file: ${filePath}`)
  const fileContent = readFileSync(filePath, 'utf-8')

  try {
    const response = await axios.post(
      API_URL,
      {
        model: 'gpt-4-turbo',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: `Test Code to Review:\n\`\`\`typescript\n${fileContent}\n\`\`\`` },
        ],
        temperature: 0,
        max_tokens: 50,
      },
      { headers: { Authorization: `Bearer ${API_KEY}` } }
    )

    const result = response.data.choices[0].message.content.trim()
    console.log(`🤖 AI Reviewer says: ${result}`)

    if (result.startsWith('REJECTED:')) {
      console.error(`❌ Commit rejected by AI QA. Reason: ${result.replace('REJECTED: ', '')}`)
      return false
    }
    return true
  } catch (error) {
    console.error('Error contacting AI reviewer:', error.response ? error.response.data : error.message)
    console.warn('⚠️ AI Reviewer could not be reached. Allowing commit, but please review tests manually.')
    return true
  }
}

async function main() {
  if (!API_KEY) {
    console.warn('⚠️ OPENAI_API_KEY not found. Skipping AI test review.')
    process.exit(0)
  }

  const stagedFiles = execSync('git diff --cached --name-only').toString().trim().split('\n')
  const testFiles = stagedFiles.filter(f => f.endsWith('.steps.ts') || f.endsWith('.spec.ts'))

  if (testFiles.length === 0) {
    console.log('No test files to review. Skipping.')
    process.exit(0)
  }

  for (const file of testFiles) {
    const isApproved = await reviewTestFile(file)
    if (!isApproved) {
      process.exit(1) // Block commit
    }
  }

  console.log('✅ All test files approved by AI QA.')
  process.exit(0)
}

main()

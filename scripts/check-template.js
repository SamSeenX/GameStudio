import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const MAX_LINES = 200
const ROOT_ALLOWED = new Set([
  '.DS_Store',
  '.git',
  '.gitignore',
  'AGENTS.md',
  'CLAUDE.md',
  'GEMINI.md',
  'LICENSE',
  'README.md',
  'Thumbs.db',
  'dist',
  'docs',
  'index.html',
  'landing',
  'node_modules',
  'package-lock.json',
  'package.json',
  'public',
  'scripts',
  'src',
  'vite.config.js',
])

const CODE_EXTS = new Set(['.js', '.ts', '.css', '.html'])
const rootDir = process.cwd()
const warnings = []

for (const entry of readdirSync(rootDir)) {
  if (!ROOT_ALLOWED.has(entry)) {
    warnings.push(`[root clutter] Unexpected item at root: ${entry}`)
  }
}

function scanDir(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    const stats = statSync(full)
    if (stats.isDirectory()) {
      scanDir(full)
      continue
    }
    const dot = entry.lastIndexOf('.')
    const ext = dot >= 0 ? entry.slice(dot) : ''
    if (!CODE_EXTS.has(ext)) continue
    const lines = readFileSync(full, 'utf8').split(/\r?\n/).length
    if (lines > MAX_LINES) {
      warnings.push(`[200-line rule] ${relative(rootDir, full)} has ${lines} lines (limit: ${MAX_LINES})`)
    }
  }
}

for (const folder of ['src', 'scripts']) {
  try {
    scanDir(join(rootDir, folder))
  } catch {
    // Folder missing or empty
  }
}

if (warnings.length > 0) {
  console.error('\nGameStudio check found issues:')
  for (const w of warnings) console.error(`  - ${w}`)
  process.exit(1)
}

console.log('GameStudio check passed! Root is clean and all code files are under 200 lines.')

import { execSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const rootDir = process.cwd()
const landingDir = resolve(rootDir, 'landing')
const landingDist = resolve(landingDir, 'dist')
const outDist = resolve(rootDir, 'dist')

function run(cmd, options = {}) {
  execSync(cmd, { stdio: 'inherit', ...options })
}

if (!existsSync(resolve(landingDir, 'node_modules'))) {
  console.log('[build:web] Installing landing dependencies...')
  run('npm install', { cwd: landingDir })
}

console.log('[build:web] Building cozy landing page (/) ...')
run('npm run build', { cwd: landingDir })

if (existsSync(outDist)) {
  rmSync(outDist, { recursive: true, force: true })
}
cpSync(landingDist, outDist, { recursive: true })

// Ensure pretty folder routes (/items/<slug>/index.html) exist for vite preview & static hosts
const itemsOutDir = resolve(outDist, 'items')
if (existsSync(itemsOutDir)) {
  for (const file of readdirSync(itemsOutDir)) {
    if (!file.endsWith('.html') || file === 'index.html') continue
    const slug = file.slice(0, -5)
    const slugDir = resolve(itemsOutDir, slug)
    mkdirSync(slugDir, { recursive: true })
    cpSync(resolve(itemsOutDir, file), resolve(slugDir, 'index.html'))
  }
}

console.log('[build:web] Building game bundle (/play/) ...')
run('npx vite build', {
  cwd: rootDir,
  env: { ...process.env, BUILD_TARGET: 'web' },
})

console.log('[build:web] Done! Landing -> dist/, Game -> dist/play/')

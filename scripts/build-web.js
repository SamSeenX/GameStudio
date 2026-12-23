import { execSync } from 'node:child_process'
import { cpSync, existsSync, rmSync } from 'node:fs'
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

console.log('[build:web] Building game bundle (/play/) ...')
run('npx vite build', {
  cwd: rootDir,
  env: { ...process.env, BUILD_TARGET: 'web' },
})

console.log('[build:web] Done! Landing -> dist/, Game -> dist/play/')

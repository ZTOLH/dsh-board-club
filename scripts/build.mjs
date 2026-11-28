import { copyFile, rm } from 'node:fs/promises'
import { build } from 'tsdown'
import { spawnSync } from 'node:child_process'

await rm('lib', { recursive: true, force: true })
await rm('.build/client', { recursive: true, force: true })
const bundles = await build({ config: 'tsdown.config.ts', configLoader: 'native' })
const tsc = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', '--emitDeclarationOnly', '-p', 'tsconfig.json'], { stdio: 'inherit' })
if (tsc.status !== 0) throw new Error(`Type declaration build failed (${tsc.status ?? tsc.signal})`)
const wrap = spawnSync(process.execPath, ['scripts/wrap-client.mjs'], { stdio: 'inherit' })
if (wrap.status !== 0) throw new Error(`Client wrapper failed (${wrap.status ?? wrap.signal})`)
await copyFile('lib/types/client/index.d.ts', 'lib/client.d.ts')
for (const path of ['lib/index.js', 'lib/client.js', 'lib/client.d.ts', 'lib/types/index.d.ts', 'lib/types/client/index.d.ts']) {
  try { await (await import('node:fs/promises')).access(path) } catch { throw new Error(`Missing required build output: ${path}`) }
}
if (!bundles.length) throw new Error('No tsdown configuration built')

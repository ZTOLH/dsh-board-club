import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const input = resolve('.build/client/client.cjs')
const output = resolve('lib/client.js')
const code = await readFile(input, 'utf8')
if (/^\s*(?:import|export)\s/m.test(code)) throw new Error('Client bundle must be CommonJS before wrapping')
const wrapped = `window.__ModuleLoader__.load({id:"dsh-board-club",factory:function(require){var module={exports:{}};var exports=module.exports;${code}\nreturn module.exports;}});\n`
await writeFile(output, wrapped)

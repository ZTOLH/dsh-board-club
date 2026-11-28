import { readFile } from 'node:fs/promises'
import vm from 'node:vm'
import { describe, expect, it } from 'vitest'

interface ModuleRegistration {
  id: string
  factory: (require: (specifier: string) => unknown) => unknown
}
interface ClientPlugin {
  name?: string
  inject?: string[]
  apply?: (ctx: unknown) => void
}

describe('DSH client bundle', () => {
  it('registers lazily under the package id, wires both slots and disposes on HMR', async () => {
    const code = await readFile(new URL('../lib/client.js', import.meta.url), 'utf8')
    let registration: ModuleRegistration | undefined
    const requests: string[] = []
    const dshWindow: { __ModuleLoader__: { load(value: ModuleRegistration): void }; __dshBoardClubDispose?: () => void } = { __ModuleLoader__: { load(value: ModuleRegistration) { registration = value } } }
    vm.runInNewContext(code, { window: dshWindow, require: (specifier: string) => { requests.push(specifier); return {} } })

    expect(registration?.id).toBe('dsh-board-club')
    expect(requests).toEqual([])
    const loadedRequests: string[] = []
    const plugin = registration?.factory(specifier => {
      loadedRequests.push(specifier)
      return {}
    }) as ClientPlugin

    expect(loadedRequests).toEqual(['react', 'react/jsx-runtime'])
    expect(plugin.name).toBe('dsh-board-club')
    expect(plugin.inject).toEqual(['slots'])
    expect(typeof plugin.apply).toBe('function')

    const injectors = new Map<string, (owner: (ctx: unknown) => unknown) => () => void>()
    const registrations: Array<{ name: string; id?: string; key?: string }> = []
    const unregistered: string[] = []
    const effects: Array<() => void> = []
    const mockCtx = {
      slots: {
        inject(name: string, owner: (ctx: unknown) => unknown) {
          injectors.set(name, owner)
          return () => { injectors.delete(name); unregistered.push(`inject:${name}`) }
        },
        register(meta: { name: string; id?: string; key?: string }, _component: unknown) {
          registrations.push(meta)
          return () => { unregistered.push(`register:${meta.name}`) }
        },
      },
      effect(run: () => void | (() => void)) { const dispose = run(); if (dispose) effects.push(dispose) },
    }
    const previousWindow = (globalThis as typeof globalThis & { window?: unknown }).window
    ;(globalThis as typeof globalThis & { window?: unknown }).window = dshWindow
    try {
      plugin.apply!(mockCtx)
      expect([...injectors.keys()]).toEqual(['sidebar.panellist', 'main'])
      injectors.get('sidebar.panellist')?.({})
      injectors.get('main')?.({})
      expect(registrations).toEqual([
        { name: 'sidebar.panellist', id: 'board-club', order: 25, label: '棋友会' },
        { name: 'main', key: 'board-club' },
      ])
      expect(typeof dshWindow.__dshBoardClubDispose).toBe('function')

      plugin.apply!(mockCtx)
      expect(unregistered).toContain('inject:sidebar.panellist')
      expect(unregistered).toContain('inject:main')
      expect(effects).toHaveLength(2)
      effects[1]?.()
      expect(dshWindow.__dshBoardClubDispose).toBeUndefined()
      expect(injectors.size).toBe(0)
    } finally {
      if (previousWindow === undefined) delete (globalThis as typeof globalThis & { window?: unknown }).window
      else (globalThis as typeof globalThis & { window?: unknown }).window = previousWindow
    }
  })
})

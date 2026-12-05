import { createServer, request as httpRequest, type IncomingMessage, type ServerResponse } from 'node:http'
import { connect } from 'node:net'
import type { AddressInfo } from 'node:net'
import type { WebRoute } from '@deepseek-ai/dsh-host-webserver'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { apply } from '../src/index.js'
import { createGameState, snapshotGame } from '../src/shared/games.js'

interface FakeContext {
  routes: Map<string, WebRoute>
  listeners: Map<string, Set<() => void>>
  dispose: () => void
  readonly requestCount: number
  readonly configs: Array<Record<string, unknown>>
  readonly prompts: string[]
  startupError?: unknown
  emit: (name: string) => void
  setStream: (factory: (signal?: AbortSignal) => AsyncIterable<unknown>) => void
  setProviders: (items: Array<{ id: string; name: string }>) => void
}

function createFakeHost(options: { providerCount?: number; reject?: boolean; conflict?: string; failedProviders?: string[]; defaultModel?: { provider: string; model: string }; defaultModelError?: boolean; noDefaultModel?: boolean; efforts?: Array<{ id: string; name: string }> } = {}): FakeContext {
  const routes = new Map<string, WebRoute>()
  const listeners = new Map<string, Set<() => void>>()
  const cleanups: Array<() => void> = []
  const configs: Array<Record<string, unknown>> = []
  const prompts: string[] = []
  let requestCount = 0
  const providers = Array.from({ length: options.providerCount ?? 1 }, (_, index) => ({ id: `provider-${index}`, name: `Provider ${index}` }))
  let onPrepareCall: (signal?: AbortSignal) => AsyncIterable<unknown> = () => (async function* () { yield { type: 'text-delta', text: '{"move":"e2e4","explanation":"控制中心"}' }; yield { type: 'finish', reason: { kind: 'stop' } } })()
  const ctx = {
    routes,
    requestCount,
    webServer: {
      register(route: WebRoute) {
        expect(route.kind).toBe('exact')
        if (route.path === options.conflict || routes.has(route.path)) throw new Error(`duplicate route: ${route.path}`)
        routes.set(route.path, route)
        return () => { routes.delete(route.path) }
      },
    },
    connection: {
      requestRejection(req: { headers: IncomingMessage['headers'] }) {
        return options.reject || req.headers['x-test-reject'] ? 403 as const : undefined
      },
    },
    llm: {
      listProviders() { requestCount++; return providers },
      async listModels(provider: string) {
        if (options.failedProviders?.includes(provider)) throw new Error('provider-unavailable')
        return [{ provider, id: 'model-1', name: 'Model One' }]
      },
      async prepareCall(config: { provider: string; model: string }, signal?: AbortSignal, configure?: (controls: { maxTokens?: number; temperature?: number; reasoningEffort?: string }, model: { reasoning?: { efforts: ReadonlyArray<{ id: string; name: string }> } }) => { maxTokens?: number; temperature?: number; reasoningEffort?: string }) {
        // Mirror the DSH LLM layer: configure() resolves sampling controls during
        // prepare, and the adapter only accepts that exact config afterwards.
        const efforts = options.efforts ?? [{ id: 'off', name: 'Off' }, { id: 'low', name: 'Low' }, { id: 'high', name: 'High' }]
        const resolved = configure?.({ maxTokens: 8192 }, { reasoning: { efforts } }) ?? { maxTokens: 8192 }
        const prepared = { provider: config.provider, model: config.model, ...resolved }
        configs.push(prepared)
        return {
          config: prepared,
          stream(options2: { provider?: string; model?: string; maxTokens?: number; temperature?: number; reasoningEffort?: string; messages?: Array<{ content?: Array<{ type?: string; text?: string }> }> }) {
            for (const key of ['provider', 'model', 'maxTokens', 'temperature', 'reasoningEffort'] as const) {
              if (options2[key] !== prepared[key as keyof typeof prepared]) throw new Error('INVALID_PREPARED_CALL')
            }
            const prompt = options2.messages?.[0]?.content?.find(part => part.type === 'text')?.text
            if (typeof prompt === 'string') prompts.push(prompt)
            return onPrepareCall(signal)
          },
        }
      },
      setStream(factory: (signal?: AbortSignal) => AsyncIterable<unknown>) { onPrepareCall = factory },
      setProviders(items: Array<{ id: string; name: string }>) { providers.splice(0, providers.length, ...items) },
    },
    ...(options.noDefaultModel ? {} : {
      agentDefaultModel: {
        currentSelection() {
          if (options.defaultModelError) throw new Error('default-model-unavailable')
          return options.defaultModel ?? { provider: 'provider-0', model: 'model-1' }
        },
      },
    }),
    on(name: string, listener: () => void) {
      const entries = listeners.get(name) ?? new Set()
      entries.add(listener)
      listeners.set(name, entries)
      return () => entries.delete(listener)
    },
    effect(fn: () => void | (() => void)) {
      const cleanup = fn()
      if (cleanup) cleanups.push(cleanup)
      return () => {}
    },
  }
  try { apply(ctx as never) } catch (error) {
    return { routes, listeners, requestCount, configs, prompts, startupError: error, emit(name: string) { for (const listener of listeners.get(name) ?? []) listener() }, setStream(factory) { onPrepareCall = factory }, setProviders(items) { providers.splice(0, providers.length, ...items) }, dispose() { for (const cleanup of cleanups.splice(0).reverse()) cleanup() } }
  }
  return {
    routes,
    listeners,
    configs,
    prompts,
    get requestCount() { return requestCount },
    emit(name) { for (const listener of listeners.get(name) ?? []) listener() },
    setStream(factory) { onPrepareCall = factory },
    setProviders(items) { providers.splice(0, providers.length, ...items) },
    dispose() { for (const cleanup of cleanups.splice(0).reverse()) cleanup() },
  }
}

async function withServer(host: FakeContext, run: (origin: string) => Promise<void>): Promise<void> {
  const server = createServer((req: IncomingMessage, res: ServerResponse) => {
    const route = host.routes.get(new URL(req.url ?? '/', 'http://127.0.0.1').pathname)
    if (!route) { res.statusCode = 404; res.end(); return }
    void route.handler(req, res)
  })
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => { server.off('error', reject); resolve() })
  })
  const address = server.address() as AddressInfo
  try { await run(`http://127.0.0.1:${address.port}`) }
  finally {
    host.dispose()
    await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()))
  }
}

afterEach(() => {
  vi.unstubAllGlobals()
  // Each Host effect is disposed in withServer so module-level catalog state is invalidated.
})
const realFetch = globalThis.fetch
beforeEach(() => {
  // Opening lookups must never reach the public network during tests. Pass
  // every other request through to the real fetch so local HTTP tests work.
  vi.stubGlobal('fetch', async (input: Parameters<typeof fetch>[0], init?: Parameters<typeof fetch>[1]) => {
    const url = input instanceof Request ? input.url : input instanceof URL ? input.href : String(input)
    if (url.startsWith('https://explorer.lichess.ovh/masters')) {
      return new Response(JSON.stringify({
        white: 100,
        draws: 50,
        black: 80,
        opening: { eco: 'C20', name: 'King Pawn Game' },
        moves: [{ uci: 'e2e4', san: 'e4', white: 60, draws: 20, black: 40 }],
      }), { status: 200, headers: { 'content-type': 'application/json' } })
    }
    return realFetch(input, init)
  })
})


describe('Host HTTP routes', () => {
  it('registers exact routes, serves configured models and unregisters on dispose', async () => {
    const host = createFakeHost()
    expect([...host.routes.values()].map(route => route.path)).toEqual(['/api/board-club/models', '/api/board-club/move', '/api/board-club/review'])
    await withServer(host, async origin => {
      const response = await fetch(`${origin}/api/board-club/models`)
      expect(response.status).toBe(200)
      expect(await response.json()).toEqual({ models: [{ provider: 'provider-0', providerName: 'Provider 0', id: 'model-1', name: 'Model One' }], complete: true, preferred: { provider: 'provider-0', model: 'model-1' } })
      expect((await fetch(`${origin}/api/board-club/models/extra`)).status).toBe(404)
    })
    expect(host.routes.size).toBe(0)
  })

  it('rejects untrusted requests before reading model services', async () => {
    const host = createFakeHost()
    await withServer(host, async origin => {
      const response = await fetch(`${origin}/api/board-club/models`, { headers: { 'x-test-reject': '1' } })
      expect(response.status).toBe(403)
      expect(host.requestCount).toBe(0)
    })
  })

  it.each([
    { name: 'authentication', path: '/api/board-club/move', method: 'POST', headers: { 'content-type': 'application/json', 'x-test-reject': '1' }, status: 403, error: '' },
    { name: 'move method', path: '/api/board-club/move', method: 'GET', headers: { 'content-type': 'application/json' }, status: 405, error: 'method-not-allowed' },
    { name: 'models method', path: '/api/board-club/models', method: 'POST', headers: { 'content-type': 'application/json' }, status: 405, error: 'method-not-allowed' },
    { name: 'content type', path: '/api/board-club/move', method: 'POST', headers: { 'content-type': 'text/plain' }, status: 415, error: 'content-type-must-be-json' },
  ])('closes an upload connection rejected for $name', async ({ path, method, headers, status, error }) => {
    const host = createFakeHost()
    await withServer(host, async origin => {
      const { port } = new URL(origin)
      const response = await new Promise<{ status?: number; connection?: string; body: string; complete: boolean; socketClosed: boolean }>((resolve, reject) => {
        let closeSocket!: () => void
        const socketClosed = new Promise<void>(done => { closeSocket = done })
        const req = httpRequest({
          host: '127.0.0.1', port: Number(port), path, method,
          headers: { origin: 'http://127.0.0.1', 'content-length': String(8 * 1024 * 1024), ...headers },
        }, res => {
          const chunks: Buffer[] = []
          res.on('data', chunk => chunks.push(Buffer.from(chunk)))
          res.on('end', async () => {
            let closeTimer: ReturnType<typeof setTimeout> | undefined
            const closed = await Promise.race([socketClosed.then(() => true), new Promise<boolean>(done => { closeTimer = setTimeout(() => done(false), 1_000) })])
            if (closeTimer) clearTimeout(closeTimer)
            resolve({ status: res.statusCode, connection: res.headers.connection, body: Buffer.concat(chunks).toString('utf8'), complete: res.complete, socketClosed: closed })
          })
        })
        req.on('socket', socket => socket.once('close', closeSocket))
        req.setTimeout(2_000, () => req.destroy(new Error('rejected upload did not close')))
        req.on('error', reject)
        req.write('partial upload')
      })
      expect(response.status).toBe(status)
      expect(response.connection?.toLowerCase()).toBe('close')
      expect(response.complete).toBe(true)
      expect(response.socketClosed).toBe(true)
      if (error) expect(JSON.parse(response.body)).toEqual({ error })
      expect(host.requestCount).toBe(0)
    })
  })

  it('returns discovered models when one provider fails and marks the catalog partial', async () => {
    const host = createFakeHost({ providerCount: 9, failedProviders: ['provider-1'] })
    await withServer(host, async origin => {
      const response = await fetch(`${origin}/api/board-club/models`)
      expect(response.status).toBe(200)
      const body = await response.json() as { models: Array<{ provider: string; id: string }>; complete: boolean }
      expect(body.complete).toBe(false)
      expect(body.models).toHaveLength(8)
      expect(body.models.some(model => model.provider === 'provider-1')).toBe(false)
      expect(body.models.some(model => model.id === 'model-1')).toBe(true)
    })
  })

  it('returns retryable 503 when every provider lookup fails', async () => {
    const host = createFakeHost({ failedProviders: ['provider-0'] })
    await withServer(host, async origin => {
      const response = await fetch(`${origin}/api/board-club/models`)
      expect(response.status).toBe(503)
      expect(await response.json()).toEqual({ error: 'model-catalog-unavailable' })
    })
  })

  it('rolls back earlier routes and event handlers after a registration conflict', () => {
    const host = createFakeHost({ conflict: '/api/board-club/move' })
    expect(host.startupError).toBeInstanceOf(Error)
    expect(host.routes.size).toBe(0)
    expect(host.listeners.get('llm/adapters-updated')?.size ?? 0).toBe(0)
    expect(host.listeners.get('llm/models-updated')?.size ?? 0).toBe(0)
  })

  it('invalidates the catalog when LLM model metadata changes', async () => {
    const host = createFakeHost()
    await withServer(host, async origin => {
      const first = await fetch(`${origin}/api/board-club/models`)
      expect(first.status).toBe(200)
      await first.arrayBuffer()
      expect(host.requestCount).toBe(1)
      host.emit('llm/models-updated')
      const second = await fetch(`${origin}/api/board-club/models`)
      expect(second.status).toBe(200)
      await second.arrayBuffer()
      expect(host.requestCount).toBe(2)
    })
  })

  it('rescans the catalog when the client explicitly asks for a refresh', async () => {
    const host = createFakeHost()
    await withServer(host, async origin => {
      const first = await fetch(`${origin}/api/board-club/models`)
      expect(first.status).toBe(200)
      await first.arrayBuffer()
      expect(host.requestCount).toBe(1)
      const cached = await fetch(`${origin}/api/board-club/models`)
      expect(cached.status).toBe(200)
      await cached.arrayBuffer()
      expect(host.requestCount).toBe(1)
      const forced = await fetch(`${origin}/api/board-club/models?refresh=1`)
      expect(forced.status).toBe(200)
      expect(await forced.json()).toEqual({ models: [{ provider: 'provider-0', providerName: 'Provider 0', id: 'model-1', name: 'Model One' }], complete: true, preferred: { provider: 'provider-0', model: 'model-1' } })
      expect(host.requestCount).toBe(2)
    })
  })

  it('uses the host default model as the catalog preference', async () => {
    const host = createFakeHost({ providerCount: 2, defaultModel: { provider: 'provider-1', model: 'model-1' } })
    await withServer(host, async origin => {
      const response = await fetch(`${origin}/api/board-club/models`)
      expect(response.status).toBe(200)
      const body = await response.json() as { preferred?: { provider: string; model: string }; models: unknown[] }
      expect(body.preferred).toEqual({ provider: 'provider-1', model: 'model-1' })
      expect(body.models).toHaveLength(2)
    })
  })

  it('keeps serving models when the default-model service is missing or fails', async () => {
    for (const options of [{ noDefaultModel: true }, { defaultModelError: true }]) {
      const host = createFakeHost(options)
      await withServer(host, async origin => {
        const response = await fetch(`${origin}/api/board-club/models`)
        expect(response.status).toBe(200)
        const body = await response.json() as { preferred?: unknown; models: unknown[] }
        expect(body.preferred).toBeUndefined()
        expect(body.models).toHaveLength(1)
      })
    }
  })

  it('adds Lichess opening statistics to an early chess prompt', async () => {
    const host = createFakeHost()
    const initial = snapshotGame(createGameState('chess'))
    const payload = { game: 'chess', provider: 'provider-0', model: 'model-1', position: initial.position, history: [], legalMoves: initial.legalMoves }
    await withServer(host, async origin => {
      const response = await fetch(`${origin}/api/board-club/move`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) })
      expect(response.status).toBe(200)
      const prompt = host.prompts.at(-1) ?? ''
      expect(prompt).toContain('"openingReference"')
      expect(prompt).toContain('Lichess Masters')
      expect(prompt).toContain('e2e4')
    })
  })

  it('accepts a model that exists in a partial catalog', async () => {
    const host = createFakeHost({ providerCount: 2, failedProviders: ['provider-1'] })
    const initial = snapshotGame(createGameState('chess'))
    const payload = { game: 'chess', provider: 'provider-0', model: 'model-1', position: initial.position, history: [], legalMoves: initial.legalMoves }
    await withServer(host, async origin => {
      const catalog = await fetch(`${origin}/api/board-club/models`)
      expect(catalog.status).toBe(200)
      expect((await catalog.json() as { complete: boolean }).complete).toBe(false)
      const response = await fetch(`${origin}/api/board-club/move`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) })
      expect(response.status).toBe(200)
      expect(await response.json()).toEqual({ move: 'e2e4', explanation: '控制中心' })
    })
  })

  it('accepts only a legal candidate move produced by the model', async () => {
    const host = createFakeHost()
    const initial = snapshotGame(createGameState('chess'))
    const payload = { game: 'chess', provider: 'provider-0', model: 'model-1', position: initial.position, history: [], legalMoves: initial.legalMoves }
    await withServer(host, async origin => {
      const missingModel = await fetch(`${origin}/api/board-club/move`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...payload, model: 'missing' }) })
      expect(missingModel.status).toBe(400)
      expect(await missingModel.json()).toEqual({ error: 'model-not-available' })
      const response = await fetch(`${origin}/api/board-club/move`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) })
      expect(response.status).toBe(200)
      expect(await response.json()).toEqual({ move: 'e2e4', explanation: '控制中心' })
      host.setStream(() => (async function* () { yield { type: 'text-delta', text: '{"move":"e2e5","explanation":"非法"}' }; yield { type: 'finish', reason: { kind: 'stop' } } })())
      const illegal = await fetch(`${origin}/api/board-club/move`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) })
      expect(illegal.status).toBe(502)
      expect(await illegal.json()).toEqual({ error: 'model-returned-invalid-move' })
    })
  })

  it('prepares the move call with a low reasoning tier and a sampling temperature', async () => {
    const host = createFakeHost()
    const initial = snapshotGame(createGameState('chess'))
    const payload = { game: 'chess', provider: 'provider-0', model: 'model-1', position: initial.position, history: [], legalMoves: initial.legalMoves }
    await withServer(host, async origin => {
      const response = await fetch(`${origin}/api/board-club/move`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) })
      expect(response.status).toBe(200)
      expect(host.configs.at(-1)).toMatchObject({ provider: 'provider-0', model: 'model-1', maxTokens: 8192, temperature: 0.35, reasoningEffort: 'low' })
    })
  })

  it('keeps the route default reasoning tier when it has no low effort', async () => {
    const host = createFakeHost({ efforts: [{ id: 'high', name: 'High' }] })
    const initial = snapshotGame(createGameState('chess'))
    const payload = { game: 'chess', provider: 'provider-0', model: 'model-1', position: initial.position, history: [], legalMoves: initial.legalMoves }
    await withServer(host, async origin => {
      const response = await fetch(`${origin}/api/board-club/move`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) })
      expect(response.status).toBe(200)
      expect(host.configs.at(-1)).not.toHaveProperty('reasoningEffort')
    })
  })

  it('surfaces the provider failure code when the model stream fails', async () => {
    const host = createFakeHost()
    const initial = snapshotGame(createGameState('chess'))
    const payload = { game: 'chess', provider: 'provider-0', model: 'model-1', position: initial.position, history: [], legalMoves: initial.legalMoves }
    host.setStream(() => (async function* () { yield { type: 'finish', reason: { kind: 'error', failure: { code: 'AUTH', status: 401, message: 'invalid api key' } } } })())
    await withServer(host, async origin => {
      const response = await fetch(`${origin}/api/board-club/move`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) })
      expect(response.status).toBe(502)
      expect(await response.json()).toEqual({ error: 'model-call-failed', detail: 'model-finish-error (AUTH 401): invalid api key' })
    })
  })

  it('rejects oversized Content-Length before trying to parse the body', async () => {
    const host = createFakeHost()
    await withServer(host, async origin => {
      const address = new URL(origin)
      const port = Number(address.port)
      const response = await new Promise<{ status?: number; connection?: string; body: string; complete: boolean }>((resolve, reject) => {
        const req = httpRequest({
          host: '127.0.0.1', port, path: '/api/board-club/move', method: 'POST',
          headers: { origin: 'http://127.0.0.1', 'content-type': 'application/json', 'content-length': String(65 * 1024) },
        }, res => {
          const chunks: Buffer[] = []
          res.on('data', chunk => chunks.push(Buffer.from(chunk)))
          res.on('end', () => resolve({ status: res.statusCode, connection: res.headers.connection, body: Buffer.concat(chunks).toString('utf8'), complete: res.complete }))
        })
        req.setTimeout(2_000, () => req.destroy(new Error('raw HTTP request timed out')))
        req.on('error', reject)
        req.end(Buffer.alloc(65 * 1024, 0x61))
      })
      expect(response.status).toBe(413)
      expect(response.connection?.toLowerCase()).toBe('close')
      expect(response.complete).toBe(true)
      expect(JSON.parse(response.body)).toEqual({ error: 'request-too-large' })

      const chunkedResponse = await new Promise<string>((resolve, reject) => {
        const socket = connect(port, '127.0.0.1')
        let data = ''
        socket.setTimeout(2_000, () => { socket.destroy(); reject(new Error('chunked HTTP request timed out')) })
        socket.on('data', chunk => { data += chunk.toString('latin1') })
        socket.on('close', () => resolve(data))
        socket.on('error', reject)
        socket.on('connect', () => {
          socket.write([
            'POST /api/board-club/move HTTP/1.1',
            `Host: 127.0.0.1:${port}`,
            'Origin: http://127.0.0.1',
            'Content-Type: application/json',
            'Transfer-Encoding: chunked',
            '',
            '10000',
            'x'.repeat(0x10_000),
            '10000',
            'x'.repeat(0x10_000),
            '0',
            '',
            '',
          ].join('\r\n'))
        })
      })
      const [chunkedHeaders, chunkedBody] = chunkedResponse.split('\r\n\r\n')
      expect(chunkedHeaders?.split('\r\n')[0]).toBe('HTTP/1.1 413 Payload Too Large')
      expect(chunkedHeaders?.toLowerCase()).toContain('connection: close')
      expect(JSON.parse(chunkedBody ?? '')).toEqual({ error: 'request-too-large' })
    })
  })
})

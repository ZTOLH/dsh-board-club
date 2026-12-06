import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, ReactNode } from 'react'
import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-ui-layout/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import { createGameState, playGameMove, replayGameState, snapshotGame, undoGameMove, type GameSnapshot, type GameStateHandle } from '../shared/games.js'
import { API_PREFIX, GAME_LABELS, PANEL_ID, type GameId, type ModelCatalogResponse, type ModelOption, type ModelPreference, type ReviewReply } from '../shared/protocol.js'
import { PAGE_BACKGROUND, PIECE_SHEET } from './artwork.js'
import { accumulateWheelZoom, BOARD_ZOOM_STEP, clampBoardZoom, DEFAULT_BOARD_ZOOM, MAX_BOARD_ZOOM, MIN_BOARD_ZOOM, stepBoardZoom } from './board-zoom.js'
import { buildModelLabels, selectModel } from './model-selection.js'
import { pieceArtIndex, pieceArtPosition } from './pieces.js'
import { addArchive, archiveMeta, archiveTitle, MAX_ARCHIVES, readArchives, removeArchive, writeArchives, type ArchivedGame, type ArchiveStorage } from './archive.js'

export const name = 'dsh-board-club'
export const inject = ['slots']

const CLIENT_API_PREFIX = API_PREFIX.slice(1)
const gameIds: GameId[] = ['chess', 'xiangqi', 'gomoku']

async function readJson<T>(response: Response): Promise<T> {
  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.toLowerCase().includes('application/json')) throw new Error(response.status === 404 ? '找不到棋友会服务，请确认插件已正确安装。' : '服务暂不可用，请检查插件是否已加载。')
  const body = await response.json() as unknown
  if (!response.ok) {
    const error = typeof body === 'object' && body !== null && 'error' in body && typeof body.error === 'string' ? body.error : ''
    const detail = typeof body === 'object' && body !== null && 'detail' in body && typeof body.detail === 'string' ? body.detail : ''
    const message: Record<string, string> = {
      'model-not-available': '所选模型当前不可用，请重新选择。',
      'model-returned-invalid-move': '模型没有返回合法着法，请再试一次。',
      'model-timeout': '模型响应超时，请重试或更换模型。',
      'model-call-failed': '模型调用失败，请稍后重试。',
      'model-catalog-unavailable': '模型目录暂时无法完整读取，请刷新后重试。',
      'too-many-model-calls': '模型调用繁忙，请稍后重试。',
      'too-many-requests': '当前对局请求较多，请稍后重试。',
      'invalid-review-request': '棋谱不足，暂时无法复盘。',
      'request-failed': '模型请求失败，请稍后重试。',
    }
    const authFailure = ['AUTH', 'MISSING_CREDENTIAL', 'INVALID_CREDENTIAL', 'ACCOUNT_SIGN_IN_REQUIRED', 'ACCOUNT_TOKEN_INVALID'].some(code => detail.includes(code))
    const text = authFailure ? '模型鉴权失败：当前模型的提供方凭据不可用。请在 DSH 设置中检查登录或 API Key，或切换 AI 模型。' : message[error] ?? '请求失败，请稍后重试。'
    throw new Error(detail ? `${text}（${detail}）` : text)
  }
  return body as T
}

function localArchiveStorage(): ArchiveStorage | undefined {
  try {
    const storage = globalThis.localStorage
    if (!storage) return undefined
    return { getItem: key => storage.getItem(key), setItem: (key, value) => storage.setItem(key, value) }
  } catch {
    return undefined
  }
}

function parsePreferred(value: unknown): ModelPreference | undefined {
  if (typeof value !== 'object' || value === null) return undefined
  const item = value as Partial<ModelPreference>
  return typeof item.provider === 'string' && typeof item.model === 'string' ? { provider: item.provider, model: item.model } : undefined
}

async function loadModels(signal: AbortSignal, refresh = false): Promise<ModelCatalogResponse> {
  const query = refresh ? '?refresh=1' : ''
  const response = await fetch(`${CLIENT_API_PREFIX}/models${query}`, { headers: { accept: 'application/json' }, cache: 'no-store', signal })
  const data = await readJson<{ models: unknown; complete?: unknown; preferred?: unknown }>(response)
  const preferred = parsePreferred(data.preferred)
  return {
    models: Array.isArray(data.models) ? data.models.filter((item): item is ModelOption => {
      if (typeof item !== 'object' || item === null) return false
      const model = item as Partial<ModelOption>
      return typeof model.provider === 'string' && typeof model.providerName === 'string' && typeof model.id === 'string' && typeof model.name === 'string'
    }) : [],
    complete: data.complete !== false,
    ...(preferred ? { preferred } : {}),
  }
}

const css = `
.bc-page{--bc-bg:#f6f7f9;--bc-card:#fff;--bc-ink:#20232b;--bc-muted:#777e8c;--bc-line:#e7e9ee;--bc-accent:#6862e8;--bc-accent-soft:#eeedff;box-sizing:border-box;height:100%;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:clamp(18px,3vw,40px);color:var(--bc-ink);background:var(--bc-bg);font:14px/1.5 Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}.bc-page *{box-sizing:border-box}.bc-shell{max-width:1180px;margin:auto}.bc-head{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;margin-bottom:24px}.bc-kicker{font-size:11px;font-weight:750;letter-spacing:.14em;color:var(--bc-accent);text-transform:uppercase}.bc-title{margin:4px 0 5px;font-size:clamp(25px,4vw,36px);line-height:1.15;letter-spacing:-.04em}.bc-subtitle{margin:0;color:var(--bc-muted);font-size:14px}.bc-mark{width:50px;height:50px;display:grid;place-items:center;border-radius:16px;background:linear-gradient(140deg,#817bff,#5049d3);color:white;font-size:25px;box-shadow:0 8px 22px #514bc433}.bc-tabs{display:flex;gap:8px;overflow:auto;padding:4px;margin:0 0 18px;border:1px solid var(--bc-line);border-radius:15px;background:var(--bc-card)}.bc-tab{border:0;border-radius:11px;background:transparent;padding:10px 16px;color:var(--bc-muted);font:inherit;font-weight:700;white-space:nowrap;cursor:pointer}.bc-tab[aria-selected=true]{background:var(--bc-accent-soft);color:var(--bc-accent)}.bc-layout{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:18px;align-items:start}.bc-card{border:1px solid var(--bc-line);border-radius:18px;background:var(--bc-card);box-shadow:0 4px 16px #20232b08}.bc-board-card{padding:clamp(14px,2vw,22px)}.bc-board-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}.bc-turn{display:flex;align-items:center;gap:9px;font-weight:750}.bc-dot{width:10px;height:10px;border-radius:99px;background:#6269d6;box-shadow:0 0 0 4px #6761e619}.bc-result{min-height:22px;color:#188a64;font-weight:700}.bc-board-wrap{--bc-zoom:1;width:min(100%,680px);margin:auto;overflow:auto}.bc-board{display:grid;gap:3px;margin:auto;touch-action:manipulation}.bc-cell{position:relative;display:grid;place-items:center;min-width:0;aspect-ratio:1;border:1px solid #d8dce5;border-radius:5px;background:linear-gradient(145deg,#fff,#f5f6f9);color:#343746;font-size:calc(clamp(11px,2.3vw,19px) * var(--bc-zoom));font-weight:750;cursor:pointer;transition:transform .12s,background .12s,border-color .12s}.bc-cell:hover:not(:disabled){transform:translateY(-1px);border-color:#928dff;background:#f2f1ff}.bc-cell:disabled{cursor:default}.bc-cell.bc-dark{color:white;background:#303541;border-color:#303541}.bc-cell.bc-red{color:#fff;background:#c75a4d;border-color:#c75a4d}.bc-cell.bc-last:after{content:"";position:absolute;inset:3px;border:2px solid #f1b64a;border-radius:4px;pointer-events:none}.bc-cell.bc-selected{outline:3px solid #807aff;outline-offset:1px;z-index:1}.bc-cell.bc-gomoku{border-radius:50%;border-color:transparent;background:#e9d7b8;font-size:calc(clamp(7px,1.2vw,11px) * var(--bc-zoom))}.bc-cell.bc-gomoku.bc-dark{background:#20232b;color:white;box-shadow:inset 0 0 0 2px white}.bc-cell.bc-gomoku.bc-lightstone{background:#fff;color:#353744;box-shadow:inset 0 0 0 2px #dedfe5}.bc-board-note{display:flex;justify-content:space-between;margin-top:11px;color:var(--bc-muted);font-size:12px}.bc-zoom{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:0 0 12px;color:var(--bc-muted);font-size:12px}.bc-zoom-value{min-width:48px;text-align:center;color:var(--bc-ink);font-weight:750;font-variant-numeric:tabular-nums}.bc-zoom .bc-button{min-height:32px;padding:4px 12px}.bc-zoom-hint{margin-left:auto}.bc-partial{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0 0;padding:8px 10px;border:1px solid #f0d9a8;border-radius:10px;background:#fffaef;color:#7a5a12;font-size:12px}.bc-partial .bc-button{min-height:28px;padding:2px 9px;font-size:12px}.bc-side{display:grid;gap:14px}.bc-panel{padding:18px}.bc-panel h2{font-size:14px;margin:0 0 14px;letter-spacing:.01em}.bc-label{display:block;margin:12px 0 6px;color:var(--bc-muted);font-size:12px;font-weight:700}.bc-select{width:100%;min-height:40px;border:1px solid var(--bc-line);border-radius:10px;background:#fff;color:var(--bc-ink);padding:8px 10px;font:inherit}.bc-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:15px}.bc-button{min-height:39px;border:1px solid var(--bc-line);border-radius:10px;background:white;color:var(--bc-ink);padding:8px 12px;font:inherit;font-weight:700;cursor:pointer;transition:.15s}.bc-button:hover:not(:disabled){border-color:#b3b0ff;background:#f8f7ff}.bc-button:disabled{opacity:.45;cursor:not-allowed}.bc-button.primary{border-color:var(--bc-accent);background:var(--bc-accent);color:white}.bc-button.primary:hover:not(:disabled){background:#5550d0}.bc-status{min-height:20px;margin-top:10px;color:var(--bc-muted);font-size:12px}.bc-error{color:#c24747}.bc-explain{padding:12px;border-radius:11px;background:#f7f6ff;color:#4d4a81;white-space:pre-wrap}.bc-history{max-height:150px;overflow:auto;padding:0;margin:0;list-style:none}.bc-history li{display:flex;justify-content:space-between;gap:10px;padding:5px 0;border-bottom:1px solid #f0f1f4;color:#555b68;font-size:12px}.bc-history li span:last-child{color:#272b33;font-weight:650}.bc-footnote{margin-top:18px;color:var(--bc-muted);font-size:11px}.bc-empty{padding:15px;border:1px dashed var(--bc-line);border-radius:12px;color:var(--bc-muted);text-align:center;font-size:13px}.bc-loading{opacity:.7;pointer-events:none}.bc-icon{width:100%;height:100%;display:grid;place-items:center;color:var(--bc-accent);font-size:20px;font-weight:800}.bc-error-banner{padding:9px 11px;border-radius:10px;background:#fff1f0;color:#a63c34;font-size:12px}.bc-success{color:#16845f}
@media(max-width:820px){.bc-layout{grid-template-columns:1fr}.bc-side{grid-template-columns:repeat(2,minmax(0,1fr))}.bc-page{padding:18px}.bc-head{margin-bottom:17px}}@media(max-width:540px){.bc-side{grid-template-columns:1fr}.bc-board-card{padding:12px}.bc-tabs{gap:3px}.bc-tab{padding:9px 12px}.bc-board-wrap{overflow:auto}.bc-cell{min-width:calc(25px * var(--bc-zoom))}}.bc-cell:focus-visible,.bc-tab:focus-visible,.bc-button:focus-visible,.bc-promo:focus-visible{outline:3px solid #4f46e5;outline-offset:2px;z-index:2}.bc-promotion{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px auto 0;width:min(100%,680px);padding:10px 12px;border:1px solid var(--bc-line);border-radius:12px;background:var(--bc-card)}.bc-promotion-label{font-weight:700}.bc-promo{border:1px solid var(--bc-line);border-radius:9px;background:#fff;color:var(--bc-ink);padding:7px 11px;font:inherit;font-weight:700;cursor:pointer}.bc-board{--bc-zoom:1;display:flex!important;flex-direction:column;max-width:100%}.bc-row{display:grid;width:100%}.bc-cell[aria-disabled=true]{cursor:not-allowed}.bc-legal{margin:10px 0 0;padding:10px 12px;border-top:1px solid var(--bc-line);color:var(--bc-muted);font-size:12px}.bc-legal summary{color:var(--bc-ink);font-weight:700;cursor:pointer}.bc-legal p{margin:8px 0 0}.bc-legal a{color:var(--bc-accent);text-underline-offset:2px}

/* --- 棋友会 · 木纹棋盘与贴图棋子 --- */
.bc-page{--bc-bg:#f2eadc;--bc-card:rgba(255,253,248,.9);--bc-ink:#2b261f;--bc-muted:#7a6f60;--bc-line:rgba(91,69,42,.18);--bc-accent:#a44632;--bc-accent-soft:#f7e8de;background-color:#f2eadc;background-image:linear-gradient(125deg,rgba(252,248,240,.86),rgba(252,248,240,.7) 45%,rgba(252,248,240,.9)),url("${PAGE_BACKGROUND}");background-size:cover;background-position:center top;background-attachment:fixed;background-repeat:no-repeat}
.bc-page .bc-title{font-family:"STKaiti","KaiTi","Kaiti SC","Songti SC",serif;font-weight:800;letter-spacing:.01em}
.bc-page .bc-kicker{color:#a44632}
.bc-page .bc-mark{background:linear-gradient(140deg,#bd553d,#7c2f24);box-shadow:0 8px 22px #7c2f2440}
.bc-page .bc-card{border-color:rgba(111,83,48,.18);background:linear-gradient(160deg,rgba(255,253,248,.96),rgba(250,244,233,.91));box-shadow:0 18px 40px rgba(79,55,24,.1);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.bc-page .bc-board-card{background:linear-gradient(155deg,rgba(255,252,245,.97),rgba(246,236,220,.93));border-color:rgba(129,94,50,.24)}
.bc-page .bc-tabs{background:rgba(255,253,248,.82);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.bc-page .bc-tab[aria-selected=true]{background:#f6e3d8;color:#9a3f2d}
.bc-page .bc-button{background:rgba(255,252,246,.88);border-color:rgba(91,69,42,.2)}
.bc-page .bc-button:hover:not(:disabled){border-color:#c88b74;background:#fff6ec}
.bc-page .bc-button.primary{background:#a44632;border-color:#a44632}
.bc-page .bc-button.primary:hover:not(:disabled){background:#8c3828}
.bc-page .bc-dot{background:#a44632;box-shadow:0 0 0 4px #a4463219}
.bc-board.bc-xiangqi{padding:11px;border:1px solid #9c713f;border-radius:14px;gap:2px;background:radial-gradient(circle at 28% 18%,rgba(255,247,225,.42),transparent 52%),repeating-linear-gradient(92deg,rgba(103,62,22,.055) 0 1px,transparent 1px 7px),linear-gradient(135deg,#dfc191,#c9a066 54%,#d8b47e);box-shadow:inset 0 0 0 1px rgba(255,244,220,.55),inset 0 10px 28px rgba(92,54,16,.16),0 16px 30px rgba(65,38,10,.22)}
.bc-xiangqi .bc-cell{color:#3a2a1a;border-color:rgba(91,58,26,.32);border-radius:3px;background:rgba(255,248,235,.05)}
.bc-xiangqi .bc-cell.bc-dark,.bc-xiangqi .bc-cell.bc-red{color:#3a2a1a;background:rgba(255,250,240,.04);border-color:rgba(91,58,26,.36)}
.bc-xiangqi .bc-cell:hover:not(:disabled){transform:none;background:rgba(255,247,225,.24);border-color:rgba(255,231,183,.78)}
.bc-xiangqi .bc-cell.bc-art-cell{color:transparent}
.bc-xiangqi .bc-cell.bc-last:after{inset:3%;border:2px solid #ffd37d;border-radius:50%;box-shadow:0 0 0 2px rgba(115,63,18,.3),0 0 14px rgba(255,201,92,.7)}
.bc-xiangqi .bc-cell.bc-selected{outline:2px solid #ffe1a6;outline-offset:-2px;box-shadow:0 0 0 3px rgba(151,58,37,.5)}
.bc-piece-art{display:block;width:88%;aspect-ratio:1;border-radius:50%;background-image:url("${PIECE_SHEET}");background-size:700% 200%;background-repeat:no-repeat;pointer-events:none;filter:drop-shadow(0 3px 3px rgba(50,27,8,.4));transition:transform .12s,filter .12s}
.bc-xiangqi .bc-cell:hover:not(:disabled) .bc-piece-art{transform:translateY(-1px) scale(1.03)}
.bc-xiangqi .bc-cell.bc-selected .bc-piece-art{transform:scale(1.06)}
.bc-archive-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:2px}
.bc-archive-head h2{margin:0}
.bc-archive-count{font-size:11px;color:var(--bc-muted);font-variant-numeric:tabular-nums;letter-spacing:.02em}
.bc-archive-hint{margin:0 0 10px;color:var(--bc-muted);font-size:12px;line-height:1.6}
.bc-archive-save{width:100%}
.bc-archive-notice{margin-top:8px;padding:7px 9px;border:1px solid rgba(164,70,50,.2);border-radius:9px;background:rgba(247,232,222,.72);color:#8c3828;font-size:12px;line-height:1.5}
.bc-archive-list{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-direction:column;gap:7px;max-height:260px;overflow:auto;overscroll-behavior:contain}
.bc-archive-item{display:flex;align-items:stretch;gap:6px;min-width:0}
.bc-archive-open{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px;text-align:left;border:1px solid var(--bc-line);border-radius:10px;background:rgba(255,252,246,.72);color:var(--bc-ink);padding:8px 10px;font:inherit;cursor:pointer}
.bc-archive-open:hover:not(:disabled){border-color:#c88b74;background:#fff6ec}
.bc-archive-open:focus-visible{outline:3px solid #4f46e5;outline-offset:2px}
.bc-archive-open:disabled{opacity:.6;cursor:not-allowed}
.bc-archive-title{font-size:13px;font-weight:700;line-height:1.35;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bc-archive-meta{font-size:11px;color:var(--bc-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bc-archive-delete{flex:0 0 auto;padding:0 9px;font-size:12px}
`

function BoardClubIcon({ size, active }: { size: number; active: boolean }): ReactNode {
  return <span data-dsh-panel-entry style={{ width: size, height: size, display: 'grid', placeItems: 'center', color: active ? 'var(--dsh-accent, #6862e8)' : 'currentColor', fontSize: Math.max(16, size * 0.78), fontWeight: 800, lineHeight: 1 }} aria-hidden="true">♟</span>
}

function BoardClubPage(): ReactNode {
  const [game, setGame] = useState<GameId>('chess')
  const gameHandlesRef = useRef<Partial<Record<GameId, GameStateHandle>>>({})
  if (!gameHandlesRef.current.chess) gameHandlesRef.current.chess = createGameState('chess')
  const initialHandle = gameHandlesRef.current.chess!
  const handleRef = useRef<GameStateHandle>(initialHandle)
  const [snapshot, setSnapshot] = useState<GameSnapshot>(() => snapshotGame(initialHandle))
  const [revision, setRevision] = useState(0)
  const [models, setModels] = useState<ModelOption[]>([])
  const [modelCatalogPartial, setModelCatalogPartial] = useState(false)
  const [boardZoom, setBoardZoom] = useState(DEFAULT_BOARD_ZOOM)
  const [selectedModel, setSelectedModel] = useState('')
  const [side, setSide] = useState<'first' | 'second'>('first')
  const [promotionMoves, setPromotionMoves] = useState<string[]>([])
  const [loadingModels, setLoadingModels] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [explanation, setExplanation] = useState('')
  const [review, setReview] = useState('')
  const [archives, setArchives] = useState<ArchivedGame[]>(() => readArchives(localArchiveStorage()))
  const [archiveNotice, setArchiveNotice] = useState('')
  const [selected, setSelected] = useState('')
  const [focusedCell, setFocusedCell] = useState('')
  const [activeTab, setActiveTab] = useState(0)
  const busyRef = useRef(false)
  const boardRef = useRef<HTMLDivElement | null>(null)
  const boardWrapRef = useRef<HTMLDivElement | null>(null)
  const boardZoomRef = useRef(DEFAULT_BOARD_ZOOM)
  const promotionOptionRef = useRef<HTMLButtonElement | null>(null)
  const hadPromotionRef = useRef(false)
  const promotionTargetRef = useRef('')
  const modelControllerRef = useRef<AbortController | null>(null)
  const modelRequestIdRef = useRef(0)
  const gameRef = useRef(game)
  const sideRef = useRef(side)
  const generationRef = useRef(0)
  const requestControllerRef = useRef<AbortController | null>(null)

  const activeModel = useMemo(() => models.find(item => `${item.provider}\0${item.id}` === selectedModel), [models, selectedModel])
  const modelLabels = useMemo(() => buildModelLabels(models), [models])
  const isHumanTurn = useMemo(() => {
    const firstLabels: Record<GameId, string> = { chess: '白方', xiangqi: '红方', gomoku: '黑方' }
    return side === 'first' ? snapshot.turn === firstLabels[game] : snapshot.turn !== firstLabels[game]
  }, [game, side, snapshot.turn])

  const refresh = useCallback((target: GameStateHandle) => {
    handleRef.current = target
    setSnapshot(snapshotGame(target))
    setRevision(value => value + 1)
  }, [])

  const refreshModels = useCallback((refresh = false) => {
    modelControllerRef.current?.abort()
    const controller = new AbortController()
    modelControllerRef.current = controller
    const requestId = ++modelRequestIdRef.current
    setLoadingModels(true)
    loadModels(controller.signal, refresh).then(items => {
      if (controller.signal.aborted || modelRequestIdRef.current !== requestId) return
      setModels(items.models)
      setModelCatalogPartial(!items.complete)
      setSelectedModel(current => selectModel(items.models, current, items.preferred))
      setError(items.models.length ? '' : '没有发现已配置的可用模型，请在 DSH 设置中启用一个模型。')
    }).catch(reason => {
      if (!controller.signal.aborted && modelRequestIdRef.current === requestId) { setModelCatalogPartial(false); setError(reason instanceof Error ? reason.message : '无法读取模型目录。') }
    }).finally(() => {
      if (modelRequestIdRef.current === requestId) { modelControllerRef.current = null; setLoadingModels(false) }
    })
  }, [])

  useEffect(() => { refreshModels(); return () => { modelRequestIdRef.current += 1; modelControllerRef.current?.abort() } }, [refreshModels])
  useEffect(() => () => { generationRef.current += 1; requestControllerRef.current?.abort() }, [])

  useEffect(() => { gameRef.current = game }, [game])
  useEffect(() => { sideRef.current = side }, [side])
  useEffect(() => {
    if (!busy) sideRef.current = side
  }, [busy, side])

  const postModel = useCallback(async <T,>(path: string, payload: unknown, signal: AbortSignal): Promise<T> => {
    const response = await fetch(`${CLIENT_API_PREFIX}/${path}`, {
      method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(payload), cache: 'no-store', signal,
    })
    return readJson<T>(response)
  }, [])

  const askAi = useCallback(async (target: GameStateHandle, current: GameSnapshot, model: ModelOption) => {
    if (busyRef.current || current.over) return
    const generation = generationRef.current
    const controller = new AbortController()
    requestControllerRef.current?.abort()
    requestControllerRef.current = controller
    busyRef.current = true
    setBusy(true)
    setError('')
    setExplanation('')
    try {
      const result = await postModel<{ move: string; explanation: string }>('move', {
        game: current.game, position: current.position, history: current.history,
        legalMoves: current.legalMoves, provider: model.provider, model: model.id,
      }, controller.signal)
      if (generationRef.current !== generation || gameRef.current !== current.game || sideRef.current !== side || handleRef.current !== target) return
      const latest = snapshotGame(target)
      if (latest.position !== current.position || latest.history.length !== current.history.length || latest.history.some((move, index) => move !== current.history[index]) || latest.legalMoves.length !== current.legalMoves.length || latest.legalMoves.some((move, index) => move !== current.legalMoves[index])) {
        setError('局面已变化，AI 着法已取消，请重新尝试。')
        return
      }
      playGameMove(target, result.move)
      refresh(target)
      setExplanation(result.explanation)
    } catch (reason) {
      if (generationRef.current === generation) setError(reason instanceof Error ? reason.message : 'AI 对局失败，请稍后重试。')
    } finally {
      if (generationRef.current === generation) {
        busyRef.current = false
        requestControllerRef.current = null
        setBusy(false)
      }
    }
  }, [postModel, refresh, side])

  useEffect(() => {
    if (isHumanTurn || snapshot.over || busy || !activeModel || loadingModels || error) return
    void askAi(handleRef.current, snapshot, activeModel)
  }, [activeModel, askAi, busy, error, isHumanTurn, loadingModels, revision, snapshot])

  const startGame = useCallback((nextGame: GameId, forceReset = false) => {
    setActiveTab(Math.max(0, gameIds.indexOf(nextGame)))
    if (nextGame === gameRef.current && !forceReset) return
    const currentGame = gameRef.current
    gameHandlesRef.current[currentGame] = handleRef.current
    generationRef.current += 1
    requestControllerRef.current?.abort()
    requestControllerRef.current = null
    busyRef.current = false
    setBusy(false)
    promotionTargetRef.current = ''
    setPromotionMoves([])
    setGame(nextGame)
    setFocusedCell('')
    gameRef.current = nextGame
    setSelected('')
    setExplanation('')
    setReview('')
    setError('')
    const nextHandle = forceReset ? createGameState(nextGame) : gameHandlesRef.current[nextGame] ?? createGameState(nextGame)
    gameHandlesRef.current[nextGame] = nextHandle
    handleRef.current = nextHandle
    setSnapshot(snapshotGame(nextHandle))
  }, [])

  const userMove = useCallback((move: string) => {
    if (busyRef.current || !isHumanTurn || snapshot.over) return
    const handle = handleRef.current
    try {
      playGameMove(handle, move)
      refresh(handle)
      setSelected('')
      setExplanation('')
      setReview('')
      setError('')
    } catch {
      setError('这一步不符合当前棋规，请重新选择。')
    }
  }, [isHumanTurn, refresh, snapshot.over])

  const handleCell = useCallback((cell: GameSnapshot['board'][number][number], row: number, col: number) => {
    if (busyRef.current || !isHumanTurn || snapshot.over || busy) return
    if (game === 'gomoku') {
      setFocusedCell(cell.label)
      if (!cell.piece) userMove(`${row},${col}`)
      return
    }
    const point = cell.label
    setFocusedCell(point)
    if (promotionMoves.length) setPromotionMoves([])
    if (selected && game === 'chess') {
      const promotionCandidates = snapshot.legalMoves.filter(candidate => candidate.startsWith(`${selected}${point}`) && candidate.length === 5)
      if (promotionCandidates.length > 1) {
        promotionTargetRef.current = point
        setPromotionMoves(promotionCandidates)
        return
      }
    }
    const ownColor = game === 'chess' ? snapshot.turn === '白方' ? 'w' : 'b' : snapshot.turn === '红方' ? 'red' : 'black'
    if (cell.piece && cell.color === ownColor) { promotionTargetRef.current = ''; setPromotionMoves([]); setSelected(point); return }
    if (!selected) return
    const destination = `${selected}${point}`
    const move = snapshot.legalMoves.find(candidate => game === 'chess' ? candidate === `${destination}q` || candidate === destination : candidate === destination)
    if (move) userMove(move)
    else setSelected('')
    setPromotionMoves([])
  }, [busy, game, isHumanTurn, promotionMoves, selected, snapshot, userMove])

  const onBoardKeyDown = useCallback((event: KeyboardEvent<HTMLButtonElement>, row: number, col: number) => {
    const rows = snapshot.board.length
    const cols = snapshot.board[0]?.length ?? 0
    let nextRow = row, nextCol = col
    if (event.key === 'ArrowUp') nextRow -= 1
    else if (event.key === 'ArrowDown') nextRow += 1
    else if (event.key === 'ArrowLeft') nextCol -= 1
    else if (event.key === 'ArrowRight') nextCol += 1
    else if (event.key === 'Home') nextCol = 0
    else if (event.key === 'End') nextCol = cols - 1
    else if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); const cell = snapshot.board[row]?.[col]; if (cell) handleCell(cell, row, col); return }
    else return
    event.preventDefault()
    nextRow = Math.max(0, Math.min(rows - 1, nextRow))
    nextCol = Math.max(0, Math.min(cols - 1, nextCol))
    const target = snapshot.board[nextRow]?.[nextCol]?.label
    if (target) setFocusedCell(target)
  }, [handleCell, snapshot.board, promotionMoves.length])

  useEffect(() => {
    if (!focusedCell) return
    boardRef.current?.querySelector<HTMLButtonElement>(`[data-cell-label="${CSS.escape(focusedCell)}"]`)?.focus()
  }, [focusedCell, isHumanTurn, busy, snapshot.over])

  useEffect(() => {
    boardZoomRef.current = boardZoom
  }, [boardZoom])

  useEffect(() => {
    const wrap = boardWrapRef.current
    if (!wrap) return
    let accumulated = 0
    const onWheel = (event: WheelEvent) => {
      // A plain wheel belongs to the page and the scroll container. Only the
      // explicit zoom gesture is intercepted so the board never traps scrolling.
      if (!event.ctrlKey && !event.metaKey) {
        accumulated = 0
        return
      }
      if (event.deltaY === 0) return
      event.preventDefault()
      const wheel = accumulateWheelZoom(accumulated, event.deltaY, event.deltaMode)
      accumulated = wheel.accumulated
      if (wheel.steps === 0) return
      const zoom = boardZoomRef.current
      const next = clampBoardZoom(zoom + wheel.steps * BOARD_ZOOM_STEP)
      if (next === MIN_BOARD_ZOOM || next === MAX_BOARD_ZOOM) accumulated = 0
      if (next !== zoom) {
        boardZoomRef.current = next
        setBoardZoom(next)
      }
    }
    wrap.addEventListener('wheel', onWheel, { passive: false })
    return () => wrap.removeEventListener('wheel', onWheel)
  }, [])

  useEffect(() => {
    const open = promotionMoves.length > 1
    if (open && !hadPromotionRef.current) requestAnimationFrame(() => promotionOptionRef.current?.focus())
    if (!open && hadPromotionRef.current) requestAnimationFrame(() => {
      const target = promotionTargetRef.current
      const label = target || focusedCell
      const square = label ? boardRef.current?.querySelector<HTMLButtonElement>(`[data-cell-label="${CSS.escape(label)}"]`) : null
      square?.focus()
    })
    hadPromotionRef.current = open
  }, [promotionMoves])

  const choosePromotion = useCallback((move: string) => {
    const destination = move.slice(2, 4)
    promotionTargetRef.current = destination
    userMove(move)
    setPromotionMoves([])
    setFocusedCell(destination)
  }, [userMove])

  const retryAi = useCallback(() => { setError(''); setRevision(value => value + 1) }, [])
  const zoomIn = useCallback(() => setBoardZoom(current => stepBoardZoom(current, 1)), [])
  const zoomOut = useCallback(() => setBoardZoom(current => stepBoardZoom(current, -1)), [])
  const resetBoardZoom = useCallback(() => setBoardZoom(DEFAULT_BOARD_ZOOM), [])
  const retryModels = useCallback(() => { setModels([]); setSelectedModel(''); setError(''); setModelCatalogPartial(false); refreshModels(true) }, [refreshModels])

  const saveArchive = useCallback(() => {
    if (!snapshot.history.length) return
    const savedAt = Date.now()
    const item: ArchivedGame = {
      id: `save-${savedAt.toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      game,
      history: [...snapshot.history],
      side,
      result: snapshot.result,
      savedAt,
    }
    const next = addArchive(archives, item)
    if (!writeArchives(localArchiveStorage(), next)) {
      setArchiveNotice('写入本机存储失败，请检查浏览器的存储权限。')
      return
    }
    setArchives(next)
    setArchiveNotice('当前对局已保存到本机。')
  }, [archives, game, side, snapshot.history, snapshot.result])

  const loadArchive = useCallback((item: ArchivedGame) => {
    if (busyRef.current) return
    if (snapshot.history.length && !window.confirm('当前对局还有棋谱，载入存档会替换当前对局。继续？')) return
    const target = replayGameState(item.game, item.history)
    if (!target) {
      setArchiveNotice('这条存档无法重放，可能已经损坏。')
      return
    }
    generationRef.current += 1
    requestControllerRef.current?.abort()
    requestControllerRef.current = null
    busyRef.current = false
    setBusy(false)
    promotionTargetRef.current = ''
    setPromotionMoves([])
    setGame(item.game)
    gameRef.current = item.game
    setSide(item.side)
    sideRef.current = item.side
    setActiveTab(Math.max(0, gameIds.indexOf(item.game)))
    gameHandlesRef.current[item.game] = target
    refresh(target)
    setSelected('')
    setFocusedCell('')
    setExplanation('')
    setReview('')
    setError('')
    setArchiveNotice('已载入存档，可以继续下棋。')
  }, [refresh, snapshot.history.length])

  const deleteArchive = useCallback((item: ArchivedGame) => {
    if (!window.confirm(`删除存档「${archiveTitle(item)}」？`)) return
    const next = removeArchive(archives, item.id)
    if (!writeArchives(localArchiveStorage(), next)) {
      setArchiveNotice('写入本机存储失败，请检查浏览器的存储权限。')
      return
    }
    setArchives(next)
    setArchiveNotice('已删除存档。')
  }, [archives])

  useEffect(() => {
    if (!archiveNotice) return
    const timer = window.setTimeout(() => setArchiveNotice(''), 4000)
    return () => window.clearTimeout(timer)
  }, [archiveNotice])

  const undo = useCallback(() => {
    if (busyRef.current || !snapshot.history.length) return
    generationRef.current += 1
    requestControllerRef.current?.abort()
    requestControllerRef.current = null
    const handle = handleRef.current
    undoGameMove(handle)
    if (snapshot.history.length > 1) undoGameMove(handle)
    refresh(handle)
    setSelected('')
    setExplanation('')
    setReview('')
    setError('')
  }, [refresh, snapshot.history.length])

  const restart = useCallback(() => startGame(gameRef.current, true), [startGame])

  const requestReview = useCallback(async () => {
    if (!activeModel || !snapshot.over || snapshot.history.length < 2 || busyRef.current) return
    const generation = generationRef.current
    const controller = new AbortController()
    requestControllerRef.current?.abort()
    requestControllerRef.current = controller
    busyRef.current = true
    setBusy(true)
    setError('')
    setReview('')
    try {
      const result = await postModel<ReviewReply>('review', {
        game, position: snapshot.position, history: snapshot.history,
        provider: activeModel.provider, model: activeModel.id,
      }, controller.signal)
      if (generationRef.current === generation) setReview(result.review)
    } catch (reason) {
      if (generationRef.current === generation) setError(reason instanceof Error ? reason.message : '棋局复盘失败。')
    } finally {
      if (generationRef.current === generation) {
        busyRef.current = false
        requestControllerRef.current = null
        setBusy(false)
      }
    }
  }, [activeModel, game, postModel, snapshot.history, snapshot.position, snapshot.over])

  const lastMoves = snapshot.history.slice(-8)
  const boardColumns = snapshot.board[0]?.length ?? 1
  const lastMove = snapshot.lastMove
  const boardBaseWidth = game === 'gomoku' ? 560 : 680
  const boardZoomPercent = Math.round(boardZoom * 100)
  const boardStyle = {
    '--bc-zoom': String(boardZoom),
    gridTemplateColumns: `repeat(${boardColumns}, minmax(calc(25px * var(--bc-zoom)), 1fr))`,
    width: `calc(min(100%, ${boardBaseWidth}px) * var(--bc-zoom))`,
    maxWidth: 'none',
  } as CSSProperties
  const rowStyle = { gridTemplateColumns: `repeat(${boardColumns}, minmax(calc(25px * var(--bc-zoom)), 1fr))` } as CSSProperties

  return <main className="bc-page"><style>{css}</style><div className="bc-shell">
    <header className="bc-head"><div><div className="bc-kicker">DSH · GAME & LEARNING</div><h1 className="bc-title">棋友会</h1><p className="bc-subtitle">把每一步走明白。和模型练习，也可以复盘整盘棋。</p></div><div className="bc-mark" aria-hidden="true">♟</div></header>
    <nav className="bc-tabs" role="tablist" aria-label="选择棋类">{gameIds.map((id, index) => <button key={id} id={`bc-tab-${id}`} type="button" role="tab" data-game-tab={id} className="bc-tab" aria-selected={game === id} aria-controls="bc-game-panel" tabIndex={activeTab === index ? 0 : -1} onFocus={() => setActiveTab(index)} onKeyDown={event => { if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'Home' || event.key === 'End') { event.preventDefault(); const next = event.key === 'Home' ? 0 : event.key === 'End' ? gameIds.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : gameIds.length - 1)) % gameIds.length; setActiveTab(next); if (gameIds[next] !== game) startGame(gameIds[next]!); requestAnimationFrame(() => document.querySelector<HTMLButtonElement>(`[data-game-tab="${gameIds[next]}"]`)?.focus()) } }} onClick={() => startGame(id)}>{GAME_LABELS[id]}</button>)}</nav>
    <div className="bc-layout">
      <section className={`bc-card bc-board-card${busy ? ' bc-loading' : ''}`} id="bc-game-panel" role="tabpanel" aria-labelledby={`bc-tab-${game}`} aria-label={`${GAME_LABELS[game]}棋盘`}>
        <div className="bc-board-top"><div className="bc-turn"><i className="bc-dot" />轮到：{snapshot.over ? '本局结束' : snapshot.turn}</div><div className={`bc-result${snapshot.over ? ' bc-success' : ''}`}>{snapshot.result}</div></div>
        <div className="bc-zoom" role="group" aria-label="棋盘缩放">
          <button type="button" className="bc-button" onClick={zoomOut} disabled={boardZoom <= MIN_BOARD_ZOOM} aria-label="缩小棋盘">−</button>
          <span className="bc-zoom-value" aria-live="polite">{boardZoomPercent}%</span>
          <button type="button" className="bc-button" onClick={zoomIn} disabled={boardZoom >= MAX_BOARD_ZOOM} aria-label="放大棋盘">＋</button>
          <button type="button" className="bc-button" onClick={resetBoardZoom} disabled={boardZoom === DEFAULT_BOARD_ZOOM}>重置缩放</button>
          <span className="bc-zoom-hint">滚轮滚动 · Ctrl/⌘ + 滚轮缩放</span>
        </div>
        <div className="bc-board-wrap" ref={boardWrapRef}><div ref={boardRef} tabIndex={-1} className={`bc-board${game === 'xiangqi' ? ' bc-xiangqi' : ''}`} role="grid" aria-label={`${GAME_LABELS[game]}棋盘，共${snapshot.board.length}行${boardColumns}列`} aria-rowcount={snapshot.board.length} aria-colcount={boardColumns} style={boardStyle}>
          {snapshot.board.map((row, rowIndex) => <div className="bc-row" role="row" key={`row-${rowIndex}`} style={rowStyle}>{row.map((cell, colIndex) => {
            const isLast = !!lastMove && (game === 'gomoku' ? lastMove.to === cell.label : lastMove.to === cell.label || lastMove.from === cell.label)
            const artIndex = game === 'xiangqi' && cell.piece ? pieceArtIndex(cell.piece, cell.color) : -1
            const classNames = ['bc-cell', game === 'gomoku' ? 'bc-gomoku' : '', cell.color === 'b' || cell.color === 'black' ? 'bc-dark' : cell.color === 'red' ? 'bc-red' : game === 'gomoku' && cell.piece === '○' ? 'bc-lightstone' : '', isLast ? 'bc-last' : '', selected === cell.label ? 'bc-selected' : '', artIndex >= 0 ? 'bc-art-cell' : ''].filter(Boolean).join(' ')
            const cellName = cell.piece ? `${cell.label}，${cell.color === 'w' ? '白方' : cell.color === 'b' ? '黑方' : cell.color === 'red' ? '红方' : cell.color === 'black' ? '黑方' : cell.piece === '●' ? '黑方' : '白方'}${cell.piece}` : `${cell.label}，空位`
            return <button key={`${rowIndex}-${colIndex}`} type="button" role="gridcell" data-cell-label={cell.label} tabIndex={focusedCell === cell.label || (!focusedCell && rowIndex === 0 && colIndex === 0) ? 0 : -1} aria-label={cellName} aria-selected={selected === cell.label} aria-disabled={!isHumanTurn || snapshot.over || busy || (game === 'gomoku' && !!cell.piece)} className={classNames} onFocus={() => setFocusedCell(cell.label)} onKeyDown={event => onBoardKeyDown(event, rowIndex, colIndex)} onClick={() => handleCell(cell, rowIndex, colIndex)}>{artIndex >= 0 ? <span className="bc-piece-art" aria-hidden="true" style={{ backgroundPosition: pieceArtPosition(artIndex) }} /> : cell.piece}</button>
          })}</div>)}
        </div></div>
        {promotionMoves.length > 1 && <div className="bc-promotion" role="group" aria-label="选择升变棋子"><span className="bc-promotion-label" aria-live="polite">兵已到达底线，选择升变：</span>{promotionMoves.map((move, index) => { const kind = move.slice(-1); const labels: Record<string, string> = { q: '后', r: '车', b: '象', n: '马' }; return <button ref={index === 0 ? promotionOptionRef : undefined} key={move} type="button" className="bc-promo" onClick={() => choosePromotion(move)}>{labels[kind] ?? kind.toUpperCase()}</button> })}<button type="button" className="bc-promo" onClick={() => { promotionTargetRef.current = ''; setPromotionMoves([]) }}>取消</button></div>}
        <div className="bc-board-note"><span>{game === 'gomoku' ? '自由规则 · 15 × 15' : game === 'xiangqi' ? '中国象棋 · 标准棋盘' : '国际象棋 · 标准棋盘'}</span><span>{snapshot.history.length} 手</span></div>
      </section>
      <aside className="bc-side">
        <section className="bc-card bc-panel"><h2>对局设置</h2>
          <label className="bc-label" htmlFor="bc-model">AI 模型</label>
          <select id="bc-model" className="bc-select" value={selectedModel} onChange={event => { setSelectedModel(event.target.value); setError('') }} disabled={loadingModels || busy || !models.length}>
            {loadingModels && <option value="">正在读取模型…</option>}
            {!loadingModels && !models.length && <option value="">暂无可用模型</option>}
            {models.map((item, index) => <option key={`${item.provider}-${item.id}`} value={`${item.provider}\0${item.id}`}>{modelLabels[index] ?? `${item.name} · ${item.providerName}`}</option>)}
          </select>
          {!loadingModels && modelCatalogPartial && <div className="bc-partial" role="status">模型目录部分可用：个别提供方读取失败或超时，已列出可用模型。<button type="button" className="bc-button" onClick={retryModels} disabled={loadingModels || busy}>重新扫描</button></div>}
          <label className="bc-label" htmlFor="bc-side">执棋方</label>
          <select id="bc-side" className="bc-select" value={side} onChange={event => { const next = event.target.value as 'first' | 'second'; setSide(next); sideRef.current = next; setError(''); setExplanation('') }} disabled={busy}>
            <option value="first">我先手</option><option value="second">我后手</option>
          </select>
          <div className="bc-actions"><button className="bc-button" onClick={undo} disabled={!snapshot.history.length || busy}>悔棋</button><button className="bc-button" onClick={restart} disabled={busy}>重新开始</button></div>
          <div className="bc-status">{loadingModels ? '正在连接 DSH 模型目录…' : activeModel ? `已连接：${activeModel.providerName} / ${activeModel.name}` : '请先在 DSH 中配置可用模型'}<button type="button" className="bc-button" style={{ marginLeft: 8 }} onClick={retryModels} disabled={loadingModels || busy}>{loadingModels ? '刷新中…' : '刷新模型目录'}</button></div>
          {error && <div className="bc-error-banner" role="alert">{error}{!loadingModels && !snapshot.over && !isHumanTurn && activeModel && <button type="button" className="bc-button" style={{ marginLeft: 8 }} onClick={retryAi}>重试 AI</button>}</div>}
        </section>
        <section className="bc-card bc-panel"><h2>棋谱与讲解</h2>
          {explanation && <div className="bc-explain" aria-live="polite">💡 {explanation}</div>}
          {lastMoves.length ? <ol className="bc-history">{lastMoves.map((move, index) => <li key={`${snapshot.history.length}-${index}`}><span>{snapshot.history.length - lastMoves.length + index + 1}.</span><span>{move}</span></li>)}</ol> : <div className="bc-empty">开局后，最近着法会显示在这里。</div>}
          <button className="bc-button primary" style={{ width: '100%', marginTop: 12 }} onClick={() => void requestReview()} disabled={!activeModel || !snapshot.over || snapshot.history.length < 2 || busy}>{busy ? '模型思考中…' : '✦ 复盘本局'}</button>
          {review && <div className="bc-explain" style={{ marginTop: 10 }} aria-live="polite">{review}</div>}
        </section>
        <section className="bc-card bc-panel bc-archive">
          <div className="bc-archive-head"><h2>对局存档</h2><span className="bc-archive-count">{archives.length} / {MAX_ARCHIVES}</span></div>
          <p className="bc-archive-hint">保存当前棋谱到本机浏览器，之后可以随时载入继续。</p>
          <button type="button" className="bc-button primary bc-archive-save" onClick={saveArchive} disabled={!snapshot.history.length || busy}>{busy ? '模型思考中…' : snapshot.history.length ? '保存当前对局' : '先走一步再保存'}</button>
          {archiveNotice && <div className="bc-archive-notice" role="status">{archiveNotice}</div>}
          {archives.length ? <ul className="bc-archive-list">{archives.map(item => <li className="bc-archive-item" key={item.id}>
            <button type="button" className="bc-archive-open" onClick={() => loadArchive(item)} disabled={busy} aria-label={`载入存档：${archiveTitle(item)}，${archiveMeta(item)}`}>
              <span className="bc-archive-title">{archiveTitle(item)}</span>
              <span className="bc-archive-meta">{archiveMeta(item)}</span>
            </button>
            <button type="button" className="bc-button bc-archive-delete" onClick={() => deleteArchive(item)} disabled={busy} aria-label={`删除存档：${archiveTitle(item)}`}>删除</button>
          </li>)}</ul> : <div className="bc-empty">还没有存档。走几步后保存，就能在这里继续。</div>}
        </section>
      </aside>
    </div>
    <p className="bc-footnote">规则由本地棋规引擎裁定；模型只提供候选着法与教学建议。棋局数据会发送给所选 DSH 模型用于回答。</p>
    <details className="bc-legal"><summary>版权与开源许可</summary><p>本程序按 GNU GPL 第 3 版或更新版本授权。你可以依该许可证的条款再分发或修改本程序；本程序不提供任何担保。组件版权归属与许可条件见随包的 <code>THIRD-PARTY-NOTICES.md</code>，包括原有的版权与许可声明。完整许可文本随插件包的 <code>LICENSE</code> 文件提供，也可查看 <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank" rel="noreferrer">GNU GPL v3</a>。第三方组件的完整版权与许可声明见插件包中的 <code>THIRD-PARTY-NOTICES.md</code>。</p><p>本界面不额外主张未注明的作者或版权人；请保留发行包中的原有版权与许可声明。</p></details>
  </div></main>
}

type PluginWindow = Window & { __dshBoardClubDispose?: () => void }

function registerPanel(ctx: Context): () => void {
  const disposers: Array<() => void> = []
  try {
    disposers.push(ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id: PANEL_ID, order: 25, label: '棋友会' }, BoardClubIcon)))
    disposers.push(ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: PANEL_ID }, BoardClubPage)))
    return () => { for (const dispose of disposers.splice(0).reverse()) dispose() }
  } catch (error) {
    for (const dispose of disposers.splice(0).reverse()) { try { dispose() } catch {} }
    console.error('[dsh-board-club] panel registration failed', error)
    return () => {}
  }
}

export function apply(ctx: Context): void {
  ctx.effect(() => {
    const pluginWindow = globalThis.window as PluginWindow
    pluginWindow.__dshBoardClubDispose?.()
    const dispose = registerPanel(ctx)
    pluginWindow.__dshBoardClubDispose = dispose
    return () => {
      dispose()
      if (pluginWindow.__dshBoardClubDispose === dispose) delete pluginWindow.__dshBoardClubDispose
    }
  }, 'board-club: sidebar entry and panel')
}

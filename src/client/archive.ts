import { GAME_LABELS, type GameId, type SideChoice } from '../shared/protocol.js'

export const ARCHIVE_STORAGE_KEY = 'dsh-board-club:archives:v1'
export const MAX_ARCHIVES = 20
export const MAX_ARCHIVE_MOVES = 500

export type ArchivedGame = {
  id: string
  game: GameId
  history: string[]
  side: SideChoice
  result: string
  savedAt: number
}

export type ArchiveStorage = {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

const gameIds: readonly GameId[] = ['chess', 'xiangqi', 'gomoku']

function isGameId(value: unknown): value is GameId {
  return typeof value === 'string' && (gameIds as readonly string[]).includes(value)
}

function isSide(value: unknown): value is SideChoice {
  return value === 'first' || value === 'second'
}

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return ''
  return value.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength)
}

function archiveSignature(item: Pick<ArchivedGame, 'game' | 'side' | 'history'>): string {
  return `${item.game}\u0000${item.side}\u0000${item.history.join('\u001f')}`
}

function normalizeArchive(value: unknown): ArchivedGame | undefined {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return undefined
  const record = value as Record<string, unknown>
  if (!isGameId(record.game)) return undefined
  if (!isSide(record.side)) return undefined
  if (!Array.isArray(record.history) || record.history.length === 0 || record.history.length > MAX_ARCHIVE_MOVES) return undefined
  const history: string[] = []
  for (const move of record.history) {
    if (typeof move !== 'string') return undefined
    const clean = move.trim()
    if (!clean || clean.length > 24 || /[\u0000-\u001f\u007f]/.test(clean)) return undefined
    history.push(clean)
  }
  const id = cleanText(record.id, 80)
  if (!id) return undefined
  const savedAt = typeof record.savedAt === 'number' && Number.isFinite(record.savedAt) ? Math.trunc(record.savedAt) : 0
  if (savedAt <= 0) return undefined
  return {
    id,
    game: record.game,
    history,
    side: record.side,
    result: cleanText(record.result, 40),
    savedAt,
  }
}

export function parseArchives(raw: string | null | undefined): ArchivedGame[] {
  if (!raw) return []
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return []
  }
  if (!Array.isArray(parsed)) return []
  const ids = new Set<string>()
  const signatures = new Set<string>()
  const archives: ArchivedGame[] = []
  for (const value of parsed) {
    const item = normalizeArchive(value)
    if (!item || ids.has(item.id)) continue
    const signature = archiveSignature(item)
    if (signatures.has(signature)) continue
    ids.add(item.id)
    signatures.add(signature)
    archives.push(item)
  }
  return archives.sort((a, b) => b.savedAt - a.savedAt).slice(0, MAX_ARCHIVES)
}

export function serializeArchives(archives: readonly ArchivedGame[]): string {
  return JSON.stringify(archives)
}

export function readArchives(storage: ArchiveStorage | null | undefined): ArchivedGame[] {
  if (!storage) return []
  try {
    return parseArchives(storage.getItem(ARCHIVE_STORAGE_KEY))
  } catch {
    return []
  }
}

export function writeArchives(storage: ArchiveStorage | null | undefined, archives: readonly ArchivedGame[]): boolean {
  if (!storage) return false
  try {
    storage.setItem(ARCHIVE_STORAGE_KEY, serializeArchives(archives))
    return true
  } catch {
    return false
  }
}

export function addArchive(existing: readonly ArchivedGame[], archive: ArchivedGame): ArchivedGame[] {
  const signature = archiveSignature(archive)
  const kept = existing.filter(item => item.id !== archive.id && archiveSignature(item) !== signature)
  return [archive, ...kept].sort((a, b) => b.savedAt - a.savedAt).slice(0, MAX_ARCHIVES)
}

export function removeArchive(existing: readonly ArchivedGame[], id: string): ArchivedGame[] {
  return existing.filter(item => item.id !== id)
}

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

export function formatArchiveTime(savedAt: number): string {
  const date = new Date(savedAt)
  if (!Number.isFinite(savedAt) || Number.isNaN(date.getTime())) return '未知时间'
  return `${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function archiveTitle(item: ArchivedGame): string {
  const side = item.side === 'first' ? '我先手' : '我后手'
  return `${GAME_LABELS[item.game]} · ${side} · ${item.history.length} 手`
}

export function archiveMeta(item: ArchivedGame): string {
  return `${item.result.trim() || '进行中'} · ${formatArchiveTime(item.savedAt)}`
}

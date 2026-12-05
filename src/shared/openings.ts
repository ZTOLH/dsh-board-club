import type { OpeningReference } from './protocol.js'

const MAX_MASTER_MOVES = 5
const UCI_PATTERN = /^[a-h][1-8][a-h][1-8][qrbn]?$/
const ECO_PATTERN = /^[A-E][0-9]{2}$/
const CONTROL_CHARACTERS = /[\u0000-\u001f\u007f]/g

function record(value: unknown): Record<string, unknown> | undefined {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : undefined
}

function nonNegativeInteger(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 ? value : undefined
}

function cleanText(value: string, maxLength: number): string {
  return value.replace(CONTROL_CHARACTERS, '').replace(/\s+/g, ' ').trim().slice(0, maxLength)
}

/** Normalize a FEN only for cache lookup; the caller still sends the original string to the explorer. */
export function openingCacheKey(position: string): string {
  return position.trim().replace(/\s+/g, ' ')
}

/** Accept a full chess FEN and return the side to move. Xiangqi and malformed boards are rejected. */
export function parseChessFenSide(position: string): 'white' | 'black' | undefined {
  const fields = position.trim().split(/\s+/)
  const board = fields[0] ?? ''
  if (fields.length < 2 || board.split('/').length !== 8 || !/^[rnbqkpRNBQKP1-8/]+$/.test(board)) return undefined
  return fields[1] === 'w' ? 'white' : fields[1] === 'b' ? 'black' : undefined
}

function openingSampleCount(data: Record<string, unknown>, moves: OpeningReference['moves']): number | undefined {
  const white = nonNegativeInteger(data.white)
  const draws = nonNegativeInteger(data.draws)
  const black = nonNegativeInteger(data.black)
  const topLevel = white === undefined || draws === undefined || black === undefined ? undefined : white + draws + black
  if (topLevel !== undefined && Number.isSafeInteger(topLevel) && topLevel > 0) return topLevel
  const summed = moves.reduce((sum, move) => sum + move.count, 0)
  return Number.isSafeInteger(summed) && summed > 0 ? summed : undefined
}

/**
 * Parse the public Lichess Masters response into a small, bounded reference.
 * This deliberately keeps only the first five moves and a short opening name.
 */
export function parseOpeningReference(payload: unknown, side: 'white' | 'black'): OpeningReference | undefined {
  const data = record(payload)
  if (!data || !Array.isArray(data.moves)) return undefined
  const moves: OpeningReference['moves'] = []
  const seen = new Set<string>()
  for (const item of data.moves) {
    if (moves.length >= MAX_MASTER_MOVES) break
    const raw = record(item)
    if (!raw || typeof raw.uci !== 'string' || !UCI_PATTERN.test(raw.uci) || seen.has(raw.uci)) continue
    const white = nonNegativeInteger(raw.white)
    const draws = nonNegativeInteger(raw.draws)
    const black = nonNegativeInteger(raw.black)
    if (white === undefined || draws === undefined || black === undefined) continue
    const count = white + draws + black
    if (!Number.isSafeInteger(count)) continue
    const san = typeof raw.san === 'string' ? cleanText(raw.san, 16) : ''
    moves.push({ move: raw.uci, ...(san ? { san } : {}), count, white, draws, black })
    seen.add(raw.uci)
  }
  if (moves.length === 0) return undefined
  const sampleCount = openingSampleCount(data, moves)
  if (sampleCount === undefined) return undefined
  const opening = record(data.opening)
  const eco = typeof opening?.eco === 'string' && ECO_PATTERN.test(opening.eco) ? opening.eco : undefined
  const name = typeof opening?.name === 'string' ? cleanText(opening.name, 80) : ''
  return {
    source: 'Lichess Masters',
    sourceUrl: 'https://database.lichess.org/',
    sampleCount,
    match: 'exact-position',
    currentSide: side,
    ...(eco && name ? { opening: { eco, name } } : {}),
    moves,
  }
}

/** Keep only moves the local rules accept; the model never receives an unverified UCI. */
export function selectOpeningMoves(reference: OpeningReference, legalMoves: readonly string[]): OpeningReference | undefined {
  const legal = new Set(legalMoves)
  const moves = reference.moves.filter(item => legal.has(item.move))
  return moves.length === 0 ? undefined : { ...reference, moves }
}

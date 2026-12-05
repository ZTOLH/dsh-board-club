import { describe, expect, it } from 'vitest'
import { openingCacheKey, parseChessFenSide, parseOpeningReference, selectOpeningMoves } from '../src/shared/openings.js'

const startFen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
const blackFen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR b KQkq - 0 1'

function payload() {
  return {
    white: 1200,
    draws: 300,
    black: 900,
    opening: { eco: 'C20', name: 'King\u0000 Pawn  Game' },
    moves: [
      { uci: 'e2e4', san: 'e4', white: 700, draws: 150, black: 350 },
      { uci: 'd2d4', san: 'd4', white: 300, draws: 100, black: 250 },
      { uci: 'g1f3', san: 'Nf3', white: 100, draws: 30, black: 100 },
      { uci: 'c2c4', san: 'c4', white: 50, draws: 10, black: 100 },
      { uci: 'e2e3', san: 'e3', white: 50, draws: 10, black: 100 },
      { uci: 'b1c3', san: 'Nc3', white: 999, draws: 0, black: 0 },
    ],
  }
}

describe('opening reference parsing', () => {
  it('keeps five legal-looking master moves and sanitizes the opening name', () => {
    const reference = parseOpeningReference(payload(), 'white')
    expect(reference?.source).toBe('Lichess Masters')
    expect(reference?.sampleCount).toBe(2400)
    expect(reference?.match).toBe('exact-position')
    expect(reference?.currentSide).toBe('white')
    expect(reference?.opening).toEqual({ eco: 'C20', name: 'King Pawn Game' })
    expect(reference?.moves).toHaveLength(5)
    expect(reference?.moves[0]).toMatchObject({ move: 'e2e4', san: 'e4', count: 1200 })
  })

  it('drops malformed moves and falls back to the sum of valid move counts', () => {
    const data = payload()
    data.moves = [
      { uci: 'e2e4', san: 'e4', white: 10, draws: 1, black: 2 },
      { uci: 'z2e4', white: 99, draws: 0, black: 0 },
      { uci: 'd2d4', white: -1, draws: 0, black: 0 },
      { uci: 'c2c4', white: '10', draws: 0, black: 0 },
      { uci: 'g1f3', white: 5, draws: 1, black: 1 },
    ]
    data.white = -1
    const reference = parseOpeningReference(data, 'black')
    expect(reference?.moves.map(item => item.move)).toEqual(['e2e4', 'g1f3'])
    expect(reference?.sampleCount).toBe(20)
    expect(reference?.currentSide).toBe('black')
  })

  it('rejects responses without usable moves or with an invalid side', () => {
    expect(parseOpeningReference({ moves: [] }, 'white')).toBeUndefined()
    expect(parseOpeningReference({ moves: [{ uci: 'e2e4', white: 1, black: 1 }] }, 'white')).toBeUndefined()
    expect(parseOpeningReference(payload(), 'white')).toBeDefined()
    expect(parseOpeningReference(null, 'white')).toBeUndefined()
  })

  it('filters the reference through the local legal move list', () => {
    const reference = parseOpeningReference(payload(), 'white')!
    const filtered = selectOpeningMoves(reference, ['e2e4', 'd2d4'])
    expect(filtered?.moves.map(item => item.move)).toEqual(['e2e4', 'd2d4'])
    expect(selectOpeningMoves(reference, ['a2a3'])).toBeUndefined()
  })
})

describe('opening position guards', () => {
  it('accepts chess FENs and rejects xiangqi boards', () => {
    expect(parseChessFenSide(startFen)).toBe('white')
    expect(parseChessFenSide(blackFen)).toBe('black')
    expect(parseChessFenSide('rheakaehr/9/1c5c1/p1p1p1p1p/9/9/P1P1P1P1P/1C5C1/9/RHEAKAEHR w - - 0 1')).toBeUndefined()
    expect(parseChessFenSide('not-a-fen')).toBeUndefined()
  })

  it('normalizes cache keys without changing FEN semantics', () => {
    expect(openingCacheKey('  ' + startFen.replace(/ /g, '   ') + '  ')).toBe(startFen)
  })
})

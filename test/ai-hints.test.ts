import { describe, expect, it } from 'vitest'
import { analyzeGomoku, buildMovePrompt, guardGomokuReply, type GomokuBoard } from '../src/shared/ai-hints.js'
import { createGameState, snapshotGame } from '../src/shared/games.js'
import type { GameSnapshot } from '../src/shared/games.js'
import type { OpeningReference } from '../src/shared/protocol.js'

function emptyBoard(): GomokuBoard {
  return Array.from({ length: 15 }, () => Array<GomokuBoard[number][number]>(15).fill(null))
}

function put(board: GomokuBoard, color: 'black' | 'white', points: Array<[number, number]>): void {
  for (const [row, col] of points) board[row]![col] = color
}

function snapshot(board: GomokuBoard, turn: '黑方' | '白方' = '黑方'): GameSnapshot {
  const cells = board.map((row, r) => row.map((color, c) => ({
    label: `${String.fromCharCode(65 + c)}${15 - r}`,
    piece: color === 'black' ? '●' : color === 'white' ? '○' : '',
    color: color ?? '',
  })))
  return {
    game: 'gomoku', position: '', history: [], legalMoves: ['7,7'], board: cells,
    turn, over: false, result: '', lastMove: null,
  }
}

describe('gomoku tactical hints', () => {
  it('finds both ends of an opponent four as forced blocks', () => {
    const board = emptyBoard()
    put(board, 'white', [[7, 3], [7, 4], [7, 5], [7, 6]])
    const hints = analyzeGomoku(board, 'black')
    expect(hints.forced).toBe('block')
    expect([...hints.blockingMoves].sort()).toEqual(['7,2', '7,7'])
    expect(hints.candidates[0]?.tags).toContain('挡对手成五')
  })

  it('finds its own winning points and marks a win as forced', () => {
    const board = emptyBoard()
    put(board, 'black', [[7, 3], [7, 4], [7, 5], [7, 6]])
    const hints = analyzeGomoku(board, 'black')
    expect(hints.forced).toBe('win')
    expect([...hints.winningMoves].sort()).toEqual(['7,2', '7,7'])
  })

  it('detects a move that creates an open four', () => {
    const board = emptyBoard()
    put(board, 'black', [[7, 5], [7, 6], [7, 7]])
    const hints = analyzeGomoku(board, 'black')
    expect(hints.openFourMoves).toContain('7,8')
  })
})

describe('gomoku prompt and safety net', () => {
  it('includes a readable board, tactical priorities and ordered candidates', () => {
    const board = emptyBoard()
    put(board, 'white', [[7, 3], [7, 4], [7, 5], [7, 6]])
    const request = {
      game: 'gomoku' as const, position: '', history: ['7,3', '7,4'], legalMoves: ['7,2', '7,7'],
      provider: 'p', model: 'm',
    }
    const result = buildMovePrompt(request, snapshot(board))
    expect(result.gomoku?.forced).toBe('block')
    expect(result.prompt).toContain('五子棋')
    expect(result.prompt).toContain('decisionOrder')
    expect(result.prompt).toContain('"mustBlock"')
    expect(result.prompt).toContain('7,2')
    expect(result.prompt).toContain('   A B C')
    expect(result.prompt).toContain('挡对手成五')
    expect(result.prompt).toContain('blockOpenFour')
    expect(result.prompt).toContain('活四通常已无法防守')
  })

  it('overrides a move that ignores an immediate win', () => {
    const board = emptyBoard()
    put(board, 'black', [[7, 3], [7, 4], [7, 5], [7, 6]])
    const hints = analyzeGomoku(board, 'black')
    const guarded = guardGomokuReply({ move: '0,0', explanation: '随便下' }, hints)
    expect(['7,2', '7,7']).toContain(guarded.move)
    expect(guarded.explanation).toContain('成五')
  })

  it('overrides a move that ignores an opponent five', () => {
    const board = emptyBoard()
    put(board, 'white', [[7, 3], [7, 4], [7, 5], [7, 6]])
    const hints = analyzeGomoku(board, 'black')
    const guarded = guardGomokuReply({ move: '0,0', explanation: '随便下' }, hints)
    expect(['7,2', '7,7']).toContain(guarded.move)
    expect(guarded.explanation).toContain('封堵')
  })

  it('keeps a normal move when there is no immediate threat', () => {
    const board = emptyBoard()
    put(board, 'black', [[7, 7]])
    const hints = analyzeGomoku(board, 'white')
    const reply = { move: '7,8', explanation: '贴近中心' }
    expect(guardGomokuReply(reply, hints)).toBe(reply)
  })

  it('offers the centre on an empty board', () => {
    const board = emptyBoard()
    const request = {
      game: 'gomoku' as const, position: '', history: [], legalMoves: ['7,7'],
      provider: 'p', model: 'm',
    }
    const result = buildMovePrompt(request, snapshot(board))
    expect(result.gomoku?.candidates[0]?.move).toBe('7,7')
  })
})
describe('opening reference prompt', () => {
  const opening: OpeningReference = {
    source: 'Lichess Masters',
    sourceUrl: 'https://database.lichess.org/',
    sampleCount: 1200,
    match: 'exact-position',
    currentSide: 'white',
    opening: { eco: 'C20', name: 'King Pawn Game' },
    moves: [
      { move: 'e2e4', san: 'e4', count: 700, white: 400, draws: 150, black: 150 },
      { move: 'd2d4', san: 'd4', count: 500, white: 250, draws: 100, black: 150 },
    ],
  }

  it('adds master statistics only for chess', () => {
    const chess = snapshotGame(createGameState('chess'))
    const result = buildMovePrompt({
      game: 'chess', position: chess.position, history: [], legalMoves: chess.legalMoves,
      provider: 'p', model: 'm',
    }, chess, opening)
    expect(result.prompt).toContain('"openingReference"')
    expect(result.prompt).toContain('Lichess Masters')
    expect(result.prompt).toContain('e2e4')
    expect(result.prompt).toContain('King Pawn Game')
  })

  it('does not inject chess statistics into a xiangqi prompt', () => {
    const xiangqi = snapshotGame(createGameState('xiangqi'))
    const result = buildMovePrompt({
      game: 'xiangqi', position: xiangqi.position, history: [], legalMoves: xiangqi.legalMoves,
      provider: 'p', model: 'm',
    }, xiangqi, opening)
    expect(result.prompt).not.toContain('openingReference')
    expect(result.prompt).toContain('中国象棋')
  })
})

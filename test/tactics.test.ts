import { describe, expect, it } from 'vitest'
import { Board, Xiangqi, parseSquare } from 'elephantops'
import { buildMovePrompt } from '../src/shared/ai-hints.js'
import { createChessGameState, createGameState, playGameMove, snapshotGame, type GameSnapshot, type GameStateHandle } from '../src/shared/games.js'
import type { GameId, MoveRequest } from '../src/shared/protocol.js'

function moveRequest(game: GameId, snapshot: GameSnapshot): MoveRequest {
  return {
    game,
    position: snapshot.position,
    history: snapshot.history,
    legalMoves: snapshot.legalMoves,
    provider: 'test-provider',
    model: 'test-model',
  }
}

describe('棋盘战术摘要', () => {
  it('国际象棋识别一步将杀并写进提示词', () => {
    const game = createGameState('chess')
    for (const move of ['f2f3', 'e7e5', 'g2g4']) playGameMove(game, move)
    const snapshot = snapshotGame(game)

    expect(snapshot.tactics?.inCheck).toBe(false)
    expect(snapshot.tactics?.mates).toEqual(expect.arrayContaining([
      expect.objectContaining({ move: 'd8h4', san: 'Qh4#', mate: true, check: true, piece: '后' }),
    ]))

    const prompt = buildMovePrompt(moveRequest('chess', snapshot), snapshot).prompt
    expect(prompt).toContain('immediateMate')
    expect(prompt).toContain('Qh4#')
    expect(prompt).toContain('"move": "d8h4"')
  })

  it('国际象棋列出双方无保护的棋子', () => {
    const game = createChessGameState('4k3/8/8/3q4/4P3/8/8/4K3 w - - 0 1')
    const snapshot = snapshotGame(game)

    expect(snapshot.tactics?.material).toBe(-8)
    expect(snapshot.tactics?.hanging).toEqual(expect.arrayContaining([
      expect.objectContaining({ square: 'e4', piece: '兵', attackers: 1, defenders: 0 }),
    ]))
    expect(snapshot.tactics?.opponentHanging).toEqual(expect.arrayContaining([
      expect.objectContaining({ square: 'd5', piece: '后', attackers: 1, defenders: 0 }),
    ]))
  })

  it('中国象棋初始局面没有将军和战术候选', () => {
    const snapshot = snapshotGame(createGameState('xiangqi'))

    expect(snapshot.tactics).toBeDefined()
    expect(snapshot.tactics?.inCheck).toBe(false)
    expect(snapshot.tactics?.material).toBe(0)
    expect(snapshot.tactics?.mates).toHaveLength(0)
    expect(snapshot.tactics?.checks).toHaveLength(0)
    expect(snapshot.tactics?.captures).toEqual(expect.arrayContaining([
      expect.objectContaining({ move: 'b3b10', captured: '马', defended: true, defenders: 1, netValue: -0.5 }),
    ]))
    const prompt = buildMovePrompt(moveRequest('xiangqi', snapshot), snapshot).prompt
    expect(prompt).toContain('"candidates": []')
  })

  it('中国象棋识别将军并把战术摘要写进提示词', () => {
    const board = Board.empty()
    board.set(parseSquare('e10')!, { color: 'black', role: 'king' })
    board.set(parseSquare('e2')!, { color: 'red', role: 'chariot' })
    board.set(parseSquare('e1')!, { color: 'red', role: 'king' })
    const engine = Xiangqi.fromSetup({ board, turn: 'black', halfmoves: 0, fullmoves: 1 })
    if (!engine.isOk) throw engine.error
    const handle: GameStateHandle = { id: 'xiangqi', state: { engine: engine.value, history: [] } }
    const snapshot = snapshotGame(handle)

    expect(snapshot.turn).toBe('黑方')
    expect(snapshot.tactics?.inCheck).toBe(true)
    expect(snapshot.tactics?.material).toBe(-9)
    expect(snapshot.tactics?.mates).toHaveLength(0)
    expect(snapshot.legalMoves).toEqual(expect.arrayContaining(['e10d10', 'e10f10']))

    const prompt = buildMovePrompt(moveRequest('xiangqi', snapshot), snapshot).prompt
    expect(prompt).toContain('"tactics"')
    expect(prompt).toContain('"inCheck": true')
    expect(prompt).toContain('e10d10')
  })
})

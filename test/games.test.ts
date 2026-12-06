import { describe, expect, it } from 'vitest'
import { createChessGameState, createGameState, playGameMove, replayGameState, snapshotGame, undoGameMove } from '../src/shared/games.js'

describe('棋规适配器', () => {
  it('三种棋从标准开局提供正确棋盘、行棋方和着法数', () => {
    const chess = snapshotGame(createGameState('chess'))
    expect(chess).toMatchObject({ turn: '白方', over: false })
    expect(chess.board).toHaveLength(8)
    expect(chess.legalMoves).toHaveLength(20)

    const xiangqi = snapshotGame(createGameState('xiangqi'))
    expect(xiangqi).toMatchObject({ turn: '红方', over: false })
    expect(xiangqi.board).toHaveLength(10)
    expect(xiangqi.board[0]).toHaveLength(9)
    expect(xiangqi.legalMoves).toHaveLength(44)

    const gomoku = snapshotGame(createGameState('gomoku'))
    expect(gomoku).toMatchObject({ turn: '黑方', over: false })
    expect(gomoku.board).toHaveLength(15)
    expect(gomoku.legalMoves).toHaveLength(225)
  })

  it('国际象棋生成标准初始合法步并支持落子和悔棋', () => {
    const game = createGameState('chess')
    const initial = snapshotGame(game)
    expect(initial.legalMoves).toHaveLength(20)
    expect(initial.turn).toBe('白方')

    playGameMove(game, 'e2e4')
    const played = snapshotGame(game)
    expect(played.turn).toBe('黑方')
    expect(played.history).toEqual(['e4'])
    expect(played.lastMove).toEqual({ from: 'e2', to: 'e4' })

    undoGameMove(game)
    expect(snapshotGame(game).position).toBe(initial.position)
    expect(snapshotGame(game).history).toHaveLength(0)
  })

  it('国际象棋拒绝非法着法且不改变局面', () => {
    const game = createGameState('chess')
    const before = snapshotGame(game)
    expect(() => playGameMove(game, 'e2e5')).toThrow('非法着法')
    expect(snapshotGame(game).position).toBe(before.position)
    expect(snapshotGame(game).history).toEqual(before.history)
  })

  it('国际象棋识别将死，终局后不允许继续走棋', () => {
    const game = createGameState('chess')
    for (const move of ['f2f3', 'e7e5', 'g2g4', 'd8h4']) playGameMove(game, move)
    const snapshot = snapshotGame(game)
    expect(snapshot.over).toBe(true)
    expect(snapshot.result).toBe('将死')
    expect(snapshot.legalMoves).toHaveLength(0)
    expect(() => playGameMove(game, 'a2a3')).toThrow('非法着法')
  })

  it('国际象棋升变保留精确棋种并可撤销', () => {
    const game = createChessGameState('7k/P7/8/8/8/8/8/7K w - - 0 1')
    const before = snapshotGame(game).position
    expect(snapshotGame(game).legalMoves).toEqual(expect.arrayContaining(['a7a8q', 'a7a8r', 'a7a8b', 'a7a8n']))

    playGameMove(game, 'a7a8n')
    expect(snapshotGame(game).history).toEqual(['a8=N'])
    expect(snapshotGame(game).board[0]?.[0]).toMatchObject({ label: 'a8', piece: '马', color: 'w' })
    undoGameMove(game)
    expect(snapshotGame(game).position).toBe(before)
    expect(snapshotGame(game).history).toEqual([])
    expect(snapshotGame(game).board[1]?.[0]).toMatchObject({ label: 'a7', piece: '兵', color: 'w' })
    expect(snapshotGame(game).legalMoves).toEqual(expect.arrayContaining(['a7a8q', 'a7a8r', 'a7a8b', 'a7a8n']))
  })

  it('中国象棋合法着法可往返，撤销后回到初始局面', () => {
    const game = createGameState('xiangqi')
    const initial = snapshotGame(game)
    expect(initial.legalMoves).toHaveLength(44)
    expect(initial.turn).toBe('红方')

    const move = initial.legalMoves[0]!
    playGameMove(game, move)
    expect(snapshotGame(game).history).toHaveLength(1)
    expect(snapshotGame(game).turn).toBe('黑方')

    undoGameMove(game)
    const restored = snapshotGame(game)
    expect(restored.position).toBe(initial.position)
    expect(restored.history).toHaveLength(0)
  })

  it('中国象棋第50半回合判和，终局后拒绝继续走棋', () => {
    const game = createGameState('xiangqi')
    const cycle = ['b1c3', 'b10c8', 'c3b1', 'c8b10']
    for (let index = 0; index < 12; index += 1) for (const move of cycle) playGameMove(game, move)
    playGameMove(game, cycle[0]!)
    const beforeDraw = snapshotGame(game)
    expect(beforeDraw.history).toHaveLength(49)
    expect(beforeDraw.over).toBe(false)
    expect(beforeDraw.legalMoves.length).toBeGreaterThan(0)

    playGameMove(game, cycle[1]!)
    const draw = snapshotGame(game)
    expect(draw.history).toHaveLength(50)
    expect(draw.over).toBe(true)
    expect(draw.result).toBe('和棋')
    expect(draw.legalMoves).toHaveLength(0)
    expect(() => playGameMove(game, cycle[0]!)).toThrow('非法着法')
    expect(snapshotGame(game).position).toBe(draw.position)
    expect(snapshotGame(game).history).toEqual(draw.history)
  })

  it('五子棋自由规则允许225个开局点并判断五连', () => {
    const game = createGameState('gomoku')
    const initial = snapshotGame(game)
    expect(initial.legalMoves).toHaveLength(225)
    expect(initial.turn).toBe('黑方')

    for (let col = 3; col < 8; col += 1) {
      playGameMove(game, `7,${col}`)
      if (col < 7) playGameMove(game, `0,${col - 3}`)
    }
    const won = snapshotGame(game)
    expect(won.over).toBe(true)
    expect(won.result).toBe('黑方胜')
    expect(won.legalMoves).toHaveLength(0)
    expect(won.lastMove?.to).toBe('H8')
    expect(() => playGameMove(game, '8,8')).toThrow('非法着法')

    undoGameMove(game)
    const undone = snapshotGame(game)
    expect(undone.over).toBe(false)
    expect(undone.history).toHaveLength(8)
    expect(undone.turn).toBe('黑方')
    expect(undone.legalMoves).toContain('7,7')
    playGameMove(game, '7,7')
    expect(snapshotGame(game).result).toBe('黑方胜')
  })

  it('五子棋拒绝占用位置且状态保持不变', () => {
    const game = createGameState('gomoku')
    playGameMove(game, '7,7')
    const before = snapshotGame(game)
    expect(() => playGameMove(game, '7,7')).toThrow('非法着法')
    expect(snapshotGame(game).position).toBe(before.position)
    expect(snapshotGame(game).history).toEqual(before.history)
  })

  it('可以从棋谱重放三种棋，并拒绝损坏的棋谱', () => {
    const chess = replayGameState('chess', ['e2e4', 'e7e5', 'g1f3'])
    expect(chess).toBeDefined()
    expect(snapshotGame(chess!).history).toEqual(['e4', 'e5', 'Nf3'])

    const xiangqi = replayGameState('xiangqi', ['b1c3', 'b10c8'])
    expect(xiangqi).toBeDefined()
    expect(snapshotGame(xiangqi!).history).toHaveLength(2)

    const gomoku = replayGameState('gomoku', ['7,7', '7,8'])
    expect(gomoku).toBeDefined()
    expect(snapshotGame(gomoku!).history).toEqual(['7,7', '7,8'])

    expect(replayGameState('chess', ['e2e5'])).toBeUndefined()
    expect(replayGameState('gomoku', ['7,7', '7,7'])).toBeUndefined()
  })
})

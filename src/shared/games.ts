import { Chess } from 'chess.js'
import { Xiangqi, fen, makeSquare, makeUci, parseSquare, parseUci } from 'elephantops'
import { createGame, legalPoints, playMove, undoMove, type GameState, type Point } from '@johnmorrisdotca/narabe'
import type { GameId } from './protocol.js'

export type BoardCell = { label: string; piece: string; color: string }
export type TacticalMove = {
  move: string
  san?: string
  piece: string
  captured?: string
  value: number
  defended?: boolean
  defenders?: number
  netValue?: number
  check: boolean
  mate: boolean
  promotion?: string
}
export type HangingPiece = {
  square: string
  piece: string
  value: number
  attackers: number
  defenders: number
}
export type BoardTactics = {
  inCheck: boolean
  material: number
  captures: TacticalMove[]
  checks: TacticalMove[]
  mates: TacticalMove[]
  promotions: TacticalMove[]
  hanging: HangingPiece[]
  opponentHanging: HangingPiece[]
}
export type GameSnapshot = {
  game: GameId
  position: string
  history: string[]
  legalMoves: string[]
  board: BoardCell[][]
  turn: string
  over: boolean
  result: string
  lastMove: { from: string | null; to: string } | null
  tactics?: BoardTactics
}

type ChessState = { engine: Chess; history: string[] }
type XiangqiState = { engine: Xiangqi; history: string[] }
type GomokuState = { engine: GameState; history: string[] }
export type GameStateHandle = { id: GameId; state: ChessState | XiangqiState | GomokuState }

const chessPieceNames: Record<string, string> = { p: '兵', n: '马', b: '象', r: '车', q: '后', k: '王' }
const xiangqiPieceNames: Record<string, string> = { pawn: '兵', cannon: '炮', chariot: '车', horse: '马', elephant: '象', advisor: '士', king: '将' }
const chessValues: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }
const xiangqiValues: Record<string, number> = { pawn: 1, cannon: 4.5, chariot: 9, horse: 4, elephant: 2, advisor: 2, king: 0 }

export function createGameState(id: GameId): GameStateHandle {
  switch (id) {
    case 'chess': return createChessGameState()
    case 'xiangqi': return { id, state: { engine: Xiangqi.default(), history: [] } }
    case 'gomoku': return { id, state: { engine: createGame({ variant: 'freestyle', size: 15 }), history: [] } }
  }
}

export function createChessGameState(fen?: string): GameStateHandle {
  return { id: 'chess', state: { engine: fen ? new Chess(fen) : new Chess(), history: [] } }
}

function chessSnapshot(state: ChessState): GameSnapshot {
  const engine = state.engine
  const board = engine.board().map((row, rankFromTop) => row.map((piece, file) => ({
    label: String.fromCharCode(97 + file) + String(8 - rankFromTop),
    piece: piece ? chessPieceNames[piece.type] ?? piece.type : '',
    color: piece?.color ?? '',
  })))
  return {
    game: 'chess', position: engine.fen(), history: [...state.history],
    legalMoves: engine.moves({ verbose: true }).map(move => `${move.from}${move.to}${move.promotion ?? ''}`), board,
    turn: engine.turn() === 'w' ? '白方' : '黑方', over: engine.isGameOver(),
    result: engine.isCheckmate() ? '将死' : engine.isDraw() ? '和棋' : engine.isCheck() ? '将军' : '',
    lastMove: (() => { const move = engine.history({ verbose: true }).at(-1); return move ? { from: move.from, to: move.to } : null })(),
    tactics: chessTactics(engine),
  }
}

function xiangqiSnapshot(state: XiangqiState): GameSnapshot {
  const engine = state.engine
  const board = Array.from({ length: 10 }, (_, row) => Array.from({ length: 9 }, (_, col) => {
    const file = col
    const rank = 9 - row
    const square = rank * 9 + file
    const piece = engine.board.get(square)
    return {
      label: `${String.fromCharCode(97 + file)}${rank + 1}`,
      piece: piece ? xiangqiPieceNames[piece.role] ?? piece.role : '',
      color: piece?.color ?? '',
    }
  }))
  const outcome = engine.outcome()
  const last = state.history.at(-1)
  const lastMove = last ? (() => { const move = parseUci(last); return move ? { from: makeSquare(move.from), to: makeSquare(move.to) } : null })() : null
  const over = engine.isEnd()
  return {
    game: 'xiangqi', position: makeFen(engine),
    history: [...state.history], legalMoves: over ? [] : getXiangqiMoves(engine), board,
    turn: engine.turn === 'red' ? '红方' : '黑方', over,
    result: outcome ? outcome.winner ? `${outcome.winner === 'red' ? '红方' : '黑方'}胜` : '和棋' : engine.isCheck() ? '将军' : '',
    lastMove,
    tactics: xiangqiTactics(engine),
  }
}

function makeFen(engine: Xiangqi): string {
  return fen.makeFen(engine.toSetup())
}

function getXiangqiMoves(engine: Xiangqi): string[] {
  const moves: string[] = []
  for (const [from, destinations] of engine.allDests()) {
    for (const to of destinations) moves.push(makeUci({ from, to }))
  }
  return moves
}

function chessMaterial(engine: Chess, side: 'w' | 'b'): number {
  let material = 0
  for (const row of engine.board()) {
    for (const piece of row) {
      if (!piece) continue
      const value = chessValues[piece.type] ?? 0
      material += piece.color === side ? value : -value
    }
  }
  return material
}

function chessHanging(engine: Chess, side: 'w' | 'b', opponent: 'w' | 'b'): HangingPiece[] {
  const pieces: HangingPiece[] = []
  for (const row of engine.board()) {
    for (const piece of row) {
      if (!piece || piece.color !== side || piece.type === 'k') continue
      const attackers = engine.attackers(piece.square, opponent).length
      const defenders = engine.attackers(piece.square, side).length
      if (attackers === 0 || defenders > 0) continue
      pieces.push({
        square: piece.square,
        piece: chessPieceNames[piece.type] ?? piece.type,
        value: chessValues[piece.type] ?? 0,
        attackers,
        defenders,
      })
    }
  }
  return pieces.sort((a, b) => b.value - a.value).slice(0, 8)
}

function sortTacticalMoves(moves: TacticalMove[], limit: number): TacticalMove[] {
  return [...moves]
    .sort((a, b) => Number(b.mate) - Number(a.mate) || b.value - a.value || Number(b.check) - Number(a.check))
    .slice(0, limit)
}

function sortCaptures(moves: TacticalMove[], limit: number): TacticalMove[] {
  return [...moves]
    .sort((a, b) => Number(b.mate) - Number(a.mate) || (b.netValue ?? b.value) - (a.netValue ?? a.value) || b.value - a.value)
    .slice(0, limit)
}

function chessTactics(engine: Chess): BoardTactics {
  const side = engine.turn()
  const opponent = side === 'w' ? 'b' : 'w'
  const moves = engine.moves({ verbose: true }).map(move => {
    const next = new Chess(move.after)
    const mate = next.isCheckmate()
    const check = mate || next.isCheck()
    const captured = move.captured ? chessPieceNames[move.captured] ?? move.captured : undefined
    const value = move.captured ? chessValues[move.captured] ?? 0 : 0
    const defenders = move.captured ? engine.attackers(move.to, opponent).length : 0
    const attackerValue = chessValues[move.piece] ?? 0
    return {
      move: `${move.from}${move.to}${move.promotion ?? ''}`,
      san: move.san,
      piece: chessPieceNames[move.piece] ?? move.piece,
      ...(captured ? { captured } : {}),
      value,
      ...(move.captured ? { defended: defenders > 0, defenders, netValue: value - (defenders > 0 ? attackerValue : 0) } : {}),
      check,
      mate,
      ...(move.promotion ? { promotion: chessPieceNames[move.promotion] ?? move.promotion } : {}),
    } satisfies TacticalMove
  })
  return {
    inCheck: engine.isCheck(),
    material: chessMaterial(engine, side),
    captures: sortCaptures(moves.filter(move => move.captured !== undefined), 12),
    checks: sortTacticalMoves(moves.filter(move => move.check), 8),
    mates: sortTacticalMoves(moves.filter(move => move.mate), 8),
    promotions: sortTacticalMoves(moves.filter(move => move.promotion !== undefined), 8),
    hanging: chessHanging(engine, side, opponent),
    opponentHanging: chessHanging(engine, opponent, side),
  }
}

function xiangqiMaterial(engine: Xiangqi, side: 'red' | 'black'): number {
  let material = 0
  for (const [, piece] of engine.board) {
    if (piece.role === 'king') continue
    const value = xiangqiValues[piece.role] ?? 0
    material += piece.color === side ? value : -value
  }
  return material
}

function xiangqiHanging(engine: Xiangqi, side: 'red' | 'black', opponent: 'red' | 'black'): HangingPiece[] {
  const pieces: HangingPiece[] = []
  for (const [square, piece] of engine.board) {
    if (piece.color !== side || piece.role === 'king') continue
    const attackers = engine.attackers(square, opponent, engine.board.occupied).size()
    const defenders = engine.attackers(square, side, engine.board.occupied).size()
    if (attackers === 0 || defenders > 0) continue
    pieces.push({
      square: makeSquare(square),
      piece: xiangqiPieceNames[piece.role] ?? piece.role,
      value: xiangqiValues[piece.role] ?? 0,
      attackers,
      defenders,
    })
  }
  return pieces.sort((a, b) => b.value - a.value).slice(0, 8)
}

function xiangqiTactics(engine: Xiangqi): BoardTactics {
  const side = engine.turn
  const opponent = side === 'red' ? 'black' : 'red'
  const moves = getXiangqiMoves(engine).flatMap(uci => {
    const parsed = parseUci(uci)
    if (!parsed) return []
    const piece = engine.board.get(parsed.from)
    const captured = engine.board.get(parsed.to)
    const next = engine.clone()
    next.play(parsed)
    const mate = next.isCheckmate()
    const check = mate || next.isCheck()
    const value = captured ? xiangqiValues[captured.role] ?? 0 : 0
    const defenders = captured ? engine.attackers(parsed.to, opponent, engine.board.occupied).size() : 0
    const attackerValue = piece ? xiangqiValues[piece.role] ?? 0 : 0
    return [{
      move: uci,
      piece: piece ? xiangqiPieceNames[piece.role] ?? piece.role : '',
      ...(captured ? { captured: xiangqiPieceNames[captured.role] ?? captured.role } : {}),
      value,
      ...(captured ? { defended: defenders > 0, defenders, netValue: value - (defenders > 0 ? attackerValue : 0) } : {}),
      check,
      mate,
    } satisfies TacticalMove]
  })
  return {
    inCheck: engine.isCheck(),
    material: xiangqiMaterial(engine, side),
    captures: sortCaptures(moves.filter(move => move.captured !== undefined), 12),
    checks: sortTacticalMoves(moves.filter(move => move.check), 8),
    mates: sortTacticalMoves(moves.filter(move => move.mate), 8),
    promotions: [],
    hanging: xiangqiHanging(engine, side, opponent),
    opponentHanging: xiangqiHanging(engine, opponent, side),
  }
}

function gomokuSnapshot(state: GomokuState): GameSnapshot {
  const engine = state.engine
  const board = Array.from({ length: 15 }, (_, row) => Array.from({ length: 15 }, (_, col) => {
    const point = { row, col }
    const index = row * 15 + col
    const cell = engine.board[index]
    return { label: `${String.fromCharCode(65 + col)}${15 - row}`, piece: cell === 'black' ? '●' : cell === 'white' ? '○' : '', color: cell ?? '' }
  }))
  const legal = legalPoints(engine)
  return {
    game: 'gomoku', position: JSON.stringify({ size: 15, toPlay: engine.toPlay, board: engine.board }),
    history: [...state.history], legalMoves: legal.map(point => gomokuCoordinate(point)), board,
    turn: engine.toPlay === 'black' ? '黑方' : '白方', over: engine.status !== 'playing',
    result: engine.status === 'won' ? `${engine.winner === 'black' ? '黑方' : '白方'}胜` : engine.status === 'draw' ? '和棋' : '',
    lastMove: state.history.at(-1) ? { from: null, to: gomokuLabel(state.history.at(-1)!) } : null,
  }
}

function gomokuCoordinate(point: Point): string {
  return `${point.row},${point.col}`
}

function gomokuLabel(coordinate: string): string {
  const match = /^(\d{1,2}),(\d{1,2})$/.exec(coordinate)
  if (!match) return ''
  const row = Number(match[1]), col = Number(match[2])
  return `${String.fromCharCode(65 + col)}${15 - row}`
}

export function snapshotGame(handle: GameStateHandle): GameSnapshot {
  switch (handle.id) {
    case 'chess': return chessSnapshot(handle.state as ChessState)
    case 'xiangqi': return xiangqiSnapshot(handle.state as XiangqiState)
    case 'gomoku': return gomokuSnapshot(handle.state as GomokuState)
  }
}

export function playGameMove(handle: GameStateHandle, move: string): void {
  switch (handle.id) {
    case 'chess': {
      const state = handle.state as ChessState
      if (state.engine.isGameOver()) throw new Error('非法着法')
      const candidate = state.engine.moves({ verbose: true }).find(item => `${item.from}${item.to}${item.promotion ?? ''}` === move || item.san === move)
      if (!candidate) throw new Error('非法着法')
      const played = state.engine.move({ from: candidate.from, to: candidate.to, ...(candidate.promotion ? { promotion: candidate.promotion } : {}) })
      state.history.push(played.san)
      return
    }
    case 'xiangqi': {
      const state = handle.state as XiangqiState
      if (state.engine.isEnd()) throw new Error('非法着法')
      const parsed = parseUci(move)
      if (!parsed || !state.engine.isLegal(parsed)) throw new Error('非法着法')
      const uci = makeUci(parsed)
      state.engine.play(parsed)
      state.history.push(uci)
      return
    }
    case 'gomoku': {
      const state = handle.state as GomokuState
      if (state.engine.status !== 'playing') throw new Error('非法着法')
      const match = /^(\d{1,2}),(\d{1,2})$/.exec(move)
      if (!match) throw new Error('非法着法')
      const point: Point = { row: Number(match[1]), col: Number(match[2]) }
      if (!Number.isInteger(point.row) || !Number.isInteger(point.col) || !legalPoints(state.engine).some(item => item.row === point.row && item.col === point.col)) throw new Error('非法着法')
      const next = playMove(state.engine, point)
      if (next === state.engine) throw new Error('非法着法')
      state.engine = next
      state.history.push(gomokuCoordinate(point))
      return
    }
  }
}

export function replayGameState(id: GameId, history: readonly string[]): GameStateHandle | undefined {
  const handle = createGameState(id)
  try {
    for (const move of history) playGameMove(handle, move)
    return handle
  } catch {
    return undefined
  }
}

export function undoGameMove(handle: GameStateHandle): void {
  switch (handle.id) {
    case 'chess': {
      const state = handle.state as ChessState
      if (state.engine.undo()) state.history.pop()
      return
    }
    case 'xiangqi': {
      const state = handle.state as XiangqiState
      if (state.history.length === 0) return
      state.history.pop()
      const moves = [...state.history]
      state.engine = Xiangqi.default()
      state.history = []
      for (const uci of moves) {
        const replay = parseUci(uci)
        if (!replay || !state.engine.isLegal(replay)) break
        state.engine.play(replay)
        state.history.push(uci)
      }
      return
    }
    case 'gomoku': {
      const state = handle.state as GomokuState
      if (!state.engine.moves.length) return
      state.engine = undoMove(state.engine)
      state.history.pop()
      return
    }
  }
}

export function resetGame(handle: GameStateHandle): GameStateHandle {
  return createGameState(handle.id)
}

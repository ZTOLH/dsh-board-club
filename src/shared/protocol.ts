export const API_PREFIX = '/api/board-club'
export const PANEL_ID = 'board-club'

export type GameId = 'chess' | 'xiangqi' | 'gomoku'
export type SideChoice = 'first' | 'second'
export type MoveRequest = {
  game: GameId
  position: string
  history: string[]
  legalMoves: string[]
  provider: string
  model: string
}
export type OpeningMoveStat = {
  move: string
  san?: string
  count: number
  white: number
  draws: number
  black: number
}
export type OpeningReference = {
  source: 'Lichess Masters'
  sourceUrl: 'https://database.lichess.org/'
  sampleCount: number
  match: 'exact-position'
  currentSide: 'white' | 'black'
  opening?: { eco: string; name: string }
  moves: OpeningMoveStat[]
}
export type ReviewRequest = {
  game: GameId
  position: string
  history: string[]
  provider: string
  model: string
}
export interface ModelOption {
  provider: string
  providerName: string
  id: string
  name: string
}
/** The provider/model the host opens for a new agent, used as the panel default. */
export interface ModelPreference {
  provider: string
  model: string
}
export interface ModelCatalogResponse {
  models: ModelOption[]
  complete: boolean
  preferred?: ModelPreference
}
export interface AiReply {
  move?: string
  explanation: string
}
export interface ReviewReply {
  review: string
}
export const GAME_LABELS: Record<GameId, string> = {
  chess: '国际象棋',
  xiangqi: '中国象棋',
  gomoku: '五子棋',
}

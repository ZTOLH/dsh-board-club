export const PIECE_SHEET_COLUMNS = 7
export const PIECE_SHEET_ROWS = 2

const RED_PIECES = ['帅', '仕', '相', '马', '车', '炮', '兵'] as const
const BLACK_PIECES = ['将', '士', '象', '马', '车', '炮', '卒'] as const

/**
 * Maps a xiangqi glyph and side to its tile in the 7 x 2 artwork sheet.
 * Returns -1 for an empty square or an unknown glyph so the caller can keep
 * the text fallback instead of painting a wrong piece.
 */
export function pieceArtIndex(piece: string, color: string): number {
  const order: readonly string[] | null = color === 'red' ? RED_PIECES : color === 'black' ? BLACK_PIECES : null
  if (!order) return -1
  const column = order.indexOf(piece)
  if (column < 0) return -1
  return column + (color === 'black' ? PIECE_SHEET_COLUMNS : 0)
}

/**
 * Percentage form used together with background-size: 700% 200%.
 * Percent positions are measured from the right/bottom edge of the scaled
 * sheet, which makes the last column exactly 100% and keeps the math fluid.
 */
export function pieceArtPosition(index: number): string {
  if (!Number.isInteger(index) || index < 0 || index >= PIECE_SHEET_COLUMNS * PIECE_SHEET_ROWS) return '0% 0%'
  const column = index % PIECE_SHEET_COLUMNS
  const row = Math.floor(index / PIECE_SHEET_COLUMNS)
  const x = Math.round((column / (PIECE_SHEET_COLUMNS - 1)) * 1000) / 10
  return `${x}% ${row * 100}%`
}

export const PIECE_SHEET_COLUMNS = 7
export const PIECE_SHEET_ROWS = 2

/**
 * The board engine uses one shared set of Chinese labels for both sides
 * (将/士/象/兵), so the artwork lookup accepts the traditional red aliases
 * (帅/仕/相) and the black aliases (卒) as well. Each alias still resolves to
 * the tile for the piece's actual side, never to the other side's artwork.
 */
const RED_PIECES = new Map<string, number>([
  ['帅', 0], ['将', 0],
  ['仕', 1], ['士', 1],
  ['相', 2], ['象', 2],
  ['马', 3], ['车', 4], ['炮', 5],
  ['兵', 6], ['卒', 6],
])

const BLACK_PIECES = new Map<string, number>([
  ['将', 0], ['帅', 0],
  ['士', 1], ['仕', 1],
  ['象', 2], ['相', 2],
  ['马', 3], ['车', 4], ['炮', 5],
  ['卒', 6], ['兵', 6],
])

/**
 * Maps a xiangqi glyph and side to its tile in the 7 x 2 artwork sheet.
 * Returns -1 for an empty square or an unknown glyph so the caller can keep
 * the text fallback instead of painting a wrong piece.
 */
export function pieceArtIndex(piece: string, color: string): number {
  const order = color === 'red' ? RED_PIECES : color === 'black' ? BLACK_PIECES : null
  if (!order) return -1
  const column = order.get(piece)
  if (column === undefined) return -1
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

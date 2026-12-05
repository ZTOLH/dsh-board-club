import { describe, expect, it } from 'vitest'
import { PAGE_BACKGROUND, PIECE_SHEET } from '../src/client/artwork.js'
import { pieceArtIndex, pieceArtPosition } from '../src/client/pieces.js'

describe('xiangqi artwork', () => {
  it('maps both sides to the 7 x 2 sheet', () => {
    expect(pieceArtIndex('帅', 'red')).toBe(0)
    expect(pieceArtIndex('仕', 'red')).toBe(1)
    expect(pieceArtIndex('相', 'red')).toBe(2)
    expect(pieceArtIndex('马', 'red')).toBe(3)
    expect(pieceArtIndex('车', 'red')).toBe(4)
    expect(pieceArtIndex('炮', 'red')).toBe(5)
    expect(pieceArtIndex('兵', 'red')).toBe(6)
    expect(pieceArtIndex('将', 'black')).toBe(7)
    expect(pieceArtIndex('士', 'black')).toBe(8)
    expect(pieceArtIndex('象', 'black')).toBe(9)
    expect(pieceArtIndex('马', 'black')).toBe(10)
    expect(pieceArtIndex('车', 'black')).toBe(11)
    expect(pieceArtIndex('炮', 'black')).toBe(12)
    expect(pieceArtIndex('卒', 'black')).toBe(13)
  })

  it('accepts the shared red labels and black pawn label used by the engine', () => {
    expect(pieceArtIndex('将', 'red')).toBe(0)
    expect(pieceArtIndex('士', 'red')).toBe(1)
    expect(pieceArtIndex('象', 'red')).toBe(2)
    expect(pieceArtIndex('卒', 'red')).toBe(6)
    expect(pieceArtIndex('兵', 'black')).toBe(13)
    expect(pieceArtIndex('帅', 'black')).toBe(7)
    expect(pieceArtIndex('仕', 'black')).toBe(8)
    expect(pieceArtIndex('相', 'black')).toBe(9)
  })

  it('leaves empty and unknown pieces to the text fallback', () => {
    expect(pieceArtIndex('', 'red')).toBe(-1)
    expect(pieceArtIndex('王', 'black')).toBe(-1)
    expect(pieceArtIndex('后', 'red')).toBe(-1)
    expect(pieceArtIndex('马', 'white')).toBe(-1)
  })

  it('turns a sheet index into percentage background positions', () => {
    expect(pieceArtPosition(0)).toBe('0% 0%')
    expect(pieceArtPosition(1)).toBe('16.7% 0%')
    expect(pieceArtPosition(6)).toBe('100% 0%')
    expect(pieceArtPosition(7)).toBe('0% 100%')
    expect(pieceArtPosition(10)).toBe('50% 100%')
    expect(pieceArtPosition(13)).toBe('100% 100%')
    expect(pieceArtPosition(-1)).toBe('0% 0%')
    expect(pieceArtPosition(14)).toBe('0% 0%')
    expect(pieceArtPosition(1.5)).toBe('0% 0%')
  })

  it('ships the artwork inline as webp data urls', () => {
    expect(PIECE_SHEET.startsWith('data:image/webp;base64,')).toBe(true)
    expect(PAGE_BACKGROUND.startsWith('data:image/webp;base64,')).toBe(true)
    expect(PIECE_SHEET.length).toBeGreaterThan(100_000)
    expect(PAGE_BACKGROUND.length).toBeGreaterThan(10_000)
  })
})

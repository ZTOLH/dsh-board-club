import { describe, expect, it } from 'vitest'
import { adjustBoardZoom, clampBoardZoom, DEFAULT_BOARD_ZOOM, MAX_BOARD_ZOOM, MIN_BOARD_ZOOM, stepBoardZoom } from '../src/client/board-zoom.js'

describe('board zoom', () => {
  it('ignores wheel events without Ctrl/Cmd or without a usable delta', () => {
    expect(adjustBoardZoom(1.2, -120, false)).toBe(1.2)
    expect(adjustBoardZoom(1.2, 0, true)).toBe(1.2)
    expect(adjustBoardZoom(1.2, Number.NaN, true)).toBe(1.2)
    expect(adjustBoardZoom(1.2, Number.POSITIVE_INFINITY, true)).toBe(1.2)
  })

  it('steps in fixed increments and clamps to the supported range', () => {
    expect(adjustBoardZoom(DEFAULT_BOARD_ZOOM, -120, true)).toBe(1.1)
    expect(adjustBoardZoom(DEFAULT_BOARD_ZOOM, 120, true)).toBe(0.9)
    expect(adjustBoardZoom(MAX_BOARD_ZOOM, -120, true)).toBe(MAX_BOARD_ZOOM)
    expect(adjustBoardZoom(MIN_BOARD_ZOOM, 120, true)).toBe(MIN_BOARD_ZOOM)
    expect(clampBoardZoom(99)).toBe(MAX_BOARD_ZOOM)
    expect(clampBoardZoom(0)).toBe(MIN_BOARD_ZOOM)
    expect(clampBoardZoom(Number.NaN)).toBe(DEFAULT_BOARD_ZOOM)
  })

  it('keeps zoom values on whole percents when stepping with buttons', () => {
    expect(stepBoardZoom(1, 1)).toBe(1.1)
    expect(stepBoardZoom(1, -1)).toBe(0.9)
    expect(stepBoardZoom(1.45, 1)).toBe(MAX_BOARD_ZOOM)
    expect(stepBoardZoom(0.8, -1)).toBe(0.75)
    expect(stepBoardZoom(1.1, 1)).toBe(1.2)
  })
})

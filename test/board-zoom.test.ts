import { describe, expect, it } from 'vitest'
import {
  accumulateWheelZoom,
  clampBoardZoom,
  DEFAULT_BOARD_ZOOM,
  MAX_BOARD_ZOOM,
  MIN_BOARD_ZOOM,
  stepBoardZoom,
  wheelDeltaPixels,
} from '../src/client/board-zoom.js'

describe('board zoom', () => {
  it('steps in fixed increments and clamps to the supported range', () => {
    expect(stepBoardZoom(DEFAULT_BOARD_ZOOM, 1)).toBe(1.1)
    expect(stepBoardZoom(DEFAULT_BOARD_ZOOM, -1)).toBe(0.9)
    expect(stepBoardZoom(1.45, 1)).toBe(MAX_BOARD_ZOOM)
    expect(stepBoardZoom(0.8, -1)).toBe(0.75)
    expect(stepBoardZoom(1.1, 1)).toBe(1.2)
    expect(clampBoardZoom(99)).toBe(MAX_BOARD_ZOOM)
    expect(clampBoardZoom(0)).toBe(MIN_BOARD_ZOOM)
    expect(clampBoardZoom(Number.NaN)).toBe(DEFAULT_BOARD_ZOOM)
  })

  it('keeps zoom values on whole percents when stepping with buttons', () => {
    expect(stepBoardZoom(1.2, 1)).toBe(1.3)
    expect(stepBoardZoom(1.2, -1)).toBe(1.1)
    expect(stepBoardZoom(MIN_BOARD_ZOOM, -1)).toBe(MIN_BOARD_ZOOM)
    expect(stepBoardZoom(MAX_BOARD_ZOOM, 1)).toBe(MAX_BOARD_ZOOM)
  })

  it('normalises line and page wheel deltas to pixels', () => {
    expect(wheelDeltaPixels(0)).toBe(0)
    expect(wheelDeltaPixels(Number.NaN)).toBe(0)
    expect(wheelDeltaPixels(Number.POSITIVE_INFINITY)).toBe(0)
    expect(wheelDeltaPixels(-100)).toBe(-100)
    expect(wheelDeltaPixels(3, 1)).toBe(48)
    expect(wheelDeltaPixels(1, 2)).toBe(100)
  })

  it('turns one wheel notch into one step and accumulates small trackpad deltas', () => {
    expect(accumulateWheelZoom(0, -100)).toEqual({ accumulated: 0, steps: 1 })
    expect(accumulateWheelZoom(0, 100)).toEqual({ accumulated: 0, steps: -1 })
    expect(accumulateWheelZoom(0, -40)).toEqual({ accumulated: -40, steps: 0 })
    expect(accumulateWheelZoom(-40, -60)).toEqual({ accumulated: 0, steps: 1 })
    expect(accumulateWheelZoom(-50, -250)).toEqual({ accumulated: 0, steps: 3 })
  })

  it('keeps the remainder after a big delta so scrolling stays proportional', () => {
    expect(accumulateWheelZoom(0, -250)).toEqual({ accumulated: -50, steps: 2 })
    expect(accumulateWheelZoom(0, 250)).toEqual({ accumulated: 50, steps: -2 })
    expect(accumulateWheelZoom(0, -190)).toEqual({ accumulated: -90, steps: 1 })
    expect(accumulateWheelZoom(90, 100)).toEqual({ accumulated: 90, steps: -1 })
    expect(accumulateWheelZoom(90, 110)).toEqual({ accumulated: 0, steps: -2 })
  })

  it('supports line-mode wheels and ignores unusable input', () => {
    expect(accumulateWheelZoom(0, 6, 1)).toEqual({ accumulated: 96, steps: 0 })
    expect(accumulateWheelZoom(0, 7, 1)).toEqual({ accumulated: 12, steps: -1 })
    expect(accumulateWheelZoom(0, 1, 2)).toEqual({ accumulated: 0, steps: -1 })
    expect(accumulateWheelZoom(35, Number.NaN)).toEqual({ accumulated: 35, steps: 0 })
    expect(accumulateWheelZoom(Number.NaN, -100)).toEqual({ accumulated: 0, steps: 1 })
  })
})

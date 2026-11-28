export const MIN_BOARD_ZOOM = 0.75
export const MAX_BOARD_ZOOM = 1.5
export const DEFAULT_BOARD_ZOOM = 1
export const BOARD_ZOOM_STEP = 0.1

/** Wheel travel, in pixels, that adds or removes one zoom step. */
export const BOARD_ZOOM_WHEEL_STEP = 100

/** Clamp a zoom factor into the supported range and round it to whole percents. */
export function clampBoardZoom(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_BOARD_ZOOM
  return Math.min(MAX_BOARD_ZOOM, Math.max(MIN_BOARD_ZOOM, Math.round(value * 100) / 100))
}

/** Move one keyboard/button step in or out, leaving the result bounded. */
export function stepBoardZoom(current: number, direction: 1 | -1): number {
  return clampBoardZoom(current + direction * BOARD_ZOOM_STEP)
}

/**
 * Convert a wheel delta into pixels. Line and page delta modes are rare for
 * wheel events, but Firefox can report lines, so normalise them here instead
 * of treating three lines as three pixels.
 */
export function wheelDeltaPixels(deltaY: number, deltaMode = 0): number {
  if (!Number.isFinite(deltaY) || deltaY === 0) return 0
  const scale = deltaMode === 1 ? 16 : deltaMode === 2 ? 100 : 1
  return deltaY * scale
}

export interface WheelZoomAccumulation {
  /** Wheel travel still waiting to become a full step; between -100 and 100. */
  accumulated: number
  /** Whole zoom steps to apply: positive zooms in (wheel up), negative zooms out. */
  steps: number
}

/**
 * Accumulate Ctrl/⌘ + wheel travel so high-resolution trackpads zoom at a
 * steady rate instead of one step per event. Scrolling up zooms in; a plain
 * wheel is left to the browser so it scrolls the page.
 */
export function accumulateWheelZoom(accumulated: number, deltaY: number, deltaMode = 0): WheelZoomAccumulation {
  const base = Number.isFinite(accumulated) ? accumulated : 0
  const pixels = wheelDeltaPixels(deltaY, deltaMode)
  if (pixels === 0) return { accumulated: base, steps: 0 }
  const next = base + pixels
  if (Math.abs(next) < BOARD_ZOOM_WHEEL_STEP) return { accumulated: next, steps: 0 }
  const steps = Math.trunc(-next / BOARD_ZOOM_WHEEL_STEP)
  return { accumulated: next + steps * BOARD_ZOOM_WHEEL_STEP, steps }
}

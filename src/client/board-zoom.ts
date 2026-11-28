export const MIN_BOARD_ZOOM = 0.75
export const MAX_BOARD_ZOOM = 1.5
export const DEFAULT_BOARD_ZOOM = 1
export const BOARD_ZOOM_STEP = 0.1

/** Clamp a zoom factor into the supported range and round it to whole percents. */
export function clampBoardZoom(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_BOARD_ZOOM
  return Math.min(MAX_BOARD_ZOOM, Math.max(MIN_BOARD_ZOOM, Math.round(value * 100) / 100))
}

/** Move one keyboard/button step in or out, leaving the result bounded. */
export function stepBoardZoom(current: number, direction: 1 | -1): number {
  return clampBoardZoom(current + direction * BOARD_ZOOM_STEP)
}

/** Return the bounded zoom for Ctrl/Cmd+wheel; ordinary wheel events are ignored. */
export function adjustBoardZoom(current: number, deltaY: number, ctrlKey: boolean): number {
  if (!ctrlKey || !Number.isFinite(deltaY) || deltaY === 0) return current
  return stepBoardZoom(current, deltaY < 0 ? 1 : -1)
}

import type { Placement } from '../definers/tour-scene.ts'

export interface Area {
  readonly left: number
  readonly top: number
  readonly width: number
  readonly height: number
}

export interface Size {
  readonly width: number
  readonly height: number
}

export interface PlacementRequest {
  /** What the panel explains; null when it explains the whole screen. */
  readonly mark: Area | null
  readonly panel: Size
  readonly screen: Size
  readonly preferred: Placement
}

export interface PanelPosition {
  readonly left: number
  readonly top: number
  /** Side of the mark where the panel is; null when it is not beside it. */
  readonly side: Placement | null
  /** Where the arrow starts along the edge of the panel that faces the mark. */
  readonly arrow: number
}

interface Span {
  readonly from: number
  readonly size: number
  readonly limit: number
}

// Space kept between the panel and the edges of the screen.
const MARGIN = 8

// Space kept between the panel and what it explains.
const GAP = 14

const ARROW_SIZE = 14

// Closest the arrow gets to a corner of the panel.
const ARROW_INSET = 12

const SIDES: readonly Placement[] = ['bottom', 'top', 'right', 'left']

/**
 * Where the panel of a tour goes so that it is always inside the screen: beside
 * what it explains when it fits, and otherwise against the top or bottom edge.
 */
export class PanelPlacement {
  /**
   * The position of a panel.
   *
   * @param request The mark, the sizes and the preferred side (PlacementRequest).
   * @returns The position (PanelPosition).
   */
  public place(request: PlacementRequest): PanelPosition {
    const { mark, panel, screen, preferred } = request
    if (mark === null) {
      const left = (screen.width - panel.width) / 2
      const top = Math.max(MARGIN, (screen.height - panel.height) / 2)

      return { left, top, side: null, arrow: 0 }
    }

    for (const side of [preferred, ...SIDES]) {
      const position = this.beside(side, request)
      const isInsideWidth = position.left >= MARGIN
        && position.left + panel.width <= screen.width - MARGIN
      const isInsideHeight = position.top >= MARGIN
        && position.top + panel.height <= screen.height - MARGIN
      if (isInsideWidth === true && isInsideHeight === true) {
        return position
      }
    }

    return this.docked(request)
  }

  /**
   * The position of the panel on one side of the mark, whether it fits or not.
   *
   * @param side The side (Placement).
   * @param request The mark and the sizes (PlacementRequest).
   * @returns The position (PanelPosition).
   */
  protected beside(side: Placement, request: PlacementRequest): PanelPosition {
    const { panel, screen } = request
    const mark = request.mark as Area
    const centerX = mark.left + mark.width / 2
    const centerY = mark.top + mark.height / 2
    const alongX = this.clamp({
      from: centerX - panel.width / 2,
      size: panel.width,
      limit: screen.width
    })
    const alongY = this.clamp({
      from: centerY - panel.height / 2,
      size: panel.height,
      limit: screen.height
    })
    const arrowX = this.arrowAt(centerX - alongX, panel.width)
    const arrowY = this.arrowAt(centerY - alongY, panel.height)

    if (side === 'bottom') {
      const top = mark.top + mark.height + GAP

      return { left: alongX, top, side, arrow: arrowX }
    }
    if (side === 'top') {
      const top = mark.top - GAP - panel.height

      return { left: alongX, top, side, arrow: arrowX }
    }
    if (side === 'right') {
      const left = mark.left + mark.width + GAP

      return { left, top: alongY, side, arrow: arrowY }
    }
    const left = mark.left - GAP - panel.width

    return { left, top: alongY, side, arrow: arrowY }
  }

  /**
   * The position against the edge of the screen that is away from the mark.
   *
   * @param request The mark and the sizes (PlacementRequest).
   * @returns The position (PanelPosition).
   */
  protected docked(request: PlacementRequest): PanelPosition {
    const { panel, screen } = request
    const mark = request.mark as Area
    const left = this.clamp({
      from: mark.left + mark.width / 2 - panel.width / 2,
      size: panel.width,
      limit: screen.width
    })
    let top = MARGIN
    if (mark.top + mark.height / 2 < screen.height / 2) {
      top = screen.height - panel.height - MARGIN
    }

    return { left, top, side: null, arrow: 0 }
  }

  /**
   * Moves a span inside the margins of its limit.
   *
   * @param span Where it would start, its size and the limit (Span).
   * @returns Where it starts (number).
   */
  protected clamp(span: Span): number {
    const { from, size, limit } = span
    const last = limit - size - MARGIN

    return Math.max(MARGIN, Math.min(from, last))
  }

  /**
   * Where the arrow starts so that it points at the middle of the mark.
   *
   * @param center Middle of the mark, from the start of the panel (number).
   * @param length Length of the edge of the panel (number).
   * @returns Where the arrow starts (number).
   */
  protected arrowAt(center: number, length: number): number {
    const last = length - ARROW_INSET - ARROW_SIZE

    return Math.max(ARROW_INSET, Math.min(center - ARROW_SIZE / 2, last))
  }
} //:: PanelPlacement

export const TOUR_SCENE_TAG = 'tour-scene'

const HEADING_ATTRIBUTE = 'heading'

const CLIP_ATTRIBUTE = 'clip'

const PLACEMENT_ATTRIBUTE = 'placement'

export type Placement = 'top' | 'bottom' | 'left' | 'right'

export interface SceneDefinition {
  readonly heading: string
  /** HTML of the explanation that the consumer supplied. */
  readonly explanation: string
  /** Clip shown before the explanation; 0 is the still image. */
  readonly clip: number | null
  /** Side of the highlighted area where the explanation goes. */
  readonly placement: Placement | null
}

/**
 * Definition element: declares one step of a tour. It shows nothing by itself;
 * the tour that holds it reads its definition and takes its own box as the
 * highlighted area.
 */
export class TourSceneElement extends HTMLElement {
  /**
   * What this step declares.
   *
   * @returns Its definition (SceneDefinition).
   * @throws {Error} It has no heading or no explanation.
   */
  public get definition(): SceneDefinition {
    const content = this.querySelector('template')
    const heading = this.getAttribute(HEADING_ATTRIBUTE)
    if (content === null || heading === null) {
      throw new Error('A tour scene needs a heading and an explanation')
    }

    const number = this.getAttribute(CLIP_ATTRIBUTE)
    let clip: number | null = null
    if (number !== null) {
      clip = Number(number)
    }
    const placement = this.getAttribute(PLACEMENT_ATTRIBUTE) as Placement | null

    return { heading, explanation: content.innerHTML, clip, placement }
  }
} //:: TourSceneElement

import { SCREEN_RECORDING_TAG } from '../contents/screen-recording.ts'
import type { ScreenRecordingElement } from '../contents/screen-recording.ts'
import { TOUR_SCENE_TAG } from '../definers/tour-scene.ts'
import type { Placement, TourSceneElement } from '../definers/tour-scene.ts'
import type { PanelPlacement } from './panel-placement.ts'

export const GUIDED_TOUR_TAG = 'guided-tour'

type Direction = 'backward' | 'forward'

type CompletionReason = 'skip' | 'end' | 'done'

type CompleteListener = (index: number, reason: CompletionReason) => void

interface Step {
  title?: string
  intro?: string
  element?: Element | HTMLElement | string | null
  position?: Placement
}

type BeforeChangeListener = (
  left: HTMLElement,
  index: number,
  direction: Direction,
  next: Step
) => Promise<boolean>

// What the guided tour uses of the library that draws the explanations.
interface Tour {
  setOptions(options: object): unknown
  onBeforeChange(listener: BeforeChangeListener): unknown
  onAfterChange(listener: () => void): unknown
  onComplete(listener: CompleteListener): unknown
  onExit(listener: () => void): unknown
  start(): Promise<unknown>
  exit(isForced: boolean): Promise<unknown>
}

export interface TourEngine {
  tour(): Tour
}

// While this class is on the body, the explanation of the step is hidden.
const PLAYING_CLASS = 'is-playing'

// The clip number that stands for the still image of the recording.
const STILL_CLIP = 0

const REPLAY_SELECTOR = '[data-tour-replay]'

const PANEL_SELECTOR = '.introjs-tooltip'

const MARK_SELECTOR = '.introjs-helperLayer'

// A panel without this attribute has not been placed yet and is not seen.
const PLACED_ATTRIBUTE = 'data-placed'

// Time for Intro.js to move the highlight after the window changes.
const RESIZE_SETTLE_MILLISECONDS = 100

const TOUR_OPTIONS = {
  nextLabel: 'Siguiente',
  prevLabel: 'Atrás',
  doneLabel: 'Ver de nuevo',
  skipLabel: '×',
  stepNumbersOfLabel: 'de',
  hidePrev: true,
  showStepNumbers: true,
  showBullets: false,
  showProgress: true,
  exitOnEsc: false,
  exitOnOverlayClick: false,
  keyboardNavigation: false,
  scrollToElement: false,
  disableInteraction: true,
  overlayOpacity: 0.45,
  // The area of each scene already includes its margin.
  helperElementPadding: 0,
  tooltipClass: 'tour-tooltip'
}

/**
 * Composite element: a guided tour made of one <screen-recording>, the
 * <tour-scene> steps in their order and one replay button marked with
 * data-tour-replay. Before each step it plays the clip of the step, and then
 * Intro.js explains it.
 */
export class GuidedTourElement extends HTMLElement {
  /** The library that draws the explanations; set before the definition. */
  public static engine: TourEngine

  /** Where the panel goes; set before the definition. */
  public static placement: PanelPlacement

  protected readonly clips = new Map<string, number>()

  protected readonly placements = new Map<string, Placement>()

  protected tour: Tour | null = null

  /** Preferred side of the current step; null without a highlighted area. */
  protected preferred: Placement | null = null

  protected observer: ResizeObserver | null = null

  /**
   * Prepares the screen before Intro.js moves to another step.
   *
   * @param _left Element of the step being left (HTMLElement).
   * @param _index Position of the step being left (number).
   * @param direction Whether the tour advances or goes back (Direction).
   * @param next The step about to be shown (Step).
   * @returns Always true, so that the tour moves on (Promise<boolean>).
   * @throws {RangeError} The step names a clip that does not exist.
   */
  protected readonly handleBeforeChange = async (
    _left: HTMLElement,
    _index: number,
    direction: Direction,
    next: Step
  ): Promise<boolean> => {
    const { title } = next
    const panel = document.querySelector(PANEL_SELECTOR)
    if (panel !== null) {
      panel.removeAttribute(PLACED_ATTRIBUTE)
    }
    if (title !== undefined) {
      this.preferred = this.placements.get(title) ?? null
      await this.present(title, direction)
    }

    return true
  }

  /** Shows the explanation once it has moved to the step of the screen. */
  protected readonly handleAfterChange = (): void => {
    document.body.classList.remove(PLAYING_CLASS)
    requestAnimationFrame(this.watchPanel)
  }

  /** Places the panel again whenever it or the highlight changes size. */
  protected readonly watchPanel = (): void => {
    const observer = this.observer
    if (observer === null) {
      return
    }

    observer.disconnect()
    for (const selector of [PANEL_SELECTOR, MARK_SELECTOR]) {
      const element = document.querySelector(selector)
      if (element !== null) {
        observer.observe(element)
      }
    }
  }

  /** Puts the panel inside the screen, beside what it explains when it fits. */
  protected readonly placePanel = (): void => {
    const panel = document.querySelector<HTMLElement>(PANEL_SELECTOR)
    const highlight = document.querySelector(MARK_SELECTOR)
    if (panel === null || highlight === null) {
      return
    }

    const root = document.documentElement
    const { clientWidth, clientHeight } = root
    let mark = null
    if (this.preferred !== null) {
      mark = highlight.getBoundingClientRect()
    }
    const position = GuidedTourElement.placement.place({
      mark,
      panel: { width: panel.offsetWidth, height: panel.offsetHeight },
      screen: { width: clientWidth, height: clientHeight },
      preferred: this.preferred ?? 'bottom'
    })
    const { left, top, side, arrow } = position

    // The library rewrites the style of the panel, so the root holds these.
    root.style.setProperty('--panel-left', `${left}px`)
    root.style.setProperty('--panel-top', `${top}px`)
    root.style.setProperty('--panel-arrow', `${arrow}px`)
    panel.dataset.side = side ?? 'none'
    panel.setAttribute(PLACED_ATTRIBUTE, '')
  }

  /** Places the panel again once the highlight has followed the window. */
  protected readonly handleResize = (): void => {
    setTimeout(this.placePanel, RESIZE_SETTLE_MILLISECONDS)
  }

  /** Offers to start again after the tour was closed. */
  protected readonly handleExit = (): void => {
    this.replayButton.hidden = false
  }

  /** Loads the page again, so that the tour starts from the beginning. */
  protected readonly handleReplay = (): void => {
    window.location.reload()
  }

  /**
   * Sees the tour again when its last button is pressed, not when it is closed.
   *
   * @param _index Position of the last step shown (number).
   * @param reason Why the tour completed (CompletionReason).
   */
  protected readonly handleComplete = (
    _index: number,
    reason: CompletionReason
  ): void => {
    if (reason === 'skip') {
      return
    }

    this.handleReplay()
  }

  /**
   * Turns a scene into a step of Intro.js and records its clip.
   *
   * @param scene The scene (TourSceneElement).
   * @returns The step (Step).
   * @throws {Error} The scene is incomplete.
   */
  protected readonly toStep = (scene: TourSceneElement): Step => {
    const { heading, explanation, clip, placement } = scene.definition
    const step: Step = { title: heading, intro: explanation }

    if (clip !== null) {
      this.clips.set(heading, clip)
    }
    if (placement !== null) {
      this.placements.set(heading, placement)
      step.element = scene
      step.position = placement
    }

    return step
  }

  /**
   * The participant that shows the recorded screens.
   *
   * @returns The recording (ScreenRecordingElement).
   * @throws {Error} The tour has none.
   */
  protected get screen(): ScreenRecordingElement {
    const screen = this.querySelector<ScreenRecordingElement>(SCREEN_RECORDING_TAG)
    if (screen === null) {
      throw new Error('A guided tour needs a screen recording')
    }

    return screen
  }

  /**
   * The button that starts the tour again.
   *
   * @returns The button (HTMLButtonElement).
   * @throws {Error} The tour has none.
   */
  protected get replayButton(): HTMLButtonElement {
    const button = this.querySelector<HTMLButtonElement>(REPLAY_SELECTOR)
    if (button === null) {
      throw new Error('A guided tour needs a replay button')
    }

    return button
  }

  /**
   * Waits for the definitions of its participants and starts the tour.
   *
   * @returns When the first step is shown (Promise<void>).
   * @throws {Error} A participant is missing or incomplete.
   */
  public async connectedCallback(): Promise<void> {
    this.replayButton.addEventListener('click', this.handleReplay)
    window.addEventListener('resize', this.handleResize)
    this.observer = new ResizeObserver(this.placePanel)
    await Promise.all([
      customElements.whenDefined(SCREEN_RECORDING_TAG),
      customElements.whenDefined(TOUR_SCENE_TAG)
    ])
    if (this.isConnected === false) {
      return
    }
    await this.start()
  }

  /**
   * Closes the tour and releases the listener of the replay button.
   *
   * @returns When the tour is closed (Promise<void>).
   */
  public async disconnectedCallback(): Promise<void> {
    this.replayButton.removeEventListener('click', this.handleReplay)
    window.removeEventListener('resize', this.handleResize)
    if (this.observer !== null) {
      this.observer.disconnect()
    }
    document.body.classList.remove(PLAYING_CLASS)
    if (this.tour !== null) {
      await this.tour.exit(true)
    }
  }

  /**
   * Starts the tour from its first step.
   *
   * @returns When the first step is shown (Promise<void>).
   * @throws {Error} A participant is missing or incomplete.
   */
  public async start(): Promise<void> {
    const scenes = [...this.querySelectorAll<TourSceneElement>(TOUR_SCENE_TAG)]
    const steps = scenes.map(this.toStep)
    const tour = GuidedTourElement.engine.tour()

    this.tour = tour
    this.replayButton.hidden = true
    tour.setOptions({ ...TOUR_OPTIONS, steps })
    tour.onBeforeChange(this.handleBeforeChange)
    tour.onAfterChange(this.handleAfterChange)
    tour.onComplete(this.handleComplete)
    tour.onExit(this.handleExit)
    await tour.start()
    requestAnimationFrame(this.watchPanel)
  }

  /**
   * Shows on the screen what goes before the explanation of a step.
   *
   * @param heading Heading of the step (string).
   * @param direction Whether the tour advances or goes back (Direction).
   * @returns When the screen is ready (Promise<void>).
   * @throws {RangeError} The step names a clip that does not exist.
   */
  protected async present(heading: string, direction: Direction): Promise<void> {
    const clip = this.clips.get(heading)
    if (clip === undefined) {
      return
    }
    if (clip === STILL_CLIP) {
      this.screen.showStill()
      return
    }
    if (direction === 'backward') {
      await this.screen.freeze(clip)
      return
    }

    document.body.classList.add(PLAYING_CLASS)
    try {
      await this.screen.play(clip)
    } catch (error) {
      document.body.classList.remove(PLAYING_CLASS)
      throw error
    }
  }
} //:: GuidedTourElement

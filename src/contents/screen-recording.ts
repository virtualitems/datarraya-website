export const SCREEN_RECORDING_TAG = 'screen-recording'

const HIDDEN_CLASS = 'invisible'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

const CLIP_START_SECONDS = 0

/**
 * Terminal element: shows the recorded screens of a tour. It holds a still
 * image and one video for each clip, numbered from 1. A click skips to the end
 * of the clip that is playing.
 */
export class ScreenRecordingElement extends HTMLElement {
  /** Skips to the end of the clip that is playing. */
  protected readonly handleClick = (): void => {
    for (const video of this.videos) {
      if (video.paused === false) {
        video.currentTime = video.duration
      }
    }
  }

  /**
   * The videos of the clips, in the order of their numbers.
   *
   * @returns The videos (HTMLVideoElement[]).
   */
  protected get videos(): HTMLVideoElement[] {
    return [...this.querySelectorAll('video')]
  }

  /**
   * Starts listening for the clicks that skip a clip.
   */
  public connectedCallback(): void {
    this.addEventListener('click', this.handleClick)
  }

  /**
   * Releases the listener of the clicks.
   */
  public disconnectedCallback(): void {
    this.removeEventListener('click', this.handleClick)
  }

  /**
   * Shows the still image, with no clip over it.
   */
  public showStill(): void {
    this.reveal(null)
  }

  /**
   * Plays a clip from its start and leaves its last frame on screen. A clip
   * whose end is already on screen is not played again, so that several steps
   * can explain the same screen. It shows the last frame at once when the
   * person asks for reduced motion or the browser refuses to play.
   *
   * @param clip Number of the clip (number).
   * @returns When the clip has ended (Promise<void>).
   * @throws {RangeError} There is no clip with that number.
   */
  public async play(clip: number): Promise<void> {
    const video = this.select(clip)
    const isHidden = video.classList.contains(HIDDEN_CLASS)
    if (isHidden === false && video.ended === true) {
      return
    }

    const motion = window.matchMedia(REDUCED_MOTION_QUERY)
    if (motion.matches === true) {
      await this.freeze(clip)
      return
    }

    const { promise, resolve } = Promise.withResolvers<Event>()
    video.addEventListener('ended', resolve, { once: true })
    video.addEventListener('error', resolve, { once: true })
    this.reveal(video)
    video.currentTime = CLIP_START_SECONDS
    try {
      await video.play()
    } catch (error: unknown) {
      if (error instanceof DOMException === false) {
        throw error
      }
      await this.freeze(clip)
      return
    }
    await promise
  }

  /**
   * Shows the last frame of a clip without playing it.
   *
   * @param clip Number of the clip (number).
   * @returns When the frame is set (Promise<void>).
   * @throws {RangeError} There is no clip with that number.
   */
  public async freeze(clip: number): Promise<void> {
    const video = this.select(clip)
    if (video.readyState < HTMLMediaElement.HAVE_METADATA) {
      const { promise, resolve } = Promise.withResolvers<Event>()
      video.addEventListener('loadedmetadata', resolve, { once: true })
      await promise
    }

    this.reveal(video)
    video.pause()
    video.currentTime = video.duration
  }

  /**
   * Finds the video of a clip.
   *
   * @param clip Number of the clip (number).
   * @returns Its video (HTMLVideoElement).
   * @throws {RangeError} There is no clip with that number.
   */
  protected select(clip: number): HTMLVideoElement {
    const video = this.videos[clip - 1]
    if (video === undefined) {
      throw new RangeError(`There is no clip ${clip}`)
    }

    return video
  }

  /**
   * Leaves one video visible, or none.
   *
   * @param shown The video to show (HTMLVideoElement | null).
   */
  protected reveal(shown: HTMLVideoElement | null): void {
    for (const video of this.videos) {
      video.classList.toggle(HIDDEN_CLASS, video !== shown)
    }
  }
} //:: ScreenRecordingElement

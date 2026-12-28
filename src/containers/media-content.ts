export const MEDIA_CONTENT_TAG = 'media-content'

const MEDIA_ATTRIBUTE = 'data-media'

const ALTERNATIVE_SELECTOR = ':scope > template[data-media]'

// The media query of an alternative that declares none.
const NO_MEDIA = 'not all'

/**
 * Container element: of the alternatives that the consumer supplies as
 * <template data-media="..."> children, it hosts the content of the first one
 * whose media query matches, and replaces it when another one starts to match.
 */
export class MediaContentElement extends HTMLElement {
  protected queries: MediaQueryList[] = []

  protected hosted: ChildNode[] = []

  protected current: HTMLTemplateElement | null = null

  /** Hosts the alternative that matches after the conditions changed. */
  protected readonly handleChange = (): void => {
    this.render()
  }

  /**
   * The media query that an alternative declares.
   *
   * @param alternative The alternative (HTMLTemplateElement).
   * @returns The live result of its query (MediaQueryList).
   */
  protected readonly toQuery = (alternative: HTMLTemplateElement): MediaQueryList => {
    const media = alternative.getAttribute(MEDIA_ATTRIBUTE) ?? NO_MEDIA

    return window.matchMedia(media)
  }

  /**
   * Whether the conditions of an alternative hold.
   *
   * @param alternative The alternative (HTMLTemplateElement).
   * @returns Whether its media query matches (boolean).
   */
  protected readonly isMatching = (alternative: HTMLTemplateElement): boolean => {
    return this.toQuery(alternative).matches
  }

  /**
   * The alternatives that the consumer supplied, in their order.
   *
   * @returns The templates (HTMLTemplateElement[]).
   */
  protected get alternatives(): HTMLTemplateElement[] {
    return [...this.querySelectorAll<HTMLTemplateElement>(ALTERNATIVE_SELECTOR)]
  }

  /** Watches the conditions of the alternatives and hosts the matching one. */
  public connectedCallback(): void {
    for (const alternative of this.alternatives) {
      const query = this.toQuery(alternative)
      query.addEventListener('change', this.handleChange)
      this.queries.push(query)
    }
    this.render()
  }

  /** Stops watching the conditions. */
  public disconnectedCallback(): void {
    for (const query of this.queries) {
      query.removeEventListener('change', this.handleChange)
    }
    this.queries = []
  }

  /** Puts in the document the content of the alternative that matches. */
  protected render(): void {
    const matching = this.alternatives.find(this.isMatching)
    if (matching === undefined || matching === this.current) {
      return
    }

    for (const node of this.hosted) {
      node.remove()
    }
    const fragment = document.importNode(matching.content, true)
    this.hosted = [...fragment.childNodes]
    this.current = matching
    this.append(fragment)
  }
} //:: MediaContentElement

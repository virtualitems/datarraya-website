export class AssistantDemoElement extends HTMLElement {
  connectedCallback(): void {
    if (this.shadowRoot === null) {
      const template = this.querySelector('template')
      if (template === null) {
        return
      }
      this.attachShadow({ mode: 'open' }).append(template.content.cloneNode(true))
      template.remove()
    }
    this.shadowRoot?.addEventListener('click', this.onClick)
  }

  disconnectedCallback(): void {
    this.shadowRoot?.removeEventListener('click', this.onClick)
  }

  protected onClick = (event: Event): void => {
    if (event.target instanceof HTMLButtonElement && event.target.role === 'tab') {
      this.select(event.target)
    }
  }

  protected get tabs(): HTMLButtonElement[] {
    return Array.from(this.shadowRoot?.querySelectorAll<HTMLButtonElement>('[role="tab"]') ?? [])
  }

  protected select(selected: HTMLButtonElement): void {
    for (const tab of this.tabs) {
      const isSelected = tab === selected
      tab.setAttribute('aria-selected', String(isSelected))
      const panel = this.shadowRoot?.getElementById(tab.getAttribute('aria-controls') ?? '')
      if (panel !== null && panel !== undefined) {
        panel.hidden = !isSelected
      }
    }
  }
}

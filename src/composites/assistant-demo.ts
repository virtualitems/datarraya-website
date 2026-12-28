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
    this.shadowRoot?.addEventListener('keydown', this.onKeyDown)
  }

  disconnectedCallback(): void {
    this.shadowRoot?.removeEventListener('click', this.onClick)
    this.shadowRoot?.removeEventListener('keydown', this.onKeyDown)
  }

  protected onClick = (event: Event): void => {
    if (event.target instanceof HTMLButtonElement && event.target.role === 'tab') {
      this.select(event.target)
    }
  }

  protected onKeyDown = (event: Event): void => {
    if (!(event instanceof KeyboardEvent) ||
      !(event.target instanceof HTMLButtonElement) ||
      event.target.role !== 'tab') {
      return
    }
    const tabs = this.tabs
    const current = tabs.indexOf(event.target)
    let next = current
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        next = (current + 1) % tabs.length
        break
      case 'ArrowUp':
      case 'ArrowLeft':
        next = (current + tabs.length - 1) % tabs.length
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = tabs.length - 1
        break
      default:
        return
    }
    event.preventDefault()
    this.select(tabs[next])
    tabs[next].focus()
  }

  protected get tabs(): HTMLButtonElement[] {
    return Array.from(this.shadowRoot?.querySelectorAll<HTMLButtonElement>('[role="tab"]') ?? [])
  }

  protected select(selected: HTMLButtonElement): void {
    for (const tab of this.tabs) {
      const isSelected = tab === selected
      tab.setAttribute('aria-selected', String(isSelected))
      tab.tabIndex = isSelected ? 0 : -1
      const panel = this.shadowRoot?.getElementById(tab.getAttribute('aria-controls') ?? '')
      if (panel !== null && panel !== undefined) {
        panel.hidden = !isSelected
      }
    }
  }
}

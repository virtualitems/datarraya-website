/**
 * Geometry of the product diagram, computed while the page is built.
 *
 * There is no browser to measure text, so line breaks come from an estimate of
 * the glyph width that leaves room for the differences between system fonts.
 */
import type { IconName } from './icons'

const MODULES: [string, IconName][] = [
  ['CRM', 'users'],
  ['Ventas', 'arrow-trending-up'],
  ['Punto de venta', 'computer-desktop'],
  ['Servicio al cliente', 'lifebuoy'],
  ['Inventarios', 'cube'],
  ['Conta\u00adbilidad', 'calculator'],
  ['Proyectos', 'clipboard-document-list'],
  ['Compras', 'shopping-cart'],
  ['Subcontra\u00adtación', 'arrows-right-left'],
  ['Calidad', 'shield-check'],
  ['Manufac\u00adtura', 'cog-6-tooth'],
  ['Activos', 'archive-box'],
  ['Documentos oficiales', 'document-check'],
  ['Guías de usuario', 'book-open'],
  ['Manteni\u00admiento', 'wrench-screwdriver']
]

const RESULTS: { title: string; detail: string; icon: IconName }[] = [
  {
    title: 'Operaciones coordinadas',
    detail: 'Todas las áreas de tu empresa trabajan con la misma información.',
    icon: 'check-circle'
  },
  {
    title: 'Información precisa y oportuna',
    detail: 'El asistente cruza datos y documentos de tu empresa para orientar tus decisiones.',
    icon: 'document-magnifying-glass'
  }
]

/** Average advance of a glyph, as a fraction of the font size. */
const GLYPH_WIDTH = .54

export interface Box {
  x: number
  y: number
  width: number
  height: number
}

export interface Tile extends Box {
  icon: IconName
  iconY: number
  labelY: number
  lines: string[]
}

export interface Card extends Box {
  icon: IconName
  titleLines: string[]
  detailLines: string[]
  titleY: number
  detailY: number
}

export interface Diagram {
  width: number
  height: number
  mobile: boolean
  frame: Box
  tiles: Tile[]
  logo: Box
  cards: Card[]
  arrows: string[]
  paths: string[]
}

/** Wraps words to a width, breaking at a soft hyphen a word that does not fit. */
function wrap(label: string, fontSize: number, width: number): string[] {
  const limit = Math.floor(width / (fontSize * GLYPH_WIDTH))
  const lines: string[] = []
  let line = ''

  for (const word of label.split(' ')) {
    const [first, ...rest] = word.split('\u00ad')
    const whole = first + rest.join('')
    const candidate = line === '' ? whole : `${line} ${whole}`

    if (candidate.length <= limit) {
      line = candidate
      continue
    }
    if (line !== '') {
      lines.push(line)
    }
    if (rest.length > 0 && whole.length > limit) {
      lines.push(`${first}-`)
      line = rest.join('')
      continue
    }
    line = whole
  }

  return line === '' ? lines : [...lines, line]
}

/**
 * Builds the diagram for one design width. The narrow form stacks two columns of
 * modules, the logo and the results; the wide form places them side by side.
 */
export function buildDiagram(width: number, mobile: boolean): Diagram {
  const padding = mobile ? 8 : Math.min(26, Math.round(width * .024))
  const flowGap = Math.round(Math.max(28, Math.min(59, width * .048)))
  const logoSize = mobile
    ? Math.min(80, Math.max(64, Math.round(width * .15)))
    : Math.min(104, Math.max(80, Math.round(width * .09)))
  const split = width - 2 * padding - 2 * flowGap - logoSize
  const networkWidth = mobile ? width - 2 * padding : Math.round(split * 19 / 29)

  const columns = mobile ? 2 : 3
  const inset = mobile ? 8 : 14
  const columnGap = mobile ? 12 : 10
  const rowGap = 10
  const tileWidth = (networkWidth - 2 * inset - (columns - 1) * columnGap) / columns
  const tileHeight = mobile ? 48 : 40
  const fontSize = mobile ? 14 : 13.5
  const lineHeight = mobile ? 17 : 13

  const tiles = MODULES.map(([label, icon], index): Tile => {
    const lines = wrap(label, fontSize, tileWidth - 34)

    return {
      x: padding + inset + (index % columns) * (tileWidth + columnGap),
      y: padding + 44 + Math.floor(index / columns) * (tileHeight + rowGap),
      width: tileWidth,
      height: tileHeight,
      icon,
      iconY: (tileHeight - 17) / 2,
      labelY: tileHeight / 2 + 4 - (lines.length - 1) * lineHeight / 2,
      lines
    }
  })

  const last = tiles[tiles.length - 1]
  const frame = { x: padding, y: padding, width: networkWidth, height: last.y + tileHeight + 14 - padding }
  const frameBottom = frame.y + frame.height

  const cardWidth = mobile ? networkWidth : split - networkWidth
  const titleSize = 19
  const detailSize = mobile ? 15 : 14
  const titleLineHeight = mobile ? 23 : 20
  const detailLineHeight = mobile ? 21 : 17
  const textWidth = cardWidth - 54

  const measured = RESULTS.map((result) => {
    const titleLines = wrap(result.title, titleSize, textWidth)
    const detailLines = wrap(result.detail, detailSize, textWidth)
    const titleY = 26
    const detailY = titleY + (titleLines.length - 1) * titleLineHeight + detailLineHeight + 3
    const height = detailY + (detailLines.length - 1) * detailLineHeight + 14

    return { icon: result.icon, titleLines, detailLines, titleY, detailY, height }
  })

  const boardWide = frameBottom + padding
  const logo = {
    x: mobile ? (width - logoSize) / 2 : padding + networkWidth + flowGap,
    y: mobile ? frameBottom + 26 : (boardWide - logoSize) / 2,
    width: logoSize,
    height: logoSize
  }

  let nextY = logo.y + logoSize + 32
  const cards = measured.map((card, index): Card => {
    const x = mobile ? padding : width - padding - cardWidth
    const y = mobile ? nextY : boardWide * (.25 + index * .5) - card.height / 2
    nextY = y + card.height + 16

    return { ...card, x, y, width: cardWidth }
  })

  const arrows: string[] = []
  const paths: string[] = []
  const centerX = width / 2
  const centerY = logo.y + logoSize / 2

  if (mobile) {
    arrows.push(`M${centerX} ${frameBottom}V${logo.y - 2}`,
      `M${centerX} ${logo.y + logoSize}V${cards[0].y - 2}`)
  } else {
    const branchX = logo.x + logoSize + 10
    arrows.push(`M${padding + networkWidth} ${centerY}H${logo.x}`)
    paths.push(`M${logo.x + logoSize} ${centerY}H${branchX}`)

    for (const card of cards) {
      const middle = card.y + card.height / 2
      const end = card.x - 2
      const curveEnd = end - 14
      const bend = (branchX + curveEnd) / 2
      arrows.push(`M${branchX} ${centerY}C${bend} ${centerY} ${bend} ${middle} ${curveEnd} ${middle}H${end}`)
    }
  }

  const lastCard = cards[cards.length - 1]
  const height = mobile ? lastCard.y + lastCard.height + padding : boardWide

  return { width, height, mobile, frame, tiles, logo, cards, arrows, paths }
}

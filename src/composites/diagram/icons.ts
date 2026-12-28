/** Outline paths of the Heroicons the diagram uses, on a 24 by 24 grid. */
import ARCHIVE_BOX from 'heroicons/24/outline/archive-box.svg?raw'
import ARROW_TRENDING_UP from 'heroicons/24/outline/arrow-trending-up.svg?raw'
import ARROWS_RIGHT_LEFT from 'heroicons/24/outline/arrows-right-left.svg?raw'
import BOOK_OPEN from 'heroicons/24/outline/book-open.svg?raw'
import CALCULATOR from 'heroicons/24/outline/calculator.svg?raw'
import CHECK_CIRCLE from 'heroicons/24/outline/check-circle.svg?raw'
import CLIPBOARD_DOCUMENT_LIST from 'heroicons/24/outline/clipboard-document-list.svg?raw'
import COG_6_TOOTH from 'heroicons/24/outline/cog-6-tooth.svg?raw'
import COMPUTER_DESKTOP from 'heroicons/24/outline/computer-desktop.svg?raw'
import CUBE from 'heroicons/24/outline/cube.svg?raw'
import DOCUMENT_CHECK from 'heroicons/24/outline/document-check.svg?raw'
import DOCUMENT_MAGNIFYING_GLASS from 'heroicons/24/outline/document-magnifying-glass.svg?raw'
import LIFEBUOY from 'heroicons/24/outline/lifebuoy.svg?raw'
import SHIELD_CHECK from 'heroicons/24/outline/shield-check.svg?raw'
import SHOPPING_CART from 'heroicons/24/outline/shopping-cart.svg?raw'
import USERS from 'heroicons/24/outline/users.svg?raw'
import WRENCH_SCREWDRIVER from 'heroicons/24/outline/wrench-screwdriver.svg?raw'

/** Path data of an icon's SVG source; the diagram declares the strokes itself. */
const paths = (svg: string): string[] => Array.from(svg.matchAll(/ d="([^"]+)"/g), (match) => match[1])

export const ICON_PATHS = {
  'archive-box': paths(ARCHIVE_BOX),
  'arrow-trending-up': paths(ARROW_TRENDING_UP),
  'arrows-right-left': paths(ARROWS_RIGHT_LEFT),
  'book-open': paths(BOOK_OPEN),
  'calculator': paths(CALCULATOR),
  'check-circle': paths(CHECK_CIRCLE),
  'clipboard-document-list': paths(CLIPBOARD_DOCUMENT_LIST),
  'cog-6-tooth': paths(COG_6_TOOTH),
  'computer-desktop': paths(COMPUTER_DESKTOP),
  'cube': paths(CUBE),
  'document-check': paths(DOCUMENT_CHECK),
  'document-magnifying-glass': paths(DOCUMENT_MAGNIFYING_GLASS),
  'lifebuoy': paths(LIFEBUOY),
  'shield-check': paths(SHIELD_CHECK),
  'shopping-cart': paths(SHOPPING_CART),
  'users': paths(USERS),
  'wrench-screwdriver': paths(WRENCH_SCREWDRIVER)
}

export type IconName = keyof typeof ICON_PATHS

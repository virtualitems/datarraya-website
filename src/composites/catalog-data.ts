import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { ERP_MODULES } from './erp-modules'
import { MANUAL_GROUPS } from './manuals'
import { TOUR_KEYWORDS } from './tour-keywords'

/** Names of the module folders; the order is the order of the menu. */
const MODULE_NAMES: Record<string, string> = {
  selling: 'Ventas',
  stock: 'Inventarios',
  buying: 'Compras',
  accounts: 'Contabilidad',
  manufacturing: 'Manufactura',
  crm: 'CRM',
  subcontracting: 'Subcontratación',
  'quality-management': 'Calidad',
  assets: 'Activos',
  maintenance: 'Mantenimiento',
  projects: 'Proyectos',
  support: 'Servicio al cliente',
  website: 'Sitio web',
  portal: 'Portal',
  communication: 'Comunicaciones',
  email: 'Correo',
  contacts: 'Contactos',
  telephony: 'Telefonía',
  workflow: 'Flujos de trabajo',
  automation: 'Automatización',
  'bulk-transaction': 'Operaciones masivas',
  printing: 'Impresión',
  setup: 'Configuración',
  core: 'Administración',
  desk: 'Escritorio',
  custom: 'Personalización',
  integrations: 'Integraciones',
  'erpnext-integrations': 'Integraciones del ERP',
  edi: 'Intercambio de datos',
  geo: 'Geografía',
  regional: 'Regional',
  utilities: 'Utilidades'
}

// Every tour page declares its title, so the collection follows the pages that exist.
// A title that still starts with FILL belongs to an unfinished page.
// The pages are read as files: importing them makes the development server process
// every one of them before it can answer. Astro runs from the website's directory.
const TOURS_DIRECTORY = join(process.cwd(), 'src/pages/es/tours')

const TOURS = readdirSync(TOURS_DIRECTORY, { recursive: true, encoding: 'utf8' })
  .map((path) => path.replaceAll('\\', '/'))
  .filter((path) => path.endsWith('.astro') && path !== 'index.astro')
  .flatMap((path) => {
    const title = /const TITLE = (['"`])(.*?)\1\r?\n/
      .exec(readFileSync(join(TOURS_DIRECTORY, path), 'utf8'))?.[2]
    if (title === undefined || title.startsWith('FILL')) {
      return []
    }
    const id = path.slice(0, -'.astro'.length)
    return [{
      id,
      module: path.split('/')[0],
      href: `${import.meta.env.BASE_URL}es/tours/${id}/`,
      title,
      keywords: TOUR_KEYWORDS[id] ?? ''
    }]
  })
  .sort((first, second) => first.href.localeCompare(second.href))

const ORDER = Object.keys(MODULE_NAMES)
export const TOUR_MODULES = [...new Set(TOURS.map((tour) => tour.module))]
  .sort((first, second) => ORDER.indexOf(first) - ORDER.indexOf(second))
  .map((id) => ({
    id,
    name: MODULE_NAMES[id] ?? id,
    items: TOURS.filter((tour) => tour.module === id)
  }))

/** Resolves the ordered paths against the same published tours as the tour catalog. */
export function getManualModules() {
  const tours = new Map(TOURS.map((tour) => [tour.id, tour]))
  const groups = new Map(MANUAL_GROUPS.map((group) => [group.id, group.manuals]))
  return ERP_MODULES.flatMap((module) => {
    const manuals = groups.get(module.id)
    if (manuals === undefined || manuals.length === 0) {
      return []
    }
    const items = manuals.map((manual, index) => ({
      ...manual,
      id: `manual-${module.id}-${index}`,
      icon: module.icon,
      module: module.title,
      steps: manual.steps.map((step) => {
        const path = typeof step === 'string' ? step : step.path
        const tour = tours.get(path)
        if (tour === undefined) {
          throw new Error(`Missing tour in "${manual.title}": ${path}`)
        }
        return { ...tour, note: typeof step === 'string' ? undefined : step.note }
      })
    }))
    return [{ id: module.id, name: module.title, items }]
  })
}

export type ManualEntry = ReturnType<typeof getManualModules>[number]['items'][number]

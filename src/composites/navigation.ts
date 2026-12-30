/** Links of the main menu, shared by the header and the footer of the home page. */
export const NAVIGATION: { label: string; href: string; target?: string }[] = [
  { label: 'Inicio', href: '#top' },
  { label: 'Asistente', href: '#assistant' },
  { label: 'Analítica', href: '#dashboards' },
  { label: 'Módulos', href: '#modules' },
  { label: 'Precios', href: '#pricing' },
  { label: 'Preguntas frecuentes', href: '#faq' },
  { label: 'Recorridos', href: `${import.meta.env.BASE_URL}es/tours/` },
  { label: 'Manuales', href: `${import.meta.env.BASE_URL}es/manuals/` }
]

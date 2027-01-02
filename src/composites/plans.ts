/** Subscription plans, shared by the pricing section and the structured data of the page. */
export const PLANS = [
  {
    name: 'Starter',
    featured: false,
    price: '$1.440.000',
    monthlyPrice: 1440000,
    description: 'Para integrar la información de una empresa y poner el asistente al alcance de su equipo.',
    features: [
      '20 usuarios internos',
      '2.000 conversaciones guardadas',
      '35 MB de documentos para el asistente',
      '15 GB de archivos y 6 GB de base de datos',
      '20.000 correos salientes al mes',
      'Copia de seguridad cada 24 horas'
    ]
  },
  {
    name: 'Plus',
    featured: false,
    price: '$2.190.000',
    monthlyPrice: 2190000,
    description: 'Para equipos en crecimiento que consultan más y manejan más información.',
    features: [
      '30 usuarios internos',
      '3.000 conversaciones guardadas',
      '50 MB de documentos para el asistente',
      '25 GB de archivos y 9 GB de base de datos',
      '20.000 correos salientes al mes',
      'Copia de seguridad cada 12 horas'
    ]
  },
  {
    name: 'Standard',
    featured: true,
    price: '$3.100.000',
    monthlyPrice: 3100000,
    description: 'Para coordinar toda la operación con un equipo más amplio y mayor capacidad de consulta.',
    features: [
      '50 usuarios internos',
      '5.000 conversaciones guardadas',
      '75 MB de documentos para el asistente',
      '40 GB de archivos y 15 GB de base de datos',
      '30.000 correos salientes al mes',
      'Copia de seguridad cada 8 horas'
    ]
  }
]

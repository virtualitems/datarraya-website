/** Subscription plans, shared by the pricing section and the structured data of the page. */
export const PLANS = [
  {
    name: 'Starter',
    featured: false,
    price: '$1.250.000',
    monthlyPrice: 1250000,
    description: 'Para integrar la información de una empresa y poner el asistente al alcance de su equipo.',
    features: [
      '1 empresa y 10 usuarios internos',
      '25 créditos de inteligencia artificial al mes',
      '3 bodegas comerciales y 1 espacio de producción',
      '100 documentos corporativos y 5 MB de texto',
      '5 GB de archivos y 1 GB de base de datos'
    ]
  },
  {
    name: 'Standard',
    featured: true,
    price: '$3.290.000',
    monthlyPrice: 3290000,
    description: 'Para coordinar más bodegas y empresas de una misma organización, con mayor capacidad de consulta y acompañamiento.',
    features: [
      'Hasta 2 empresas y 30 usuarios internos',
      '75 créditos de inteligencia artificial al mes',
      '15 bodegas comerciales y 3 espacios de producción',
      '500 documentos corporativos y 25 MB de texto',
      '25 GB de archivos y 2 GB de base de datos'
    ]
  }
]

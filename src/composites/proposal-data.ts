/** Product information shared by the home page and the printable proposal. */
export const BENEFITS = [
  {
    icon: 'clock',
    title: 'Dedica menos tiempo a buscar información',
    description: 'Haz una pregunta y obtén en una sola respuesta la información que antes buscabas cruzando distintos registros y documentos.'
  },
  {
    icon: 'link',
    title: 'Toma decisiones con todo el contexto de tu operación',
    description: 'Evalúa tus opciones con datos de todas las áreas de tu empresa y recomendaciones que tienen en cuenta tus políticas internas.'
  },
  {
    icon: 'users',
    title: 'Dale autonomía a tu equipo',
    description: 'Cada persona tiene a mano las guías y los datos que necesita para avanzar por su cuenta.'
  }
] as const

export const EXAMPLES = [
  {
    label: '¿Cuánto está vencido?',
    question: '¿Cuánto nos deben en total los clientes y cuánto de eso está vencido?',
    answer: 'Los clientes nos deben $16.560.000 COP. De ese total, $10.890.000 ya están vencidos.\n\n' +
      'El saldo de la factura 00008 ya refleja el abono de $400.000. Quedan $450.000 por cobrar.',
    sources: ['7 facturas de venta', 'Pago ACC-PAY-2026-00002']
  },
  {
    label: '¿Cómo van las ventas?',
    question: 'Compara las ventas facturadas de agosto a diciembre de 2026.',
    answer: 'Noviembre fue el mes de mayor facturación, con $6.040.000 COP. ' +
      'En diciembre facturamos $3.120.000, una caída de $2.920.000.\n\n' +
      'Agosto · $900.000\nSeptiembre · $4.200.000\nOctubre · $3.600.000',
    sources: ['8 facturas de venta de 2026']
  },
  {
    label: '¿Cuánto vale lo rechazado?',
    question: '¿Por qué rechazamos parte del pedido de motores industriales y cuánto vale esa mercancía?',
    answer: 'Tres de los 10 motores industriales se sobrecalentaron durante la prueba de carga. ' +
      'El equipo de calidad rechazó esas tres unidades.\n\n' +
      'El proveedor, Motores Andinos SAS, facturó $8.000.000 COP por motor. ' +
      'Las unidades rechazadas suman $24.000.000 COP.',
    sources: ['Inspección de calidad simulada', 'Factura de compra simulada']
  },
  {
    label: '¿Quién compra más sillas?',
    question: '¿Cuántas sillas ergonómicas hemos vendido y a qué clientes?',
    answer: 'Vendimos 17 sillas ergonómicas. Distribuidora Andina SAS compró 10, ' +
      'Comercializadora del Pacífico Ltda. compró 5 y Clínica Santa Lucía compró 2.',
    sources: ['Artículo ART-003', '3 facturas de venta']
  },
  {
    label: '¿Qué cobros priorizo?',
    question: '¿Cuáles son las 5 facturas de venta sin cobrar más grandes y cuánto suman?',
    answer: 'Las cinco suman $15.090.000 COP. Estos son los saldos pendientes por factura.\n\n' +
      'Distribuidora Andina SAS · $4.200.000\nSupermercados La Sabana SA · $3.600.000\n' +
      'Clínica Santa Lucía · $2.640.000\nFerretería El Constructor · $2.550.000\n' +
      'Comercializadora del Pacífico Ltda. · $2.100.000',
    sources: ['Facturas ACC-SINV-2026-00001 a 00005']
  },
  {
    label: '¿Cuánto puedo gastar en el viaje?',
    question: 'Voy a viajar para cobrar la factura vencida más grande. ' +
      '¿Cuánto nos deben y cuál es el tope diario de alimentación?',
    answer: 'Distribuidora Andina SAS debe $4.200.000 COP por esa factura.\n\n' +
      'La política de viáticos cubre hasta $80.000 COP diarios en alimentación en Colombia ' +
      'y hasta USD 60 diarios en el exterior.',
    sources: ['Factura ACC-SINV-2026-00001', 'Política de viáticos']
  }
] as const

export const FEATURES = [
  { icon: 'grid', title: 'Tú decides qué ver', text: 'Ventas, cartera, inventario o lo que quieras medir.' },
  { icon: 'arrowUpRight', title: 'Se entiende rápido', text: 'Los gráficos muestran qué sube y qué baja.' },
  { icon: 'link', title: 'Todo en un lugar', text: 'El ERP y tus hojas de cálculo, juntos.' },
  { icon: 'clipboard', title: 'Uno para cada área', text: 'Cada equipo crea el tablero que necesita.' }
] as const

export const CAPACITY_ROWS = [
  ['Sitios ERP', '1', '1'],
  ['Empresas de la misma organización', '1', '2'],
  ['Usuarios internos habilitados', '10', '30'],
  ['Departamentos operativos', '10', '30'],
  ['Centros de costos', '5', '25'],
  ['Dimensiones contables adicionales', '2', '5'],
  ['Cuentas bancarias', '3', '10'],
  ['Listas de precios de compra / venta', '3 / 5', '10 / 20'],
  ['Territorios comerciales', '5', '20'],
  ['Bodegas comerciales operativas', '3', '15'],
  ['Espacios de producción', '1', '3'],
  ['Estaciones de trabajo', '5', '25'],
  ['Perfiles de punto de venta', '2', '10'],
  ['Proyectos activos', '10', '50'],
  ['Configuraciones de acuerdos de servicio', '3', '10'],
  ['Roles personalizados', '5', '20'],
  ['Campos personalizados', '50', '250'],
  ['Tipos de registro personalizados', '5', '20'],
  ['Formatos de impresión y reportes personalizados', '10 / 10', '30 / 30'],
  ['Flujos de aprobación personalizados activos', '5', '20'],
  ['Notificaciones personalizadas', '10', '50'],
  ['Webhooks activos', '5', '20'],
  ['Créditos de inteligencia artificial al mes', '25', '75'],
  ['Consultas mensuales estimadas', 'Hasta 4.300', 'Hasta 12.900'],
  ['Documentos corporativos / texto', '100 / 5 MB', '500 / 25 MB'],
  ['Archivos del ERP', '5 GB', '25 GB'],
  ['Base de datos', '1 GB', '2 GB'],
  ['Copias de seguridad', 'Diaria · 2 copias', 'Cada 8 h · 6 copias']
]

export const ADDONS = [
  {
    name: 'Usuarios internos', price: '$120.000', unit: 'por cada 5',
    starter: { base: '10', max: '20 usuarios' },
    standard: { base: '30', max: '50 usuarios' }
  },
  {
    name: 'Almacenamiento de archivos', price: '$45.000', unit: 'por cada 5 GB',
    starter: { base: '5 GB', max: '15 GB' },
    standard: { base: '25 GB', max: '40 GB' }
  },
  {
    name: 'Base de datos', price: '$30.000', unit: 'por cada GB',
    starter: { base: '1 GB', max: '2 GB' },
    standard: { base: '2 GB', max: '5 GB' }
  },
  {
    name: 'Documentos para consultas del asistente', price: '$50.000', unit: 'por cada 100 documentos y 5 MB',
    starter: { base: '100 y 5 MB', max: '300 documentos y 15 MB' },
    standard: { base: '500 y 25 MB', max: '800 documentos y 40 MB' }
  }
]

export const QUESTIONS = [
  {
    question: '¿Qué es Datarraya y para quién está pensado?',
    answer: 'Datarraya reúne un ERP completo y un asistente de inteligencia artificial que responde preguntas y orienta a tu equipo en su trabajo diario. Es ideal para distribuidoras, comercios y fábricas que manejan inventario.\n\nNuestro nombre une data y atarraya, inspirado en las tradiciones pesqueras de Colombia para reunir la información que está en distintos lugares y aprovecharla. En el logo, la D evoca la atarraya al abrirse, el pescador representa a quien usa los datos para decidir y los cubos son esos datos, agrupados como un cardumen listo para capturar.'
  },
  {
    question: '¿Cómo empiezo?',
    answer: 'Solicita una demostración y elige el plan que se ajuste a tu operación. Con el primer pago mensual activamos tu plataforma y te acompañamos para que tu equipo empiece a usarla.'
  },
  {
    question: '¿Puedo traer la información que tengo en Excel o en otro sistema?',
    answer: 'Sí. Puedes importar tus datos al ERP, por ejemplo clientes, proveedores y productos. Si prefieres que nos encarguemos, ofrecemos el servicio de migración.'
  },
  {
    question: '¿Tengo que instalar o mantener servidores?',
    answer: 'No. Datarraya funciona en la nube: nosotros nos encargamos del alojamiento, el mantenimiento, las actualizaciones y las copias de seguridad. Tu equipo entra desde el navegador, en computador o celular.'
  },
  {
    question: '¿Cómo se protege mi información?',
    answer: 'Los datos de tu empresa se mantienen separados de los de otros clientes, la conexión es cifrada, hacemos copias de seguridad automáticas y cada persona ve solo lo que sus permisos le permiten.'
  },
  {
    question: '¿Cómo ayuda el asistente a mi equipo?',
    answer: 'Encuentra registros y documentos, explica los procedimientos y enseña a usar el sistema, respetando los permisos de cada persona. Tu equipo mantiene el control de cada operación.'
  },
  {
    question: '¿Qué soporte recibo?',
    answer: 'Soporte técnico remoto en días hábiles, documentación y sesiones de orientación.'
  },
  {
    question: '¿Cómo puedo conocer el producto?',
    answer: 'Solicita una demostración gratuita. Revisamos las necesidades de tu empresa y te mostramos cómo Datarraya puede ayudarte.'
  }
]

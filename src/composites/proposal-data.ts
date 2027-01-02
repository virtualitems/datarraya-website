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

/** Capacity of the fixed plans: label, Starter, Plus and Standard. */
export const CAPACITY_ROWS = [
  ['Usuarios internos', '20', '30', '50'],
  ['Consultas al asistente al mes', 'Hasta 4.854', 'Hasta 7.281', 'Hasta 12.135'],
  ['Conversaciones guardadas', '2.000', '3.000', '5.000'],
  ['Documentos para el asistente', '35 MB', '50 MB', '75 MB'],
  ['Almacenamiento de archivos', '15 GB', '25 GB', '40 GB'],
  ['Base de datos', '6 GB', '9 GB', '15 GB'],
  ['Correos salientes al mes', '20.000', '20.000', '30.000'],
  ['Copias de seguridad', 'Cada 24 h', 'Cada 12 h', 'Cada 8 h']
]

export const DEDICATED_ADDONS = [
  { name: 'Usuarios internos', price: 'Desde $18.000', unit: 'por cada 5', base: '50', max: '200 usuarios' },
  { name: 'Almacenamiento de archivos', price: 'Desde $23.000', unit: 'por cada 10 GB', base: '40 GB', max: '500 GB' },
  { name: 'Base de datos', price: 'Desde $12.000', unit: 'por cada 10 GB', base: '15 GB', max: '100 GB' },
  {
    name: 'Conversaciones guardadas', price: 'Desde $10.000', unit: 'por cada 500',
    base: '5.000', max: '80.000 conversaciones'
  },
  {
    name: 'Documentos para el asistente', price: 'Desde $14.000', unit: 'por cada 25 MB de texto',
    base: '75 MB de texto', max: '250 MB de texto'
  },
  {
    name: 'Créditos de inteligencia artificial', price: '$4.000', unit: 'por cada crédito',
    base: '125 créditos', max: '750 créditos'
  },
  {
    name: 'Correo saliente', price: '$12.000', unit: 'por cada 10.000 correos y 1 GB de adjuntos',
    base: '30.000 correos y 3 GB', max: '200.000 correos y 20 GB'
  },
  {
    name: 'Días de copias de seguridad', price: 'Desde $10.000', unit: 'por cada día',
    base: '2 días', max: '35 días'
  },
  {
    name: 'Frecuencia de copias de seguridad', price: 'Desde $10.000', unit: 'por cada 2 horas menos entre copias',
    base: 'una cada 8 horas', max: 'una cada 2 horas'
  },
  {
    name: 'Réplica de la base de datos en otra zona', price: 'Desde $1.261.000', unit: 'por la réplica',
    base: 'la base en una zona', max: '1 réplica'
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

export const ERP_MODULES = [
  {
    id: 'ventas',
    title: 'Ventas',
    icon: 'cart',
    description: 'Gestiona cotizaciones, pedidos y condiciones comerciales.',
    features: [
      { title: 'Cotizaciones', description: 'Prepara una oferta con precios, condiciones y fechas de entrega.' },
      { title: 'Órdenes de venta', description: 'Confirma pedidos y registra las cantidades y fechas comprometidas.' },
      { title: 'Facturas proforma', description: 'Presenta al cliente un documento preliminar de la operación.' },
      { title: 'Paquetes de productos', description: 'Ofrece varios artículos como un solo producto comercial.' },
      { title: 'Clientes y grupos', description: 'Organiza los datos comerciales y de facturación de tus clientes.' },
      { title: 'Saldos de crédito', description: 'Revisa el saldo y el crédito disponible antes de confirmar pedidos.' },
      { title: 'Precios por cliente', description: 'Consulta los precios de artículos asociados a cada cliente.' },
      { title: 'Condiciones de pago de pedidos', description: 'Revisa los plazos y montos pactados en cada orden de venta.' },
      { title: 'Análisis de ventas', description: 'Explora cotizaciones, pedidos o facturas por período.' },
      { title: 'Ventas por territorio', description: 'Compara el desempeño comercial entre territorios.' }
    ]
  },
  {
    id: 'inventarios',
    title: 'Inventarios',
    icon: 'box',
    description: 'Controla las existencias, los movimientos y la trazabilidad de la mercancía.',
    features: [
      { title: 'Catálogo de artículos', description: 'Define productos, unidades de medida y condiciones de inventario.' },
      { title: 'Variantes de productos', description: 'Consulta versiones de un artículo por talla, color u otros atributos.' },
      { title: 'Bodegas y ubicaciones', description: 'Organiza el inventario en almacenes y grupos de almacenes.' },
      { title: 'Existencias por bodega', description: 'Revisa cantidades y valores de inventario por producto y almacén.' },
      { title: 'Mayor de inventarios', description: 'Sigue los movimientos que cambiaron la cantidad o el valor de un artículo.' },
      { title: 'Entradas, salidas y traslados', description: 'Mueve mercancía entre almacenes y registra recepciones o salidas internas.' },
      { title: 'Reservas de inventario', description: 'Consulta qué mercancía está comprometida para pedidos u operaciones.' },
      { title: 'Solicitudes de materiales', description: 'Pide productos para comprar, trasladar o usar en producción.' },
      { title: 'Disponibilidad proyectada', description: 'Contrasta existencias, reservas y entradas esperadas por artículo.' },
      { title: 'Niveles de reposición', description: 'Consulta recomendaciones de reorden para tus productos.' },
      { title: 'Listas de preparación', description: 'Indica a bodega qué productos recoger para atender un pedido.' },
      { title: 'Listas de empaque', description: 'Identifica los artículos y cantidades que van en cada paquete.' },
      { title: 'Recepciones de compra', description: 'Registra la mercancía que llega y revisa las cantidades pendientes.' },
      { title: 'Notas de entrega', description: 'Registra lo despachado y consulta qué queda por entregar.' },
      { title: 'Envíos', description: 'Consolida los datos del envío y consulta su referencia de seguimiento.' },
      { title: 'Lotes', description: 'Identifica conjuntos de unidades y registra sus fechas de vencimiento.' },
      { title: 'Números de serie', description: 'Sigue el historial de una unidad con su número de serie.' },
      { title: 'Trazabilidad por lote o serie', description: 'Rastrea las entradas y salidas de un lote o una unidad.' },
      { title: 'Conciliación de inventario', description: 'Ajusta las cantidades o valores del sistema con un conteo físico.' },
      { title: 'Costos de adquisición', description: 'Distribuye costos adicionales entre los artículos recibidos.' },
      { title: 'Antigüedad del inventario', description: 'Identifica cuánto tiempo lleva la mercancía en existencias.' },
      { title: 'Capacidad de bodegas', description: 'Consulta el uso de capacidad de los almacenes configurados.' }
    ]
  },
  {
    id: 'compras',
    title: 'Compras',
    icon: 'cart',
    description: 'Compara proveedores y da seguimiento al abastecimiento.',
    features: [
      { title: 'Proveedores', description: 'Organiza los datos y grupos de los proveedores.' },
      { title: 'Solicitudes de cotización', description: 'Solicita precios y condiciones a varios proveedores.' },
      { title: 'Cotizaciones de proveedores', description: 'Registra las ofertas recibidas por artículo y cantidad.' },
      { title: 'Comparación de cotizaciones', description: 'Compara las ofertas registradas antes de comprar.' },
      { title: 'Órdenes de compra', description: 'Confirma cantidades, precios y fechas de recepción con el proveedor.' },
      { title: 'Seguimiento de abastecimiento', description: 'Sigue el avance de las solicitudes, pedidos y recepciones.' },
      { title: 'Compras y recepciones pendientes', description: 'Identifica qué artículos falta pedir o recibir.' },
      { title: 'Evaluación de proveedores', description: 'Compara el desempeño con criterios y períodos de evaluación.' },
      { title: 'Historial de compras por producto', description: 'Consulta precios, cantidades y proveedores de compras anteriores.' },
      { title: 'Análisis de órdenes de compra', description: 'Examina las órdenes y su avance por proveedor o artículo.' }
    ]
  },
  {
    id: 'contabilidad',
    title: 'Contabilidad',
    icon: 'wallet',
    description: 'Consulta lo que debes, lo que te deben y cómo se refleja la operación en las cuentas.',
    features: [
      { title: 'Plan de cuentas', description: 'Estructura las cuentas que usa tu empresa para registrar movimientos.' },
      { title: 'Libro mayor', description: 'Consulta movimientos y saldos por cuenta y período.' },
      { title: 'Asientos contables', description: 'Registra ajustes, traslados y otras operaciones contables.' },
      { title: 'Facturas de venta', description: 'Factura lo vendido y consulta el saldo pendiente del cliente.' },
      { title: 'Facturas de proveedores', description: 'Registra lo facturado por el proveedor y sus condiciones de pago.' },
      { title: 'Cuentas por cobrar', description: 'Identifica facturas vencidas, saldos y antigüedad por cliente.' },
      { title: 'Cuentas por pagar', description: 'Revisa obligaciones y vencimientos con proveedores.' },
      { title: 'Registro de pagos', description: 'Aplica ingresos, egresos y anticipos a los documentos correspondientes.' },
      { title: 'Conciliación de pagos', description: 'Relaciona pagos pendientes de aplicar con sus facturas.' },
      { title: 'Importación de extractos bancarios', description: 'Carga transacciones para revisar y conciliar tus cuentas bancarias.' },
      { title: 'Conciliación bancaria', description: 'Compara movimientos bancarios con los registros contables.' },
      { title: 'Centros de costo', description: 'Separa ingresos y gastos por área de la empresa.' },
      { title: 'Dimensiones contables', description: 'Clasifica operaciones por unidad de negocio u otra dimensión configurada.' },
      { title: 'Presupuestos', description: 'Define montos y compara los gastos con lo previsto.' },
      { title: 'Balance de comprobación', description: 'Comprueba débitos, créditos y saldos de las cuentas.' },
      { title: 'Balance general', description: 'Consulta los activos, pasivos y patrimonio a una fecha.' },
      { title: 'Estado de resultados', description: 'Revisa ingresos, gastos y utilidad por período.' },
      { title: 'Flujo de efectivo', description: 'Analiza las entradas y salidas de efectivo de la empresa.' },
      { title: 'Revaluación cambiaria', description: 'Ajusta saldos de cuentas en moneda extranjera por cambios en la tasa.' },
      { title: 'Cierre contable', description: 'Registra el cierre de las cuentas de resultados al final de un período.' }
    ]
  },
  {
    id: 'manufactura',
    title: 'Manufactura',
    icon: 'factory',
    description: 'Planifica materiales, asigna trabajo y sigue el avance de la producción.',
    features: [
      { title: 'Listas de materiales', description: 'Define qué componentes y cantidades necesita un producto.' },
      { title: 'Listas de materiales multinivel', description: 'Organiza materiales y subensambles de productos con varios niveles.' },
      { title: 'Rutas de fabricación', description: 'Ordena las operaciones que deben seguirse para fabricar un artículo.' },
      { title: 'Estaciones de trabajo', description: 'Configura recursos, horarios y costos de las estaciones.' },
      { title: 'Planes de producción', description: 'Organiza qué fabricar y revisa los materiales necesarios.' },
      { title: 'Planificación de materiales', description: 'Proyecta necesidades de abastecimiento y fabricación.' },
      { title: 'Órdenes de trabajo', description: 'Autoriza la fabricación de una cantidad de producto y asigna operaciones.' },
      { title: 'Tarjetas de trabajo', description: 'Registra quién ejecutó cada operación y cuánto tardó.' },
      { title: 'Consumo de materiales', description: 'Consulta qué componentes se consumieron en una orden.' },
      { title: 'Producto terminado a inventario', description: 'Registra la entrada de las unidades fabricadas.' },
      { title: 'Paradas de producción', description: 'Registra cuándo se detuvo una estación y por qué.' },
      { title: 'Pérdidas de proceso', description: 'Revisa las cantidades perdidas durante la fabricación.' },
      { title: 'Órdenes en proceso', description: 'Identifica qué órdenes siguen abiertas y qué falta por completar.' },
      { title: 'Variaciones de materiales', description: 'Compara el consumo del proceso con lo previsto en la lista.' }
    ]
  },
  {
    id: 'crm',
    title: 'CRM',
    icon: 'users',
    description: 'Organiza contactos, oportunidades y actividades comerciales.',
    features: [
      { title: 'Contactos potenciales', description: 'Registra las personas o empresas que han mostrado interés.' },
      { title: 'Prospectos', description: 'Agrupa contactos alrededor de una misma empresa prospecto.' },
      { title: 'Oportunidades', description: 'Da seguimiento a posibles negocios, montos y etapas de avance.' },
      { title: 'Etapas comerciales', description: 'Define las etapas que usa el equipo para gestionar oportunidades.' },
      { title: 'Citas comerciales', description: 'Agenda reuniones y relaciona la cita con el contacto.' },
      { title: 'Campañas', description: 'Asocia las oportunidades y los contactos a iniciativas comerciales.' },
      { title: 'Campañas de correo', description: 'Configura mensajes programados para contactos de una campaña.' },
      { title: 'Contratos', description: 'Registra acuerdos y su vigencia en los registros comerciales.' },
      { title: 'Análisis del embudo', description: 'Consulta cómo se distribuyen las oportunidades por etapa.' },
      { title: 'Oportunidades perdidas', description: 'Revisa qué negocios se perdieron y los motivos registrados.' },
      { title: 'Tiempo de primera respuesta', description: 'Mide cuánto tarda el equipo en responder a una oportunidad.' }
    ]
  },
  {
    id: 'punto-de-venta',
    title: 'Punto de venta',
    icon: 'wallet',
    description: 'Registra ventas de mostrador, pagos y movimientos de caja.',
    features: [
      { title: 'Venta en mostrador', description: 'Busca productos, registra el pago y emite el comprobante.' },
      { title: 'Apertura de caja', description: 'Registra el monto inicial y el perfil antes de atender ventas.' },
      { title: 'Cierre de caja', description: 'Concilia el total esperado con los importes contados por medio de pago.' },
      { title: 'Perfiles de punto de venta', description: 'Configura usuarios, almacén, precios y métodos de cobro por caja.' },
      { title: 'Medios de pago', description: 'Define formas de cobro para registrarlas en las operaciones.' },
      { title: 'Facturas y devoluciones de caja', description: 'Consulta los comprobantes del punto de venta y registra devoluciones.' },
      { title: 'Registro de ventas de caja', description: 'Revisa los comprobantes emitidos por perfil de punto de venta.' },
      { title: 'Programas de fidelización', description: 'Define cómo se acumulan y usan los puntos por compras.' }
    ]
  },
  {
    id: 'subcontratacion',
    title: 'Subcontratación',
    icon: 'factory',
    description: 'Coordina el trabajo con terceros y sigue los materiales entregados.',
    features: [
      { title: 'Listas de materiales para terceros', description: 'Relaciona el producto terminado con el servicio subcontratado.' },
      { title: 'Órdenes de subcontratación', description: 'Registra el encargo a partir de la orden de compra.' },
      { title: 'Transferencias de materia prima', description: 'Identifica los insumos que todavía debes enviar al proveedor.' },
      { title: 'Recepciones de subcontratación', description: 'Registra los productos recibidos y revisa los insumos consumidos.' },
      { title: 'Devoluciones a subcontratistas', description: 'Registra la devolución de productos de una recepción anterior.' },
      { title: 'Encargos recibidos de clientes', description: 'Organiza el trabajo subcontratado por un cliente desde su orden de venta.' },
      { title: 'Productos pendientes de entregar', description: 'Consulta qué artículos quedan por entregar al cliente.' },
      { title: 'Insumos pendientes de recibir', description: 'Identifica materiales que el cliente debe entregar para el encargo.' }
    ]
  },
  {
    id: 'calidad',
    title: 'Calidad',
    icon: 'checkCircle',
    description: 'Define criterios de calidad, registra hallazgos y sigue las acciones correctivas.',
    features: [
      { title: 'Inspecciones de calidad', description: 'Registra mediciones y decide si un producto cumple los criterios de aceptación.' },
      { title: 'Plantillas de inspección', description: 'Reutiliza los parámetros y rangos que debe revisar el inspector.' },
      { title: 'Procedimientos de calidad', description: 'Documenta los pasos del proceso y quién es responsable.' },
      { title: 'Objetivos de calidad', description: 'Define los indicadores y sus metas.' },
      { title: 'No conformidades', description: 'Documenta las desviaciones y sigue su estado.' },
      { title: 'Acciones correctivas y preventivas', description: 'Registra las acciones frente a hallazgos o revisiones.' },
      { title: 'Revisiones de calidad', description: 'Evalúa los objetivos y deja registradas las observaciones.' },
      { title: 'Retroalimentación', description: 'Recopila comentarios sobre los criterios de calidad evaluados.' },
      { title: 'Reuniones de calidad', description: 'Registra temas, conclusiones y acciones de seguimiento.' }
    ]
  },
  {
    id: 'activos',
    title: 'Activos',
    icon: 'box',
    description: 'Controla la ubicación, el valor y la vida útil de tus activos.',
    features: [
      { title: 'Registro de activos', description: 'Registra los bienes con su fecha, costo y ubicación.' },
      { title: 'Categorías de activos', description: 'Agrupa bienes con reglas contables y de depreciación similares.' },
      { title: 'Capitalización de activos', description: 'Agrupa los artículos y costos que pasan a formar parte de un activo.' },
      { title: 'Calendario de depreciación', description: 'Consulta los importes programados y el valor en libros.' },
      { title: 'Movimientos de activos', description: 'Registra traslados entre ubicaciones y cambios de responsable.' },
      { title: 'Ajustes de valor', description: 'Actualiza el valor registrado del activo y su afectación contable.' },
      { title: 'Planes para activos propios', description: 'Establece tareas periódicas y responsables para mantener equipos.' },
      { title: 'Bitácora de mantenimiento', description: 'Consulta el historial de tareas y las próximas fechas de atención.' },
      { title: 'Reparaciones de activos', description: 'Registra fallas, trabajos realizados y costos de reparación.' },
      { title: 'Historial del activo', description: 'Consulta las operaciones registradas sobre cada activo.' },
      { title: 'Registro de activos fijos', description: 'Consulta el inventario y los valores de tus activos fijos.' },
      { title: 'Ubicaciones de activos', description: 'Identifica dónde se encuentran los bienes y organiza sus ubicaciones.' }
    ]
  },
  {
    id: 'mantenimiento',
    title: 'Mantenimiento',
    icon: 'wrench',
    description: 'Programa el servicio a clientes y documenta las visitas en campo.',
    features: [
      { title: 'Agenda preventiva', description: 'Programa visitas por producto, periodicidad y responsable.' },
      { title: 'Mantenimiento desde un pedido', description: 'Usa los artículos de la venta para preparar el calendario de servicio.' },
      { title: 'Visitas programadas', description: 'Consulta las fechas y responsables de las visitas previstas.' },
      { title: 'Registro de visitas', description: 'Anota los equipos atendidos, el trabajo realizado y su estado.' },
      { title: 'Visitas por garantía', description: 'Relaciona la atención en campo con un reclamo de garantía.' }
    ]
  },
  {
    id: 'proyectos',
    title: 'Proyectos',
    icon: 'clipboard',
    description: 'Organiza entregables, tiempos de trabajo y costos por proyecto.',
    features: [
      { title: 'Seguimiento de proyectos', description: 'Define responsables, plazos y estado de cada proyecto.' },
      { title: 'Plantillas de proyectos', description: 'Reutiliza conjuntos de tareas en proyectos recurrentes.' },
      { title: 'Tareas y dependencias', description: 'Coordina trabajos y define qué debe terminarse antes de continuar.' },
      { title: 'Actualizaciones de avance', description: 'Deja un registro del estado, los pendientes y las observaciones.' },
      { title: 'Registro de tiempos', description: 'Imputa horas de trabajo a actividades, tareas o proyectos.' },
      { title: 'Costos por actividad', description: 'Define tarifas de costo y facturación para el trabajo registrado.' },
      { title: 'Facturación de horas', description: 'Identifica el tiempo registrado que sigue pendiente de facturar.' },
      { title: 'Tareas atrasadas', description: 'Identifica tareas abiertas que superaron la fecha prevista.' },
      { title: 'Inventario por proyecto', description: 'Consulta los movimientos de materiales asociados al proyecto.' },
      { title: 'Resumen de proyectos', description: 'Revisa avances y valores acumulados por proyecto.' }
    ]
  },
  {
    id: 'servicio-al-cliente',
    title: 'Servicio al cliente',
    icon: 'chat',
    description: 'Da seguimiento a las solicitudes, garantías y tiempos de atención.',
    features: [
      { title: 'Incidencias de clientes', description: 'Registra solicitudes y sigue su atención hasta el cierre.' },
      { title: 'Tipos de incidencia', description: 'Clasifica los casos para organizar la atención.' },
      { title: 'Prioridades de atención', description: 'Distingue los casos que requieren atención primero.' },
      { title: 'Acuerdos de servicio', description: 'Configura objetivos de respuesta y resolución por prioridad.' },
      { title: 'Reclamos de garantía', description: 'Registra reclamaciones para un producto y consulta su estado.' },
      { title: 'Resumen de incidencias', description: 'Consulta el volumen de casos y su distribución según los filtros.' },
      { title: 'Análisis de soporte', description: 'Revisa tendencias de incidencias a lo largo del tiempo.' },
      { title: 'Tiempo de primera respuesta', description: 'Mide cuánto tarda el equipo en responder a los casos.' },
      { title: 'Distribución de solicitudes', description: 'Identifica en qué horarios se concentran los casos de soporte.' }
    ]
  },
  {
    id: 'plataforma',
    title: 'Administración de plataforma',
    icon: 'shield',
    description: 'Configura en Frappe las herramientas que comparten los módulos del ERP.',
    features: [
      { title: 'Roles y permisos', description: 'Define qué acciones puede realizar cada rol en los tipos de registro.' },
      { title: 'Permisos por usuario', description: 'Limita el acceso a registros concretos, como una empresa o un cliente.' },
      { title: 'Importación desde hojas de cálculo', description: 'Carga o actualiza registros mediante plantillas de Excel o CSV.' },
      { title: 'Exportación de datos', description: 'Descarga los registros y campos autorizados en Excel o CSV.' },
      { title: 'Campos personalizados', description: 'Añade campos a los formularios para registrar datos de tu operación.' },
      { title: 'Flujos de aprobación', description: 'Configura estados, responsables y reglas para validar documentos.' },
      { title: 'Notificaciones por eventos', description: 'Envía avisos cuando un documento cambia o se acerca una fecha.' },
      { title: 'Espacios de trabajo', description: 'Organiza accesos a registros, reportes y herramientas de un área.' },
      { title: 'Formatos de impresión', description: 'Define cómo se presentan los documentos al imprimirlos o generar un PDF.' },
      { title: 'Historial de cambios', description: 'Consulta quién modificó un registro cuando tiene seguimiento habilitado.' },
      { title: 'Webhooks', description: 'Configura avisos a sistemas externos cuando se producen eventos de documentos.' }
    ]
  }
] as const

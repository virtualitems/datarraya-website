import type { ERP_MODULES } from './erp-modules'

type ModuleId = typeof ERP_MODULES[number]['id']

type ManualStep = string | { path: string; note: string }

interface Manual {
  title: string
  keywords: string
  start: string
  result: string
  steps: readonly ManualStep[]
}

interface ManualGroup {
  id: ModuleId
  manuals: readonly Manual[]
}

/** Steps reference /es/tours/ and may explain how to apply a tour at this stage. */
export const MANUAL_GROUPS: readonly ManualGroup[] = [
  {
    id: 'ventas',
    manuals: [
      {
        title: 'Del cliente potencial al pedido confirmado',
        keywords: 'lead,CRM,prospecto,conversión,embudo,negociación',
        start: 'Un contacto pide precios y cantidades.',
        result: 'El pedido conserva los artículos y las cantidades de la cotización aceptada.',
        steps: [
          'crm/lead/create',
          'crm/opportunity/create_from-lead',
          'selling/customer/create_from-opportunity',
          'selling/quotation/create_from-opportunity',
          'selling/sales-order/create_from-quotation',
          'selling/sales-order-analysis/view'
        ]
      },
      {
        title: 'De la cotización a la factura de un servicio',
        keywords: 'propuesta,presupuesto,prestación,comprobante',
        start: 'Un cliente pide una oferta de servicios y acepta facturación directa.',
        result: 'Factura las cotizaciones autorizadas y comprueba los documentos generados. Usa esta vía cuando el acuerdo permite facturar sin pedido intermedio.',
        steps: [
          'selling/quotation/create_from-customer',
          'selling/quotation/create-sales-invoice'
        ]
      },
      {
        title: 'Registrar un anticipo parcial de un cliente',
        keywords: 'abono,cuota,inicial,adelanto,depósito,cobro',
        start: 'El cliente pagó una parte del pedido por adelantado. Ten a mano el importe recibido, la fecha y la referencia del pago.',
        result: 'La entrada de pago validada registra el importe recibido como anticipo de la orden de venta.',
        steps: [
          {
            path: 'selling/customer/update_accounts',
            note: 'Si el cliente usa cuentas propias, comprueba la cuenta de anticipos de la compañía. Si usa las cuentas predeterminadas, continúa con el pedido.'
          },
          {
            path: 'selling/sales-order/create_from-customer',
            note: 'Usa la orden existente o créala si aún falta. Revisa el total, las condiciones de pago y el número de la orden validada.'
          },
          {
            path: 'selling/sales-order/create-advance-payment',
            note: 'Selecciona la orden del cliente y elige «Pago adelantado». En el borrador, registra solo el importe recibido. Comprueba la cuenta y la referencia antes de validar.'
          },
          {
            path: 'selling/payment-terms-status-for-sales-order/view',
            note: 'Cuando el anticipo se haya aplicado a la factura, consulta cuánto se pagó por cada plazo y cuál sigue pendiente. Este informe muestra los pagos asociados a las facturas de la orden.'
          }
        ]
      },
      {
        title: 'Pedido con anticipo y entregas programadas',
        keywords: 'cuotas,cronograma,despacho,fraccionar,abono',
        start: 'El cliente acordó pagar un anticipo y recibir el producto en varias fechas.',
        result: 'Revisa las fechas y el estado de las condiciones de pago. Registra solo el anticipo pactado.',
        steps: [
          'selling/sales-order/create_from-customer',
          'selling/sales-order/add-schedule',
          'selling/delivery-schedule-item/view',
          'selling/sales-order/create-advance-payment',
          'selling/payment-terms-status-for-sales-order/view'
        ]
      },
      {
        title: 'Reservar y liberar mercancía de un pedido',
        keywords: 'apartar,desbloquear,pausa,retener,comprometido',
        start: 'El pedido está confirmado. Después de reservar las unidades, el cliente pide aplazar la compra.',
        result: 'Verifica la reserva, pon el pedido en espera y libera las unidades cuando corresponda. Comprueba su disponibilidad.',
        steps: [
          'selling/sales-order/reserve',
          'stock/reserved-stock/view',
          'selling/sales-order/hold',
          'selling/sales-order/unreserve',
          'stock/stock-reservation-entry/view'
        ]
      },
      {
        title: 'Reanudar un pedido que cambió de cantidad',
        keywords: 'reactivar,modificar,OV,ajustar,desbloquear,continuar',
        start: 'Un pedido en espera vuelve a estar autorizado y se acordó una nueva cantidad.',
        result: 'Reanuda el pedido, ajusta las cantidades permitidas y comprueba lo que queda por entregar.',
        steps: [
          'selling/sales-order/resume',
          'selling/sales-order/update_items',
          'selling/sales-order-analysis/view'
        ]
      },
      {
        title: 'Cotizar un producto que se comprará a un proveedor',
        keywords: 'presupuesto,intermediario,comercial,terceros',
        start: 'Existe una oportunidad y el proveedor envió su oferta.',
        result: 'Pasa los productos de la oferta a la cotización del cliente y genera el pedido tras la aceptación.',
        steps: [
          'buying/supplier-quotation/create_from-opportunity',
          'selling/quotation/create_from-supplier-quotation',
          'selling/sales-order/create_from-quotation'
        ]
      },
      {
        title: 'Vender un conjunto de productos',
        keywords: 'kit,combo,agrupación,disponibilidad,referencias',
        start: 'Los componentes ya existen y se venden juntos a un precio único.',
        result: 'Comprueba cuántos conjuntos se pueden preparar antes de aceptar el pedido. Verifica el saldo tras la entrega.',
        steps: [
          'selling/product-bundle/create',
          'stock/item-price/create',
          'selling/available-stock-for-packing-items/view',
          'selling/sales-order/create',
          'stock/delivery-note/create_from-sales-order',
          'stock/product-bundle-balance/view'
        ]
      },
      {
        title: 'Revisar ventas y comisiones por vendedor',
        keywords: 'incentivos,liquidación,desempeño,comercial',
        start: 'El período terminó y se asignaron metas a los vendedores.',
        result: 'Contrasta ventas, cumplimiento y comisiones del mismo período. Descarga el informe para revisión.',
        steps: [
          'selling/sales-person-wise-transaction-summary/view',
          'selling/sales-person-target-variance-based-on-item-group/view',
          'selling/sales-person-commission-summary/view',
          'desk/report-view/export'
        ]
      },
      {
        title: 'Retomar la venta con un cliente inactivo',
        keywords: 'reactivar,fidelización,abandono,seguimiento,CRM',
        start: 'Se quiere recuperar clientes que dejaron de comprar.',
        result: 'Identifica clientes inactivos, revisa sus compras previas y prepara una cotización para quien confirme interés.',
        steps: [
          'selling/inactive-customers/view',
          'selling/item-wise-sales-history/view',
          'selling/address-and-contacts/view',
          'selling/quotation/create_from-customer'
        ]
      },
      {
        title: 'Del pedido al despacho y la factura',
        keywords: 'alistamiento,picking,remisión,envío,distribución,despachos',
        start: 'El cliente confirmó el pedido y hay mercancía disponible.',
        result: 'Alista el pedido, registra la entrega y factura las notas entregadas. Comprueba el saldo pendiente de cada pedido.',
        steps: [
          'selling/sales-order/create',
          'stock/pick-list/create_from-sales-order',
          'stock/delivery-note/create_from-pick-list',
          'stock/delivery-note/create-sales-invoice',
          'selling/sales-order-analysis/view'
        ]
      },
      {
        title: 'Entrega parcial y control del saldo',
        keywords: 'fraccionar,despacho,remisión,pendientes,OV,faltantes',
        start: 'El pedido supera la cantidad disponible o el cliente acepta entregas parciales.',
        result: 'Entrega solo lo disponible. Identifica el saldo y repite la entrega para el resto cuando haya existencias.',
        steps: [
          'selling/sales-order/create',
          'stock/delivery-note/create_from-sales-order',
          'selling/sales-order-analysis/view'
        ]
      },
      {
        title: 'Facturación anticipada y entrega posterior',
        keywords: 'cobro previo,remisión,envío,prepago,OV',
        start: 'Un pedido se factura antes del despacho y la factura permite generar la entrega.',
        result: 'Verifica que la entrega corresponde a la factura y revisa el saldo del pedido.',
        steps: [
          'selling/sales-order/create_from-customer',
          'selling/sales-order/create-sales-invoice',
          'stock/delivery-note/create_from-sales-invoice',
          'selling/sales-order-analysis/view'
        ]
      },
      {
        title: 'Despacho y facturación por lotes de pedidos',
        keywords: 'masivo,remisiones,despachos,consolidar,comprobantes,OV',
        start: 'Hay varios pedidos confirmados listos para despacho.',
        result: 'Selecciona los pedidos del mismo ciclo, genera las entregas y factura las notas correspondientes. Revisa los pendientes.',
        steps: [
          'selling/sales-order/create-delivery-note',
          'stock/delivery-note/create-sales-invoice',
          'selling/sales-order-analysis/view'
        ]
      },
      {
        title: 'Pedido con entrega directa del proveedor',
        keywords: 'dropshipping,triangulación,terceros,despacho,envío,intermediario',
        start: 'El cliente compra un artículo que el proveedor enviará directamente a su destino.',
        result: 'Registra la entrega del proveedor y comprueba el estado del pedido. El producto viaja directamente al cliente.',
        steps: [
          'selling/sales-order/create',
          'buying/purchase-order/create_from-sales-order',
          'buying/purchase-order/deliver-dropship',
          'selling/sales-order-analysis/view'
        ]
      }
    ]
  },
  {
    id: 'inventarios',
    manuals: [
      {
        title: 'Abrir una bodega con inventario inicial',
        keywords: 'alta,depósito,saldos iniciales,habilitar,primer stock,arranque',
        start: 'La empresa tiene un conteo físico valorizado y una cuenta de inventario.',
        result: 'Crea la bodega, asigna la cuenta y carga el saldo inicial una sola vez. Contrasta cantidades y valor con el conteo.',
        steps: [
          'stock/warehouse/create',
          'stock/warehouse/update_account',
          'stock/stock-reconciliation/create_opening-stock',
          'stock/stock-balance/view'
        ]
      },
      {
        title: 'Crear un artículo y dejarlo listo para vender',
        keywords: 'alta,SKU,tarifa,código de barras',
        start: 'Hay una referencia nueva y se conocen su unidad, código y precio.',
        result: 'Verifica el precio en la lista elegida. Agrega unidades alternas y códigos de barras cuando se usen.',
        steps: [
          'stock/item/create',
          'stock/item/update_uoms',
          'stock/item/update_barcodes',
          'stock/price-list/create',
          'stock/item-price/create',
          'stock/item-wise-price-list-rate/view'
        ]
      },
      {
        title: 'Crear referencias por talla, medida o presentación',
        keywords: 'modelo,SKU,configuración,opciones',
        start: 'Un producto se comercializa en varias combinaciones de atributos.',
        result: 'Configura la plantilla y genera las combinaciones válidas. Revisa que cada variante sea única.',
        steps: [
          'stock/item-attribute/create',
          'stock/item/create_has-variants',
          'stock/item/create_multiple-variants',
          'stock/item-variant-details/view'
        ]
      },
      {
        title: 'Identificar repuestos por fabricante y proveedor',
        keywords: 'equivalencias,referencia,parte,SKU',
        start: 'Hay un repuesto con códigos distintos en cada catálogo.',
        result: 'Relaciona los números del fabricante y del proveedor con la misma referencia interna. Comprueba dónde se utiliza.',
        steps: [
          'stock/item/create',
          'stock/manufacturer/create',
          'stock/item-manufacturer/create',
          'stock/item/update_supplier-items',
          'stock/item-where-used/view'
        ]
      },
      {
        title: 'Trasladar mercancía entre bodegas por solicitud',
        keywords: 'transferencia,almacenes,alistamiento,picking,requisición,stock',
        start: 'La bodega de destino necesita unidades de otra bodega.',
        result: 'Solicita una transferencia interna, alista las unidades y registra el traslado. Comprueba origen y destino.',
        steps: [
          'stock/material-request/create',
          'stock/pick-list/create_from-material-request',
          'stock/stock-entry/create_from-pick-list',
          'stock/warehouse-wise-stock-balance/view'
        ]
      },
      {
        title: 'Surtir una solicitud de traslado en varias entregas',
        keywords: 'transferencia,parcial,abastecer,stock,almacenes',
        start: 'La bodega de destino solicitó más unidades de las que puedes enviar hoy. Usa la misma solicitud para cada traslado.',
        result: 'Comprueba que la solicitud ya no tenga cantidades pendientes y que ambas bodegas reflejen los movimientos.',
        steps: [
          {
            path: 'stock/requested-items-to-be-transferred/view',
            note: 'Ubica la solicitud y revisa cuánto falta por transferir de cada artículo.'
          },
          {
            path: 'stock/stock-entry/create_from-material-request',
            note: 'En el primer traslado reduce las cantidades a lo disponible y valida la entrada.'
          },
          {
            path: 'stock/requested-items-to-be-transferred/view',
            note: 'Comprueba cuánto enviaste y qué saldo queda pendiente.'
          },
          {
            path: 'stock/stock-entry/create_from-material-request',
            note: 'Cuando haya existencias, abre la misma solicitud y transfiere el saldo disponible.'
          },
          {
            path: 'stock/requested-items-to-be-transferred/view',
            note: 'Si completaste el traslado, la solicitud deja de aparecer entre los pendientes.'
          },
          'stock/warehouse-wise-stock-balance/view'
        ]
      },
      {
        title: 'Trasladar mercancía con tránsito entre sedes',
        keywords: 'transferencia,despacho,recepción,almacenes,envío,stock',
        start: 'El transporte tarda y la empresa necesita distinguir lo despachado de lo recibido.',
        result: 'Registra la salida y la recepción en destino. Comprueba que el saldo del traslado salió de tránsito.',
        steps: [
          'stock/stock-balance-page/view',
          'stock/stock-entry/create_material-transfer_add-to-transit',
          'stock/stock-ledger/view',
          'stock/warehouse-wise-stock-balance/view'
        ]
      },
      {
        title: 'Registrar entradas y salidas internas',
        keywords: 'consumo,egreso,bodega,ajuste',
        start: 'Hay un ingreso ajeno a compras y una salida posterior para uso interno.',
        result: 'Identifica los dos movimientos y verifica el saldo. Registra cada uno solo cuando ocurra.',
        steps: [
          'stock/stock-entry/create_material-receipt',
          'stock/stock-entry/create_material-issue',
          'stock/stock-ledger-entry/view',
          'stock/quick-stock-balance/view'
        ]
      },
      {
        title: 'Cuadrar el inventario con un conteo físico',
        keywords: 'ajuste,auditoría,diferencias,conciliación,stock,existencias',
        start: 'Se hizo un conteo por artículo y bodega con una hora de corte.',
        result: 'Compara el saldo, registra las diferencias comprobadas y vuelve a consultar la misma bodega.',
        steps: [
          'stock/stock-balance/view',
          'stock/stock-reconciliation/create',
          'stock/stock-ledger/view',
          'stock/stock-balance/view'
        ]
      },
      {
        title: 'Separar y mover una parte de un lote',
        keywords: 'fraccionar,partida,traslado,transferencia,stock',
        start: 'Un lote disponible debe dividirse para enviar una parte a otra bodega.',
        result: 'Identifica el lote hijo y trasládalo. Comprueba que la suma de los saldos conserva la cantidad original.',
        steps: [
          'stock/available-batch-report/view',
          'stock/batch/split',
          'stock/batch/move',
          'stock/batch-wise-balance-history/view'
        ]
      },
      {
        title: 'Retirar lotes vencidos',
        keywords: 'baja,expiración,caducidad,descarte,stock,merma',
        start: 'El responsable confirmó qué lotes vencieron y autorizó su retiro.',
        result: 'Distingue los próximos a vencer de los vencidos. Retira los autorizados y comprueba el saldo de cada lote.',
        steps: [
          'stock/batch-item-expiry-status/view',
          'stock/stock-entry/create_expired-batches',
          'stock/batch-wise-balance-history/view'
        ]
      },
      {
        title: 'Rastrear el origen de un lote vendido',
        keywords: 'trazabilidad,partida,procedencia,seguimiento,despachos',
        start: 'Un cliente informa un problema con un lote identificado.',
        result: 'Ubica el lote de la salida, rastrea su origen y revisa dónde quedan unidades del mismo lote.',
        steps: [
          'stock/serial-and-batch-summary/view',
          'stock/serial-no-and-batch-traceability/view',
          'stock/batch-wise-balance-history/view',
          'stock/available-batch-report/view'
        ]
      },
      {
        title: 'Controlar equipos por número de serie',
        keywords: 'seriales,trazabilidad,unidades,seguimiento,stock',
        start: 'Un equipo identificable ingresa a inventario con su número de serie.',
        result: 'Registra la serie al dar de alta el equipo. Comprueba su ubicación y sigue sus movimientos por el mismo número.',
        steps: [
          'stock/serial-no/create',
          'stock/serial-no-status/view',
          'stock/serial-no-ledger/view'
        ]
      },
      {
        title: 'Reempacar un producto a granel',
        keywords: 'embalaje,agrupar,paquetes,conversión,empaque,valoración',
        start: 'Hay existencias a granel y referencias creadas para las presentaciones de salida.',
        result: 'Registra el consumo y las unidades empacadas. Contrasta el saldo de entrada y salida según la equivalencia.',
        steps: [
          'stock/item-balance-simple/view',
          'stock/stock-entry/create_repack',
          'stock/stock-ledger/view',
          'stock/item-balance-simple/view'
        ]
      },
      {
        title: 'Desempacar mercancía para manejarla por unidad',
        keywords: 'fraccionar,abrir cajas,conversión,reempaque,desembalar',
        start: 'El inventario está registrado por empaque y necesitas controlar las piezas sueltas. Ten a mano las referencias del empaque y de la unidad, y cuántas piezas trae cada uno.',
        result: 'El inventario refleja la salida de los empaques abiertos y la entrada de sus unidades, con el mismo valor total.',
        steps: [
          {
            path: 'stock/stock-balance/view',
            note: 'Revisa la cantidad y el valor de los empaques en la bodega. Calcula cuántas unidades obtendrás de los que vas a abrir.'
          },
          {
            path: 'stock/stock-entry/create_repack',
            note: 'El ejemplo agrupa unidades. Para desempacar, registra los empaques abiertos como consumo y las piezas sueltas como artículo acabado en la misma bodega. Compara los valores antes de validar.'
          },
          {
            path: 'stock/stock-ledger/view',
            note: 'Busca el comprobante y verifica la salida de los empaques y la entrada de las unidades.'
          },
          {
            path: 'stock/stock-balance/view',
            note: 'Comprueba el saldo de ambas referencias. Los empaques que quedaron cerrados conservan su presentación y el valor total se mantiene.'
          }
        ]
      },
      {
        title: 'Cerrar el inventario del período',
        keywords: 'corte,conciliación,contabilidad,valoración',
        start: 'Los movimientos del período están registrados y se verificaron los saldos.',
        result: 'Compara el valor del inventario con el contable. Si concilian, genera el cierre y revisa los saldos guardados.',
        steps: [
          'stock/stock-balance/view',
          'stock/stock-and-account-value-comparison/view',
          'stock/stock-closing-entry/create',
          'stock/stock-closing-balance/view'
        ]
      },
      {
        title: 'Corregir un saldo de lote inconsistente',
        keywords: 'descuadre,ajuste,partida,stock,registro,existencias',
        start: 'El saldo de un lote difiere de sus movimientos confirmados.',
        result: 'Contrasta los movimientos antes de corregir y repite la comparación para el mismo lote.',
        steps: [
          'stock/stock-qty-vs-batch-qty/view',
          'stock/stock-qty-vs-batch-qty/update-batch-qty',
          'stock/stock-qty-vs-batch-qty/view'
        ]
      },
      {
        title: 'Corregir la disponibilidad de equipos por serie',
        keywords: 'seriales,descuadre,ajuste,existencias',
        start: 'El conteo de series disponibles difiere del saldo de una bodega.',
        result: 'Verifica los movimientos y sincroniza el estado de las series. Repite el control en la misma bodega.',
        steps: [
          'stock/stock-qty-vs-serial-no-count/view',
          'stock/serial-no-ledger/view',
          'stock/stock-qty-vs-serial-no-count/sync-serial-no-status',
          'stock/stock-qty-vs-serial-no-count/view'
        ]
      },
      {
        title: 'Actualizar precios desde una hoja de cálculo',
        keywords: 'masivo,Excel,CSV,importación,tarifas,catálogo',
        start: 'Hay precios nuevos aprobados y se conocen los identificadores de los registros.',
        result: 'Exporta los precios, ajusta la hoja, importa los cambios y comprueba las tarifas de la lista elegida.',
        steps: [
          'core/data-export/export',
          'core/data-import/import',
          'stock/item-prices/view'
        ]
      },
      {
        title: 'Preparar paquetes y registrar el envío',
        keywords: 'remisión,guía,despacho,bultos',
        start: 'Existe una nota de entrega y el transportador necesita identificar los paquetes.',
        result: 'Guarda las medidas del paquete, detalla el contenido y vincula el envío a la entrega.',
        steps: [
          'stock/shipment-parcel-template/create',
          'stock/packing-slip/create',
          'stock/shipment/create_from-delivery-note'
        ]
      },
      {
        title: 'Programar un viaje de reparto y revisar retrasos',
        keywords: 'ruta,vehículo,conductor,demoras,despacho,logística',
        start: 'Hay notas de entrega con destinos y fechas comprometidas.',
        result: 'Crea el viaje con las entregas previstas. Después del reparto, identifica los pedidos y artículos que llegaron tarde.',
        steps: [
          'selling/delivery-schedule-item/view',
          'stock/delivery-trip/create_from-delivery-note',
          'stock/delayed-order-report/view',
          'stock/delayed-item-report/view'
        ]
      },
      {
        title: 'Recibir una devolución del cliente',
        keywords: 'retorno,reintegro,entrada,remisión',
        start: 'Existe una entrega original y el cliente devuelve parte o toda la mercancía.',
        result: 'Registra la devolución contra la entrega y comprueba la entrada en la bodega de devolución.',
        steps: [
          'stock/delivery-note/create_sales-return',
          'stock/stock-ledger/view',
          'stock/item-balance-simple/view'
        ]
      },
      {
        title: 'Distribuir productos con vencimiento',
        keywords: 'caducidad,expiración,FEFO,rotación,despacho,vida útil',
        start: 'El mayorista tiene un pedido y varios lotes de la misma referencia.',
        result: 'Descarta los lotes vencidos y selecciona los más próximos a vencer que cumplan la vida útil exigida por el cliente. Comprueba lo despachado y el saldo.',
        steps: [
          'stock/batch-item-expiry-status/view',
          'stock/available-batch-report/view',
          'stock/pick-list/create_from-sales-order',
          'stock/delivery-note/create_from-pick-list',
          'stock/serial-and-batch-summary/view',
          'stock/batch-wise-balance-history/view'
        ]
      },
      {
        title: 'Recibir y despachar una cosecha por lote',
        keywords: 'agroindustria,trazabilidad,acopio,producción agrícola',
        start: 'Una finca entrega una partida identificada a una comercializadora. Se conoce el origen y existe una orden de compra.',
        result: 'Crea el lote, inspecciona la partida, registra la recepción y despacha las unidades pedidas. Verifica desde la salida qué lote ingresó y qué saldo queda.',
        steps: [
          'stock/batch/create',
          'stock/quality-inspection/create',
          'stock/purchase-receipt/create_from-purchase-order',
          'stock/available-batch-report/view',
          'selling/sales-order/create',
          'stock/delivery-note/create_from-sales-order',
          'stock/serial-no-and-batch-traceability/view',
          'stock/batch-wise-balance-history/view'
        ]
      }
    ]
  },
  {
    id: 'compras',
    manuals: [
      {
        title: 'Comprar desde una solicitud de materiales',
        keywords: 'requisición,abastecimiento,insumos,recepción',
        start: 'La bodega solicita un artículo a un proveedor conocido.',
        result: 'Sigue la solicitud hasta el recibo y la factura. Compara lo solicitado con lo recibido y lo facturado.',
        steps: [
          'stock/material-request/create',
          'buying/purchase-order/create_from-material-request',
          'stock/purchase-receipt/create_from-purchase-order',
          'stock/purchase-receipt/create-purchase-invoice',
          'buying/procurement-tracker/view',
          'buying/purchase-order-analysis/view'
        ]
      },
      {
        title: 'Recibir mercancía sin una orden de compra previa',
        keywords: 'sin OC,ingreso,entrada directa,recepción',
        start: 'La mercancía llegó con la remisión del proveedor. Ten a mano las cantidades, los precios y la bodega de destino.',
        result: 'El recibo validado registra la entrada y queda pendiente de facturación.',
        steps: [
          {
            path: 'stock/item/update_uoms',
            note: 'Si compras en una unidad distinta de la que almacenas, revisa la equivalencia antes de recibir.'
          },
          {
            path: 'stock/purchase-receipt/create',
            note: 'Crea el recibo directamente. Registra la remisión y valida solo la cantidad que llegó.'
          },
          'stock/stock-ledger/view',
          'stock/stock-balance/view'
        ]
      },
      {
        title: 'Recibir y facturar una orden de compra por entregas',
        keywords: 'parcial,OC,remisiones,recepción',
        start: 'El proveedor entrega una orden en varias fechas y factura cada entrega por separado. Conserva la orden original para registrar los faltantes.',
        result: 'Comprueba por separado las cantidades que faltan por recibir y los importes que faltan por facturar.',
        steps: [
          {
            path: 'stock/purchase-receipt/create_from-purchase-order',
            note: 'En el primer recibo ajusta las cantidades a lo que llegó y retira las líneas pendientes. Registra la remisión de esta entrega.'
          },
          {
            path: 'buying/purchase-order-analysis/view',
            note: 'Identifica lo recibido y lo que el proveedor aún debe entregar.'
          },
          {
            path: 'stock/purchase-receipt/create-purchase-invoice',
            note: 'Selecciona el recibo de la primera entrega y contrasta el borrador con la factura del proveedor antes de validarla.'
          },
          {
            path: 'buying/purchase-order-analysis/view',
            note: 'Comprueba qué importe se facturó y cuánto queda pendiente.'
          },
          {
            path: 'stock/purchase-receipt/create_from-purchase-order',
            note: 'Cuando llegue otra entrega, crea un recibo desde la misma orden por las cantidades que acabas de recibir.'
          },
          {
            path: 'stock/purchase-receipt/create-purchase-invoice',
            note: 'Factura el nuevo recibo cuando tengas la factura correspondiente.'
          },
          {
            path: 'buying/purchase-order-analysis/view',
            note: 'Revisa ambos saldos. Si quedan unidades pendientes, repite el ciclo con la próxima entrega.'
          }
        ]
      },
      {
        title: 'Comparar ofertas y elegir proveedor',
        keywords: 'cotizaciones,comparativo,adjudicar,tarifas,abastecimiento',
        start: 'Hay una solicitud de materiales y varias ofertas para las mismas cantidades.',
        result: 'Registra una oferta por proveedor, compara condiciones y genera el pedido desde la elegida.',
        steps: [
          'stock/material-request/create',
          'buying/supplier-quotation/create_from-material-request',
          'buying/supplier-quotation-comparison/view',
          'buying/purchase-order/create_from-supplier-quotation'
        ]
      },
      {
        title: 'Reponer inventario por nivel mínimo',
        keywords: 'stock,automático,existencias,requisición',
        start: 'Hay historial de consumo y un plazo de abastecimiento conocido.',
        result: 'Configura el nivel por bodega, revisa la solicitud automática y controla el recibo del pedido generado.',
        steps: [
          'stock/item-lead-time/create',
          'stock/itemwise-recommended-reorder-level/view',
          'stock/item/update_reorder-levels',
          'stock/material-request/create_from-reorder-levels',
          'buying/purchase-order/create_from-material-request',
          'stock/purchase-receipt/create_from-purchase-order',
          'stock/stock-projected-qty/view'
        ]
      },
      {
        title: 'Comprar faltantes para un pedido de cliente',
        keywords: 'abastecimiento,requisición,despacho,insumos,stock',
        start: 'Hay un pedido confirmado y falta mercancía para despacharlo.',
        result: 'Compra el faltante para la bodega, recibe el artículo y completa la entrega del pedido original.',
        steps: [
          'selling/pending-so-items-for-purchase-request/view',
          'stock/material-request/create_from-sales-order',
          'buying/purchase-order/create_from-material-request',
          'stock/purchase-receipt/create_from-purchase-order',
          'stock/delivery-note/create_from-sales-order',
          'selling/sales-order-analysis/view'
        ]
      },
      {
        title: 'Pagar un anticipo parcial a un proveedor',
        keywords: 'abono,adelanto,desembolso,OC,cuota,prepago',
        start: 'Acordaste adelantar una parte del valor de la compra. Confirma el importe pactado y la cuenta desde la que harás el pago.',
        result: 'La entrada de pago validada registra el anticipo por el importe acordado para la orden de compra.',
        steps: [
          {
            path: 'buying/supplier/update_accounts',
            note: 'Si el proveedor usa cuentas propias, comprueba su cuenta de anticipos. Si usa las cuentas predeterminadas de la compañía, continúa con la orden.'
          },
          {
            path: 'buying/purchase-order/create_from-supplier',
            note: 'Usa la orden existente o créala si aún falta. Revisa el total de la orden validada y calcula el anticipo según lo pactado.'
          },
          {
            path: 'buying/purchase-order/create-advance-payment',
            note: 'Selecciona la orden y elige «Pago adelantado». En el borrador, sustituye el total de la orden en «Cantidad Pagada» por el valor del anticipo. Revisa las cuentas y valida el pago.'
          }
        ]
      },
      {
        title: 'Comprar con anticipo y factura antes del recibo',
        keywords: 'adelanto,prepago,entrada,abono',
        start: 'El proveedor exige anticipo y factura antes de enviar.',
        result: 'Registra el anticipo acordado, factura la orden y recibe la mercancía desde la factura. Revisa pendientes.',
        steps: [
          'buying/purchase-order/create_from-supplier',
          'buying/purchase-order/create-advance-payment',
          'buying/purchase-order/create-purchase-invoice',
          'stock/purchase-receipt/create_from-purchase-invoice',
          'buying/purchase-order-analysis/view'
        ]
      },
      {
        title: 'Recibir y facturar varias compras juntas',
        keywords: 'masivo,recepciones,comprobantes,remisiones',
        start: 'Hay varias órdenes listas para recepción y documentos del proveedor.',
        result: 'Genera los recibos y factura los correspondientes. Contrasta los saldos de cada orden.',
        steps: [
          'buying/purchase-order-analysis/view',
          'buying/purchase-order/create-purchase-receipt',
          'stock/purchase-receipt/create-purchase-invoice',
          'buying/purchase-order-analysis/view'
        ]
      },
      {
        title: 'Incluir flete en el costo de la mercancía',
        keywords: 'importación,gastos,valoración,distribución,aduana',
        start: 'Hay una orden de compra y un gasto de transporte atribuible a los artículos.',
        result: 'Recibe la mercancía, distribuye el flete y revisa el costo resultante por artículo.',
        steps: [
          'stock/purchase-receipt/create_from-purchase-order',
          'stock/landed-cost-voucher/create_from-purchase-receipt',
          'stock/landed-cost-report/view'
        ]
      },
      {
        title: 'Devolver mercancía al proveedor',
        keywords: 'retorno,devolución,defectos,nota de crédito',
        start: 'La empresa ya recibió los artículos y acordó devolverlos.',
        result: 'Registra la devolución contra el recibo original y verifica la salida de la bodega correspondiente.',
        steps: [
          'stock/purchase-receipt/create_purchase-return',
          'stock/stock-ledger/view',
          'buying/purchase-order-analysis/view'
        ]
      },
      {
        title: 'Evaluar proveedores por período',
        keywords: 'desempeño,ranking,indicadores,scorecard',
        start: 'Hay compras registradas y criterios de evaluación acordados.',
        result: 'Define variables, criterios y rangos. Revisa la puntuación del proveedor y el detalle del período.',
        steps: [
          'buying/supplier-scorecard-variable/create',
          'buying/supplier-scorecard-criteria/create',
          'buying/supplier-scorecard-standing/create',
          'buying/supplier-scorecard/create',
          'buying/supplier-scorecard-period/view',
          'buying/supplier-scorecard/view'
        ]
      },
      {
        title: 'Dar de alta un proveedor y emitir el primer pedido',
        keywords: 'registro,acreedor,OC,abastecimiento,terceros',
        start: 'Se validaron los datos del proveedor y las cuentas que se usarán.',
        result: 'Registra la ficha y las cuentas, genera el pedido y guarda la orden para enviarla al proveedor.',
        steps: [
          'buying/supplier/create',
          'buying/supplier/update_accounts',
          'buying/purchase-order/create_from-supplier',
          'printing/print/print'
        ]
      },
      {
        title: 'Revisar pedidos de compra atrasados',
        keywords: 'pendientes,OC,demoras,recepción,abastecimiento,seguimiento',
        start: 'Hay solicitudes y órdenes abiertas al corte.',
        result: 'Identifica qué artículos siguen sin ordenar, cuáles están pendientes de recibir y a qué proveedor corresponde cada pedido.',
        steps: [
          'buying/requested-items-to-order-and-receive/view',
          'buying/procurement-tracker/view',
          'buying/purchase-order-analysis/view',
          'buying/item-wise-purchase-history/view',
          'desk/report-view/export'
        ]
      }
    ]
  },
  {
    id: 'manufactura',
    manuals: [
      {
        title: 'Preparar la planta para fabricar un producto',
        keywords: 'estaciones,ensamble,línea,producción,maquinaria,centro de trabajo',
        start: 'Se conocen las máquinas, operaciones y tiempos de fabricación.',
        result: 'Configura los puestos, define la secuencia y revisa los tiempos de las operaciones en la lista de materiales del producto.',
        steps: [
          'manufacturing/plant-floor/create',
          'manufacturing/workstation-type/create',
          'manufacturing/workstation/create',
          'manufacturing/operation/create',
          'manufacturing/routing/create',
          'manufacturing/bom/create',
          'manufacturing/bom-operations-time/view'
        ]
      },
      {
        title: 'Diseñar un producto con subconjuntos',
        keywords: 'BOM,LdM,receta,despiece,subensambles',
        start: 'Se conocen los componentes y las cantidades por nivel.',
        result: 'Valida el diseño, genera las listas de materiales y comprueba la estructura y disponibilidad de los componentes.',
        steps: [
          'manufacturing/bom-creator/create',
          'manufacturing/bom-creator/create-boms',
          'manufacturing/bom-explorer/view',
          'manufacturing/bom-stock-analysis/view'
        ]
      },
      {
        title: 'Actualizar la receta de un producto',
        keywords: 'BOM,LdM,composición,costos',
        start: 'Una lista de materiales vigente requiere cambiar insumos o cantidades.',
        result: 'Compara la versión nueva con la anterior, actualiza el costo y asigna la nueva versión predeterminada tras la aprobación.',
        steps: [
          'manufacturing/bom/create_new-version',
          'manufacturing/bom-comparison-tool/view',
          'manufacturing/bom/update-cost',
          'manufacturing/bom/update_is-default',
          'manufacturing/bom/view'
        ]
      },
      {
        title: 'Sustituir un subconjunto en varias listas de materiales',
        keywords: 'BOM,LdM,receta,despiece,insumos',
        start: 'Se aprobó un reemplazo y se conocen las listas de materiales anterior y nueva.',
        result: 'Identifica las listas afectadas, aplica el reemplazo autorizado y verifica el registro de cambios.',
        steps: [
          'stock/bom-search/view',
          'manufacturing/bom-update-tool/replace',
          'manufacturing/bom-update-log/view',
          'manufacturing/bom-explorer/view'
        ]
      },
      {
        title: 'Planificar compras y fabricación desde la demanda',
        keywords: 'MRP,MPS,pronóstico,insumos,abastecimiento,programación',
        start: 'Hay una previsión comercial y listas de materiales vigentes.',
        result: 'Crea el programa maestro y convierte las necesidades calculadas en pedidos de compra y órdenes de trabajo. Revisa los pendientes.',
        steps: [
          'manufacturing/sales-forecast/create',
          'manufacturing/master-production-schedule/create_from-sales-forecast',
          'manufacturing/material-requirements-planning-report/view',
          'manufacturing/material-requirements-planning-report/make-purchase-work-order',
          'buying/purchase-order-analysis/view',
          'manufacturing/open-work-orders/view'
        ]
      },
      {
        title: 'Planificar la producción de varios pedidos',
        keywords: 'fabricación,OT,insumos,programación,demanda',
        start: 'Hay pedidos confirmados de productos fabricados y se conocen las listas de materiales.',
        result: 'Crea el plan, solicita faltantes y genera las órdenes. Verifica los trabajos previstos y las compras externas si corresponden.',
        steps: [
          'manufacturing/production-plan/create',
          'manufacturing/production-plan/material-request',
          'manufacturing/production-plan/work-order-subcontract-po',
          'manufacturing/production-plan-summary/view'
        ]
      },
      {
        title: 'Fabricar un pedido de cliente y entregarlo',
        keywords: 'OV,despacho,insumos,orden de fabricación,planta',
        start: 'Existe una lista de materiales activa y el artículo se fabrica bajo pedido.',
        result: 'Usa la misma orden de venta para fabricar y entregar. Comprueba la entrada del producto terminado antes de despacharlo.',
        steps: [
          'selling/sales-order/create',
          'manufacturing/work-order/create_from-sales-order',
          'stock/stock-entry/create_from-work-order_material-transfer-for-manufacture',
          'stock/stock-entry/create_from-work-order_manufacture',
          'manufacturing/completed-work-orders/view',
          'stock/delivery-note/create_from-sales-order',
          'selling/sales-order-analysis/view'
        ]
      },
      {
        title: 'Fabricar para mantener existencias',
        keywords: 'OT,BOM,insumos,reposición,planificación',
        start: 'Hay una lista de materiales y una cantidad objetivo para inventario.',
        result: 'Comprueba disponibilidad, reserva y traslada insumos. Registra la producción y verifica el saldo del producto terminado.',
        steps: [
          'manufacturing/bom-stock-analysis/view',
          'manufacturing/work-order/create_from-bom',
          'manufacturing/work-order/reserve',
          'stock/stock-entry/create_from-work-order_material-transfer-for-manufacture',
          'stock/stock-entry/create_from-work-order_manufacture',
          'stock/stock-balance/view'
        ]
      },
      {
        title: 'Cerrar una orden de trabajo incompleta y recuperar materiales',
        keywords: 'OT,insumos,retorno,finalizar',
        start: 'La orden tiene producción registrada y materiales en proceso. La empresa decidió que el saldo pendiente ya no se fabricará.',
        result: 'La orden conserva la producción registrada y los materiales sin consumir vuelven a la bodega.',
        steps: [
          'manufacturing/work-orders-in-progress/view',
          {
            path: 'manufacturing/work-order-summary/view',
            note: 'Compara la cantidad prevista con la producida y confirma qué saldo se abandona.'
          },
          {
            path: 'manufacturing/work-order/close',
            note: 'El cierre es definitivo. Si solo necesitas pausar la producción, detén la orden para poder reanudarla.'
          },
          {
            path: 'stock/stock-entry/create_from-work-order_return-components',
            note: 'Devuelve únicamente las cantidades transferidas que quedaron sin consumir.'
          },
          'stock/stock-ledger/view'
        ]
      },
      {
        title: 'Abastecer una orden de trabajo con faltantes',
        keywords: 'OT,insumos,abastecimiento,requisición',
        start: 'Una orden de trabajo está pendiente por falta de materia prima.',
        result: 'Pide los faltantes, recíbelos y comprueba que el stock ya alcanza. Traslada a producción las cantidades necesarias.',
        steps: [
          'manufacturing/work-order-stock-report/view',
          'stock/material-request/create_from-work-order',
          'buying/purchase-order/create_from-material-request',
          'stock/purchase-receipt/create_from-purchase-order',
          'manufacturing/work-order-stock-report/view',
          'stock/stock-entry/create_from-work-order_material-transfer-for-manufacture'
        ]
      },
      {
        title: 'Registrar el trabajo y la salida de un semiterminado',
        keywords: 'subensamble,operarios,producción,entrada,OT',
        start: 'La orden requiere tarjetas de trabajo y una operación produce un artículo intermedio.',
        result: 'Valida la tarjeta antes de registrar su salida. Comprueba la cantidad producida en esa operación.',
        steps: [
          'manufacturing/work-order/create-job-card',
          'manufacturing/job-card/complete-job',
          'manufacturing/job-card/record-output',
          'manufacturing/job-card-summary/view'
        ]
      },
      {
        title: 'Controlar consumo, sobrantes y pérdidas de fabricación',
        keywords: 'merma,desperdicio,insumos,OT,desviaciones,variaciones',
        start: 'La orden usa registro separado de consumos y tiene materiales en proceso.',
        result: 'Registra lo consumido, devuelve los sobrantes y registra el producto final. Contrasta el consumo real con el previsto y revisa las pérdidas.',
        steps: [
          'manufacturing/issued-items-against-work-order/view',
          'stock/stock-entry/create_material-consumption-for-manufacture',
          'stock/stock-entry/create_from-work-order_return-components',
          'stock/stock-entry/create_from-work-order_manufacture',
          'manufacturing/work-order-consumed-materials/view',
          'manufacturing/bom-variance-report/view',
          'manufacturing/process-loss-report/view'
        ]
      },
      {
        title: 'Repetir una operación defectuosa',
        keywords: 'reproceso,retrabajo,corrección,calidad,OT',
        start: 'Una tarjeta de trabajo validada exige repetir una operación.',
        result: 'Crea la tarjeta correctiva, registra el trabajo repetido y comprueba el resultado en el resumen.',
        steps: [
          'manufacturing/job-card/create_corrective-job-card',
          'manufacturing/job-card/complete-job',
          'manufacturing/job-card-summary/view'
        ]
      },
      {
        title: 'Registrar una parada y medir su impacto',
        keywords: 'avería,tiempo muerto,interrupción,producción,indisponibilidad',
        start: 'La máquina está identificada y se conocen las horas de la parada.',
        result: 'Registra el intervalo y revisa el tiempo de inactividad por máquina y período.',
        steps: [
          'manufacturing/visual-plant-floor/view',
          'manufacturing/downtime-entry/create',
          'manufacturing/downtime-analysis/view'
        ]
      },
      {
        title: 'Desmontar un producto y recuperar sus componentes',
        keywords: 'desarmar,desensamblar,despiece,partes,reciclaje',
        start: 'Hay un producto fabricado en stock y se autorizó su desmontaje.',
        result: 'Comprueba la salida del producto y la entrada de las piezas recuperadas.',
        steps: [
          'manufacturing/bom/view',
          'stock/stock-entry/create_disassemble',
          'stock/stock-ledger/view',
          'stock/item-balance-simple/view'
        ]
      },
      {
        title: 'Procesar una partida de materia prima y controlar su rendimiento',
        keywords: 'merma,transformación,insumos,eficiencia',
        start: 'Una planta de alimentos tiene una receta, una orden de trabajo y una partida de insumo disponible.',
        result: 'Traslada el insumo, registra la producción y compara el rendimiento y las pérdidas. Usa los lotes de entrada y salida para rastrear el producto terminado.',
        steps: [
          'stock/available-batch-report/view',
          'stock/stock-entry/create_from-work-order_material-transfer-for-manufacture',
          'stock/stock-entry/create_from-work-order_manufacture',
          'manufacturing/process-loss-report/view',
          'stock/serial-no-and-batch-traceability/view'
        ]
      }
    ]
  },
  {
    id: 'crm',
    manuals: [
      {
        title: 'Formalizar un contrato de servicio',
        keywords: 'acuerdo,convenio,vigencia,formalización',
        start: 'El cliente aceptó las condiciones y se cuenta con un modelo de contrato.',
        result: 'Prepara la plantilla, genera el contrato y registra la firma cuando se reciba.',
        steps: [
          'crm/contract-template/create',
          'crm/contract/create',
          'crm/contract/update_signed'
        ]
      },
      {
        title: 'Documentar una oportunidad comercial perdida',
        keywords: 'desistimiento,negocio,competencia,embudo',
        start: 'Una oportunidad abierta terminó sin venta y se conoce el motivo.',
        result: 'Registra el motivo y marca la oportunidad como perdida. Revisa el avance de las oportunidades en el embudo.',
        steps: [
          'crm/opportunity-lost-reason/create',
          'crm/opportunity/set-as-lost',
          'selling/sales-funnel/view'
        ]
      }
    ]
  },
  {
    id: 'punto-de-venta',
    manuals: [
      {
        title: 'Venta y cobro en mostrador',
        keywords: 'POS,caja,tienda,efectivo,minorista,comercio',
        start: 'Hay un punto de venta configurado y el comprador se lleva el artículo.',
        result: 'Comprueba la venta en el historial del artículo y el saldo en la bodega del punto de venta.',
        steps: [
          'stock/item-price-stock/view',
          'selling/point-of-sale/create',
          'selling/item-wise-sales-history/view',
          'stock/quick-stock-balance/view'
        ]
      }
    ]
  },
  {
    id: 'subcontratacion',
    manuals: [
      {
        title: 'Enviar materiales a un taller y recuperar sobrantes',
        keywords: 'maquila,insumos,tercerización,retorno,componentes',
        start: 'Existe una orden de subcontratación con materias primas a cargo de la empresa.',
        result: 'Revisa lo pendiente, envía los insumos y, al terminar el trabajo, recupera los sobrantes. Comprueba los materiales de la orden.',
        steps: [
          'buying/subcontracted-raw-materials-to-be-transferred/view',
          'stock/stock-entry/create_from-subcontracting-order',
          'stock/stock-entry/create_from-subcontracting-order_return-components',
          'buying/subcontract-order-summary/view'
        ]
      },
      {
        title: 'Recibir y facturar el servicio de un taller',
        keywords: 'maquila,tercerización,proveedor,recepción,compras',
        start: 'Existe un recibo de subcontratación validado por el trabajo entregado.',
        result: 'Genera el recibo de compra del servicio, factura ese recibo y revisa el saldo de la orden de compra.',
        steps: [
          'stock/purchase-receipt/create_from-subcontracting-receipt',
          'stock/purchase-receipt/create-purchase-invoice',
          'buying/purchase-order-analysis/view'
        ]
      },
      {
        title: 'Fabricar con materiales del cliente y entregar el pedido',
        keywords: 'maquila,tercerización,despacho,taller,encargo',
        start: 'Existe una orden de subcontratación entrante y el cliente aporta los insumos.',
        result: 'Recibe el material, fabrica contra la orden y entrega el producto. Devuelve los sobrantes si los hay. El ejemplo usa cajas.',
        steps: [
          'stock/stock-entry/create_from-subcontracting-inward-order',
          'manufacturing/work-order/create_from-subcontracting-inward-order',
          'stock/stock-entry/create_from-work-order_material-transfer-for-manufacture',
          'stock/stock-entry/create_from-work-order_manufacture',
          'stock/stock-entry/create_from-subcontracting-inward-order_delivery',
          'stock/stock-entry/create_from-subcontracting-inward-order_return-materials',
          'stock/stock-ledger/view'
        ]
      },
      {
        title: 'Recibir por partes los materiales que aporta el cliente',
        keywords: 'maquila,insumos,parcial,tercerización',
        start: 'El cliente entrega sus materiales en fechas distintas. Usa la misma orden de subcontratación entrante para cada recepción.',
        result: 'Contrasta las cantidades recibidas con lo que requiere la orden antes de iniciar la fabricación.',
        steps: [
          {
            path: 'stock/stock-entry/create_from-subcontracting-inward-order',
            note: 'Registra solo las cantidades de la primera entrega en la bodega del cliente.'
          },
          {
            path: 'stock/stock-ledger/view',
            note: 'Revisa las entradas por material y comprueba qué cantidades siguen pendientes en la orden.'
          },
          {
            path: 'stock/stock-entry/create_from-subcontracting-inward-order',
            note: 'Abre la orden original. Comprueba los faltantes que propone el sistema y ajusta la entrada a lo que llegó esta vez.'
          },
          {
            path: 'stock/stock-balance/view',
            note: 'Filtra por la bodega del cliente y compara los saldos con los materiales que exige el pedido.'
          }
        ]
      },
      {
        title: 'Recibir una devolución de productos fabricados para un cliente',
        keywords: 'maquila,retorno,tercerización,entrada,defectos',
        start: 'El cliente devolvió unidades entregadas bajo una orden de subcontratación entrante.',
        result: 'Registra la devolución contra esa orden y confirma la entrada de los productos devueltos.',
        steps: [
          'stock/stock-entry/create_from-subcontracting-inward-order_return-finished-goods',
          'stock/stock-ledger/view',
          'stock/item-balance-simple/view'
        ]
      }
    ]
  },
  {
    id: 'calidad',
    manuals: [
      {
        title: 'Preparar un control de calidad para compras',
        keywords: 'criterios,muestra,estándar,pruebas,medición,protocolo',
        start: 'Se conocen las características y tolerancias que se deben medir.',
        result: 'Define los parámetros y la plantilla. Úsala en una recepción de prueba y comprueba el resultado.',
        steps: [
          'stock/quality-inspection-parameter-group/create',
          'stock/quality-inspection-parameter/create',
          'stock/quality-inspection-template/create',
          'stock/quality-inspection/create',
          'manufacturing/quality-inspection-summary/view'
        ]
      },
      {
        title: 'Inspeccionar una recepción con unidades rechazadas',
        keywords: 'cuarentena,defectos,muestra,parcial',
        start: 'La entrega incluye unidades que incumplen los criterios de aceptación.',
        result: 'Inspecciona antes de validar el recibo. Separa cantidades aceptadas y rechazadas y comprueba sus saldos por bodega.',
        steps: [
          'stock/quality-inspection/create',
          'stock/purchase-receipt/create_rejected-qty',
          'stock/warehouse-wise-stock-balance/view'
        ]
      },
      {
        title: 'Apartar mercancía defectuosa después de validar la recepción',
        keywords: 'rechazo,aislar,defectos,segregación,retener,avería',
        start: 'El defecto se detectó después de validar el recibo. Identifica la mercancía afectada y la bodega de cuarentena.',
        result: 'La cantidad afectada queda separada del inventario disponible en la bodega de origen.',
        steps: [
          {
            path: 'stock/stock-ledger/view',
            note: 'Localiza el recibo original y comprueba las cantidades que ingresaron.'
          },
          {
            path: 'stock/stock-entry/create_from-purchase-receipt',
            note: 'Desde el recibo validado, traslada solo las unidades afectadas a cuarentena. Retira del traslado los artículos conformes.'
          },
          {
            path: 'stock/warehouse-wise-stock-balance/view',
            note: 'Verifica los saldos de origen y cuarentena. La separación por bodega no bloquea por sí sola el uso de la mercancía.'
          }
        ]
      },
      {
        title: 'Recuperar y liberar mercancía de una partida rechazada',
        keywords: 'parcial,clasificación,aprobación,recuperación,segregación,desbloquear,aceptación',
        start: 'La partida está en cuarentena y puedes separar las unidades afectadas. Reinspecciona la mercancía según los criterios de Calidad y registra el resultado por unidad.',
        result: 'Las unidades aprobadas pasan a la bodega autorizada y las demás permanecen en cuarentena.',
        steps: [
          {
            path: 'stock/stock-balance/view',
            note: 'Identifica el artículo, la cantidad y el valor en cuarentena. Conserva la referencia al rechazo original.'
          },
          {
            path: 'manufacturing/quality-inspection-summary/view',
            note: 'Abre la reinspección y revisa las lecturas. Distingue la cantidad examinada de la cantidad conforme. Documenta qué unidades autorizó liberar Calidad.'
          },
          {
            path: 'stock/stock-entry/create_material-transfer',
            note: 'Traslada solo las unidades autorizadas desde cuarentena. Si el traslado requiere inspección, vincula la inspección de liberación y valídala antes de confirmar el movimiento.'
          },
          {
            path: 'stock/warehouse-wise-stock-balance/view',
            note: 'Contrasta la cantidad liberada con la autorización y confirma que el resto siga en cuarentena.'
          }
        ]
      },
      {
        title: 'Inspeccionar antes de despachar',
        keywords: 'control,salida,muestra,verificación',
        start: 'El cliente exige una inspección y la nota de entrega está en preparación.',
        result: 'Registra el resultado desde la nota. Verifica el resultado antes de autorizar la salida.',
        steps: [
          'stock/quality-inspection/create_from-delivery-note',
          'manufacturing/quality-inspection-summary/view'
        ]
      },
      {
        title: 'Conservar muestras de un lote recibido',
        keywords: 'inspección,archivo,trazabilidad,pruebas',
        start: 'Hay un recibo de compra con lote y una bodega de muestras.',
        result: 'Traslada las unidades de retención y comprueba el saldo del lote en la bodega de muestras.',
        steps: [
          'stock/purchase-receipt/create_from-purchase-order',
          'stock/stock-entry/create_from-purchase-receipt_sample-retention',
          'stock/batch-wise-balance-history/view'
        ]
      },
      {
        title: 'Resolver una no conformidad',
        keywords: 'defecto,desviación,hallazgo,correctiva',
        start: 'Se detectó un incumplimiento en un producto o proceso.',
        result: 'Registra el problema y la acción correctiva. Documenta la resolución y cierra el caso tras comprobar la corrección.',
        steps: [
          'quality-management/non-conformance/create',
          'quality-management/quality-action/create',
          'quality-management/quality-action/update_resolutions',
          'quality-management/non-conformance/update_status'
        ]
      },
      {
        title: 'Revisar un objetivo de calidad y ejecutar mejoras',
        keywords: 'auditoría,indicadores,meta,seguimiento,correctiva,evaluación',
        start: 'Existe un procedimiento y se acordó un objetivo medible.',
        result: 'Registra los resultados de la revisión. Identifica las acciones que surgieron y documenta su resolución.',
        steps: [
          'quality-management/quality-goal/create',
          'quality-management/quality-review/create',
          'quality-management/quality-review/update_reviews',
          'quality-management/review/view',
          'quality-management/quality-action/update_resolutions'
        ]
      },
      {
        title: 'Recoger y revisar comentarios de calidad',
        keywords: 'retroalimentación,opiniones,encuesta,satisfacción,acta,comité',
        start: 'Se necesita evaluar un producto o servicio con preguntas comunes.',
        result: 'Prepara la plantilla, recoge los comentarios y documenta en el acta las decisiones de la reunión.',
        steps: [
          'quality-management/quality-feedback-template/create',
          'quality-management/quality-feedback/create',
          'quality-management/quality-meeting/create',
          'quality-management/quality-meeting/update_minutes'
        ]
      }
    ]
  },
  {
    id: 'activos',
    manuals: [
      {
        title: 'Capitalizar un equipo compuesto',
        keywords: 'maquinaria,activo fijo,inversión,ensamble,patrimonio,capitalización',
        start: 'El activo compuesto está en borrador y el montaje se registró como proyecto. Hay soportes de materiales y servicios.',
        result: 'Revisa los costos del montaje y selecciona solo los importes que corresponden al activo. Comprueba el valor transferido. El activo queda pendiente de completar y validar.',
        steps: [
          'projects/project-wise-stock-tracking/view',
          'projects/project/view_costing',
          'assets/asset-capitalization/create_from-asset'
        ]
      }
    ]
  },
  {
    id: 'mantenimiento',
    manuals: [
      {
        title: 'Instalar un equipo vendido y planificar el servicio',
        keywords: 'montaje,puesta en marcha,posventa,puesta en servicio,asistencia',
        start: 'El pedido incluye un equipo y visitas de mantenimiento contratadas.',
        result: 'Registra la entrega e instalación. Planifica las visitas desde el pedido y comprueba la primera visita realizada.',
        steps: [
          'selling/sales-order/create',
          'stock/delivery-note/create_from-sales-order',
          'selling/installation-note/create_from-delivery-note',
          'maintenance/maintenance-schedule/create_from-sales-order',
          'maintenance/maintenance-schedules/view',
          'maintenance/maintenance-visit/create_from-maintenance-schedule'
        ]
      },
      {
        title: 'Instalar por etapas los equipos entregados',
        keywords: 'montaje,parcial,visitas,puesta en marcha,pendientes,posventa',
        start: 'El cliente ya recibió los equipos. Registra cada visita desde la misma nota de entrega validada.',
        result: 'La nota de entrega muestra las unidades instaladas y las que quedan por instalar.',
        steps: [
          {
            path: 'selling/installation-note/create_from-delivery-note',
            note: 'En la primera visita registra la fecha y la cantidad instalada de cada equipo. Valida la nota de instalación.'
          },
          {
            path: 'selling/installation-note/create_from-delivery-note',
            note: 'En la siguiente visita vuelve a elegir la entrega original. Revisa el saldo que propone el sistema y registra solo lo instalado ese día.'
          }
        ]
      },
      {
        title: 'Programar y ejecutar mantenimiento preventivo',
        keywords: 'cronograma,agenda,servicio técnico,planificar',
        start: 'El cliente tiene equipos y se acordó la frecuencia de las visitas.',
        result: 'Crea el calendario, verifica la próxima fecha y registra el trabajo de la visita planificada.',
        steps: [
          'maintenance/maintenance-schedule/create',
          'maintenance/maintenance-schedules/view',
          'maintenance/maintenance-visit/create_from-maintenance-schedule'
        ]
      },
      {
        title: 'Atender un contrato de servicio ya facturado',
        keywords: 'agenda,equipos,cronograma,posventa',
        start: 'Hay una factura de venta con el servicio contratado y un equipo con serie.',
        result: 'Verifica la vigencia, programa las visitas desde la factura y registra la atención del equipo.',
        steps: [
          'stock/serial-no-service-contract-expiry/view',
          'maintenance/maintenance-schedule/create_from-sales-invoice',
          'maintenance/maintenance-schedules/view',
          'maintenance/maintenance-visit/create_from-maintenance-schedule'
        ]
      },
      {
        title: 'Atender una reclamación de garantía',
        keywords: 'servicio técnico,incidencia,reparación,posventa',
        start: 'Existe una reclamación de garantía y se conoce la serie del equipo.',
        result: 'Comprueba el equipo y la vigencia de la garantía. Registra la visita vinculada a esa reclamación.',
        steps: [
          'stock/serial-no-status/view',
          'stock/serial-no-warranty-expiry/view',
          'maintenance/maintenance-visit/create_from-warranty-claim'
        ]
      },
      {
        title: 'Preparar y entregar repuestos para una intervención',
        keywords: 'insumos,piezas,servicio técnico,stock,componentes',
        start: 'El técnico conoce la referencia interna del repuesto. Hay una visita planificada para un equipo con número de serie.',
        result: 'Comprueba dónde se usa el repuesto, verifica el saldo y registra la salida interna. Documenta la visita en el calendario del cliente.',
        steps: [
          'stock/item-where-used/view',
          'stock/stock-balance-page/view',
          'stock/stock-entry/create_material-issue',
          'stock/serial-no-status/view',
          'maintenance/maintenance-visit/create_from-maintenance-schedule'
        ]
      }
    ]
  },
  {
    id: 'proyectos',
    manuals: [
      {
        title: 'Ejecutar un proyecto vendido y controlar sus costos',
        keywords: 'OV,cliente,ejecución,rentabilidad',
        start: 'Hay un pedido de instalación o servicio con trabajo por tareas.',
        result: 'Crea el proyecto desde el pedido, asigna el trabajo y registra las horas. Revisa los costos antes de completar el proyecto.',
        steps: [
          'projects/project/create_from-sales-order',
          'projects/task/create',
          'projects/task/assign',
          'projects/timesheet/create_from-task',
          'projects/task/update_status',
          'projects/project/update-costing-and-billing',
          'projects/project/view_costing',
          'projects/project/set-project-status'
        ]
      },
      {
        title: 'Repetir una instalación con una plantilla',
        keywords: 'modelo,duplicar,cronograma,reutilización,clonar',
        start: 'Se realiza el mismo tipo de instalación para varios clientes.',
        result: 'Prepara la plantilla con tareas y crea un proyecto nuevo. Revisa su calendario y asigna responsables.',
        steps: [
          'projects/project-template/create',
          'projects/task/create_template-task',
          'projects/project/create_from-project-template',
          'projects/project/view',
          'projects/task/assign'
        ]
      },
      {
        title: 'Organizar tareas dependientes y recuperar retrasos',
        keywords: 'dependencias,planificación,demoras,cronograma,seguimiento',
        start: 'Hay un proyecto en curso con un plazo comprometido.',
        result: 'Define las dependencias, asigna responsables y revisa los retrasos. Actualiza el avance y comprueba el calendario.',
        steps: [
          'projects/task/add-multiple',
          'projects/task/update_dependencies',
          'projects/task/assign',
          'projects/delayed-tasks-summary/view',
          'projects/task/update_status',
          'projects/project/view'
        ]
      },
      {
        title: 'Medir horas y revisar el importe facturable',
        keywords: 'tiempos,jornada,cobro,dedicación',
        start: 'Se conocen las actividades, las tarifas por empleado y las tareas del proyecto.',
        result: 'Registra el tiempo de cada tarea y comprueba las horas diarias y el importe facturable. Usa el temporizador para cada intervalo y guarda las horas en la tarea correspondiente.',
        steps: [
          'projects/activity-type/create',
          'projects/activity-cost/create',
          'projects/timesheet/start-timer',
          'projects/daily-timesheet-summary/view',
          'projects/timesheet-billing-summary/view'
        ]
      },
      {
        title: 'Controlar materiales y mano de obra de un proyecto',
        keywords: 'insumos,rentabilidad,gastos,presupuesto,consumo',
        start: 'El proyecto tiene movimientos de inventario asociados y registros de horas.',
        result: 'Contrasta el costo de los materiales con el de las horas y revisa el costo actualizado del proyecto.',
        steps: [
          'projects/project-wise-stock-tracking/view',
          'projects/timesheet-billing-summary/view',
          'projects/project/update-costing-and-billing',
          'projects/project/view_costing'
        ]
      },
      {
        title: 'Resolver una incidencia con una tarea de proyecto',
        keywords: 'ticket,soporte,caso,servicio al cliente,seguimiento,solución',
        start: 'Hay una incidencia abierta que requiere trabajo técnico.',
        result: 'Crea y asigna la tarea, registra el tiempo y actualiza el estado. Cierra la incidencia cuando se confirme la solución.',
        steps: [
          'projects/task/create_from-issue',
          'projects/task/assign',
          'projects/timesheet/create_from-task',
          'projects/task/update_status',
          'support/issue/close'
        ]
      }
    ]
  }
]

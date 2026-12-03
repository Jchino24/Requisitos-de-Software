# Prototipo navegable de RedPepper

Abre `index.html` en Chrome, Edge o Firefox. No requiere instalación ni conexión. Para mostrar datos de ejemplo en capturas, abre `index.html?demo=1#caja` o `index.html?demo=1#reportes`.

El recorrido disponible es Caja → Cocina → Reportes. En Caja se crea un borrador, se cambia la cantidad y se confirma una sola vez; la venta y la comanda reciben el mismo ID. Cocina puede marcarla lista. Compras permite elegir una modalidad antes de registrar un monto y muestra una cuota orientativa si se indican jornadas laboradas. Reportes muestra las ventas confirmadas. Los datos se guardan en `localStorage` y se pueden restablecer.

Las etiquetas de cada pantalla remiten a RF-P01/02/03/05/08/09/10/11/15 y RNF-P04. Las capturas del documento están en `../interfaces/`. El prototipo no es un sistema listo para operar: no autentica usuarios, no cobra, no adjunta comprobantes, no emite documentos SUNAT y no calcula impuestos o utilidades. Las reglas contables, los permisos, el calendario y la arquitectura requieren validación con Jerry y el contador.

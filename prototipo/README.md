# Prototipo navegable de Red Pepper

Abre `index.html` en un navegador y conserva la carpeta `marca/` junto a `prototipo/`. El proyecto funciona sin conexión. Para cargar el ejemplo, agrega `?demo=1#caja`, `?demo=1#cocina`, `?demo=1#compras` o `?demo=1#reportes` a la URL en un perfil sin ventas ni borradores guardados.

En Caja se crea el borrador de un pedido aceptado. Elige una salchipapa, agrega cremas, ajusta la cantidad y confirma. La venta y la comanda reciben el mismo ID. Cocina conserva el detalle y puede marcarla lista. En Compras, el ejemplo de S/500 entre cuatro jornadas muestra cuatro cuotas de S/125. Reportes permite comprobar el ID y el canal del pedido. El navegador conserva los datos y ofrece restablecerlos desde Reportes.

Las etiquetas de cada pantalla remiten a RF-P01/02/03/05/08/09/10/11/15 y RNF-P04. Las capturas del documento están en `../interfaces/`. El prototipo no es un sistema listo para operar: no autentica usuarios, no cobra, no adjunta comprobantes, no emite documentos SUNAT y no calcula impuestos o utilidades. Las reglas contables, los permisos, el calendario y la arquitectura requieren validación con Jerry y el contador.

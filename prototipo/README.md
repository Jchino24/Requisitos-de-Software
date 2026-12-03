# Prototipo navegable de Red Pepper

Demostración local del sistema, sin conexión ni backend. Se abre `index.html`
en el navegador; los datos quedan en el navegador y no se procesan cobros ni
impuestos reales.

## Estructura (v3, modular)

```
prototipo/
├── index.html          # Única página; carga los módulos
├── src/
│   ├── core/           # estado, formato y acciones
│   ├── components/     # piezas reutilizables de interfaz
│   ├── apps/           # caja, cocina, compras, reportes
│   └── styles/         # tokens, base y componentes
└── assets/             # logotipos SVG y fotografía WebP (branding oficial)
```

La versión monolítica anterior (`app.js` + `estilo.css`) se dividió en estos
módulos; el histórico está en `CHANGELOG.md`.

## Recorrido

Caja arma el pedido y confirma; Cocina recibe la comanda y la marca lista;
Compras prorratea el ejemplo de S/500 entre cuatro jornadas; Reportes comprueba
el ID y el canal del pedido. Para cargar el ejemplo directo:
`?demo=1#caja`, `?demo=1#cocina`, `?demo=1#compras` o `?demo=1#reportes`.

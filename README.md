# TecnologiasMartin

Catálogo web de tecnología (celulares, partes de PC, audio). Las consultas se hacen por WhatsApp.

## Desarrollo

```
npm install
npm start
```

## Cargar productos

- `src/data/productos.json`: lista de productos (imágenes en `public/img/...`, rutas que empiezan con `/img/`).
- `src/data/categorias.ts`: categorías disponibles.
- `src/config.ts`: nombre de la tienda, WhatsApp y zona.

Cuidado con mayúsculas/minúsculas en los nombres de imagen: en Linux (Vercel) importan.

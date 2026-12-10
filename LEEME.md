# Información de Campaña — versión web

Página estática de solo lectura para tus jugadores: no necesitan cuenta ni abrir Foundry. Misma interfaz que el módulo (5 secciones, grupos, buscador, orden, desconocidas en silueta con pista), adaptada a móvil y escritorio.

## Cómo publicarla
1. En Foundry: Gestor de Información → **Exportar para la web**. Pon el nombre de la campaña; se descarga `<nombre>.json` con las imágenes incrustadas.
2. Copia ese archivo dentro de la carpeta `data/` de esta carpeta `web/`.
   Al exportar también se descarga **`styles.css`**, con el tema que tengas activo en Foundry (el propio o el de Carolingian UI): reemplaza con él el `styles.css` de esta carpeta. Si no cambiaste de tema, no hace falta volver a subirlo.
3. Sube **toda la carpeta `web/`** a cualquier alojamiento estático (GitHub Pages, Netlify, Cloudflare Pages…). Necesita servirse por http(s): abrir `index.html` con doble clic no funciona.
4. Enlace para los jugadores: `https://tu-sitio/index.html?c=<nombre>` (el nombre es el del archivo sin `.json`). Sin `?c=` se carga `data/default.json`. Una campaña = un archivo; puedes tener varios en `data/`.

Para actualizar (descubriste fichas nuevas): vuelve a exportar y sustituye el archivo de `data/`.

## Notas
- El archivo público **no contiene** las fichas ocultas, y de las desconocidas solo lleva silueta, grupo y pista (nombre y descripción no salen de Foundry).
- Cualquiera con el enlace puede verlo; si quieres limitarlo, usa un alojamiento con contraseña o un enlace poco evidente.
- El botón de la carpeta (arriba a la derecha) abre un archivo local para probarlo antes de subirlo.
- `?lang=en` fuerza inglés; por defecto sigue el idioma del navegador (español si no es inglés).
- Los iconos vienen de Font Awesome por CDN; sin conexión se ven sin iconos.

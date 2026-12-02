# Devil Kid — portfolio

Portfolio de Juan José Díaz (Devil Kid): moda, arte, visuales y tipografía.
Sitio estático en Astro, con el logo y los logotipos fundidos en cromo 3D (three.js).

## Uso

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # genera dist/
pnpm check      # tipos
```

## Dónde se edita el contenido

| Qué | Archivo |
| --- | --- |
| Prendas, nombres, colores, categorías | `src/data/fashion.ts` |
| Láminas, visualizers y logotipos | `src/data/work.ts` |
| Bio, clientes, experiencia, software | `src/data/about.ts` |
| Contacto y redes | `src/data/site.ts` |
| Textos de interfaz (EN / ES) | `src/i18n/ui.ts` |

Las rutas conservan las del sitio anterior (`/fashion`, `/art`, `/visuals`,
`/typography`, `/aboutme`); la versión en español vive bajo `/es/`.

## Imágenes

Los originales no se versionan. Para regenerar el set web:

```bash
pnpm media:fetch   # baja los originales del sitio anterior a raw/site
pnpm media:build   # genera public/media, íconos, texturas y src/data/media.json
```

Para añadir una pieza nueva: dejar el original en la carpeta correspondiente de
`raw/site/`, registrarlo en `raw/site/manifest.json`, correr `pnpm media:build`
y referenciarlo en el archivo de datos.

## Despliegue

- **Revisión:** cada push a `main` publica en GitHub Pages (con `noindex`).
- **Producción (www.devilkid.net, hosting compartido de Namecheap):** cada push
  a `main` construye el sitio y lo deja en la rama `production`. En cPanel →
  *Git™ Version Control* se clona esa rama una vez y luego basta con
  *Pull or Deploy → Update from Remote* y *Deploy HEAD Commit*;
  `deploy/cpanel.yml` copia los archivos a `public_html`.
- Los security headers viven en `public/.htaccess` (Apache/LiteSpeed) y
  `public/_headers` (Netlify/Cloudflare).

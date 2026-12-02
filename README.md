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

GitHub Pages, con cada push a `main` (`.github/workflows/deploy.yml`).

- Mientras viva en `brayansstivens.github.io/devilkid-portfolio` es una copia de
  revisión con `noindex`.
- Con el dominio propio `www.devilkid.net` configurado en Pages, el mismo
  workflow genera la versión indexable (canonical, sitemap y robots a www).
- Pages no permite headers HTTP: la CSP y la Referrer-Policy van en `<meta>`.
  `public/_headers` queda listo por si algún día se pone Cloudflare o Netlify
  delante.

DNS en Namecheap cuando termine la transferencia:

| Tipo | Host | Valor |
| --- | --- | --- |
| CNAME | www | brayansstivens.github.io. |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

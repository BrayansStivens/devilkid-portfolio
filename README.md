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

Producción: **Cloudflare Pages**, proyecto `devilkid-portfolio`, conectado a
este repo. Cada push a `main` se construye y publica solo.

- Build: `corepack enable && pnpm install --frozen-lockfile && pnpm build`,
  salida `dist`.
- Variables: `NODE_VERSION=24`, `SITE_URL=https://www.devilkid.net`,
  `SKIP_DEPENDENCY_INSTALL=1`, `COREPACK_ENABLE_DOWNLOAD_PROMPT=0`.
- `public/_headers` pone HSTS, CSP, X-Frame-Options, Permissions-Policy, etc.,
  y `noindex` en `*.pages.dev` para que solo se indexe `www.devilkid.net`.
- DNS en Cloudflare (nameservers de Cloudflare en Namecheap): `www` es dominio
  propio del proyecto Pages y `devilkid.net` redirige a `https://www.devilkid.net`.

Copia de revisión: GitHub Pages en `brayansstivens.github.io/devilkid-portfolio`
(`.github/workflows/deploy.yml`), siempre con `noindex`.

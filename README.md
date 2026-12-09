# EFinteligente

Blog personal sobre lo que voy aprendiendo de inteligencia artificial, desde la Educación Física.

- **Dirección:** https://oscarmestre2011.github.io/efinteligente/
- **Repositorio:** github.com/oscarmestre2011/efinteligente (GitHub Pages)
- **Ubicación en el vault:** `EFinteligente/`

## Cómo escribir una entrada

1. Copia `entradas/_plantilla.md` y ponle de nombre el título (por ejemplo, `Mi primer prompt para una SDA.md`).
2. Rellena el encabezado:
   - `titulo`, `fecha` (AAAA-MM-DD), `resumen` y `etiquetas: [Una, Otra]`.
   - `borrador: true` mientras la estés escribiendo; `borrador: false` para publicarla.
3. Escribe en Markdown, como en Obsidian. Funcionan los enlaces `[[Otra entrada]]` y las imágenes `![[foto.jpg]]` (guardadas en `entradas/img/`).
4. Súbela a GitHub. La web se reconstruye sola en un par de minutos.

También se puede escribir directamente en github.com: carpeta `entradas` → «Add file» → «Create new file».

## Qué hay en cada carpeta

| Ruta | Para qué |
|---|---|
| `entradas/` | Las entradas del blog (los archivos que empiezan por `_` no se publican) |
| `entradas/img/` | Imágenes de las entradas |
| `sobre-mi.md` | Página «Sobre mí» |
| `web/config.json` | Título, lema, autor y dirección de la web |
| `web/estilo.css` | Diseño |
| `web/estatico/` | Páginas que se copian tal cual (`referentes.html`) |
| `web/build.mjs` | Generador: convierte las entradas en la web |
| `.github/workflows/publicar.yml` | Publica la web en GitHub Pages en cada subida |

## Ver la web en el ordenador antes de publicar

```
npm install --prefix web
node web/build.mjs --borradores --salida C:\temp\efinteligente
```

`--borradores` incluye las entradas con `borrador: true`, marcadas como borrador. Conviene generar la salida **fuera del vault** para que Syncthing no sincronice archivos de prueba.

## Puesta en marcha (una sola vez)

1. Crear en GitHub el repositorio público `efinteligente`.
2. Subir esta carpeta completa (incluida la carpeta oculta `.github`).
3. En el repositorio: Settings → Pages → Source: **GitHub Actions**.

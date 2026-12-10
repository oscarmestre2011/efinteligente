// Genera la web EFinteligente a partir de las entradas en Markdown.
// Uso: node web/build.mjs [--salida carpeta] [--borradores]
//   --borradores  incluye las entradas con «borrador: true» (solo para mirar en local)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const WEB = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(WEB, '..');
const args = process.argv.slice(2);
const SALIDA = path.resolve(args.includes('--salida') ? args[args.indexOf('--salida') + 1] : path.join(RAIZ, '_site'));
const CON_BORRADORES = args.includes('--borradores');
const CFG = JSON.parse(fs.readFileSync(path.join(WEB, 'config.json'), 'utf8'));
const DIR_ENTRADAS = path.join(RAIZ, 'entradas');

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slugDe = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fechaLarga = f => { const [a, m, d] = f.split('-').map(Number); return `${d} de ${MESES[m - 1]} de ${a}`; };

// Frontmatter sencillo (el que escribe Obsidian): clave: valor, listas [a, b] o con guiones.
function leerFrontmatter(texto) {
  const m = texto.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { datos: {}, cuerpo: texto };
  const datos = {}; let lista = null;
  for (const linea of m[1].split(/\r?\n/)) {
    const item = linea.match(/^\s+-\s+(.*)$/);
    if (item && lista) { datos[lista].push(limpiar(item[1])); continue; }
    const kv = linea.match(/^([\wáéíóúñ-]+):\s*(.*)$/i);
    if (!kv) continue;
    const [, k, v] = kv; lista = null;
    if (v === '') { datos[k] = []; lista = k; }
    else if (/^\[.*\]$/.test(v)) datos[k] = v.slice(1, -1).split(',').map(limpiar).filter(Boolean);
    else datos[k] = limpiar(v);
  }
  return { datos, cuerpo: texto.slice(m[0].length) };
}
const limpiar = v => { v = v.trim().replace(/^["']|["']$/g, ''); return v === 'true' ? true : v === 'false' ? false : v; };

// Cargar entradas
const avisos = [];
const entradas = [];
for (const archivo of fs.readdirSync(DIR_ENTRADAS).filter(f => f.endsWith('.md') && !f.startsWith('_'))) {
  const { datos, cuerpo } = leerFrontmatter(fs.readFileSync(path.join(DIR_ENTRADAS, archivo), 'utf8'));
  const nombre = archivo.replace(/\.md$/, '');
  if (datos.borrador === true && !CON_BORRADORES) continue;
  const fecha = String(datos.fecha || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) { avisos.push(`«${archivo}» no tiene fecha (fecha: AAAA-MM-DD); no se publica.`); continue; }
  const etiquetas = [].concat(datos.etiquetas || []).map(String);
  entradas.push({ nombre, slug: slugDe(nombre), titulo: datos.titulo || nombre, fecha, resumen: datos.resumen || '', etiquetas, borrador: datos.borrador === true, cuerpo });
}
entradas.sort((a, b) => b.fecha.localeCompare(a.fecha) || a.titulo.localeCompare(b.titulo));
const porNombre = new Map(entradas.map(e => [e.nombre.toLowerCase(), e]));

// Markdown de Obsidian → Markdown normal
function obsidian(md) {
  return md
    .replace(/!\[\[([^\]|]+?)(?:\|([^\]]*))?\]\]/g, (_, f, alt) => `![${alt && !/^\d+$/.test(alt) ? alt : ''}](img/${encodeURI(path.basename(f.trim()))})`)
    .replace(/\[\[([^\]|#]+?)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, (_, n, t) => {
      const e = porNombre.get(n.trim().toLowerCase());
      return e ? `[${t || e.titulo}](${e.slug}.html)` : (t || n);
    })
    .replace(/^>\s*\[!(\w+)\][+-]?\s*(.*)$/gm, (_, tipo, tit) => `> **${tit || tipo}**`);
}
marked.use({ gfm: true });
const html = md => marked.parse(obsidian(md));
const minutos = md => Math.max(1, Math.round(md.split(/\s+/).length / 200));

// Plantilla común
const PISTA = `<svg class="pista" viewBox="0 0 600 300" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-width="4">
    <rect x="20" y="20" width="560" height="260"/><line x1="300" y1="20" x2="300" y2="280"/>
    <circle cx="300" cy="150" r="46"/><circle cx="300" cy="150" r="5" fill="currentColor"/>
    <path d="M20 70 A80 80 0 0 1 20 230"/><path d="M580 70 A80 80 0 0 0 580 230"/>
    <rect x="20" y="105" width="70" height="90"/><rect x="510" y="105" width="70" height="90"/>
  </g></svg>`;
function pagina({ titulo, descripcion, cuerpo, actual, cabecera }) {
  const nav = [['index.html', 'Entradas', 'inicio'], ['libro-y-curso.html', 'Libro y curso', 'libro'], ['apps.html', 'Mis apps', 'apps'], ['referentes.html', 'Referentes', 'referentes'], ['sobre-mi.html', 'Sobre mí', 'sobre']]
    .map(([h, t, id]) => `<a href="${h}"${actual === id ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  return `<!DOCTYPE html>
<html lang="${CFG.idioma}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descripcion)}">
<link rel="alternate" type="application/rss+xml" title="${esc(CFG.titulo)}" href="feed.xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Barlow:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="estilo.css">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%231c4fa0'/%3E%3Ccircle cx='16' cy='16' r='7' fill='none' stroke='white' stroke-width='2.5'/%3E%3Cpath d='M16 3v26' stroke='white' stroke-width='2.5'/%3E%3C/svg%3E">
</head>
<body>
<header class="cab">
  ${PISTA}
  <div class="cab-in">
    <nav class="nav"><a class="marca" href="index.html">${esc(CFG.titulo)}</a><span class="enlaces">${nav}</span></nav>
    ${cabecera || ''}
  </div>
</header>
<main>${cuerpo}</main>
<footer class="pie"><div class="pie-in">
  <p><strong>${esc(CFG.titulo)}</strong> · ${esc(CFG.lema)}</p>
  <p>Escrito por ${esc(CFG.autor)}, maestro de Educación Física. También en <a href="https://efrevolucionaria.com/">EF Revolucionaria</a>. <a href="suscribirse.html">Suscríbete</a>.</p>
</div></footer>
</body>
</html>`;
}

const etiquetasHTML = (lista, enlace = true) => lista.length ? `<span class="etqs">${lista.map(t => enlace
  ? `<a class="etq" href="index.html#${slugDe(t)}">${esc(t)}</a>` : `<span class="etq">${esc(t)}</span>`).join('')}</span>` : '';

// Limpiar y preparar la salida
fs.rmSync(SALIDA, { recursive: true, force: true });
fs.mkdirSync(SALIDA, { recursive: true });
fs.copyFileSync(path.join(WEB, 'estilo.css'), path.join(SALIDA, 'estilo.css'));
fs.writeFileSync(path.join(SALIDA, '.nojekyll'), '');
if (fs.existsSync(path.join(DIR_ENTRADAS, 'img'))) fs.cpSync(path.join(DIR_ENTRADAS, 'img'), path.join(SALIDA, 'img'), { recursive: true });
const ESTATICO = path.join(WEB, 'estatico');
if (fs.existsSync(ESTATICO)) fs.cpSync(ESTATICO, SALIDA, { recursive: true });

// Una página por entrada
entradas.forEach((e, i) => {
  const nueva = entradas[i - 1], vieja = entradas[i + 1];
  const cuerpo = `<article class="entrada">
  ${e.borrador ? '<p class="aviso-borrador">Borrador: esta entrada no se publica hasta que cambies «borrador: true» por «borrador: false».</p>' : ''}
  <div class="prosa">${html(e.cuerpo)}</div>
  <nav class="vecinas">
    ${vieja ? `<a href="${vieja.slug}.html"><span>Anterior</span>${esc(vieja.titulo)}</a>` : '<span></span>'}
    ${nueva ? `<a class="sig" href="${nueva.slug}.html"><span>Siguiente</span>${esc(nueva.titulo)}</a>` : ''}
  </nav>
</article>`;
  const cabecera = `<div class="cab-titulo"><p class="meta"><time datetime="${e.fecha}">${fechaLarga(e.fecha)}</time> · ${minutos(e.cuerpo)} min de lectura</p>
    <h1>${esc(e.titulo)}</h1>${e.resumen ? `<p class="resumen">${esc(e.resumen)}</p>` : ''}${etiquetasHTML(e.etiquetas)}</div>`;
  fs.writeFileSync(path.join(SALIDA, `${e.slug}.html`), pagina({ titulo: `${e.titulo} · ${CFG.titulo}`, descripcion: e.resumen || CFG.lema, cuerpo, cabecera, actual: '' }));
});

// Portada con la lista de entradas y filtro por etiqueta
const todas = [...new Set(entradas.flatMap(e => e.etiquetas))].sort((a, b) => a.localeCompare(b, 'es'));
const lista = entradas.length ? entradas.map(e => `<li class="fila" data-etq="${e.etiquetas.map(slugDe).join(' ')}">
    <time datetime="${e.fecha}"><b>${Number(e.fecha.slice(8))}</b>${MESES[Number(e.fecha.slice(5, 7)) - 1].slice(0, 3)} ${e.fecha.slice(0, 4)}</time>
    <div><h2><a href="${e.slug}.html">${esc(e.titulo)}</a>${e.borrador ? ' <span class="etq borr">borrador</span>' : ''}</h2>
    ${e.resumen ? `<p>${esc(e.resumen)}</p>` : ''}${etiquetasHTML(e.etiquetas, false)}</div></li>`).join('')
  : '<li class="vacio">Todavía no hay entradas publicadas. La primera está en camino.</li>';
const portada = `<section class="indice">
  ${todas.length ? `<div class="filtro" id="filtro"><a href="#" data-f="">Todas</a>${todas.map(t => `<a href="#${slugDe(t)}" data-f="${slugDe(t)}">${esc(t)}</a>`).join('')}</div>` : ''}
  <ol class="lista" id="lista">${lista}</ol>
</section>
<script>{const f=()=>{const h=decodeURIComponent(location.hash.slice(1));document.querySelectorAll('#lista .fila').forEach(li=>{li.hidden=!!h&&!li.dataset.etq.split(' ').includes(h)});document.querySelectorAll('#filtro a').forEach(a=>a.toggleAttribute('aria-current',a.dataset.f===h))};addEventListener('hashchange',f);f()}</script>`;
fs.writeFileSync(path.join(SALIDA, 'index.html'), pagina({
  titulo: `${CFG.titulo} · IA desde la Educación Física`, descripcion: CFG.lema, actual: 'inicio', cuerpo: portada,
  cabecera: `<div class="cab-titulo portada"><h1>${esc(CFG.titulo)}</h1><p class="resumen">${esc(CFG.lema)}</p></div>`,
}));

// Páginas fijas (un .md en la raíz → una página con su enlace en el menú)
for (const [md, id, porDefecto] of [['sobre-mi.md', 'sobre', 'Sobre mí'], ['apps.md', 'apps', 'Mis apps'], ['libro-y-curso.md', 'libro', 'Libro y curso'], ['suscribirse.md', 'suscribirse', 'Suscríbete']]) {
  const origen = path.join(RAIZ, md);
  if (!fs.existsSync(origen)) continue;
  const { datos, cuerpo } = leerFrontmatter(fs.readFileSync(origen, 'utf8'));
  const titulo = datos.titulo || porDefecto;
  fs.writeFileSync(path.join(SALIDA, md.replace(/.md$/, '.html')), pagina({
    titulo: `${titulo} · ${CFG.titulo}`, descripcion: datos.resumen || CFG.lema, actual: id,
    cabecera: `<div class="cab-titulo"><h1>${esc(titulo)}</h1>${datos.resumen ? `<p class="resumen">${esc(datos.resumen)}</p>` : ''}</div>`,
    cuerpo: `<article class="entrada"><div class="prosa">${html(cuerpo)}</div></article>`,
  }));
}

// RSS
const base = CFG.url.replace(/\/?$/, '/');
const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>${esc(CFG.titulo)}</title><link>${base}</link><description>${esc(CFG.lema)}</description><language>${CFG.idioma}</language>
${entradas.filter(e => !e.borrador).slice(0, 20).map(e => `<item><title>${esc(e.titulo)}</title><link>${base}${e.slug}.html</link><guid>${base}${e.slug}.html</guid><pubDate>${new Date(e.fecha + 'T08:00:00Z').toUTCString()}</pubDate><description>${esc(e.resumen)}</description></item>`).join('\n')}
</channel></rss>`;
fs.writeFileSync(path.join(SALIDA, 'feed.xml'), rss);

for (const a of avisos) console.warn('Aviso:', a);
console.log(`Web generada en ${SALIDA}: ${entradas.length} entradas${CON_BORRADORES ? ' (con borradores)' : ''}.`);

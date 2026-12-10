---
titulo: Suscríbete
resumen: Recibe las entradas nuevas de EFinteligente sin redes sociales y sin dar tu correo.
---

La forma de seguir este blog es el **RSS**: un aviso automático que te llega cada vez que publico algo. No hace falta registrarse, no hay correos ni anuncios, y puedes dejarlo cuando quieras.

## Cómo hacerlo, en dos pasos

**1. Copia esta dirección:**

<div class="copiar">
<code id="dir-rss">https://oscarmestre2011.github.io/efinteligente/feed.xml</code>
<button type="button" id="btn-copiar">Copiar</button>
</div>

**2. Pégala en tu lector de noticias**, en la opción «Añadir fuente», «Seguir» o el signo **+**.

## ¿No tienes lector de noticias?

Es una app gratuita que junta en un solo sitio lo que publican los blogs y webs que sigues. Algunas:

- **En el móvil Android:** Feeder (también en F-Droid, sin cuentas ni Google).
- **En el iPhone o el Mac:** NetNewsWire.
- **En cualquier navegador:** Feedly o Inoreader (piden crear una cuenta).

Si te lías, no pasa nada: puedes volver por aquí de vez en cuando. Las entradas nuevas salen siempre las primeras en la [portada](index.html).

> Si abres directamente el [archivo RSS](feed.xml) verás una página de código. Es normal: no está pensado para leerse en el navegador, sino para que lo lea tu app.

<script>
document.getElementById('btn-copiar').addEventListener('click', async e => {
  const b = e.currentTarget, t = document.getElementById('dir-rss').textContent;
  try { await navigator.clipboard.writeText(t); b.textContent = '¡Copiada!'; }
  catch {
    getSelection().selectAllChildren(document.getElementById('dir-rss'));
    b.textContent = document.execCommand('copy') ? '¡Copiada!' : 'Selecciónala y cópiala';
  }
  setTimeout(() => b.textContent = 'Copiar', 2500);
});
</script>

/* ==========================================================================
   PÁGINA DEL CURSO · Progreso por módulo, continuar donde lo dejaste.
   Depende de window.DSH_MODULOS y window.DSH.progreso (nucleo.js).
   ========================================================================== */
(function () {
  "use strict";
  var DSH = window.DSH || {};
  var util = DSH.util || {};

  function el(tag, clase, texto) {
    var n = document.createElement(tag);
    if (clase) { n.className = clase; }
    if (texto !== undefined) { n.textContent = texto; }
    return n;
  }

  function progreso() {
    return DSH.progreso || {
      get: function (id) {
        try {
          var d = JSON.parse(localStorage.getItem("dsh.progreso") || "{}");
          return !!d[id];
        } catch (e) { return false; }
      },
      completadas: function (slug) {
        var n = 0;
        try {
          var d = JSON.parse(localStorage.getItem("dsh.progreso") || "{}");
          Object.keys(d).forEach(function (k) { if (d[k] && k.indexOf(slug + "#") === 0) { n++; } });
        } catch (e) {}
        return n;
      }
    };
  }

  function init() {
    var raiz = document.getElementById("mount-progreso");
    if (!raiz) { return; }
    var mods = window.DSH_MODULOS || [];
    if (!mods.length) {
      raiz.appendChild(el("p", "montaje__vacio", "El progreso estará disponible cuando se genere el curso."));
      return;
    }
    var p = progreso();
    var totalLecciones = 0, hechas = 0;
    mods.forEach(function (m) {
      totalLecciones += (m.lecciones || []).length;
      hechas += p.completadas(m.slug);
    });
    var pcGlobal = totalLecciones ? Math.round((hechas / totalLecciones) * 100) : 0;

    var resumen = el("div", "resumen-progreso");
    var anillo = el("div", "anillo-progreso");
    anillo.style.setProperty("--p", pcGlobal);
    var textoAnillo = el("span", null, pcGlobal + "%");
    anillo.appendChild(textoAnillo);
    resumen.appendChild(anillo);

    var bloqueTexto = el("div", "resumen-progreso__texto");
    bloqueTexto.appendChild(el("p", "resumen-progreso__titulo", "Tu progreso en el curso"));
    bloqueTexto.appendChild(el("p", "resumen-progreso__detalle", hechas + " de " + totalLecciones + " lecciones completadas. Se guarda en este navegador."));

    // continuar donde lo dejaste
    var continuar = null;
    for (var i = 0; i < mods.length && !continuar; i++) {
      var m = mods[i];
      for (var j = 0; j < (m.lecciones || []).length; j++) {
        var l = m.lecciones[j];
        if (!p.get(m.slug + "#" + l.id)) {
          continuar = { modulo: m, leccion: l };
          break;
        }
      }
    }
    if (continuar) {
      var enlace = el("a", "btn btn--primario", "Continuar: " + continuar.modulo.numero + ". " + continuar.modulo.titulo + " → " + continuar.leccion.numero + " " + continuar.leccion.titulo);
      enlace.href = continuar.modulo.slug + ".html#" + continuar.leccion.id;
      bloqueTexto.appendChild(enlace);
    } else {
      bloqueTexto.appendChild(el("p", null, "¡Curso completado! Repasa el proyecto final o vuelve a los módulos que más te hayan costado."));
    }
    resumen.appendChild(bloqueTexto);
    raiz.appendChild(resumen);

    var rejilla = el("div", "rejilla-progreso");
    mods.forEach(function (m) {
      var total = (m.lecciones || []).length;
      var completadas = p.completadas(m.slug);
      var pc = total ? Math.round((completadas / total) * 100) : 0;
      var tarjeta = el("a", "tarjeta-progreso");
      tarjeta.href = m.slug + ".html";
      var cab = el("div", "tarjeta-progreso__cab");
      cab.appendChild(el("span", "tarjeta-progreso__num", String(m.numero).padStart(2, "0")));
      cab.appendChild(el("span", "etiqueta", m.nivel || ""));
      tarjeta.appendChild(cab);
      tarjeta.appendChild(el("h3", null, m.titulo));
      var barra = el("div", "progreso__barra");
      var relleno = el("span");
      relleno.style.width = pc + "%";
      barra.appendChild(relleno);
      tarjeta.appendChild(barra);
      tarjeta.appendChild(el("p", "progreso__texto", pc + "% · " + completadas + " de " + total + " lecciones"));
      rejilla.appendChild(tarjeta);
    });
    raiz.appendChild(rejilla);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

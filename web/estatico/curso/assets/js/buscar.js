/* ==========================================================================
   BUSCADOR GLOBAL · Curso IA Generativa y Agéntica en Educación 2026
   Indexa window.DSH_INDICE. Atajo Ctrl/Cmd+K. Navegación por teclado.
   ========================================================================== */
(function () {
  "use strict";
  var DSH = window.DSH || {};
  var util = DSH.util || {
    qs: function (s, r) { return (r || document).querySelector(s); },
    qsa: function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); },
    escapar: function (t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); },
    normalizar: function (t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9ñç\s]/g, " ").replace(/\s+/g, " ").trim(); },
    debounce: function (fn, ms) { var t; return function () { var a = arguments, s = this; clearTimeout(t); t = setTimeout(function () { fn.apply(s, a); }, ms || 120); }; }
  };

  var INDICE = window.DSH_INDICE || [];
  if (!INDICE.length) { return; }

  var modal, entrada, resultados, totalEl, activo = -1, listaActual = [];

  function crearItem(entrada, pos) {
    var item = document.createElement("a");
    item.className = "buscador__item";
    item.href = entrada.url;
    item.id = "resultado-busqueda-" + pos;
    item.setAttribute("role", "option");
    item.setAttribute("aria-selected", "false");

    var tipo = document.createElement("span");
    tipo.className = "buscador__item--tipo";
    tipo.textContent = entrada.tipo + (entrada.padre ? " · " + entrada.padre : "");

    var titulo = document.createElement("span");
    titulo.className = "buscador__item--titulo";
    titulo.innerHTML = resaltar(entrada.titulo, ultimoTermino);

    item.appendChild(tipo);
    item.appendChild(titulo);
    if (entrada.texto) {
      var texto = document.createElement("span");
      texto.className = "buscador__item--texto";
      texto.innerHTML = resaltar(recortar(entrada.texto, 130), ultimoTermino);
      item.appendChild(texto);
    }
    item.addEventListener("mousemove", function () { marcar(pos); });
    return item;
  }

  function recortar(txt, n) {
    txt = String(txt || "");
    return txt.length > n ? txt.slice(0, n).replace(/\s+\S*$/, "") + "…" : txt;
  }

  var ultimoTermino = "";

  function resaltar(texto, termino) {
    var seguro = util.escapar(texto);
    if (!termino || termino.length < 2) { return seguro; }
    var palabras = termino.split(/\s+/).filter(function (p) { return p.length > 1; });
    palabras.forEach(function (p) {
      var esc = p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      try {
        seguro = seguro.replace(new RegExp("(" + esc + ")", "gi"), "<mark>$1</mark>");
      } catch (e) {}
    });
    return seguro;
  }

  function puntuar(entrada, terminos) {
    var titulo = util.normalizar(entrada.titulo);
    var texto = util.normalizar(entrada.texto || "");
    var padre = util.normalizar(entrada.padre || "");
    var total = 0;
    for (var i = 0; i < terminos.length; i++) {
      var t = terminos[i];
      var enTitulo = titulo.indexOf(t) !== -1;
      var enTexto = texto.indexOf(t) !== -1;
      var enPadre = padre.indexOf(t) !== -1;
      if (!enTitulo && !enTexto && !enPadre) { return 0; }
      if (enTitulo) { total += 8; }
      if (enPadre) { total += 2; }
      if (enTexto) { total += 1; }
      if (titulo.indexOf(t) === 0) { total += 6; }
    }
    return total;
  }

  function buscar(consulta) {
    var q = util.normalizar(consulta);
    ultimoTermino = q;
    if (!q) {
      listaActual = INDICE.slice(0, 12).map(function (e) { return { e: e, p: 0 }; });
    } else {
      var terminos = q.split(/\s+/).filter(Boolean);
      listaActual = INDICE
        .map(function (e) { return { e: e, p: puntuar(e, terminos) }; })
        .filter(function (x) { return x.p > 0; })
        .sort(function (a, b) { return b.p - a.p; })
        .slice(0, 22);
    }
    pintar();
    return listaActual.length;
  }

  function pintar() {
    resultados.innerHTML = "";
    if (!listaActual.length) {
      var vacio = document.createElement("p");
      vacio.className = "buscador__vacio";
      vacio.textContent = "No hay resultados. Prueba con otra palabra o revisa la ortografía.";
      resultados.appendChild(vacio);
      activo = -1;
      return;
    }
    listaActual.forEach(function (x, i) {
      var item = crearItem(x.e, i);
      item.addEventListener("click", function () { cerrar(); });
      resultados.appendChild(item);
    });
    activo = -1;
  }

  function marcar(pos) {
    var items = util.qsa(".buscador__item", resultados);
    if (!items.length) { return; }
    if (pos < 0) { pos = items.length - 1; }
    if (pos >= items.length) { pos = 0; }
    activo = pos;
    items.forEach(function (it, i) {
      it.classList.toggle("activo", i === pos);
      it.setAttribute("aria-selected", i === pos ? "true" : "false");
    });
    if (entrada) { entrada.setAttribute("aria-activedescendant", items[pos].id); }
    items[pos].scrollIntoView({ block: "nearest" });
  }

  function abrir() {
    if (!modal) { return; }
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    entrada.value = "";
    buscar("");
    setTimeout(function () { entrada.focus(); }, 30);
  }

  function cerrar() {
    if (!modal) { return; }
    modal.hidden = true;
    document.body.style.overflow = "";
    if (entrada) { entrada.setAttribute("aria-activedescendant", ""); }
  }

  function init() {
    modal = document.getElementById("buscador");
    entrada = document.getElementById("buscador-entrada");
    resultados = document.getElementById("buscador-resultados");
    totalEl = document.getElementById("buscador-total");
    if (!modal || !entrada || !resultados) { return; }
    if (totalEl) { totalEl.textContent = INDICE.length; }

    var disparadores = [document.getElementById("btn-buscar")];
    util.qsa("[data-abrir-buscador]").forEach(function (b) { disparadores.push(b); });
    disparadores.forEach(function (b) {
      if (b) { b.addEventListener("click", function (ev) { ev.preventDefault(); abrir(); }); }
    });

    util.qsa("[data-cerrar-buscador]").forEach(function (b) {
      b.addEventListener("click", cerrar);
    });

    var buscarDeb = util.debounce(function () { buscar(entrada.value); }, 110);
    entrada.addEventListener("input", buscarDeb);
    entrada.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowDown") { ev.preventDefault(); marcar(activo + 1); }
      else if (ev.key === "ArrowUp") { ev.preventDefault(); marcar(activo - 1); }
      else if (ev.key === "Enter") {
        var items = util.qsa(".buscador__item", resultados);
        if (activo >= 0 && items[activo]) { window.location.href = items[activo].href; }
        else if (items.length === 1) { window.location.href = items[0].href; }
      }
    });

    document.addEventListener("keydown", function (ev) {
      var esMac = /Mac|iPhone|iPad/.test(navigator.platform || "");
      if ((ev.ctrlKey || ev.metaKey) && (ev.key === "k" || ev.key === "K")) {
        ev.preventDefault();
        if (modal.hidden) { abrir(); } else { cerrar(); }
      }
      if (ev.key === "Escape" && !modal.hidden) { cerrar(); }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

/* ==========================================================================
   NÚCLEO · Curso IA Generativa y Agéntica en Educación 2026
   Tema, navegación, progreso, TOC, copiar prompts, animaciones.
   JavaScript clásico. Funciona desde file://. Sin dependencias.
   ========================================================================== */
(function () {
  "use strict";

  var DSH = (window.DSH = window.DSH || {});

  /* ---------- utilidades ---------- */
  var util = {
    qs: function (sel, raiz) { return (raiz || document).querySelector(sel); },
    qsa: function (sel, raiz) { return Array.prototype.slice.call((raiz || document).querySelectorAll(sel)); },
    el: function (tag, attrs, hijos) {
      var nodo = document.createElement(tag);
      if (attrs) {
        Object.keys(attrs).forEach(function (k) {
          if (k === "texto") { nodo.textContent = attrs[k]; }
          else if (k === "html") { nodo.innerHTML = attrs[k]; }
          else if (k === "clase") { nodo.className = attrs[k]; }
          else if (k === "datos") {
            Object.keys(attrs[k]).forEach(function (d) { nodo.dataset[d] = attrs[k][d]; });
          } else if (k.indexOf("on") === 0 && typeof attrs[k] === "function") {
            nodo.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
          } else { nodo.setAttribute(k, attrs[k]); }
        });
      }
      (hijos || []).forEach(function (h) {
        if (h === null || h === undefined) { return; }
        nodo.appendChild(typeof h === "string" ? document.createTextNode(h) : h);
      });
      return nodo;
    },
    escapar: function (txt) {
      return String(txt === null || txt === undefined ? "" : txt)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    },
    normalizar: function (txt) {
      return String(txt || "").toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9ñç\s]/g, " ").replace(/\s+/g, " ").trim();
    },
    debounce: function (fn, ms) {
      var t;
      return function () {
        var args = arguments, self = this;
        clearTimeout(t);
        t = setTimeout(function () { fn.apply(self, args); }, ms || 180);
      };
    },
    formatoFecha: function (fecha) {
      var m = /^(\d{4})(?:-(\d{2}))?$/.exec(String(fecha || ""));
      if (!m) { return String(fecha || ""); }
      var meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
        "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
      if (!m[2]) { return m[1]; }
      return meses[parseInt(m[2], 10) - 1] + " " + m[1];
    },
    aviso: function (mensaje) {
      var previo = util.qs(".copiado");
      if (previo) { previo.parentNode.removeChild(previo); }
      var nodo = util.el("div", { clase: "copiado", texto: mensaje, role: "status" });
      document.body.appendChild(nodo);
      requestAnimationFrame(function () { nodo.classList.add("visible"); });
      setTimeout(function () {
        nodo.classList.remove("visible");
        setTimeout(function () { if (nodo.parentNode) { nodo.parentNode.removeChild(nodo); } }, 250);
      }, 1800);
    },
    alPortapapeles: function (texto) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(texto);
      }
      return new Promise(function (resolve, reject) {
        var ta = document.createElement("textarea");
        ta.value = texto;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); resolve(); } catch (e) { reject(e); }
        document.body.removeChild(ta);
      });
    }
  };
  DSH.util = util;

  /* ---------- tema ---------- */
  function sistemaOscuro() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function aplicarTema(tema) {
    var html = document.documentElement;
    html.setAttribute("data-tema", tema);
    try { localStorage.setItem("dsh.tema", tema); } catch (e) {}
    var btn = util.qs("#btn-tema");
    if (btn) {
      var oscuro = tema === "oscuro" || (tema === "auto" && sistemaOscuro());
      btn.setAttribute("aria-label", oscuro ? "Activar tema claro" : "Activar tema oscuro");
      btn.title = oscuro ? "Tema claro" : "Tema oscuro";
    }
  }
  function initTema() {
    var guardado = "auto";
    try { guardado = localStorage.getItem("dsh.tema") || "auto"; } catch (e) {}
    aplicarTema(guardado);
    var btn = util.qs("#btn-tema");
    if (btn) {
      btn.addEventListener("click", function () {
        var actual = document.documentElement.getAttribute("data-tema") || "auto";
        var oscuroAhora = actual === "oscuro" || (actual === "auto" && sistemaOscuro());
        aplicarTema(oscuroAhora ? "claro" : "oscuro");
      });
    }
    DSH.tema = { aplicar: aplicarTema };
  }

  /* ---------- navegación ---------- */
  function initNav() {
    var btn = util.qs("#btn-menu");
    var nav = util.qs("#nav-principal");
    if (btn && nav) {
      btn.addEventListener("click", function () {
        var abierto = nav.classList.toggle("abierto");
        btn.setAttribute("aria-expanded", abierto ? "true" : "false");
      });
      nav.addEventListener("click", function (e) {
        if (e.target.tagName === "A") {
          nav.classList.remove("abierto");
          btn.setAttribute("aria-expanded", "false");
        }
      });
    }
    document.addEventListener("click", function (e) {
      util.qsa(".nav__desplegable[open]").forEach(function (d) {
        if (!d.contains(e.target)) { d.removeAttribute("open"); }
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        util.qsa(".nav__desplegable[open]").forEach(function (d) { d.removeAttribute("open"); });
        if (nav) {
          nav.classList.remove("abierto");
          if (btn) { btn.setAttribute("aria-expanded", "false"); }
        }
      }
    });
  }

  /* ---------- progreso ---------- */
  var CLAVE_PROGRESO = "dsh.progreso";

  function leerProgreso() {
    try {
      var datos = JSON.parse(localStorage.getItem(CLAVE_PROGRESO) || "{}");
      return datos && typeof datos === "object" ? datos : {};
    } catch (e) { return {}; }
  }
  function guardarProgreso(datos) {
    try { localStorage.setItem(CLAVE_PROGRESO, JSON.stringify(datos)); } catch (e) {}
  }

  var progreso = {
    get: function (id) { return !!leerProgreso()[id]; },
    set: function (id, valor) {
      var datos = leerProgreso();
      if (valor) { datos[id] = true; } else { delete datos[id]; }
      guardarProgreso(datos);
      document.dispatchEvent(new CustomEvent("dsh:progreso", { detail: { id: id, valor: !!valor } }));
      pintarProgreso();
    },
    toggle: function (id) { progreso.set(id, !progreso.get(id)); },
    total: function (slug) {
      var mods = window.DSH_MODULOS || [];
      for (var i = 0; i < mods.length; i++) {
        if (mods[i].slug === slug) { return (mods[i].lecciones || []).length; }
      }
      return util.qsa("[data-progreso^='" + slug + "#']").length;
    },
    completadas: function (slug) {
      var datos = leerProgreso(), n = 0, prefijo = slug + "#";
      Object.keys(datos).forEach(function (k) {
        if (datos[k] && k.indexOf(prefijo) === 0) { n++; }
      });
      return n;
    },
    porcentajeModulo: function (slug) {
      var total = progreso.total(slug);
      if (!total) { return 0; }
      return Math.round((progreso.completadas(slug) / total) * 100);
    },
    porcentajeCurso: function () {
      var mods = window.DSH_MODULOS || [], total = 0, hechas = 0;
      mods.forEach(function (m) {
        total += (m.lecciones || []).length;
        hechas += progreso.completadas(m.slug);
      });
      return total ? Math.round((hechas / total) * 100) : 0;
    },
    evento: function (cb) { document.addEventListener("dsh:progreso", cb); }
  };
  DSH.progreso = progreso;

  function pintarProgreso() {
    util.qsa("[data-progreso]").forEach(function (btn) {
      var id = btn.getAttribute("data-progreso");
      btn.setAttribute("aria-pressed", progreso.get(id) ? "true" : "false");
    });
    util.qsa("[data-progreso-modulo]").forEach(function (caja) {
      var slug = caja.getAttribute("data-progreso-modulo");
      var pc = progreso.porcentajeModulo(slug);
      var barra = util.qs(".progreso__barra span", caja);
      var texto = util.qs(".progreso__texto", caja);
      if (barra) { barra.style.width = pc + "%"; }
      if (texto) {
        var total = progreso.total(slug);
        var frase = progreso.completadas(slug) + " de " + total + " lecciones";
        texto.textContent = total ? frase : "Sin lecciones";
      }
    });
  }

  function initProgreso() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-progreso]") : null;
      if (btn) {
        e.preventDefault();
        progreso.toggle(btn.getAttribute("data-progreso"));
      }
    });
    pintarProgreso();
  }

  /* ---------- TOC + scrollspy + barra de lectura ---------- */
  function initTOC() {
    var enlaces = util.qsa("[data-toc]");
    if (!enlaces.length) { return; }
    var secciones = enlaces.map(function (a) {
      var id = a.getAttribute("data-toc");
      return document.getElementById(id);
    }).filter(Boolean);
    if (!secciones.length) { return; }

    var activo = null;
    function marcar(id) {
      if (activo === id) { return; }
      activo = id;
      enlaces.forEach(function (a) {
        a.classList.toggle("activo", a.getAttribute("data-toc") === id);
      });
    }
    if ("IntersectionObserver" in window) {
      var observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (ent) {
          if (ent.isIntersecting) { marcar(ent.target.id); }
        });
      }, { rootMargin: "-90px 0px -60% 0px", threshold: 0 });
      secciones.forEach(function (s) { observador.observe(s); });
      marcar(secciones[0].id);
    }
  }

  function initLectura() {
    var barra = util.qs("#progreso-lectura");
    var articulo = util.qs("#articulo");
    if (!barra || !articulo) { return; }
    var pendiente = false;
    function actualizar() {
      var rect = articulo.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var avance = total > 0 ? (-rect.top / total) * 100 : 100;
      barra.style.width = Math.max(0, Math.min(100, avance)) + "%";
      pendiente = false;
    }
    window.addEventListener("scroll", function () {
      if (!pendiente) { pendiente = true; requestAnimationFrame(actualizar); }
    }, { passive: true });
    actualizar();
  }

  /* ---------- copiar prompts ---------- */
  function initCopiar() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-copiar]") : null;
      if (!btn) { return; }
      var caja = btn.closest(".prompt") || btn.closest("[data-prompt]");
      var texto = "";
      if (caja) {
        var pre = caja.querySelector(".prompt__texto, .tarjeta-prompt__texto");
        texto = pre ? pre.textContent : caja.textContent;
      }
      util.alPortapapeles(texto).then(function () {
        var original = btn.textContent;
        btn.textContent = "¡Copiado!";
        setTimeout(function () { btn.textContent = original; }, 1600);
        util.aviso("Prompt copiado al portapapeles");
      }).catch(function () {
        util.aviso("No se pudo copiar: selecciona el texto manualmente");
      });
    });
  }

  /* ---------- animaciones de entrada ---------- */
  function initRevelar() {
    var nodos = util.qsa("[data-revelar]");
    if (!nodos.length) { return; }
    if (!("IntersectionObserver" in window)) {
      nodos.forEach(function (n) { n.classList.add("visible"); });
      return;
    }
    var obs = new IntersectionObserver(function (entradas, o) {
      entradas.forEach(function (ent) {
        if (ent.isIntersecting) {
          ent.target.classList.add("visible");
          o.unobserve(ent.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    nodos.forEach(function (n) { obs.observe(n); });
  }

  /* ---------- arranque ---------- */
  function arrancar() {
    initTema();
    initNav();
    initProgreso();
    initTOC();
    initLectura();
    initCopiar();
    initRevelar();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", arrancar);
  } else {
    arrancar();
  }
})();


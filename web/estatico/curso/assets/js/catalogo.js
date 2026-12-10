/* ==========================================================================
   CATÁLOGOS · Curso IA Generativa y Agéntica en Educación 2026
   Monta y filtra: catálogo de herramientas, biblioteca de prompts,
   proyectos reales, radar de novedades y glosario.
   ========================================================================== */
(function () {
  "use strict";
  var DSH = window.DSH || {};
  var util = DSH.util || {
    qs: function (s, r) { return (r || document).querySelector(s); },
    qsa: function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); },
    normalizar: function (t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9ñç\s]/g, " ").replace(/\s+/g, " ").trim(); },
    debounce: function (fn, ms) { var t; return function () { var a = arguments, s = this; clearTimeout(t); t = setTimeout(function () { fn.apply(s, a); }, ms || 140); }; },
    escapar: function (t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); },
    alPortapapeles: function (t) { return navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject(); },
    aviso: function (m) { var n = document.createElement("div"); n.className = "copiado visible"; n.textContent = m; document.body.appendChild(n); setTimeout(function () { n.remove(); }, 1800); }
  };

  function el(tag, clase, texto) {
    var n = document.createElement(tag);
    if (clase) { n.className = clase; }
    if (texto !== undefined && texto !== null) { n.textContent = texto; }
    return n;
  }
  function etiqueta(texto, variante) {
    var n = el("span", "etiqueta" + (variante ? " etiqueta--" + variante : ""), texto);
    return n;
  }
  function unicos(lista) {
    var vistos = {};
    return lista.filter(function (x) {
      var k = util.normalizar(x);
      if (vistos[k]) { return false; }
      vistos[k] = true;
      return true;
    }).sort(function (a, b) { return String(a).localeCompare(String(b), "es"); });
  }

  /* Barra de filtros reutilizable */
  function crearBarra(padre, cfg) {
    var estado = { texto: "", claves: {} };
    var barra = el("div", "filtros");
    var entrada = el("input");
    entrada.type = "search";
    entrada.placeholder = cfg.placeholder || "Buscar…";
    entrada.setAttribute("aria-label", cfg.placeholder || "Buscar");
    entrada.addEventListener("input", util.debounce(function () {
      estado.texto = entrada.value;
      cfg.alCambiar(estado);
    }, 120));
    barra.appendChild(entrada);

    (cfg.grupos || []).forEach(function (g) {
      var grupo = el("div", "filtros__grupo");
      grupo.appendChild(el("span", "filtros__etiqueta", g.etiqueta));
      if (g.tipo === "select") {
        var sel = el("select");
        sel.setAttribute("aria-label", g.etiqueta);
        var opTodos = el("option", null, g.etiqueta + ": todos");
        opTodos.value = "";
        sel.appendChild(opTodos);
        g.valores.forEach(function (v) {
          var o = el("option", null, v);
          o.value = v;
          sel.appendChild(o);
        });
        sel.addEventListener("change", function () {
          estado.claves[g.clave] = sel.value;
          cfg.alCambiar(estado);
        });
        grupo.appendChild(sel);
        g._sel = sel;
      } else {
        g.valores.forEach(function (v) {
          var chip = el("button", "chip", v);
          chip.type = "button";
          chip.setAttribute("aria-pressed", "false");
          chip.addEventListener("click", function () {
            var yaActivo = estado.claves[g.clave] === v;
            estado.claves[g.clave] = yaActivo ? "" : v;
            util.qsa(".chip", grupo).forEach(function (c) {
              c.classList.remove("chip--activo");
              c.setAttribute("aria-pressed", "false");
            });
            if (!yaActivo) {
              chip.classList.add("chip--activo");
              chip.setAttribute("aria-pressed", "true");
            }
            cfg.alCambiar(estado);
          });
          grupo.appendChild(chip);
        });
      }
      barra.appendChild(grupo);
    });

    var contador = el("span", "filtros__contador");
    barra.appendChild(contador);

    var limpiar = el("button", "btn btn--mini", "Limpiar");
    limpiar.type = "button";
    limpiar.addEventListener("click", function () {
      entrada.value = "";
      estado.texto = "";
      estado.claves = {};
      util.qsa(".chip--activo", barra).forEach(function (c) {
        c.classList.remove("chip--activo");
        c.setAttribute("aria-pressed", "false");
      });
      util.qsa("select", barra).forEach(function (s) { s.value = ""; });
      cfg.alCambiar(estado);
    });
    barra.appendChild(limpiar);

    padre.appendChild(barra);
    return { estado: estado, contador: contador };
  }

  function textoCompleto(objeto) {
    return util.normalizar(Object.keys(objeto).filter(function (k) {
      return typeof objeto[k] === "string";
    }).map(function (k) { return objeto[k]; }).join(" "));
  }

  function montaje(id) {
    var raiz = document.getElementById(id);
    if (!raiz) { return null; }
    raiz.innerHTML = "";
    return raiz;
  }

  /* ---------------- Catálogo de herramientas ---------------- */
  function renderHerramientas() {
    var raiz = montaje("mount-catalogo");
    if (!raiz) { return; }
    var datos = window.DSH_HERRAMIENTAS || [];
    if (!datos.length) { raiz.appendChild(el("p", "montaje__vacio", "El catálogo de herramientas estará disponible en la próxima actualización.")); return; }
    var favoritos = leerFavoritos("dsh.favoritos.herramientas");
    var rejilla = el("div", "rejilla-tarjetas");

    var barra = crearBarra(raiz, {
      placeholder: "Buscar herramienta, uso o limitación…",
      grupos: [
        { clave: "cat", etiqueta: "Categoría", valores: unicos(datos.map(function (d) { return d.categoria || "Otras"; })) },
        { clave: "coste", etiqueta: "Coste", valores: unicos(datos.map(function (d) { return d.coste || ""; }).filter(Boolean)) },
        { clave: "etapa", etiqueta: "Etapa", tipo: "select", valores: unicos(datos.map(function (d) { return d.etapa || ""; }).filter(Boolean)) },
        { clave: "fav", etiqueta: "Favoritas", valores: ["Solo favoritas"] }
      ],
      alCambiar: pintar
    });
    raiz.appendChild(rejilla);

    function pintar() {
      var f = barra.estado;
      var q = util.normalizar(f.texto);
      rejilla.innerHTML = "";
      var filtradas = datos.filter(function (d) {
        if (f.claves.cat && d.categoria !== f.claves.cat) { return false; }
        if (f.claves.coste && d.coste !== f.claves.coste) { return false; }
        if (f.claves.etapa && d.etapa !== f.claves.etapa) { return false; }
        if (f.claves.fav && favoritos.indexOf(d.nombre) === -1) { return false; }
        if (q && textoCompleto(d).indexOf(q) === -1) { return false; }
        return true;
      }).sort(function (a, b) {
        if (!!b.destacado !== !!a.destacado) { return b.destacado ? 1 : -1; }
        return (b.valoracion || 0) - (a.valoracion || 0) || String(a.nombre).localeCompare(String(b.nombre), "es");
      });
      barra.contador.textContent = filtradas.length + " de " + datos.length;
      if (!filtradas.length) { rejilla.appendChild(el("p", "montaje__vacio", "Ninguna herramienta coincide con estos filtros.")); return; }
      filtradas.forEach(function (d) { rejilla.appendChild(tarjetaHerramienta(d)); });
    }

    function tarjetaHerramienta(d) {
      var c = el("article", "ficha-herramienta");
      var cab = el("div", "ficha-herramienta__cab");
      var h3 = el("h3");
      var enlace = el("a", null, d.nombre || "Herramienta");
      enlace.href = d.url || "#";
      enlace.target = "_blank";
      enlace.rel = "noopener nofollow";
      h3.appendChild(enlace);
      cab.appendChild(h3);
      var fav = el("button", "favorito", "★");
      fav.type = "button";
      fav.title = "Guardar en favoritas";
      fav.setAttribute("aria-label", "Guardar " + d.nombre + " en favoritas");
      fav.setAttribute("aria-pressed", favoritos.indexOf(d.nombre) !== -1 ? "true" : "false");
      fav.addEventListener("click", function () {
        favoritos = alternarFavorito("dsh.favoritos.herramientas", d.nombre, favoritos);
        fav.setAttribute("aria-pressed", favoritos.indexOf(d.nombre) !== -1 ? "true" : "false");
        pintar();
      });
      cab.appendChild(fav);
      c.appendChild(cab);

      var etiquetas = el("div", "meta");
      if (d.categoria) { etiquetas.appendChild(etiqueta(d.categoria, "violeta")); }
      if (d.coste) { etiquetas.appendChild(etiqueta(d.coste, d.coste === "Gratis" ? "verde" : (d.coste === "Freemium" ? "ambar" : ""))); }
      if (d.novedad && d.novedad !== "—") { etiquetas.appendChild(etiqueta("Novedad 2026", "ambar")); }
      c.appendChild(etiquetas);

      if (d.descripcion) { c.appendChild(el("p", null, d.descripcion)); }
      if (d.para_que) { c.appendChild(el("p", null, "Para qué sirve: " + d.para_que)); }

      var detalle = el("div", "ficha-herramienta__detalle");
      if (d.etapa) { detalle.appendChild(linea("Etapa", d.etapa)); }
      if (d.idioma && d.idioma !== "—") { detalle.appendChild(linea("Idiomas", d.idioma)); }
      if (d.limitaciones && d.limitaciones !== "—") { detalle.appendChild(linea("Límites", d.limitaciones)); }
      if (d.alternativa && d.alternativa !== "—") { detalle.appendChild(linea("Alternativa", d.alternativa)); }
      if (d.privacidad) { detalle.appendChild(linea("Privacidad", d.privacidad)); }
      if (d.novedad && d.novedad !== "—") { detalle.appendChild(linea("Novedad", d.novedad)); }
      c.appendChild(detalle);

      var pie = el("div", "ficha-herramienta__pie");
      var estrellas = el("span", "estrellas", estrellasTexto(d.valoracion || 0));
      estrellas.title = "Valoración del curso: " + (d.valoracion || "sin dato") + "/5";
      pie.appendChild(estrellas);
      var ver = el("a", "btn btn--mini", "Abrir herramienta ↗");
      ver.href = d.url || "#";
      ver.target = "_blank";
      ver.rel = "noopener nofollow";
      pie.appendChild(ver);
      c.appendChild(pie);
      return c;
    }

    pintar();
  }

  function linea(etiquetaTxt, valor) {
    var p = el("p");
    var strong = el("strong", null, etiquetaTxt + ": ");
    p.appendChild(strong);
    p.appendChild(document.createTextNode(valor));
    return p;
  }
  function estrellasTexto(n) {
    n = Math.max(0, Math.min(5, n));
    return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n);
  }
  function leerFavoritos(clave) {
    try { return JSON.parse(localStorage.getItem(clave) || "[]"); } catch (e) { return []; }
  }
  function alternarFavorito(clave, valor, lista) {
    var i = lista.indexOf(valor);
    if (i === -1) { lista.push(valor); } else { lista.splice(i, 1); }
    try { localStorage.setItem(clave, JSON.stringify(lista)); } catch (e) {}
    return lista;
  }

  /* ---------------- Biblioteca de prompts ---------------- */
  function renderPrompts() {
    var raiz = montaje("mount-prompts");
    if (!raiz) { return; }
    var datos = window.DSH_PROMPTS || [];
    if (!datos.length) { raiz.appendChild(el("p", "montaje__vacio", "La biblioteca de prompts estará disponible en la próxima actualización.")); return; }
    var rejilla = el("div", "rejilla-tarjetas");

    var barra = crearBarra(raiz, {
      placeholder: "Buscar por objetivo, materia o técnica…",
      grupos: [
        { clave: "cat", etiqueta: "Categoría", valores: unicos(datos.map(function (d) { return d.categoria || ""; }).filter(Boolean)) },
        { clave: "nivel", etiqueta: "Nivel", tipo: "select", valores: unicos(datos.map(function (d) { return d.nivel || ""; }).filter(Boolean)) },
        { clave: "etapa", etiqueta: "Etapa", tipo: "select", valores: unicos(datos.map(function (d) { return d.etapa || ""; }).filter(Boolean)) }
      ],
      alCambiar: pintar
    });
    raiz.appendChild(rejilla);

    function pintar() {
      var f = barra.estado, q = util.normalizar(f.texto);
      rejilla.innerHTML = "";
      var filtrados = datos.filter(function (d) {
        if (f.claves.cat && d.categoria !== f.claves.cat) { return false; }
        if (f.claves.nivel && d.nivel !== f.claves.nivel) { return false; }
        if (f.claves.etapa && d.etapa !== f.claves.etapa) { return false; }
        if (q && textoCompleto(d).indexOf(q) === -1) { return false; }
        return true;
      });
      barra.contador.textContent = filtrados.length + " de " + datos.length;
      if (!filtrados.length) { rejilla.appendChild(el("p", "montaje__vacio", "Ningún prompt coincide con estos filtros.")); return; }
      filtrados.forEach(function (d) { rejilla.appendChild(tarjetaPrompt(d)); });
    }

    function tarjetaPrompt(d) {
      var c = el("article", "tarjeta-prompt");
      c.setAttribute("data-prompt", "1");
      var cab = el("div", "tarjeta-prompt__cab");
      var h3 = el("h3", null, d.titulo || "Prompt");
      cab.appendChild(h3);
      var copiar = el("button", "btn btn--mini", "Copiar");
      copiar.type = "button";
      copiar.setAttribute("data-copiar", "");
      cab.appendChild(copiar);
      c.appendChild(cab);

      var meta = el("div", "meta");
      if (d.categoria) { meta.appendChild(etiqueta(d.categoria, "violeta")); }
      if (d.nivel) { meta.appendChild(etiqueta(d.nivel)); }
      if (d.etapa) { meta.appendChild(etiqueta(d.etapa)); }
      c.appendChild(meta);

      if (d.objetivo) { c.appendChild(el("p", null, d.objetivo)); }
      var pre = el("pre", "tarjeta-prompt__texto", d.prompt || "");
      pre.setAttribute("aria-label", "Texto del prompt");
      c.appendChild(pre);

      var ver = el("button", "btn btn--mini", "Ver completo");
      ver.type = "button";
      ver.addEventListener("click", function () {
        var abierta = c.classList.toggle("tarjeta-prompt--abierta");
        ver.textContent = abierta ? "Contraer" : "Ver completo";
      });
      c.appendChild(ver);

      if (d.variables && d.variables.length) {
        var vars = el("div", "tarjeta-prompt__variables");
        vars.appendChild(el("span", "filtros__etiqueta", "Variables"));
        d.variables.forEach(function (v) {
          vars.appendChild(el("code", null, "{" + v + "}"));
        });
        c.appendChild(vars);
      }
      if (d.salida) { c.appendChild(el("p", null, "Salida esperada: " + d.salida)); }
      if (d.consejo) { c.appendChild(el("p", null, "Consejo de verificación: " + d.consejo)); }
      return c;
    }

    pintar();
  }

  /* ---------------- Proyectos reales ---------------- */
  function renderProyectos() {
    var raiz = montaje("mount-proyectos");
    if (!raiz) { return; }
    var datos = window.DSH_PROYECTOS || [];
    if (!datos.length) { raiz.appendChild(el("p", "montaje__vacio", "Los proyectos estarán disponibles en la próxima actualización.")); return; }
    var rejilla = el("div", "rejilla-tarjetas");

    var barra = crearBarra(raiz, {
      placeholder: "Buscar proyecto, país o herramienta…",
      grupos: [
        { clave: "pais", etiqueta: "País", tipo: "select", valores: unicos(datos.map(function (d) { return d.pais || ""; }).filter(Boolean)) },
        { clave: "ambito", etiqueta: "Etapa", tipo: "select", valores: unicos(datos.map(function (d) { return d.ambito || ""; }).filter(Boolean)) },
        { clave: "tipo", etiqueta: "Tipo", tipo: "select", valores: unicos(datos.map(function (d) { return d.tipo || ""; }).filter(Boolean)) }
      ],
      alCambiar: pintar
    });
    raiz.appendChild(rejilla);

    function pintar() {
      var f = barra.estado, q = util.normalizar(f.texto);
      rejilla.innerHTML = "";
      var filtrados = datos.filter(function (d) {
        if (f.claves.pais && d.pais !== f.claves.pais) { return false; }
        if (f.claves.ambito && d.ambito !== f.claves.ambito) { return false; }
        if (f.claves.tipo && d.tipo !== f.claves.tipo) { return false; }
        if (q && textoCompleto(d).indexOf(q) === -1) { return false; }
        return true;
      });
      barra.contador.textContent = filtrados.length + " de " + datos.length;
      if (!filtrados.length) { rejilla.appendChild(el("p", "montaje__vacio", "Ningún proyecto coincide con estos filtros.")); return; }
      filtrados.forEach(function (d) { rejilla.appendChild(tarjetaProyecto(d)); });
    }

    function tarjetaProyecto(d) {
      var c = el("article", "tarjeta-proyecto");
      var cab = el("div", "tarjeta-proyecto__cab");
      var h3 = el("h3");
      if (d.url) {
        var a = el("a", null, d.nombre || "Proyecto");
        a.href = d.url;
        a.target = "_blank";
        a.rel = "noopener nofollow";
        h3.appendChild(a);
      } else { h3.textContent = d.nombre || "Proyecto"; }
      cab.appendChild(h3);
      c.appendChild(cab);

      var meta = el("div", "meta");
      if (d.pais) { meta.appendChild(etiqueta(d.pais, "ambar")); }
      if (d.ambito) { meta.appendChild(etiqueta(d.ambito, "violeta")); }
      if (d.tipo) { meta.appendChild(etiqueta(d.tipo)); }
      if (d.anio) { meta.appendChild(el("span", null, d.anio)); }
      c.appendChild(meta);
      if (d.resumen) { c.appendChild(el("p", null, d.resumen)); }

      var detalle = el("details", "proyecto__mas");
      var resumen = el("summary", null, "Qué hicieron y qué resultados obtuvieron");
      detalle.appendChild(resumen);
      if (d.que_hizo) { detalle.appendChild(linea("Implementación", d.que_hizo)); }
      if (d.resultados) { detalle.appendChild(linea("Resultados", d.resultados)); }
      if (d.lecciones) { detalle.appendChild(linea("Lección transferible", d.lecciones)); }
      if (d.herramientas && d.herramientas.length) {
        var chips = el("div", "chips");
        d.herramientas.forEach(function (h) { chips.appendChild(el("span", "chip", h)); });
        detalle.appendChild(chips);
      }
      if (d.fuente) { detalle.appendChild(linea("Fuente", d.fuente)); }
      c.appendChild(detalle);

      var pie = el("div", "tarjeta-proyecto__pie");
      if (d.url) {
        var ver = el("a", "btn btn--mini", "Ver documentación ↗");
        ver.href = d.url;
        ver.target = "_blank";
        ver.rel = "noopener nofollow";
        pie.appendChild(ver);
      }
      c.appendChild(pie);
      return c;
    }

    pintar();
  }

  /* ---------------- Radar de novedades ---------------- */
  function renderRadar() {
    var raiz = montaje("mount-radar");
    if (!raiz) { return; }
    var datos = (window.DSH_RADAR || []).slice().sort(function (a, b) {
      return String(b.fecha || "").localeCompare(String(a.fecha || ""));
    });
    if (!datos.length) { raiz.appendChild(el("p", "montaje__vacio", "El radar estará disponible en la próxima actualización.")); return; }
    var caja = el("div");

    var barra = crearBarra(raiz, {
      placeholder: "Buscar novedad, organismo o tema…",
      grupos: [
        { clave: "tipo", etiqueta: "Tipo", valores: unicos(datos.map(function (d) { return d.tipo || ""; }).filter(Boolean)) },
        { clave: "ambito", etiqueta: "Ámbito", tipo: "select", valores: unicos(datos.map(function (d) { return d.ambito || ""; }).filter(Boolean)) }
      ],
      alCambiar: pintar
    });
    raiz.appendChild(caja);

    function pintar() {
      var f = barra.estado, q = util.normalizar(f.texto);
      caja.innerHTML = "";
      var filtrados = datos.filter(function (d) {
        if (f.claves.tipo && d.tipo !== f.claves.tipo) { return false; }
        if (f.claves.ambito && d.ambito !== f.claves.ambito) { return false; }
        if (q && textoCompleto(d).indexOf(q) === -1) { return false; }
        return true;
      });
      barra.contador.textContent = filtrados.length + " de " + datos.length;
      if (!filtrados.length) { caja.appendChild(el("p", "montaje__vacio", "Ninguna novedad coincide con estos filtros.")); return; }
      var anioActual = null, lista = null;
      filtrados.forEach(function (d) {
        var anio = String(d.fecha || "").slice(0, 4) || "Sin fecha";
        if (anio !== anioActual) {
          anioActual = anio;
          caja.appendChild(el("p", "anio", anio));
          lista = el("div", "linea-tiempo");
          caja.appendChild(lista);
        }
        var hito = el("article", "hito");
        var fechaTxt = util.formatoFecha ? util.formatoFecha(d.fecha) : d.fecha;
        hito.appendChild(el("span", "hito__fecha", fechaTxt || d.fecha || ""));
        hito.appendChild(el("span", "hito__titulo", d.titulo || ""));
        if (d.resumen) { hito.appendChild(el("span", "hito__resumen", d.resumen)); }
        if (d.por_que_importa) { hito.appendChild(el("span", "hito__resumen", "Por qué importa: " + d.por_que_importa)); }
        var pie = el("span", "hito__pie");
        if (d.tipo) { pie.appendChild(etiqueta(d.tipo, "ambar")); }
        if (d.ambito) { pie.appendChild(etiqueta(d.ambito, "violeta")); }
        if (d.url) {
          var a = el("a", null, "Fuente ↗");
          a.href = d.url;
          a.target = "_blank";
          a.rel = "noopener nofollow";
          pie.appendChild(a);
        }
        hito.appendChild(pie);
        lista.appendChild(hito);
      });
    }

    pintar();
  }

  /* ---------------- Glosario ---------------- */
  function renderGlosario() {
    var raiz = montaje("mount-glosario");
    if (!raiz) { return; }
    var datos = window.DSH_GLOSARIO || [];
    if (!datos.length) { raiz.appendChild(el("p", "montaje__vacio", "El glosario estará disponible en la próxima actualización.")); return; }
    var caja = el("div", "glosario");

    var barra = crearBarra(raiz, {
      placeholder: "Buscar término o definición…",
      grupos: [
        { clave: "cat", etiqueta: "Categoría", valores: unicos(datos.map(function (d) { return d.categoria || ""; }).filter(Boolean)) }
      ],
      alCambiar: pintar
    });
    raiz.appendChild(caja);

    function pintar() {
      var f = barra.estado, q = util.normalizar(f.texto);
      caja.innerHTML = "";
      var filtrados = datos.filter(function (d) {
        if (f.claves.cat && d.categoria !== f.claves.cat) { return false; }
        if (q && textoCompleto(d).indexOf(q) === -1) { return false; }
        return true;
      });
      barra.contador.textContent = filtrados.length + " de " + datos.length;
      if (!filtrados.length) { caja.appendChild(el("p", "montaje__vacio", "Ningún término coincide con estos filtros.")); return; }
      var letraActual = "";
      filtrados.forEach(function (d) {
        var letra = String(d.termino || "").charAt(0).toUpperCase();
        if (letra !== letraActual) {
          letraActual = letra;
          caja.appendChild(el("p", "glosario-letra", letra));
        }
        var detalle = el("div", "termino");
        detalle.setAttribute("data-abierto", "false");
        var boton = el("button", "termino__boton");
        boton.type = "button";
        boton.setAttribute("aria-expanded", "false");
        boton.appendChild(el("span", "termino__nombre", d.termino || ""));
        if (d.categoria) { boton.appendChild(el("span", "termino__categoria", d.categoria)); }
        var panel = el("div", "termino__panel");
        panel.hidden = true;
        if (d.definicion) { panel.appendChild(el("p", null, d.definicion)); }
        if (d.ejemplo) { panel.appendChild(el("p", "termino__ejemplo", "Ejemplo: " + d.ejemplo)); }
        if (d.relacionado && d.relacionado.length) {
          var rel = el("p", null, "Relacionado: " + d.relacionado.join(" · "));
          panel.appendChild(rel);
        }
        boton.addEventListener("click", function () {
          var abierto = detalle.getAttribute("data-abierto") === "true";
          detalle.setAttribute("data-abierto", abierto ? "false" : "true");
          boton.setAttribute("aria-expanded", abierto ? "false" : "true");
          panel.hidden = abierto;
        });
        detalle.appendChild(boton);
        detalle.appendChild(panel);
        caja.appendChild(detalle);
      });
    }

    pintar();
  }

  function init() {
    renderHerramientas();
    renderPrompts();
    renderProyectos();
    renderRadar();
    renderGlosario();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();


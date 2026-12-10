/* ==========================================================================
   MOTOR DE QUIZ · Curso IA Generativa y Agéntica en Educación 2026
   - Tests de módulo: #quiz-modulo[data-modulo]
   - Examen final: #mount-quiz-final
   Guarda resultados en localStorage["dsh.quiz"].
   ========================================================================== */
(function () {
  "use strict";
  var DSH = window.DSH || {};
  var util = DSH.util || {
    qs: function (s, r) { return (r || document).querySelector(s); },
    qsa: function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); },
    escapar: function (t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  };
  var CLAVE = "dsh.quiz";
  var DATOS = window.DSH_QUIZ || {};

  function leer() {
    try {
      var d = JSON.parse(localStorage.getItem(CLAVE) || "{}");
      return d && typeof d === "object" ? d : {};
    } catch (e) { return {}; }
  }
  function guardar(obj) {
    try { localStorage.setItem(CLAVE, JSON.stringify(obj)); } catch (e) {}
  }
  function el(tag, clase, texto) {
    var n = document.createElement(tag);
    if (clase) { n.className = clase; }
    if (texto !== undefined) { n.textContent = texto; }
    return n;
  }
  function mejorPrevio(clave) {
    var d = leer();
    return d[clave] || null;
  }

  function crearMotor(contenedor, preguntas, opciones) {
    opciones = opciones || {};
    var total = preguntas.length;
    var indice = 0, aciertos = 0, respondidas = [];
    var terminado = false;

    function limpiar() { while (contenedor.firstChild) { contenedor.removeChild(contenedor.firstChild); } }

    function cabecera() {
      var cab = el("div", "quiz__cab");
      var t = el("p", "quiz__titulo", opciones.titulo || "Test");
      var prog = el("p", "quiz__progreso", "Pregunta " + (indice + 1) + " de " + total);
      cab.appendChild(t);
      cab.appendChild(prog);
      return cab;
    }

    function barra() {
      var b = el("div", "quiz__barra");
      var s = el("span");
      s.style.width = Math.round((indice / total) * 100) + "%";
      b.appendChild(s);
      return b;
    }

    function pintarPregunta() {
      limpiar();
      var q = preguntas[indice];
      if (!q) { pintarResultado(); return; }
      contenedor.appendChild(cabecera());
      contenedor.appendChild(barra());

      var bloque = el("div", "quiz__pregunta");
      var enunciado = el("p", "quiz__enunciado");
      enunciado.textContent = (q.modulo ? "Módulo " + q.modulo + " · " : "") + q.pregunta;
      bloque.appendChild(enunciado);

      var opcionesBox = el("div", "quiz__opciones");
      opcionesBox.setAttribute("role", "group");
      opcionesBox.setAttribute("aria-label", "Opciones de respuesta");
      var letras = "ABCDEFGH";
      var botones = [];
      q.opciones.forEach(function (texto, i) {
        var b = el("button", "quiz__opcion");
        b.type = "button";
        b.setAttribute("data-indice", i);
        var letra = el("span", "quiz__letra", letras.charAt(i));
        var txt = document.createElement("span");
        txt.textContent = texto;
        b.appendChild(letra);
        b.appendChild(txt);
        b.addEventListener("click", function () { responder(i, botones, q, bloque); });
        botones.push(b);
        opcionesBox.appendChild(b);
      });
      bloque.appendChild(opcionesBox);
      contenedor.appendChild(bloque);
      var foco = opcionesBox.querySelector("button");
      if (foco) { foco.focus({ preventScroll: true }); }
    }

    function responder(elegida, botones, q, bloque) {
      if (bloque.dataset.respondida === "true") { return; }
      bloque.dataset.respondida = "true";
      var correcta = elegida === q.correcta;
      if (correcta) { aciertos++; }
      respondidas.push({ pregunta: q.pregunta, elegida: elegida, correcta: q.correcta, acierto: correcta, explicacion: q.explicacion || "" });
      botones.forEach(function (b, i) {
        b.disabled = true;
        if (i === q.correcta) { b.classList.add("quiz__opcion--correcta"); }
        if (i === elegida && !correcta) { b.classList.add("quiz__opcion--incorrecta"); }
        if (i === elegida) { b.setAttribute("aria-pressed", "true"); }
      });
      var fb = el("div", "quiz__feedback " + (correcta ? "quiz__feedback--bien" : "quiz__feedback--mal"));
      fb.setAttribute("role", "status");
      var p = el("p");
      p.textContent = (correcta ? "Correcto. " : "No es correcta. ") + (q.explicacion || "");
      fb.appendChild(p);
      bloque.appendChild(fb);

      var nav = el("div", "quiz__nav");
      var siguiente = el("button", "btn btn--primario", indice + 1 < total ? "Siguiente pregunta" : "Ver resultado");
      siguiente.type = "button";
      siguiente.addEventListener("click", function () {
        indice++;
        if (indice >= total) { pintarResultado(); } else { pintarPregunta(); }
      });
      nav.appendChild(siguiente);
      bloque.appendChild(nav);
      siguiente.focus({ preventScroll: false });
    }

    function pintarResultado() {
      terminado = true;
      limpiar();
      var porcentaje = Math.round((aciertos / total) * 100);
      var res = el("div", "quiz__resultado");
      var punt = el("p", "quiz__puntuacion");
      punt.appendChild(document.createTextNode(aciertos + "/" + total));
      punt.appendChild(el("small", null, " · " + porcentaje + "%"));
      res.appendChild(punt);
      var mensaje = el("p", "quiz__mensaje");
      if (porcentaje >= 90) { mensaje.textContent = "Excelente. Dominas el módulo; pasa al siguiente con seguridad."; }
      else if (porcentaje >= 70) { mensaje.textContent = "Bien. Tienes la base; repasa las preguntas falladas y las lecciones señaladas."; }
      else if (porcentaje >= 50) { mensaje.textContent = "Aprobado justo. Vuelve a las lecciones de las preguntas falladas antes de avanzar."; }
      else { mensaje.textContent = "Todavía no. Repasa el módulo con calma y repite el test: es la mejor forma de fijar criterios."; }
      res.appendChild(mensaje);

      var revision = el("div", "quiz__revision");
      var fallos = respondidas.filter(function (r) { return !r.acierto; });
      if (fallos.length) {
        revision.appendChild(el("p", null, "Preguntas a repasar:"));
        fallos.forEach(function (r) {
          var d = el("div", "quiz__fallo");
          d.appendChild(el("strong", null, r.pregunta));
          d.appendChild(el("span", null, "Correcta: " + r.correcta + ". " + r.explicacion));
          revision.appendChild(d);
        });
      } else {
        revision.appendChild(el("p", null, "Sin fallos. Puedes marcar el módulo como superado."));
      }
      res.appendChild(revision);

      var nav = el("div", "quiz__nav");
      nav.style.justifyContent = "center";
      var reintentar = el("button", "btn btn--fantasma", "Repetir el test");
      reintentar.type = "button";
      reintentar.addEventListener("click", function () { iniciar(); });
      nav.appendChild(reintentar);
      var enlace = el("a", "btn btn--primario", opciones.destinoTexto || "Volver al curso");
      enlace.href = opciones.destinoUrl || "curso.html";
      nav.appendChild(enlace);
      res.appendChild(nav);
      contenedor.appendChild(res);

      // guardar resultado
      var clave = opciones.clave || "final";
      var datos = leer();
      var anterior = datos[clave] || { intentos: 0, mejor: 0, total: total };
      datos[clave] = {
        mejor: Math.max(anterior.mejor || 0, aciertos),
        total: total,
        intentos: (anterior.intentos || 0) + 1,
        ultima: aciertos,
        fecha: new Date().toISOString().slice(0, 10)
      };
      guardar(datos);
      document.dispatchEvent(new CustomEvent("dsh:quiz", { detail: datos[clave] }));
      var previo = el("p", "progress-note");
      previo.style.cssText = "font-size:.78rem;color:var(--tinta-3);margin-top:14px";
      previo.textContent = "Mejor resultado guardado en este dispositivo: " + datos[clave].mejor + "/" + total +
        " · intentos: " + datos[clave].intentos;
      res.appendChild(previo);
    }

    function iniciar() {
      indice = 0;
      aciertos = 0;
      respondidas = [];
      terminado = false;
      pintarPregunta();
    }

    var previo = mejorPrevio(opciones.clave || "final");
    if (previo && previo.mejor) {
      var aviso = el("p", "cargando");
      aviso.textContent = "Tu mejor resultado anterior en este test: " + previo.mejor + "/" + previo.total + ".";
      aviso.style.cssText = "color:var(--tinta-3);font-size:.82rem;margin-bottom:14px";
      contenedor.appendChild(aviso);
    }
    iniciar();
  }

  function init() {
    var modulo = document.getElementById("quiz-modulo");
    if (modulo) {
      var claveModulo = modulo.getAttribute("data-modulo") || "";
      var preguntasModulo = DATOS[claveModulo];
      if (!preguntasModulo || !preguntasModulo.length) {
        modulo.innerHTML = "";
        modulo.appendChild(el("p", "quiz__cargando", "No hay preguntas disponibles para este módulo."));
      } else {
        crearMotor(modulo, preguntasModulo, {
          titulo: "Test del módulo",
          clave: claveModulo,
          destinoUrl: "curso.html",
          destinoTexto: "Volver al mapa del curso"
        });
      }
    }

    var final = document.getElementById("mount-quiz-final");
    if (final) {
      var preguntasFinal = DATOS["final"] || [];
      if (!preguntasFinal.length) {
        final.appendChild(el("p", "quiz__cargando", "El examen final se cargará cuando el banco de preguntas esté disponible."));
      } else {
        var barajadas = preguntasFinal.slice(0);
        crearMotor(final, barajadas, {
          titulo: "Examen final del curso",
          clave: "final",
          destinoUrl: "curso.html",
          destinoTexto: "Volver al mapa del curso"
        });
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

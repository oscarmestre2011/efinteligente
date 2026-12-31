---
titulo: "Cómo crear tu AGENTS.md único (y cómo lo monté yo paso a paso)"
fecha: 2026-12-31
resumen: Qué debe llevar un archivo AGENTS.md para no repetirte cada día con tus asistentes de IA, el error más común al escribirlo, cómo lo monté en tres pasos y una plantilla limpia lista para copiar.
etiquetas: [Agentes, Mi sistema, YouTube, Privacidad]
borrador: false
---

En el primer vídeo del canal ([[Un solo cerebro con Antigravity y estreno canal en YouTube]]) me dejaron un comentario que resume muy bien el problema:

> «Yo empezaría por el AGENTS.md único: es la pieza que más fricción quita al cambiar de asistente.»

Y toda la razón. Por eso he preparado esta guía —primero la estructura universal y luego cómo lo monté yo en la práctica— junto con el segundo vídeo del canal.

![[img/agents-md-un-solo-archivo.png|Un solo archivo: AGENTS.md]]

- **Vídeo completo (2:49):** [Cómo crear tu AGENTS.md único (y cómo lo monté yo paso a paso)](https://youtu.be/NDJw4fSNB3Y)
- **Resumen vertical (0:32):** [Short en YouTube](https://youtube.com/shorts/e5bDaQt2HIQ)

## Parte 1 · La estructura desde cero

Un `AGENTS.md` no es magia ni código complicado.

Es un archivo de texto sencillo donde escribes una sola vez cómo quieres que trabajen tus asistentes. Cada vez que abres un chat o un proyecto nuevo, lo leen antes de responder y dejas de repetir lo mismo cada mañana.

### Los cinco bloques cortos que debe llevar

1. **Forma de hablar:** idioma, tono y la regla de decir «sin dato» antes que inventar.
2. **Quién eres:** tu rol y tu contexto en cuatro líneas.
3. **Mapa de carpetas:** dónde vive cada proyecto y cada tipo de nota.
4. **Líneas rojas:** qué puede tocar el asistente y qué datos son privados.
5. **Enlaces:** rutas a documentos largos que viven fuera de este archivo.

### El error más común: el archivo gigante

Casi todo el mundo mete sus instrucciones, plantillas y ejemplos en un solo archivo de cientos de líneas.

Cuando haces eso, el asistente se pierde, gasta contexto en cada pregunta y acaba ignorando lo importante. El truco es que `AGENTS.md` sea **solo el índice**: corto, claro y con enlaces a guías separadas que únicamente se abren cuando hacen falta.

### La regla de oro: una sola fuente

El archivo vive en un único sitio.

El resto de asistentes apuntan a él mediante un enlace o una orden que les manda leerlo. Así, cuando cambias una regla, la editas una vez y todos se actualizan solos.

## Parte 2 · Cómo lo monté yo en tres pasos

1. **Limpieza total:** tenía instrucciones distintas para Claude, para mi bot del ordenador de casa y para el portátil, y siempre estaban desfasadas. Borré las copias y dejé un solo `AGENTS.md` en la raíz de mi vault.
2. **Reglas y líneas rojas:** conclusión primero, decir «sin dato» antes que inventar, escritura libre solo en la carpeta `50 Máquina/` y ningún nombre de alumnado fuera del equipo.
3. **Sincronización entre equipos:** uní el portátil y el ordenador de casa con **Syncthing** para que **Antigravity**, **Claude Code**, **DSH** y **Hermes** lean exactamente el mismo archivo.

Desde entonces, cambiar de asistente dejó de dar pereza.

## Plantilla limpia lista para copiar

Puedes guardar este texto en un archivo llamado `AGENTS.md` en la raíz de tu carpeta de trabajo y adaptarlo en diez minutos:

```markdown
# AGENTS.md — Instrucciones comunes para mis asistentes

> Fuente única. Si una regla cambia, se edita aquí y en ningún otro sitio.
> Mantenlo corto: las guías largas van en archivos separados enlazados al final.

## 1. Cómo hablarme
- Idioma: [castellano / otro].
- Tono: cercano, directo y sin rodeos.
- Estructura: conclusión primero y luego el desarrollo ordenado.
- Honestidad: si falta un dato, di «sin dato». No inventes cifras ni fechas.
- Cierre: termina con una acción concreta o una pregunta de sí o no.

## 2. Quién soy (en 4 líneas)
- Rol o profesión: [tu perfil].
- Proyectos principales en marcha: [lista corta].
- Herramientas que uso: [ej. editor, notas, calendario, correo].
- Prioridades actuales: [1-2 focos del trimestre].

## 3. Mapa de carpetas
- `00 Entrada/` — capturas temporales
- `10 Trabajo/` — [descripción breve]
- `20 Proyectos/` — [descripción breve]
- `30 Agentes/` — único sitio donde un asistente puede escribir sin pedir permiso
- `99 Archivo/` — inactivo, no consultar salvo que lo pida

## 4. Líneas rojas y privacidad
- No borres, renombres ni reorganices carpetas sin permiso.
- Datos sensibles o de terceros (clientes, alumnado, pacientes): nunca salen a servicios externos; usar códigos locales.
- No publiques ni envíes nada hacia fuera sin confirmación explícita.
- Antes de crear un archivo nuevo, comprueba si ya existe.

## 5. Enlaces a guías largas (abrir solo cuando haga falta)
- Guía de estilo y voz: `[ruta/estilo.md]`
- Plantillas y formatos largos: `[ruta/plantillas.md]`
- Procedimientos repetitivos (skills): `[ruta/skills/]`
```

En el próximo vídeo daré el siguiente paso: cómo compartir los mismos procedimientos (*skills*) entre todos tus asistentes sin duplicar nada. Si ya usas un archivo parecido, cuéntame en los comentarios del vídeo qué regla te ha salvado más veces.

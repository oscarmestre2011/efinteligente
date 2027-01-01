---
titulo: "Agentes, skills y modelos de IA: mapa sencillo para no perderse ni tirar el dinero"
fecha: 2027-01-01
resumen: La IA avanza tan rápido que parece imposible seguirle el ritmo. Aquí tienes las cuatro piezas que no cambian, qué hay de verdad en «lanzar 20 agentes a la vez» y la regla de los tres escalones para elegir modelo sin pagar de más.
etiquetas: [Agentes, Mi sistema, Modelos, Criterio]
borrador: false
---

Si abres las redes un rato, parece que cada semana se reinventa la inteligencia artificial. Hoy hablan de agentes, mañana de *skills*, pasado de lanzar veinte asistentes a la vez y al día siguiente de un modelo nuevo que deja viejo al anterior.

La sensación de ir siempre por detrás es normal. Pero hay una buena noticia: casi todo ese ruido son las mismas **cuatro piezas** con nombres nuevos.

## Las cuatro piezas que no cambian

Da igual qué herramienta salga el mes que viene. En la práctica, cualquier sistema de IA que sirva para trabajar se apoya siempre en cuatro piezas:

1. **El modelo (el motor):** es la inteligencia que entiende, razona y redacta. Por sí solo solo sabe conversar: no abre archivos ni toca tu calendario.
2. **El agente (el motor con manos):** es ese mismo modelo conectado a herramientas reales para leer notas, buscar información o ejecutar tareas en tu ordenador.
3. **El contexto y las *skills* (tu manual de trabajo):** un archivo principal como `AGENTS.md` con tus reglas y una carpeta de procedimientos (*skills*) para tareas que repites. Lo expliqué paso a paso en [[Cómo crear tu AGENTS.md único]].
4. **El disparador (quién pulsa el botón):** puedes ser tú al escribir un mensaje, o un reloj automático (*cron*) que lanza una tarea a una hora fija cada semana.

Cuando aparezca una palabra de moda, hazte una sola pregunta: *¿esto es motor, manos, manual o disparador?* Casi nada resulta ser realmente nuevo.

## Qué hay de verdad en «lanzar 20 agentes a la vez»

No se lanzan por arte de magia ni es algo que necesite todo el mundo. Cuando alguien cuenta que lanza veinte agentes a la vez, suele estar haciendo una de estas dos cosas:

- **Un coordinador con varios ayudantes:** das una orden grande (por ejemplo, revisar veinte documentos). El agente principal reparte un archivo a cada ayudante en paralelo y luego junta las conclusiones.
- **Varias sesiones o tareas programadas en marcha:** simplemente tener varias ventanas trabajando a la vez mientras varios relojes automáticos vigilan avisos o preparan resúmenes.

### Cuándo sirve y cuándo es tirar dinero

- **Sí sirve** para trabajo repetitivo en bloque: comparar quince webs, revisar decenas de notas o dividir una tarea técnica grande en partes independientes.
- **Suele ser un error** en el día a día: veinte agentes consumen veinte veces más y, si la instrucción inicial tiene un fallo pequeño, los veinte repiten el mismo error en segundos.

Con **un solo agente bien instruido** —buen `AGENTS.md` y *skills* claras, como en [[Un solo cerebro con Antigravity y estreno canal en YouTube]]— se resuelve la mayor parte del trabajo mejor, más barato y sin perder el control.

## Tipos de modelos: la regla de los tres escalones

Ya no tiene sentido usar un único modelo para todo. Igual que no alquilas un camión de mudanzas para ir a comprar el pan, todos los fabricantes reparten hoy sus modelos en tres niveles:

1. **Escalón rápido y económico (céntimos)**
   - Ejemplos actuales: DeepSeek Flash, Gemini Flash, Claude Haiku, GPT Luna.
   - Para qué sirven: clasificar mensajes, anotar registros rápidos, mandar avisos o hacer resúmenes sencillos.
2. **Escalón intermedio o todoterreno (la mejor relación calidad-precio)**
   - Ejemplos actuales: Claude Sonnet, Gemini Neon o Hydrogen, GPT Sol.
   - Para qué sirven: el grueso del trabajo serio de mesa —redactar unidades didácticas, artículos, guiones, pequeñas apps o revisiones semanales. Resuelven alrededor del 80 % del trabajo diario sin pagar tarifa de lujo.
3. **Escalón de razonamiento profundo (los caros)**
   - Ejemplos actuales: Claude Opus o Fable, GPT Astra, Gemini Carbon.
   - Qué hacen distinto: antes de contestar «piensan» varios pasos por dentro, y ese pensamiento también consume cuota. Pueden costar **entre 20 y 40 veces más** que un modelo rápido.
   - Para qué reservarlos: únicamente para atascos serios de código, diseñar un proyecto complejo desde cero o problemas donde el escalón intermedio se queda corto.

Aparte están los **modelos en local**, que corren directamente en tu ordenador (como `whisper.cpp` para transcribir voz u `Ollama` para consultar texto). Tienen coste cero en cuotas y garantizan privacidad total cuando hay datos sensibles, como en [[Dictar notas en el patio sin Google]].

## Cuatro reglas prácticas para elegir sin ruido

- **Empieza abajo y sube solo si hace falta:** prueba primero el modelo rápido o intermedio; saca el caro únicamente cuando el anterior se atasca.
- **Combina tarifa plana con pago por uso:** una suscripción principal para el trabajo de mesa y un modelo económico por uso para automatizaciones y avisos pequeños suele bastar.
- **Mejora tu manual antes de cambiar de modelo:** un `AGENTS.md` limpio y una *skill* bien escrita mejoran el resultado más que perseguir el último lanzamiento cada lunes.
- **Aplica la cuarentena de un mes:** si una herramienta se hace viral hoy, espera cuatro semanas. La mayoría desaparecen solas; si pasado un mes la gente sigue usándola de verdad, entonces merece la pena probarla.

> [!tip] Regla de bolsillo
> No gana quien lanza más agentes ni quien paga más suscripciones. Gana quien tiene un buen manual de trabajo y elige el modelo justo para cada tarea.

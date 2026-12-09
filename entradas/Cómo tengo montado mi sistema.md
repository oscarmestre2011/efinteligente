---
titulo: Cómo tengo montado mi sistema
fecha: 2026-12-09
resumen: Un móvil, un PC en casa que nunca se apaga, un portátil y un cuaderno común en Obsidian. Así encajan las piezas con las que uso la IA cada día.
etiquetas: [Mis herramientas, Privacidad]
borrador: false
---

Mucha gente me pregunta cómo uso la IA en mi día a día. La respuesta corta es que no uso una aplicación, sino un pequeño **sistema**: tres aparatos y un cuaderno común que comparten. Lo he ido montando poco a poco, a base de probar y equivocarme, y aquí cuento cómo encaja todo.

[![Esquema de mi sistema: el móvil, el PC de casa y el portátil unidos por un túnel privado, el vault de Obsidian en el centro y los servicios de internet arriba](img/mi-sistema.svg)](img/mi-sistema.svg)

*Toca el esquema para verlo a tamaño completo.*

## La idea de fondo

Cada aparato tiene un papel:

- **El móvil** es para capturar: en clase o en el patio, en segundos.
- **El PC de casa** es el que trabaja siempre: está encendido día y noche y atiende al móvil.
- **El portátil** es para el trabajo de mesa: preparar SDAs, escribir, programar.
- **El vault de Obsidian** es la memoria común: todo acaba ahí, en archivos de texto que son míos.

## El móvil: capturar sin perder tiempo

Uso un móvil con GrapheneOS, un Android sin los servicios de Google. Desde él hago dos cosas:

- **Mi app de EF.** La he hecho yo con ayuda de la IA y tiene un widget en la pantalla de inicio. Lo pulso, dicto «Eric de cuarto no ha traído la bolsa de aseo» y la app lo coloca en su sitio. Además, me enseña la agenda del día, las sesiones y el registro de cada grupo.
- **Telegram.** Ahí hablo con Hermes, mi agente de IA, para apuntar tareas, consultar algo del vault o pedirle un resumen.

El móvil no guarda casi nada: pregunta y envía al PC de casa.

## El PC de casa: el que nunca duerme

Es un ordenador con Linux que está siempre encendido. Hace de servidor de todo lo demás:

- **Hermes**, un agente de IA que atiende el bot de Telegram. Lee y escribe en el vault, apunta tareas y redacta actas.
- **El servidor de la app de EF**, que es quien lee mis notas y responde al móvil.
- **Whisper**, el modelo que pasa mi voz a texto. Funciona en el propio ordenador: el audio no sale de casa.
- **Un vigilante**, un pequeño programa que cada diez minutos comprueba que el bot siga en marcha y lo arranca si se ha caído.

Para pensar, Hermes y la app usan modelos de IA a través de **OpenRouter**, un servicio que da acceso a muchos modelos con una sola cuenta. Elijo modelos económicos: una sesión de EF generada con IA me cuesta céntimos.

## El portátil: el trabajo de mesa

En el portátil está lo que necesita calma y pantalla grande:

- **Obsidian**, donde escribo y ordeno todo.
- **Asistentes de IA que trabajan sobre el vault**, como Claude Code o DeepSeek Harness. Con ellos preparo SDAs y sesiones, reviso el material de clase y programo mis apps.
- **El código de mis apps**: la de EF, un juego de condición física para el alumnado o la de mis entrenos.
- **La publicación**: desde aquí subo a GitHub mis webs, [EF Revolucionaria](https://efprimaria.netlify.app/) y este blog.

## Obsidian, el centro de todo

Todo lo importante vive en un **vault de Obsidian**: la agenda, las fichas del alumnado, las SDAs, las sesiones, las tareas y las actas. Son archivos de texto normales, en carpetas.

Eso tiene una gran ventaja: **cualquier IA puede leerlos y escribirlos**, y si mañana cambio de herramienta, mis notas siguen siendo mías. **Syncthing** copia el vault entre el PC de casa y el portátil, así que lo que apunto desde el patio ya está en el portátil cuando me siento a trabajar.

## Cómo se hablan los aparatos

Los tres aparatos están unidos por **Tailscale**, que crea un túnel privado entre ellos. El móvil llega al PC de casa igual desde el patio del cole que desde el sofá, sin abrir nada a internet.

## La regla de la privacidad

Trabajo con datos de menores, así que hay una norma que no se salta: **los nombres del alumnado no salen de casa**. Cuando la IA tiene que ordenar una nota, antes de enviarle nada la app cambia cada nombre por un código y lo vuelve a poner al recibir la respuesta. La voz se transcribe en mi ordenador y las fichas del alumnado nunca se mandan a ningún servicio.

## Lo que he aprendido montándolo

- **Empieza por un problema real.** Cada pieza nació de algo que me molestaba: perder notas del patio, escribir en el móvil con prisa, preparar actas.
- **Un solo cerebro para cada cosa.** El bot de Telegram vive solo en el PC de casa. Si lo arrancara también en el portátil, los dos se pelearían por los mensajes.
- **Lo que no se vigila, se cae.** Un día el bot dejó de contestar por un problema de DNS: internet funcionaba, pero el ordenador no encontraba el servicio de IA. Desde entonces tengo un vigilante y una lista de comprobaciones apuntada en el vault.
- **Apuntarlo todo en el vault.** Las IA no recuerdan lo que hicieron en otra conversación ni en otro ordenador. Si algo importa, va a una nota.

No hace falta montar todo esto de golpe. Yo empecé con Obsidian y una IA en el portátil; el resto llegó cuando lo necesité.

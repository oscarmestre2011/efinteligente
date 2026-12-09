---
titulo: Dictar notas en el patio sin Google
fecha: 2026-12-08
resumen: Mi móvil no tiene el reconocimiento de voz de Google. La solución fue montar Whisper en el ordenador de casa, y ahora dicto las notas de clase en unos segundos.
etiquetas: [Mis herramientas, Voz, Privacidad]
borrador: false
---

En el patio no hay tiempo. Si un alumno no ha traído la bolsa de aseo o pasa algo en un juego, tengo unos segundos para apuntarlo antes de volver a la actividad. Escribir en el móvil es lento, así que quería **dictar**.

## El problema

Uso un móvil con GrapheneOS, un Android sin los servicios de Google. Es más privado, pero tiene una pega: **no trae el reconocimiento de voz del sistema**. Las apps que dependen de él, como el dictado de mi app de clase, sencillamente dicen que no hay reconocimiento de voz disponible. Probé a instalar alternativas y ninguna se integraba bien.

## La solución: Whisper en casa

Whisper es un modelo de reconocimiento de voz que se puede ejecutar en tu propio ordenador, sin mandar el audio a ninguna empresa. Lo instalé en el ordenador de casa, que está siempre encendido y al que mi móvil ya se conecta de forma segura.

Ahora el flujo es así:

1. En la app de clase pulso el micrófono y hablo: «Eric de cuarto no ha traído la bolsa de aseo».
2. El audio viaja al ordenador de casa, que lo transcribe con Whisper en unos 7 segundos.
3. La app entiende a quién se refiere y de qué tipo de nota se trata, y me propone la anotación ya ordenada. Yo solo confirmo.

## Lo que aprendí por el camino

- **El modelo pequeño se equivoca demasiado** con nombres y con el ruido del patio. El grande acierta, pero al principio tardaba 13 segundos. Ajustando cuánto audio procesa según lo que dura la grabación, bajé a unos 7 segundos sin perder calidad.
- **Darle pistas ayuda mucho.** Whisper acepta un texto de contexto; si le paso palabras típicas de mis notas, acierta más.
- **La privacidad se diseña desde el principio.** El audio se queda en mi ordenador. Cuando la IA ordena la nota, nunca recibe el nombre real: los nombres se cambian por códigos antes de enviarle nada.

Ha sido de esas cosas que parecían imposibles un martes por la tarde y que el jueves ya usaba en el patio.

window.DSH_PROMPTS = [
 {
  "titulo": "SdA de Educación Física alineada al currículo LOMLOE-CV",
  "categoria": "Planificación y diseño",
  "nivel": "Intermedio",
  "etapa": "Primaria",
  "objetivo": "Convertir un centro de interés en una situación de aprendizaje de 6 sesiones con criterios, tareas y rúbrica.",
  "prompt": "Actúa como asesor de formación permanente especialista en Educación Física y en el currículo LOMLOE de la Comunitat Valenciana.\n\nContexto: grupo de {curso} de Primaria, {n} alumnos, {n_sesiones} sesiones de 45 minutos, patio del centro y material disponible: {material}. Centro de interés: {centro_interes}. Quiero trabajar {saberes} y evaluar {criterios}.\n\nTarea: diseña una situación de aprendizaje completa con este orden:\n1. Título, justificación en 3 líneas y pregunta motriz que abre la SdA.\n2. Reto final evaluable y producto del alumnado.\n3. Secuencia de las {n_sesiones} sesiones en tabla: sesión, objetivo, calentamiento, parte principal, vuelta a la calma, agrupamientos y material.\n4. Progresión de la carga y de la dificultad entre sesiones, con una variante fácil y una difícil por tarea.\n5. Instrumentos de evaluación: qué evidencia recoge cada criterio, con qué instrumento y en qué sesión.\n6. Medidas DUA mínimas para que nadie quede fuera: adaptación de reglas, espacio, material y tiempo.\n\nFormato de salida: tabla de sesiones y, debajo, lista numerada con el resto de apartados. Máximo 900 palabras.\n\nCriterios de calidad: cada sesión se puede dar con el material listado; los tiempos suman 45 minutos; el reto final se evalúa con los criterios indicados y con ninguno más.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "n",
   "n_sesiones",
   "material",
   "centro_interes",
   "saberes",
   "criterios"
  ],
  "salida": "Tabla de 6 sesiones con tiempos, agrupamientos y material, más los apartados de la SdA y los instrumentos de evaluación.",
  "consejo": "Contrasta saberes y criterios con tu programación y el decreto autonómico, y ajusta el material al que hay de verdad en el gimnasio.",
  "_origen": "prompts.yaml",
  "id": "p-0"
 },
 {
  "titulo": "Programación anual de un módulo de FP con resultados de aprendizaje",
  "categoria": "Planificación y diseño",
  "nivel": "Avanzado",
  "etapa": "FP",
  "objetivo": "Redactar una programación de módulo que resista una revisión de Inspección y cuadre horas y ponderaciones.",
  "prompt": "Actúa como jefe de departamento de Formación Profesional con experiencia en programaciones auditadas por Inspección.\n\nContexto: ciclo {ciclo}, módulo {modulo}, {horas} horas anuales repartidas en {n_semanas} semanas, grupo de {n} alumnos con perfiles muy distintos (algunos trabajan por las tardes). Resultados de aprendizaje del módulo: {resultados}. Empresas del entorno: {entorno}.\n\nTarea: redacta la programación anual con estos apartados:\n1. Contexto del grupo y del centro en 6 líneas.\n2. Tabla de secuenciación por unidades de trabajo: unidad, RA asociado, contenidos, horas, actividades prácticas y momento de evaluación.\n3. Distribución de las horas entre teoría, práctica en taller y seguimiento del alumnado.\n4. Evaluación: instrumentos por RA, ponderaciones que sumen 100 %, criterios de recuperación y de convocatoria extraordinaria.\n5. Metodología y agrupamientos, con una medida concreta para el alumnado que trabaja.\n6. Recursos, espacios y prevención de riesgos laborales cuando aplique.\n\nFormato de salida: texto con tablas; máximo 1.200 palabras. Las ponderaciones deben aparecer sumadas al final.\n\nCriterios de calidad: cada RA tiene al menos dos instrumentos; ninguna unidad queda sin evaluación; las horas suman {horas}.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "ciclo",
   "modulo",
   "horas",
   "n_semanas",
   "n",
   "resultados",
   "entorno"
  ],
  "salida": "Programación de 1.200 palabras con tabla de unidades, reparto de horas, evaluación ponderada y medidas para el alumnado que trabaja.",
  "consejo": "Comprueba que cada RA del decreto del título aparece con su instrumento y que las horas de taller son reales en tu centro.",
  "_origen": "prompts.yaml",
  "id": "p-1"
 },
 {
  "titulo": "Unidad didáctica de Matemáticas con tres niveles de práctica",
  "categoria": "Planificación y diseño",
  "nivel": "Básico",
  "etapa": "ESO",
  "objetivo": "Preparar una unidad con práctica graduada para un grupo con lagunas y alumnado que necesita ampliación.",
  "prompt": "Actúa como profesor de Matemáticas de Secundaria que prepara material para un grupo heterogéneo.\n\nContexto: {curso} de ESO, unidad \"{contenido}\", {n} sesiones de 55 minutos. En el grupo hay {n} alumnos: varios arrastran lagunas de cursos anteriores y dos necesitan ampliación.\n\nTarea: prepara la unidad didáctica con:\n1. Objetivos de aprendizaje en lenguaje del alumnado (\"al terminar sabrás...\").\n2. Secuencia de las {n} sesiones: qué explico, qué practican y cómo cierro cada sesión.\n3. Tres niveles de práctica por sesión (base, refuerzo y ampliación), con 3 ejercicios cada uno.\n4. Errores típicos previsibles y cómo anticiparlos en la explicación.\n5. Evaluación: 2 evidencias por objetivo y una prueba corta final.\n\nFormato de salida: tabla de sesiones y, después, ejercicios numerados por nivel. Máximo 800 palabras.\n\nCriterios de calidad: la ampliación no es \"más de lo mismo\", sino problemas que exigen razonar; el refuerzo se resuelve con un solo paso.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "contenido",
   "n"
  ],
  "salida": "Tabla de sesiones, objetivos en lenguaje del alumno, 9 ejercicios por sesión en tres niveles y prueba corta final.",
  "consejo": "Resuelve tú los ejercicios de ampliación antes de imprimirlos: es donde más fallos de enunciado aparecen.",
  "_origen": "prompts.yaml",
  "id": "p-2"
 },
 {
  "titulo": "Proyecto interdisciplinar de 4 semanas con hitos",
  "categoria": "Planificación y diseño",
  "nivel": "Intermedio",
  "etapa": "ESO",
  "objetivo": "Diseñar un proyecto entre varias materias con calendario, roles docentes y evaluación compartida.",
  "prompt": "Actúa como coordinador de un equipo docente que va a llevar un proyecto interdisciplinar.\n\nContexto: {curso} de ESO, materias implicadas: {materias}, {n} alumnos, 4 semanas con {horas_semana} horas semanales por materia. Tema: {tema}. Producto final que quiero: {producto}.\n\nTarea: diseña el proyecto con:\n1. Pregunta motriz y relación con los saberes de cada materia (tabla materia → saber → actividad).\n2. Calendario de 4 semanas con un hito verificable por semana y qué entrega el alumnado.\n3. Roles del equipo docente: quién coordina, quién evalúa qué y cuándo se reúne.\n4. Instrumentos de evaluación del proceso y del producto, incluida una coevaluación entre grupos.\n5. Plan B si una materia se retrasa o falta un docente.\n\nFormato de salida: calendario en tabla, el resto en listas. Máximo 900 palabras.\n\nCriterios de calidad: cada actividad tiene una materia responsable; un grupo medio puede terminar el producto en el tiempo previsto.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "materias",
   "n",
   "horas_semana",
   "tema",
   "producto"
  ],
  "salida": "Calendario de 4 semanas con hitos, tabla de saberes por materia, roles docentes y plan de contingencia.",
  "consejo": "Fija los hitos en el calendario del centro antes de enseñarlo al alumnado: las semanas reales rara vez son de cinco días.",
  "_origen": "prompts.yaml",
  "id": "p-3"
 },
 {
  "titulo": "Aula invertida: guion de vídeos y trabajo previo",
  "categoria": "Planificación y diseño",
  "nivel": "Intermedio",
  "etapa": "Bachillerato",
  "objetivo": "Decidir qué va a vídeo y qué se reserva para clase, con tareas previas que se corrigen en 5 minutos.",
  "prompt": "Actúa como docente de {materia} que quiere invertir su clase sin duplicar el trabajo.\n\nContexto: {curso} de Bachillerato, bloque \"{bloque}\", {n} alumnos, 4 sesiones de 55 minutos. El alumnado tiene móvil propio y acceso a Aules, pero la conexión en casa es irregular en {n} casos.\n\nTarea: diseña la secuencia invertida:\n1. Qué contenidos van a vídeo y qué se reserva para clase, con el criterio usado.\n2. Guion de 3 vídeos de 6-8 minutos: idea de cada bloque de 60 segundos, ejemplo resuelto y cierre con pregunta.\n3. Tarea previa por vídeo: 3 preguntas de comprensión y 1 de aplicación, corregibles en 5 minutos al empezar la clase.\n4. Qué hago en clase con quien no ha visto el vídeo: alternativa sin castigo y sin perder el ritmo.\n5. Evidencias de aprendizaje y cómo las recojo.\n\nFormato de salida: tabla de sesiones y guiones en lista. Máximo 900 palabras.\n\nCriterios de calidad: ningún vídeo sustituye una explicación que el alumnado necesite preguntar; el tiempo de clase se dedica a práctica y error, no a repetir la teoría.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "materia",
   "curso",
   "bloque",
   "n"
  ],
  "salida": "Criterio de reparto vídeo/clase, tres guiones de 6-8 minutos, tarea previa por vídeo y plan para quien no lo ha visto.",
  "consejo": "Graba el primer vídeo y cronométralo: si pasa de 8 minutos, pártelo en dos antes de grabar el resto.",
  "_origen": "prompts.yaml",
  "id": "p-4"
 },
 {
  "titulo": "Rediseñar una tarea para que no se resuelva con IA",
  "categoria": "Planificación y diseño",
  "nivel": "Avanzado",
  "etapa": "Universidad",
  "objetivo": "Comparar tres versiones de una tarea (con IA, a prueba de IA e híbrida) y elegir con criterio.",
  "prompt": "Actúa como asesor de innovación educativa y evaluación auténtica en educación superior.\n\nContexto: asignatura {asignatura}, {curso} de {titulacion}, {n} estudiantes. Tarea actual: {tarea_actual}. Se entrega fuera del aula y este curso han aparecido trabajos que no puedo atribuir con seguridad. No quiero usar detectores: no son prueba.\n\nTarea: rediseña la tarea en tres versiones y compáralas:\n1. Versión A: tarea con IA permitida y declarada, con exigencia de trazabilidad del proceso.\n2. Versión B: tarea a prueba de IA, apoyada en oralidad, datos del contexto local y decisiones justificadas.\n3. Versión C: tarea híbrida: producto más defensa de 5 minutos con preguntas del docente.\nPara cada versión: enunciado listo para el alumnado, evidencias que recoge, rúbrica de 4 criterios y riesgo de delegación en la IA.\n\nFormato de salida: tabla comparativa y, debajo, los tres enunciados completos.\n\nCriterios de calidad: la versión B no se puede resolver sin haber estado en clase o sin datos que solo se obtienen allí; ninguna versión depende de detectores.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "asignatura",
   "curso",
   "titulacion",
   "n",
   "tarea_actual"
  ],
  "salida": "Tabla comparativa de las tres versiones, tres enunciados completos, rúbricas de 4 criterios y análisis del riesgo de delegación.",
  "consejo": "Prueba la versión B con un caso real: si un estudiante que no ha venido a clase puede resolverla igual, no está a prueba de IA.",
  "_origen": "prompts.yaml",
  "id": "p-5"
 },
 {
  "titulo": "Alfabetización en IA: cinco sesiones de tutoría en Primaria",
  "categoria": "Planificación y diseño",
  "nivel": "Intermedio",
  "etapa": "Primaria",
  "objetivo": "Enseñar qué es y qué no es la IA generativa con actividades, normas de grupo y evaluación.",
  "prompt": "Actúa como maestro tutor que va a enseñar a su grupo qué es y qué no es la IA generativa.\n\nContexto: {curso} de Primaria, {n} alumnos, 5 sesiones de 45 minutos en hora de tutoría. Han usado chatbots en casa sin normas. El centro tiene cuenta educativa de {herramienta} y autorización de familias para usarla.\n\nTarea: diseña la secuencia con:\n1. Objetivo de cada sesión en una frase y la idea clave que debe quedar.\n2. Actividad central por sesión, sin ordenador en al menos dos de ellas.\n3. Un experimento para que descubran un error del modelo (invención de un dato, sesgo en un ejemplo, respuesta distinta a la misma pregunta).\n4. Normas de uso del grupo, redactadas por ellos a partir de lo aprendido.\n5. Evaluación: qué evidencia recoge cada sesión y una rúbrica de 3 niveles para el producto final.\n\nFormato de salida: tabla de sesiones, lista de actividades y rúbrica en tabla.\n\nCriterios de calidad: lenguaje adecuado a la edad, sin tecnicismos innecesarios; en las prácticas no se piden datos personales al modelo.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "n",
   "herramienta"
  ],
  "salida": "Cinco sesiones con objetivo, actividad central y evidencia; experimento de detección de errores; normas del grupo y rúbrica de 3 niveles.",
  "consejo": "Prueba tú antes el experimento de la sesión 3: si el modelo no falla como esperabas, cambia el ejemplo, no la conclusión.",
  "_origen": "prompts.yaml",
  "id": "p-6"
 },
 {
  "titulo": "Semana tipo en Infantil: rutinas, rincones y tiempos",
  "categoria": "Planificación y diseño",
  "nivel": "Básico",
  "etapa": "Infantil",
  "objetivo": "Organizar una semana completa de aula con rutinas, rincones y respuesta a los momentos de descontrol.",
  "prompt": "Actúa como maestra de Educación Infantil que organiza una semana completa.\n\nContexto: aula de {edad} años, {n} niños y niñas, {n_adultos} adultos en el aula (tutor o tutora y apoyo a ratos). Espacios: {espacios}. Rutinas que ya funcionan: {rutinas}.\n\nTarea: organiza la semana con:\n1. Cuadro semanal de lunes a viernes con franjas de 30 minutos: rutina, tipo de agrupamiento y espacio.\n2. Rincones con su objetivo, material y nivel de autonomía esperado.\n3. Tres momentos del día que suelen descontrolarse y una solución concreta para cada uno (transición, recogida, salida).\n4. Adaptaciones para un niño o niña con dificultades de lenguaje y otro con mucha movilidad.\n5. Qué observo y anoto cada día para tener evidencias sin papeleo.\n\nFormato de salida: cuadro semanal en tabla y el resto en listas. Máximo 700 palabras.\n\nCriterios de calidad: los tiempos respetan el ritmo de la etapa (nada de fichas de 45 minutos); cada rincón se monta con el material indicado.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "edad",
   "n",
   "n_adultos",
   "espacios",
   "rutinas"
  ],
  "salida": "Cuadro semanal por franjas, cinco rincones con material y autonomía, soluciones a tres momentos críticos y registro de observación.",
  "consejo": "Marca en el cuadro los cambios de pañal y las salidas al patio: son los huecos donde de verdad se rompe el horario.",
  "_origen": "prompts.yaml",
  "id": "p-7"
 },
 {
  "titulo": "Auditoría DUA de una programación en curso",
  "categoria": "Planificación y diseño",
  "nivel": "Avanzado",
  "etapa": "ESO",
  "objetivo": "Localizar barreras concretas en una programación real y priorizar ajustes sin rebajar criterios.",
  "prompt": "Actúa como especialista en diseño universal para el aprendizaje que audita una programación real.\n\nContexto: programación de {materia} para {curso} de ESO, {n} alumnos, entre ellos {perfiles} (por ejemplo, TDAH, dislexia, incorporación tardía, altas capacidades). Te pego la secuencia de actividades y los instrumentos de evaluación: {documento}.\n\nTarea: audita la programación con esta estructura:\n1. Tabla de barreras: actividad o instrumento, barrera concreta (representación, acción y expresión, implicación), alumnado afectado.\n2. Ajustes por barrera: qué cambio, cuándo lo aplico y qué necesito (tiempo, material, apoyo).\n3. Tres medidas que beneficien a todo el grupo y no solo a un perfil.\n4. Qué no debo cambiar porque sostiene el aprendizaje.\n5. Semáforo de prioridades: qué aplico esta semana, este mes y el curso que viene.\n\nFormato de salida: tablas y listas numeradas. Máximo 900 palabras.\n\nCriterios de calidad: cada barrera se refiere a una actividad concreta del documento, no a una categoría genérica; los ajustes no rebajan el criterio de evaluación.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "materia",
   "curso",
   "n",
   "perfiles",
   "documento"
  ],
  "salida": "Tabla de barreras, ajustes con recursos necesarios, tres medidas universales y priorización en semáforo.",
  "consejo": "Empieza por las barreras que afectan a más de tres alumnos: el resto suele resolverse con lo que ya decidas ahí.",
  "_origen": "prompts.yaml",
  "id": "p-8"
 },
 {
  "titulo": "Primera semana de curso: evaluación inicial y rutinas",
  "categoria": "Planificación y diseño",
  "nivel": "Básico",
  "etapa": "Todas",
  "objetivo": "Arrancar el curso con información útil del grupo en lugar de un examen diagnóstico.",
  "prompt": "Actúa como tutor o tutora que prepara la primera semana del curso.\n\nContexto: {etapa}, {curso}, {n} alumnos, {n_sesiones} sesiones de tutoría en la primera semana. Centro con {contexto_centro}. Quiero empezar con evaluación inicial útil, no con un examen.\n\nTarea: diseña la primera semana con:\n1. Sesión a sesión: objetivo, dinámica, material y duración.\n2. Una actividad de evaluación inicial por materia troncal que me diga qué sabe hacer el alumnado, no qué memoriza.\n3. Instrumento para recoger esa información en una sola hoja y reutilizarla en la programación.\n4. Rutinas y normas que voy a instaurar (entrada, materiales, preguntas, salidas) con la frase exacta que usaré.\n5. Dos dinámicas de conocimiento del grupo y una de cohesión.\n\nFormato de salida: tabla de sesiones y plantilla de recogida en tabla.\n\nCriterios de calidad: ninguna dinámica expone al alumnado nuevo; la información recogida sirve para agrupar y adaptar en la semana 2.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "etapa",
   "curso",
   "n",
   "n_sesiones",
   "contexto_centro"
  ],
  "salida": "Tabla de sesiones de la primera semana, actividades de evaluación inicial por materia y plantilla de recogida en una hoja.",
  "consejo": "Guarda la plantilla rellenada: en la evaluación de octubre ya no te acordarás de quién necesitaba qué.",
  "_origen": "prompts.yaml",
  "id": "p-9"
 },
 {
  "titulo": "Adaptación DUA de un texto en tres niveles de lectura",
  "categoria": "Materiales y adaptación",
  "nivel": "Intermedio",
  "etapa": "Primaria",
  "objetivo": "Convertir un texto de clase en tres versiones con el mismo contenido y distinta carga lectora.",
  "prompt": "Actúa como especialista en accesibilidad y adaptación curricular.\n\nContexto: te pego el texto base: {texto}. Curso: {curso} de Primaria. Materia: {materia}. En el grupo hay alumnado con dislexia, alumnado de incorporación tardía y dos alumnos que necesitan ampliación.\n\nTarea: devuelve cuatro versiones del texto manteniendo el contenido curricular:\n1. Nivel A (acceso): frases de máximo 12 palabras, vocabulario básico y una idea por párrafo.\n2. Nivel B (estándar): el texto ordenado y con títulos que anticipen el contenido.\n3. Nivel C (ampliación): añade un matiz, un dato o una conexión que exija relacionar.\n4. Glosario de 6 palabras clave con definición de una línea y un ejemplo cotidiano.\nPara cada versión: 3 preguntas de comprensión (literal, inferencial y de aplicación) y 1 apoyo visual descrito en palabras.\n\nFormato de salida: cuatro bloques titulados \"Nivel A\", \"Nivel B\", \"Nivel C\" y \"Glosario\". Texto plano, sin markdown.\n\nCriterios de calidad: los tres niveles cuentan lo mismo; el nivel A no infantiliza el contenido; no inventes datos que no estén en el texto original.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "texto",
   "curso",
   "materia"
  ],
  "salida": "Cuatro bloques: tres versiones del texto con sus preguntas y un glosario de 6 términos con ejemplo.",
  "consejo": "Lee el nivel A en voz alta: si necesitas respirar a mitad de frase, todavía tiene frases largas.",
  "_origen": "prompts.yaml",
  "id": "p-10"
 },
 {
  "titulo": "Ficha de comprensión lectora por niveles cognitivos",
  "categoria": "Materiales y adaptación",
  "nivel": "Básico",
  "etapa": "Primaria",
  "objetivo": "Crear una ficha de lectura con preguntas que no se contesten copiando el texto.",
  "prompt": "Actúa como maestro de Lengua que prepara una ficha de lectura para el día siguiente.\n\nContexto: {curso} de Primaria, texto \"{titulo_texto}\" (te lo pego: {texto}), sesión de 45 minutos, {n} alumnos. Quiero preguntas que no se contesten copiando.\n\nTarea: crea la ficha con:\n1. Antes de leer: 2 preguntas de activación y 3 palabras que conviene anticipar.\n2. Durante la lectura: 4 preguntas literales, 3 inferenciales, 2 de interpretación y 1 de valoración personal, ordenadas de menor a mayor esfuerzo.\n3. Después: una tarea corta de escritura de 5 líneas conectada con la vida del alumnado.\n4. Soluciones orientativas y qué respuesta incompleta es aceptable.\n5. Adaptación para quien lee con dificultad: el mismo texto troceado en 3 partes con una pregunta por parte.\n\nFormato de salida: ficha lista para imprimir en texto plano, numerada y con espacio para responder.\n\nCriterios de calidad: salvo las marcadas como literales, ninguna pregunta se responde copiando una frase; las inferenciales se apoyan en pistas del texto.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "titulo_texto",
   "texto",
   "n"
  ],
  "salida": "Ficha imprimible con 12 preguntas graduadas, soluciones orientativas, versión troceada y tarea de escritura.",
  "consejo": "Contesta tú las inferenciales: si necesitas el texto para responder, la pregunta es literal disfrazada.",
  "_origen": "prompts.yaml",
  "id": "p-11"
 },
 {
  "titulo": "Adaptar un examen para lectura fácil sin bajar el nivel",
  "categoria": "Materiales y adaptación",
  "nivel": "Intermedio",
  "etapa": "ESO",
  "objetivo": "Reescribir una prueba escrita para un alumno con dislexia manteniendo criterios y nota máxima.",
  "prompt": "Actúa como orientador u orientadora y docente que adaptan una prueba escrita.\n\nContexto: te pego el examen de {materia} para {curso} de ESO: {examen}. Alumno con dislexia y dificultades de procesamiento visoespacial, con adaptación de acceso no significativa. Tiempo disponible: {tiempo}.\n\nTarea: adapta el examen manteniendo los mismos criterios de evaluación:\n1. Enunciados reescritos: una instrucción por línea, voz activa y sin dobles negaciones.\n2. Formato: tipografía, interlineado, longitud de línea, espacio de respuesta y negritas solo donde ayuden.\n3. División de las preguntas largas en pasos, con la puntuación de cada paso.\n4. Qué preguntas dependen de la lectura y cómo reducir esa carga sin regalar la respuesta.\n5. Tabla de equivalencia: pregunta original, pregunta adaptada y criterio que evalúa.\n\nFormato de salida: examen adaptado completo y tabla de equivalencia.\n\nCriterios de calidad: la adaptación no elimina ningún criterio; con la adaptación se puede obtener la misma nota máxima; el contenido científico no cambia.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "materia",
   "curso",
   "examen",
   "tiempo"
  ],
  "salida": "Examen adaptado con enunciados de una instrucción por línea, tabla de equivalencia y reparto de puntuación por paso.",
  "consejo": "Pásale la versión adaptada a otro alumno sin dificultades: si la mejora también, es que estaba mal redactada de origen.",
  "_origen": "prompts.yaml",
  "id": "p-12"
 },
 {
  "titulo": "Material en valenciano con terminología curricular",
  "categoria": "Materiales y adaptación",
  "nivel": "Intermedio",
  "etapa": "Todas",
  "objetivo": "Traducir material didáctico al valenciano conservando la terminología y detectando calcos.",
  "prompt": "Actúa como docente bilingüe que traduce y adapta material didáctico al valenciano.\n\nContexto: te pego el material original en castellano: {material}. Materia: {materia}. Curso: {curso}. Centro con programa de enseñanza en valenciano. Necesito que el alumnado pueda usar el material en las dos lenguas sin perder terminología.\n\nTarea:\n1. Traduce el material al valenciano estándar, con el registro adecuado a la etapa.\n2. Mantén la terminología curricular y añade entre paréntesis el término castellano la primera vez que aparezca.\n3. Señala los falsos amigos y las expresiones que suenan artificiales si se traducen literalmente.\n4. Devuelve una tabla de 10 términos clave: castellano, valenciano y uso en el aula.\n5. Prepara una versión bilingüe de una página para familias, con el mismo contenido en dos columnas.\n\nFormato de salida: material traducido, tabla de términos y página bilingüe.\n\nCriterios de calidad: nada de traducción palabra por palabra; las unidades y los símbolos científicos no cambian; marca con una nota las dudas de terminología.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "material",
   "materia",
   "curso"
  ],
  "salida": "Material traducido al valenciano, tabla de 10 términos, avisos de calcos y página bilingüe para familias.",
  "consejo": "Pasa la tabla de términos por el departamento de valenciano: los calcos se detectan mejor desde fuera.",
  "_origen": "prompts.yaml",
  "id": "p-13"
 },
 {
  "titulo": "Apoyos visuales y pictogramas para las rutinas de Infantil",
  "categoria": "Materiales y adaptación",
  "nivel": "Intermedio",
  "etapa": "Infantil",
  "objetivo": "Diseñar una secuencia visual de la jornada con instrucciones para generarla de forma coherente.",
  "prompt": "Actúa como maestra de Infantil y especialista en comunicación aumentativa.\n\nContexto: aula de {edad} años con {n} niños y niñas, entre ellos un alumno con TEA que se apoya en pictogramas y otro con lenguaje oral muy limitado. Rutinas del día: {rutinas}. Herramienta disponible para generar imágenes: {herramienta_imagen}.\n\nTarea:\n1. Secuencia visual de la jornada: 8 tarjetas, cada una con pictograma descrito, palabra en mayúsculas y frase de apoyo.\n2. Instrucciones para generar o buscar los pictogramas con {herramienta_imagen}: estilo, trazo, fondo y ausencia de texto dentro de la imagen.\n3. Tablero \"primero-después\" y tablero de emociones con 4 estados.\n4. Cómo introducirlos en la rutina sin saturar el aula: 3 pasos y una frase modelo.\n5. Qué observar para saber si el apoyo funciona y cuándo retirarlo.\n\nFormato de salida: lista de tarjetas con descripción precisa de cada imagen y guion de introducción.\n\nCriterios de calidad: pictogramas coherentes entre sí y sin ambigüedad; ninguna imagen con texto generado; respeta los derechos de imagen si usas fotos del alumnado.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "edad",
   "n",
   "rutinas",
   "herramienta_imagen"
  ],
  "salida": "Ocho tarjetas descritas, instrucciones de generación de pictogramas, dos tableros y guion de introducción con criterios de retirada.",
  "consejo": "Imprime una tarjeta y mírala desde la altura de un niño de 4 años: si no la reconoce en 2 segundos, el pictograma no sirve.",
  "_origen": "prompts.yaml",
  "id": "p-14"
 },
 {
  "titulo": "Práctica de laboratorio con material de cocina",
  "categoria": "Materiales y adaptación",
  "nivel": "Intermedio",
  "etapa": "ESO",
  "objetivo": "Preparar una práctica segura y barata con guion para el alumnado y ficha para el docente.",
  "prompt": "Actúa como profesor de Física y Química que prepara una práctica con material de cocina.\n\nContexto: {curso} de ESO, {n} alumnos en {n_grupos} grupos, 55 minutos, laboratorio con {material_laboratorio}. Quiero practicar {contenido} sin reactivos peligrosos ni material caro.\n\nTarea:\n1. Guion de práctica para el alumnado: objetivo, hipótesis, material, procedimiento numerado, tabla de datos y preguntas de análisis.\n2. Ficha del docente: preparación previa, tiempos, errores esperables y qué hacer si un grupo no obtiene resultados.\n3. Normas de seguridad específicas y qué no hacer, en lenguaje claro.\n4. Tres preguntas que obliguen a interpretar los datos y no solo a rellenar la tabla.\n5. Alternativa sin laboratorio para un grupo que no puede salir del aula.\n\nFormato de salida: dos documentos separados (alumnado y docente), en texto plano.\n\nCriterios de calidad: el procedimiento se ejecuta en 40 minutos; los materiales se compran en un supermercado; las preguntas se responden con los datos obtenidos.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "n",
   "n_grupos",
   "material_laboratorio",
   "contenido"
  ],
  "salida": "Guion del alumnado con tabla de datos y análisis, ficha docente con tiempos y errores, normas de seguridad y alternativa sin laboratorio.",
  "consejo": "Haz la práctica tú antes con el material exacto: las cantidades de cocina varían y los resultados también.",
  "_origen": "prompts.yaml",
  "id": "p-15"
 },
 {
  "titulo": "Banco de problemas de Matemáticas con datos del entorno",
  "categoria": "Materiales y adaptación",
  "nivel": "Intermedio",
  "etapa": "ESO",
  "objetivo": "Crear problemas contextualizados con distractores, solución razonada y versión sin números.",
  "prompt": "Actúa como profesor de Matemáticas que quiere problemas con datos del entorno, no con vagones de tren.\n\nContexto: {curso} de ESO, bloque {bloque}, {n} alumnos. Entorno: {entorno} (barrio, pueblo, comercios, transporte, instalaciones deportivas). El grupo domina {dominado} y falla en {dificultad}.\n\nTarea:\n1. 12 problemas contextualizados en {entorno}: 4 de nivel base, 5 de nivel medio y 3 de ampliación.\n2. Para cada uno: enunciado, datos necesarios, datos distractores, solución razonada paso a paso y error típico.\n3. Una versión \"sin números\" del mismo problema para trabajar la estrategia antes del cálculo.\n4. Tabla de qué procedimiento entrena cada problema.\n5. Dos problemas para hacer en parejas con roles definidos.\n\nFormato de salida: lista numerada con los apartados de cada problema y las soluciones al final.\n\nCriterios de calidad: los datos son verosímiles para el entorno; ningún problema se resuelve aplicando una fórmula sin decidir antes qué hacer; las soluciones llevan unidades.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "bloque",
   "n",
   "entorno",
   "dominado",
   "dificultad"
  ],
  "salida": "Doce problemas con datos, distractores, solución paso a paso, tabla de procedimientos y versión sin números.",
  "consejo": "Comprueba los datos del entorno en la web del ayuntamiento o en una visita: un precio de autobús desfasado rompe la credibilidad.",
  "_origen": "prompts.yaml",
  "id": "p-16"
 },
 {
  "titulo": "Ampliación para altas capacidades sin más de lo mismo",
  "categoria": "Materiales y adaptación",
  "nivel": "Avanzado",
  "etapa": "Primaria",
  "objetivo": "Diseñar ampliación por profundidad, complejidad y creatividad sin sobrecargar al docente.",
  "prompt": "Actúa como especialista en atención a altas capacidades.\n\nContexto: {curso} de Primaria, materia {materia}, contenido \"{contenido}\". Un alumno termina las tareas en la mitad de tiempo y se aburre; no quiero darle más fichas iguales. Sus intereses: {intereses}.\n\nTarea:\n1. Tres tareas de ampliación con distinto tipo de exigencia: profundidad (más matices), complejidad (más variables) y creatividad (producto propio).\n2. Para cada tarea: enunciado para el alumno, tiempo estimado, competencia que desarrolla y cómo la evalúo sin sobrecargarme.\n3. Un mini-proyecto de 3 sesiones conectado con {intereses} que pueda hacer sin salir del aula.\n4. Cómo evitar que la ampliación se convierta en más deberes o en aislamiento del grupo.\n5. Qué señales indican que la tarea es demasiado fácil o demasiado difícil.\n\nFormato de salida: fichas en texto plano, tabla de evaluación y notas para el docente.\n\nCriterios de calidad: la ampliación no adelanta contenidos de cursos superiores sin criterio; el alumno sigue participando en las actividades comunes que aportan.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "materia",
   "contenido",
   "intereses"
  ],
  "salida": "Tres tareas de ampliación con enunciado y evaluación, un mini-proyecto de 3 sesiones y señales de ajuste.",
  "consejo": "Pregúntale al alumno qué quiere investigar antes de imprimir: la ampliación impuesta se abandona en dos semanas.",
  "_origen": "prompts.yaml",
  "id": "p-17"
 },
 {
  "titulo": "Role-play con información oculta para idiomas",
  "categoria": "Materiales y adaptación",
  "nivel": "Intermedio",
  "etapa": "Bachillerato",
  "objetivo": "Preparar una situación comunicativa oral con tarjetas, repreguntas y rúbrica observable.",
  "prompt": "Actúa como profesor de {idioma} que prepara una situación comunicativa oral.\n\nContexto: {curso} de Bachillerato, nivel {nivel_mcer}, {n} alumnos, 2 sesiones de 55 minutos. Tema de la unidad: {tema}. Quiero que hablen ellos, no yo.\n\nTarea:\n1. Tres situaciones comunicativas con conflicto o decisión: contexto, rol A, rol B, objetivo de cada uno e información oculta que solo tiene un rol.\n2. Tarjetas de rol listas para recortar, con {n_expresiones} expresiones útiles y una estructura de apoyo para quien se bloquea.\n3. Preguntas de seguimiento para el docente que obliguen a justificar y negociar.\n4. Rúbrica de 4 criterios para la producción oral, con descriptores observables.\n5. Variante de evaluación entre iguales con hoja de observación de 5 indicadores.\n\nFormato de salida: tarjetas, rúbrica en tabla y hoja de observación.\n\nCriterios de calidad: las situaciones exigen intercambio de información, no monólogos; el nivel lingüístico corresponde a {nivel_mcer}; las instrucciones van en {idioma} y la rúbrica en castellano para poder evaluarla.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "idioma",
   "curso",
   "nivel_mcer",
   "n",
   "tema",
   "n_expresiones"
  ],
  "salida": "Tres role-plays con información oculta, tarjetas con expresiones de apoyo, rúbrica de 4 criterios y hoja de coevaluación.",
  "consejo": "Prueba un role-play con dos compañeros: si a los dos minutos ya han dicho todo lo que saben, falta información oculta.",
  "_origen": "prompts.yaml",
  "id": "p-18"
 },
 {
  "titulo": "Estaciones de Educación Física con tarjetas y variantes",
  "categoria": "Materiales y adaptación",
  "nivel": "Básico",
  "etapa": "Primaria",
  "objetivo": "Montar una sesión por estaciones con variantes por nivel y escala de observación en vivo.",
  "prompt": "Actúa como maestro de Educación Física que organiza una sesión por estaciones.\n\nContexto: {curso} de Primaria, {n} alumnos, 45 minutos, patio con {material}. Trabajo {contenido} (por ejemplo, equilibrio, lanzamientos o desplazamientos). Hay 2 alumnos con movilidad reducida y 3 con dificultades de coordinación.\n\nTarea:\n1. 5 estaciones con: nombre, objetivo, material, organización, 2 variantes (más fácil y más difícil) y criterio de éxito observable.\n2. Tarjeta de estación en lenguaje infantil: 3 instrucciones máximo y un dibujo descrito en palabras.\n3. Rotación y tiempos: cuánto dura cada estación, cómo cambio y qué hago con quien termina antes.\n4. Adaptaciones para los alumnos indicados, sin cambiarlos de actividad.\n5. Cómo evalúo la sesión con una escala de 3 niveles mientras observo.\n\nFormato de salida: tabla de estaciones, 5 tarjetas y escala de observación.\n\nCriterios de calidad: la sesión se monta con el material del patio; ninguna estación deja a nadie esperando más de 2 minutos; las variantes cambian la tarea, no el criterio.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "n",
   "material",
   "contenido"
  ],
  "salida": "Tabla de 5 estaciones con variantes, tarjetas con instrucciones, plan de rotación y escala de observación de 3 niveles.",
  "consejo": "Cronometra la rotación en la primera sesión: si tardas más de 30 segundos en cambiar, pierdes un tercio de la clase.",
  "_origen": "prompts.yaml",
  "id": "p-19"
 },
 {
  "titulo": "Rúbrica de cuatro niveles desde criterios de evaluación",
  "categoria": "Evaluación y feedback",
  "nivel": "Intermedio",
  "etapa": "ESO",
  "objetivo": "Convertir criterios de evaluación en descriptores observables que el alumnado entienda antes de empezar.",
  "prompt": "Actúa como especialista en evaluación formativa.\n\nContexto: {materia}, {curso} de ESO. Criterios de evaluación que quiero evaluar: {criterios}. Producto o tarea: {tarea}. Número de criterios de calificación: {n_criterios}. El alumnado verá la rúbrica antes de empezar.\n\nTarea:\n1. Convierte cada criterio de evaluación en 3 o 4 criterios de calificación observables, con verbo de acción y evidencia.\n2. Redacta descriptores para 4 niveles, en positivo, sin ambigüedades como \"adecuado\" o \"correcto\".\n3. Añade una columna con la evidencia que debo poder ver o leer para asignar cada nivel.\n4. Enumera los errores de redacción de rúbricas que has evitado y por qué.\n5. Prepara una versión para el alumnado en lenguaje sencillo, sin perder precisión.\n\nFormato de salida: tabla con criterios en filas y niveles en columnas, más la versión simplificada.\n\nCriterios de calidad: los niveles se distinguen por lo que hace el alumnado, no por adjetivos; un descriptor no puede servir para dos niveles; el peso de cada criterio suma 100 %.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "materia",
   "curso",
   "criterios",
   "tarea",
   "n_criterios"
  ],
  "salida": "Rúbrica de 4 niveles con evidencias, lista de errores evitados y versión para el alumnado.",
  "consejo": "Pide a dos compañeros que asignen nivel a la misma producción con tu rúbrica: si no coinciden, el descriptor es ambiguo.",
  "_origen": "prompts.yaml",
  "id": "p-20"
 },
 {
  "titulo": "Corrección de 30 producciones con rúbrica y trazabilidad",
  "categoria": "Evaluación y feedback",
  "nivel": "Avanzado",
  "etapa": "Bachillerato",
  "objetivo": "Aplicar una rúbrica a un lote de textos anonimizados con evidencias citadas y casos marcados para revisión.",
  "prompt": "Actúa como corrector asistido que aplica una rúbrica sin decidir la nota final.\n\nContexto: {materia}, {curso} de Bachillerato, {n} producciones escritas de 300-400 palabras sobre \"{tarea}\". Rúbrica: {rubrica}. Voy a pegarte las producciones anonimizadas, numeradas como A01, A02 y así hasta el final, sin nombres ni datos personales.\n\nTarea:\n1. Para cada producción: nivel alcanzado en cada criterio, dos evidencias textuales (cita entre comillas y línea) y un comentario de 2 frases.\n2. Tabla resumen: código, criterios, puntuación propuesta y nivel de confianza (alto, medio, bajo).\n3. Marca los casos dudosos y explica por qué un docente debería revisarlos a mano.\n4. Errores del grupo: los 3 más frecuentes y una propuesta de repaso de 10 minutos.\n5. Qué no puedes evaluar con el texto que te he dado.\n\nFormato de salida: tabla por producción, tabla resumen y lista de casos dudosos.\n\nCriterios de calidad: no inventes citas; si una evidencia no está en el texto, escribe \"sin evidencia\"; la puntuación final la pongo yo.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "materia",
   "curso",
   "n",
   "tarea",
   "rubrica"
  ],
  "salida": "Tabla por producción con nivel, dos citas y comentario, tabla resumen con confianza y lista de casos a revisar a mano.",
  "consejo": "Corrige a mano cinco producciones antes de mirar la propuesta: esa es tu muestra de control para medir coincidencia.",
  "_origen": "prompts.yaml",
  "id": "p-21"
 },
 {
  "titulo": "Feedback formativo que el alumno pueda usar",
  "categoria": "Evaluación y feedback",
  "nivel": "Intermedio",
  "etapa": "Primaria",
  "objetivo": "Escribir comentarios accionables con plantilla, banco reutilizable y versión oral.",
  "prompt": "Actúa como docente que da feedback escrito en un trabajo de {materia}.\n\nContexto: {curso} de Primaria, tarea \"{tarea}\". Entrego los trabajos mañana. Quiero comentarios que el alumnado pueda aplicar, no \"muy bien\" ni \"sigue así\". Criterios trabajados: {criterios}.\n\nTarea:\n1. Plantilla de feedback con esta estructura: qué has hecho bien (concreto), qué mejorar (1 o 2 cosas), cómo hacerlo (paso a paso) y una pregunta para pensar.\n2. Tres ejemplos completos para tres niveles distintos de trabajo (inicial, en proceso y avanzado).\n3. Banco de 15 comentarios reutilizables por criterio, en lenguaje de 8 a 10 años.\n4. Versión oral de 60 segundos del mismo feedback para alumnado que no lee bien.\n5. Cómo comprobar que el alumno ha entendido el feedback y lo aplica en la siguiente tarea.\n\nFormato de salida: plantilla, ejemplos y banco de comentarios clasificado por criterio.\n\nCriterios de calidad: cada comentario señala una acción concreta; nunca se compara al alumno con un compañero; el tono es exigente y respetuoso.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "materia",
   "curso",
   "tarea",
   "criterios"
  ],
  "salida": "Plantilla de feedback en cuatro partes, tres ejemplos completos, 15 comentarios por criterio y versión oral de 60 segundos.",
  "consejo": "Al día siguiente pide a tres alumnos que te expliquen qué van a cambiar: si no lo saben, el comentario no era accionable.",
  "_origen": "prompts.yaml",
  "id": "p-22"
 },
 {
  "titulo": "Banco de 40 preguntas tipo test con distractores plausibles",
  "categoria": "Evaluación y feedback",
  "nivel": "Intermedio",
  "etapa": "ESO",
  "objetivo": "Generar ítems con distractores basados en errores reales y una clave comentada.",
  "prompt": "Actúa como experto en evaluación de aprendizajes.\n\nContexto: {materia}, {curso}, bloque \"{bloque}\", {n} alumnos. Prueba de 30 minutos con 20 preguntas. Niveles cognitivos que quiero cubrir (recordar, comprender, aplicar y analizar) en esta proporción aproximada: {proporcion}.\n\nTarea:\n1. 40 preguntas de opción múltiple con 4 opciones y una sola correcta, etiquetadas por nivel cognitivo.\n2. Distractores plausibles construidos sobre errores reales: concepto confundido, generalización excesiva, unidad incorrecta y causa-efecto invertidos. Explica el error que hay detrás de cada distractor.\n3. Clave de respuestas y justificación de la correcta en una línea.\n4. Señala las 5 preguntas con más riesgo de ambigüedad y cómo reescribirlas.\n5. Una pregunta de cada nivel para la versión adaptada con 3 opciones.\n\nFormato de salida: tabla con número, pregunta, opciones, correcta, nivel y error que detecta.\n\nCriterios de calidad: ninguna pregunta se responde por descarte evidente; no uses \"todas las anteriores\" ni \"ninguna de las anteriores\"; el enunciado no da pistas gramaticales de la respuesta.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "materia",
   "curso",
   "bloque",
   "n",
   "proporcion"
  ],
  "salida": "40 ítems con clave comentada, nivel cognitivo y error asociado, más 5 reescrituras y 4 ítems adaptados.",
  "consejo": "Pasa el test a un compañero de otra materia: si acierta sin saber el contenido, el distractor no discrimina.",
  "_origen": "prompts.yaml",
  "id": "p-23"
 },
 {
  "titulo": "Informe trimestral para la familia, sin jerga",
  "categoria": "Evaluación y feedback",
  "nivel": "Básico",
  "etapa": "Primaria",
  "objetivo": "Redactar un informe claro, con acuerdos concretos y una versión corta para mensajería.",
  "prompt": "Actúa como tutor o tutora que redacta el informe trimestral.\n\nContexto: alumno o alumna de {curso} de Primaria. Datos que tengo: notas por área {notas}, observaciones {observaciones}, asistencia {asistencia} y medidas de apoyo {medidas}. La familia lee poco en castellano y prefiere frases cortas.\n\nTarea:\n1. Informe de una página con: cómo ha ido el trimestre, qué ha aprendido, qué le cuesta y qué vamos a hacer, con 3 frases por apartado.\n2. Lenguaje claro: sin siglas, sin \"adquiere\" y sin \"no alcanza los objetivos\" a secas.\n3. Tres acuerdos concretos para casa que no sean \"estudiar más\".\n4. Versión de 5 líneas para enviar por la mensajería del centro.\n5. Aviso: qué no debo escribir nunca en un informe (diagnósticos, comparaciones, juicios de valor).\n\nFormato de salida: informe en texto plano, versión corta y lista de \"no escribir\".\n\nCriterios de calidad: cada afirmación se apoya en un dato que te he dado; no inventes notas ni diagnósticos; el tono no genera alarma ni falsas esperanzas.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "notas",
   "observaciones",
   "asistencia",
   "medidas"
  ],
  "salida": "Informe de una página, versión de 5 líneas, tres acuerdos para casa y lista de expresiones prohibidas.",
  "consejo": "Lee el informe en voz alta como si se lo contaras a la familia en el pasillo: lo que suene raro, fuera.",
  "_origen": "prompts.yaml",
  "id": "p-24"
 },
 {
  "titulo": "Escala de observación y coevaluación en Educación Física",
  "categoria": "Evaluación y feedback",
  "nivel": "Básico",
  "etapa": "Primaria",
  "objetivo": "Evaluar en movimiento con una escala rápida y una hoja de coevaluación infantil.",
  "prompt": "Actúa como maestro de Educación Física que evalúa mientras el grupo se mueve.\n\nContexto: {curso} de Primaria, unidad de {contenido}, {n} alumnos, {n_sesiones} sesiones. Quiero evaluar con observación directa sin llevar un cuaderno enorme. Indicadores que me interesan: {indicadores}.\n\nTarea:\n1. Escala de observación de 5 indicadores con 3 niveles y descriptores que se puedan marcar en 5 segundos.\n2. Versión en tarjeta para llevar en el bolsillo o en el móvil: una fila por alumno y códigos cortos.\n3. Instrumento de coevaluación entre parejas con 4 criterios y semáforo, en lenguaje infantil.\n4. Cómo registrar la evidencia sin perder clase: momentos concretos y qué anoto.\n5. Cómo pasar de la observación a la nota sin inventar números.\n\nFormato de salida: escala en tabla, tarjeta resumida y hoja de coevaluación.\n\nCriterios de calidad: los indicadores son observables en una sesión; ningún indicador mide \"actitud\" sin definir qué se ve; la escala se puede usar con 25 alumnos en 45 minutos.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "contenido",
   "n",
   "n_sesiones",
   "indicadores"
  ],
  "salida": "Escala de 5 indicadores por 3 niveles, tarjeta de registro rápido, hoja de coevaluación y criterio de conversión a nota.",
  "consejo": "Prueba la tarjeta en una sesión real: si no puedes marcar mientras explicas, reduce a tres indicadores.",
  "_origen": "prompts.yaml",
  "id": "p-25"
 },
 {
  "titulo": "Rúbrica de proyecto con autoevaluación y coevaluación",
  "categoria": "Evaluación y feedback",
  "nivel": "Intermedio",
  "etapa": "ESO",
  "objetivo": "Evaluar producto y proceso con tres miradas y evitar que el equipo pague el incumplimiento de uno.",
  "prompt": "Actúa como docente que evalúa un proyecto con tres miradas: la mía, la del equipo y la del propio alumno.\n\nContexto: {materia}, {curso} de ESO, proyecto \"{proyecto}\", equipos de {n_equipo} alumnos, 3 semanas. Producto: {producto}. Criterios de evaluación: {criterios}.\n\nTarea:\n1. Rúbrica de 5 criterios por 4 niveles para el producto y el proceso, con evidencias observables.\n2. Autoevaluación del alumno: 8 preguntas con escala y dos preguntas abiertas sobre qué haría distinto.\n3. Coevaluación entre miembros del equipo: 4 indicadores de aportación, con espacio para un comentario constructivo.\n4. Reparto de pesos entre nota individual y de equipo, justificado en dos líneas.\n5. Cómo detectar a quien no aporta y cómo evitar que el equipo entero pague su incumplimiento.\n\nFormato de salida: tres tablas y una nota metodológica con los pesos.\n\nCriterios de calidad: las tres miradas miden cosas distintas; la coevaluación no puede usarse para ajustar cuentas; el alumnado entiende los descriptores sin explicación adicional.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "materia",
   "curso",
   "proyecto",
   "n_equipo",
   "producto",
   "criterios"
  ],
  "salida": "Rúbrica de producto y proceso, autoevaluación de 10 preguntas, coevaluación de 4 indicadores y reparto de pesos.",
  "consejo": "Publica los pesos antes de empezar el proyecto: si los cambias al final, la coevaluación se convierte en un ajuste de cuentas.",
  "_origen": "prompts.yaml",
  "id": "p-26"
 },
 {
  "titulo": "Analizar resultados de una prueba y decidir qué hacer",
  "categoria": "Evaluación y feedback",
  "nivel": "Avanzado",
  "etapa": "ESO",
  "objetivo": "Pasar de los porcentajes de acierto a un plan de refuerzo de dos semanas con hipótesis comprobables.",
  "prompt": "Actúa como jefe de estudios o docente que analiza resultados para decidir qué hacer la semana siguiente.\n\nContexto: prueba de {materia}, {curso}, {n} alumnos. Resultados por pregunta (aciertos sobre el total del grupo): {resultados}. Notas agrupadas: {distribucion}. Contenidos trabajados: {contenidos}.\n\nTarea:\n1. Lectura de resultados: qué preguntas falla el grupo entero, cuáles fallan solo algunos y qué indica cada patrón.\n2. Tres hipótesis de la causa de los fallos más repetidos y cómo comprobar cada una en 10 minutos de clase.\n3. Plan de refuerzo de 2 semanas: qué se retoma, con qué actividad y qué evidencia demuestra mejora.\n4. Qué no merece la pena repetir y por qué.\n5. Mensaje de 3 líneas para el equipo docente con la conclusión.\n\nFormato de salida: tablas, plan en lista y mensaje final.\n\nCriterios de calidad: no interpretes un porcentaje bajo como falta de esfuerzo sin comprobar la hipótesis; distingue error de contenido, de enunciado y de procedimiento.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "materia",
   "curso",
   "n",
   "resultados",
   "distribucion",
   "contenidos"
  ],
  "salida": "Lectura de patrones de error, tres hipótesis con prueba rápida, plan de refuerzo de 2 semanas y mensaje al equipo.",
  "consejo": "Antes de culpar al alumnado, revisa cuántos fallos vienen de un enunciado mal redactado: pasa cada vez en más pruebas.",
  "_origen": "prompts.yaml",
  "id": "p-27"
 },
 {
  "titulo": "Prueba oral: preguntas, rúbrica y registro en vivo",
  "categoria": "Evaluación y feedback",
  "nivel": "Intermedio",
  "etapa": "Bachillerato",
  "objetivo": "Examinar exposiciones de 5 minutos con repreguntas y una hoja que se rellena mientras escuchas.",
  "prompt": "Actúa como docente que evalúa una exposición oral de 5 minutos por alumno.\n\nContexto: {materia}, {curso} de Bachillerato, {n} alumnos, 2 sesiones para examinar. Tema: {tema}. Quiero que la nota refleje lo que saben explicar, no lo que han memorizado. Tiempo por alumno: {tiempo}.\n\nTarea:\n1. Tres bancos de preguntas de distinta dificultad, con 2 preguntas de seguimiento cada una para repreguntar.\n2. Rúbrica de 4 criterios (contenido, estructura, claridad y respuesta a preguntas) con 4 niveles y evidencias.\n3. Guion de 30 segundos para abrir y cerrar cada examen de forma idéntica con todos.\n4. Hoja de registro para anotar en vivo: códigos cortos y comentario posterior.\n5. Cómo actuar con el alumno que se bloquea y con el que se extiende sin decir nada nuevo.\n\nFormato de salida: bancos de preguntas, rúbrica, hoja de registro y guion.\n\nCriterios de calidad: las preguntas de seguimiento comprueban comprensión, no memoria; todos los alumnos tienen la misma oportunidad de preguntar; la rúbrica se aplica a ritmo de un alumno cada 7 minutos.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "materia",
   "curso",
   "n",
   "tema",
   "tiempo"
  ],
  "salida": "Tres bancos de preguntas con repreguntas, rúbrica de 4 criterios, hoja de registro en vivo y guion de apertura y cierre.",
  "consejo": "Graba dos exámenes y puntúalos después sin mirar: descubrirás cuánto te influye la primera impresión.",
  "_origen": "prompts.yaml",
  "id": "p-28"
 },
 {
  "titulo": "Auditoría de una rúbrica que ya uso",
  "categoria": "Evaluación y feedback",
  "nivel": "Avanzado",
  "etapa": "Todas",
  "objetivo": "Detectar descriptores ambiguos y sesgos antes de que la rúbrica llegue al alumnado.",
  "prompt": "Actúa como evaluador externo que revisa una rúbrica antes de que la use el alumnado.\n\nContexto: rúbrica que utilizo en {materia}, {curso}, para evaluar {tarea}. Te la pego: {rubrica}. Peso en la nota: {peso}. Número de alumnos: {n}.\n\nTarea:\n1. Diagnóstico con esta lista: criterios que mezclan dos cosas, descriptores intercambiables entre niveles, adjetivos sin evidencia, niveles que no se pueden observar en el producto, criterios que no se corresponden con la tarea y suma de pesos incorrecta.\n2. Reescribe solo los descriptores problemáticos, indicando qué cambia y por qué.\n3. Comprueba la coherencia: aplica la rúbrica a 2 producciones ficticias (una buena y una floja) y muestra la puntuación que saldría.\n4. Riesgos de sesgo: qué puede penalizar sin querer a alumnado con NEE, con otra lengua materna o con menos recursos.\n5. Decisión: usar, ajustar o rehacer, con criterio.\n\nFormato de salida: tabla de diagnóstico, descriptores reescritos y prueba de aplicación.\n\nCriterios de calidad: no cambies criterios por gusto; cada crítica va acompañada de la corrección; si la rúbrica está bien, dilo.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "materia",
   "curso",
   "tarea",
   "rubrica",
   "peso",
   "n"
  ],
  "salida": "Diagnóstico en tabla, descriptores reescritos, aplicación a dos producciones y decisión razonada.",
  "consejo": "Aplica la rúbrica a un trabajo tuyo de cuando estudiabas: es la prueba más rápida de si los niveles altos son alcanzables.",
  "_origen": "prompts.yaml",
  "id": "p-29"
 },
 {
  "titulo": "Email difícil a una familia por un conflicto entre alumnos",
  "categoria": "Comunicación y familias",
  "nivel": "Intermedio",
  "etapa": "ESO",
  "objetivo": "Escribir un correo que deje constancia, mantenga la relación y no prometa lo que no se puede cumplir.",
  "prompt": "Actúa como tutor o tutora que debe escribir a una familia por un conflicto entre dos alumnos.\n\nContexto: {curso} de ESO. Hechos objetivos: {hechos} (qué pasó, cuándo, quién vio qué y medidas tomadas). La familia {destinatario} está molesta porque cree que no hemos actuado. Nos hemos reunido {reuniones} veces. Quiero mantener la relación y dejar constancia por escrito.\n\nTarea:\n1. Email de 200-250 palabras con: asunto claro, hechos sin adjetivos, medidas adoptadas, qué pedimos a la familia y próxima cita.\n2. Una frase que reconozca su preocupación sin admitir culpas ni prometer lo que no puedo cumplir.\n3. Qué no escribir: juicios sobre el hijo, comparaciones con otros alumnos y promesas de sanción.\n4. Versión más breve para la mensajería del centro, con el mismo contenido.\n5. Tres respuestas posibles si la familia contesta con enfado y qué hacer en cada caso.\n\nFormato de salida: email, versión corta, lista de evitaciones y respuestas preparadas.\n\nCriterios de calidad: todo lo que afirmo se apoya en los hechos que te he dado; nada de lenguaje administrativo vacío; queda claro el siguiente paso y quién lo da.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "hechos",
   "destinatario",
   "reuniones"
  ],
  "salida": "Correo de 200-250 palabras, versión breve, lista de frases a evitar y tres respuestas ante una réplica airada.",
  "consejo": "Léelo como si fueras la familia: si en la primera línea ya te pones a la defensiva, reescribe el arranque.",
  "_origen": "prompts.yaml",
  "id": "p-30"
 },
 {
  "titulo": "Comunicado de absentismo con protocolo y registro",
  "categoria": "Comunicación y familias",
  "nivel": "Intermedio",
  "etapa": "Todas",
  "objetivo": "Activar el protocolo de absentismo con carta, registro interno y guion de entrevista.",
  "prompt": "Actúa como tutor o tutora y jefe de estudios que activan el protocolo de absentismo.\n\nContexto: {etapa}, {curso}. Alumno con {n_faltas} faltas sin justificar en {periodo} y {n_retrasos} retrasos. Hemos llamado {llamadas} veces sin respuesta. Situación familiar: {situacion} (lo que sabemos, sin suposiciones). Protocolo del centro: {protocolo}.\n\nTarea:\n1. Carta a la familia: hechos con fechas, importancia de la asistencia, qué necesitamos y cita concreta.\n2. Tono: firme y colaborativo, sin amenazas y sin minimizar.\n3. Registro interno de actuaciones para el expediente, en 6 líneas.\n4. Guion de 5 minutos para la entrevista presencial, con las 3 preguntas clave y cómo reaccionar si la familia se cierra.\n5. Derivación: cuándo paso el caso a servicios sociales o a Inspección y con qué documento.\n\nFormato de salida: carta, registro, guion y criterios de derivación.\n\nCriterios de calidad: no diagnostiques la causa del absentismo; separa hechos de interpretaciones; la carta se entiende a la primera lectura.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "etapa",
   "curso",
   "n_faltas",
   "periodo",
   "n_retrasos",
   "llamadas",
   "situacion",
   "protocolo"
  ],
  "salida": "Carta con fechas, registro de actuaciones, guion de entrevista de 5 minutos y criterios de derivación.",
  "consejo": "Comprueba las fechas en el registro de faltas antes de firmar: un error de un día desmonta el expediente.",
  "_origen": "prompts.yaml",
  "id": "p-31"
 },
 {
  "titulo": "Convocatoria de reunión de tutoría con orden del día",
  "categoria": "Comunicación y familias",
  "nivel": "Básico",
  "etapa": "Primaria",
  "objetivo": "Preparar una reunión de familias con tiempos, acuerdos y resumen para quien no asiste.",
  "prompt": "Actúa como tutor o tutora que convoca la reunión de principio de curso.\n\nContexto: {curso} de Primaria, {n} familias, reunión de {duracion} minutos en el aula. Temas que quiero tratar: {temas}. Hay familias que no hablan castellano y otras que ya conocen el centro.\n\nTarea:\n1. Convocatoria de una página: fecha, hora, lugar, orden del día con tiempos y qué se decide en cada punto.\n2. Guion del docente: qué digo en cada punto, en frases cortas, y qué pido a las familias.\n3. Hoja de asistencia y hoja de acuerdos para firmar.\n4. Tres formas de recoger preguntas sin que la reunión se desmadre (antes, durante y después).\n5. Resumen de 5 líneas para enviar al día siguiente a quien no vino.\n\nFormato de salida: convocatoria, guion, hojas y resumen.\n\nCriterios de calidad: la reunión cabe en {duracion} minutos; cada punto tiene un objetivo, no solo un tema; no se pide a las familias nada que no se haya explicado.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "n",
   "duracion",
   "temas"
  ],
  "salida": "Convocatoria de una página, guion con tiempos, hoja de acuerdos y resumen para las familias ausentes.",
  "consejo": "Ensaya el guion con cronómetro: las reuniones se van siempre en el punto que parece más fácil.",
  "_origen": "prompts.yaml",
  "id": "p-32"
 },
 {
  "titulo": "Mensaje de reconocimiento a una familia",
  "categoria": "Comunicación y familias",
  "nivel": "Básico",
  "etapa": "Primaria",
  "objetivo": "Comunicar un avance concreto sin que suene a plantilla ni genere comparaciones.",
  "prompt": "Actúa como tutor o tutora que quiere reconocer un avance concreto.\n\nContexto: alumno o alumna de {curso} de Primaria. Logro concreto: {logro}. Contexto: {contexto} (por ejemplo, ha empezado a levantar la mano o ha terminado sus tareas tres días seguidos). Familia: {familia}.\n\nTarea:\n1. Mensaje de 90-120 palabras para la familia, con el logro concreto, qué ha hecho el alumno y por qué importa.\n2. Que no suene a plantilla ni a \"felicidades por su esfuerzo\" genérico.\n3. Versión para agenda o mensajería, de 3 líneas.\n4. Una frase para decírselo al alumno en clase, en público o en privado según {preferencia}.\n5. Qué evitar: comparaciones, promesas de nota e ironía.\n\nFormato de salida: mensaje, versión corta y frase para el alumno.\n\nCriterios de calidad: el logro es observable y está descrito con un hecho, no con un adjetivo; el mensaje se puede enviar tal cual.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "logro",
   "contexto",
   "familia",
   "preferencia"
  ],
  "salida": "Mensaje de 90-120 palabras, versión de 3 líneas y frase para decir al alumno.",
  "consejo": "Envía uno a la semana: tres mensajes así al trimestre cambian más la relación que una circular.",
  "_origen": "prompts.yaml",
  "id": "p-33"
 },
 {
  "titulo": "Circular de salida complementaria con autorizaciones",
  "categoria": "Comunicación y familias",
  "nivel": "Básico",
  "etapa": "Todas",
  "objetivo": "Preparar la documentación de una salida con los datos imprescindibles y un plan de contingencia.",
  "prompt": "Actúa como coordinador de una salida escolar.\n\nContexto: {etapa}, {curso}, salida a {destino} el {fecha}, {n} alumnos, {n_docentes} docentes, desplazamiento en {transporte}, coste {coste} por alumno. Objetivo didáctico: {objetivo_didactico}. Alumnado con necesidades: {necesidades}.\n\nTarea:\n1. Circular para familias: qué, cuándo, dónde, coste, qué llevar, qué no llevar y horas de salida y vuelta.\n2. Autorización: datos mínimos necesarios, alergias y medicación, teléfono de urgencia y consentimiento de imagen (sí o no).\n3. Lista de comprobación previa: permisos, seguros, botiquín, ratios y alumnado que no va.\n4. Plan de contingencia: lluvia, retraso, alumno que se marea y pérdida de un menor.\n5. Mensaje de recordatorio de 3 líneas para el día anterior.\n\nFormato de salida: circular, autorización, lista de comprobación, plan y recordatorio.\n\nCriterios de calidad: solo pido los datos imprescindibles; la autorización se entiende sin preguntar; la circular no supera una página.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "etapa",
   "curso",
   "destino",
   "fecha",
   "n",
   "n_docentes",
   "transporte",
   "coste",
   "objetivo_didactico",
   "necesidades"
  ],
  "salida": "Circular de una página, autorización con datos mínimos, checklist previa, plan de contingencia y recordatorio final.",
  "consejo": "Revisa la autorización con la persona que lleve la protección de datos del centro: pides datos de salud y eso tiene norma.",
  "_origen": "prompts.yaml",
  "id": "p-34"
 },
 {
  "titulo": "Respuesta a una queja formal de una familia",
  "categoria": "Comunicación y familias",
  "nivel": "Avanzado",
  "etapa": "Todas",
  "objetivo": "Redactar una respuesta que cierre el conflicto y se sostenga si el caso escala a Inspección.",
  "prompt": "Actúa como jefe de estudios que responde a una reclamación por escrito.\n\nContexto: reclamación recibida: {reclamacion}. Hechos comprobados: {hechos}. Medidas adoptadas: {medidas}. Normativa aplicable: {normativa}. Plazo de respuesta: {plazo}. Quiero una respuesta que cierre el conflicto y sirva si el caso escala.\n\nTarea:\n1. Borrador con: acuse de recibo, hechos comprobados, actuación del centro, respuesta punto por punto a la reclamación y vía de recurso.\n2. Separa lo que puedo afirmar de lo que no sé y cómo redactarlo sin ambigüedad.\n3. Tono: institucional y claro, sin defensividad y sin admisiones de responsabilidad que no correspondan.\n4. Versión para el expediente con el registro de fechas y actuaciones.\n5. Qué hago si la familia insiste o acude a Inspección.\n\nFormato de salida: respuesta, registro y plan de escalado.\n\nCriterios de calidad: cada punto de la reclamación tiene respuesta explícita; no se promete nada que no esté en las medidas; el texto se sostiene si lo lee un inspector.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "reclamacion",
   "hechos",
   "medidas",
   "normativa",
   "plazo"
  ],
  "salida": "Borrador punto por punto, registro fechado de actuaciones y plan de actuación ante Inspección.",
  "consejo": "Que lo lea alguien que no conozca el caso: si no entiende qué pasó y qué se hizo, no está listo.",
  "_origen": "prompts.yaml",
  "id": "p-35"
 },
 {
  "titulo": "Explicar a las familias cómo usamos la IA en el aula",
  "categoria": "Comunicación y familias",
  "nivel": "Avanzado",
  "etapa": "Todas",
  "objetivo": "Traducir la política de IA del centro a una explicación de cinco minutos y una circular sin tecnicismos.",
  "prompt": "Actúa como equipo directivo que explica a las familias el uso de IA en el centro.\n\nContexto: {etapa}. Herramientas que usamos: {herramientas}. Usos previstos: {usos}. Usos que no hacemos: {limites}. Marco: política de IA del centro y normativa de protección de datos. Canal: reunión de {n} familias y circular escrita.\n\nTarea:\n1. Explicación de 5 minutos en lenguaje llano: qué es la IA generativa, qué hacemos y qué no, y qué derechos tienen las familias.\n2. Circular de una página con la misma información y 8 preguntas frecuentes reales, con respuestas de 2 líneas.\n3. Cómo explicar que no se suben datos identificativos de menores y qué pasa si una familia no quiere que su hijo use la herramienta.\n4. Tres preguntas difíciles que me van a hacer y respuesta preparada, sin promesas.\n5. Qué canal abro para dudas y cómo registro las respuestas.\n\nFormato de salida: guion, circular, preguntas frecuentes y respuestas difíciles.\n\nCriterios de calidad: nada de tecnicismos sin explicar; no se vende la herramienta; queda claro que la decisión pedagógica y la evaluación son del profesorado.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "etapa",
   "herramientas",
   "usos",
   "limites",
   "n"
  ],
  "salida": "Guion de 5 minutos, circular de una página con 8 preguntas frecuentes y tres respuestas a preguntas difíciles.",
  "consejo": "Pregunta a dos familias qué han entendido antes de enviar la circular: si no saben decir qué no se hace, faltan límites.",
  "_origen": "prompts.yaml",
  "id": "p-36"
 },
 {
  "titulo": "Acta de reunión a partir de notas desordenadas",
  "categoria": "Gestión y organización",
  "nivel": "Básico",
  "etapa": "Todas",
  "objetivo": "Convertir notas sueltas en un acta con acuerdos, responsables y plazos verificables.",
  "prompt": "Actúa como secretario o secretaria de una reunión de ciclo.\n\nContexto: notas que he tomado durante la reunión: {notas}. Asistentes: {asistentes}. Duración: {duracion}. Temas tratados: {temas}. Acuerdos que recuerdo: {acuerdos}.\n\nTarea:\n1. Acta con: datos de la reunión, orden del día, resumen de cada punto (máximo 4 líneas), acuerdos con responsable y fecha, y pendientes para la siguiente.\n2. Separa lo que fue debate de lo que fue acuerdo.\n3. Marca lo que no está claro en mis notas y pregúntame en lugar de rellenarlo.\n4. Tabla de acuerdos: acuerdo, responsable, plazo y cómo se comprueba.\n5. Correo de 5 líneas para enviar el acta al ciclo o al claustro.\n\nFormato de salida: acta en texto plano, tabla de acuerdos y correo.\n\nCriterios de calidad: no inventes intervenciones ni acuerdos; sustituye nombres por roles si no los he dado; el acta no juzga a nadie.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "notas",
   "asistentes",
   "duracion",
   "temas",
   "acuerdos"
  ],
  "salida": "Acta con resumen por puntos, tabla de acuerdos con responsable y plazo, lista de dudas y correo de envío.",
  "consejo": "Envía el acta en 48 horas: después, cada asistente recuerda una reunión distinta.",
  "_origen": "prompts.yaml",
  "id": "p-37"
 },
 {
  "titulo": "Organizar la semana: espacios, agrupamientos y apoyos",
  "categoria": "Gestión y organización",
  "nivel": "Intermedio",
  "etapa": "Primaria",
  "objetivo": "Cuadrar grupos, espacios y apoyos en una semana con actividades especiales y recursos limitados.",
  "prompt": "Actúa como coordinador de etapa que organiza los recursos de la semana.\n\nContexto: {etapa}, {n_grupos} grupos, {n_docentes} docentes, espacios disponibles: {espacios}. Apoyos: {apoyos}. Actividades especiales de la semana: {actividades}. Restricciones: {restricciones}.\n\nTarea:\n1. Cuadro semanal por franjas con: grupo, espacio, docente y apoyo, señalando los solapamientos.\n2. Tres conflictos de espacio previsibles y cómo resolverlos sin quitar la actividad a nadie.\n3. Agrupamientos flexibles para los momentos de lectura y de matemáticas, con criterio y duración.\n4. Qué hago si falta un docente: plan de cobertura con prioridades.\n5. Dos indicadores para saber si la organización funciona y cómo los miro.\n\nFormato de salida: cuadro semanal en tabla y lista de conflictos con soluciones.\n\nCriterios de calidad: ningún grupo queda sin docente ni espacio; los apoyos no se convierten en sacar niños del aula por defecto; cada cambio se explica en una línea.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "etapa",
   "n_grupos",
   "n_docentes",
   "espacios",
   "apoyos",
   "actividades",
   "restricciones"
  ],
  "salida": "Cuadro semanal con docentes, espacios y apoyos, tres conflictos resueltos, plan de cobertura e indicadores.",
  "consejo": "Marca en rojo las franjas con dos grupos en el mismo espacio: son los conflictos que estallan en octubre.",
  "_origen": "prompts.yaml",
  "id": "p-38"
 },
 {
  "titulo": "Inventario y presupuesto de departamento",
  "categoria": "Gestión y organización",
  "nivel": "Intermedio",
  "etapa": "FP",
  "objetivo": "Priorizar compras con criterio didáctico y defender el presupuesto ante dirección.",
  "prompt": "Actúa como jefe de departamento que prepara el presupuesto del curso.\n\nContexto: departamento de {especialidad}, {n_docentes} docentes, {n_grupos} grupos, presupuesto asignado: {presupuesto}. Material inventariado: {inventario}. Necesidades detectadas: {necesidades}. Prioridad del centro este curso: {prioridad}.\n\nTarea:\n1. Inventario ordenado por uso y estado: qué se usa, qué está roto y qué ha caducado.\n2. Propuesta de compra en 3 bloques (imprescindible, mejora y prescindible), con coste estimado y justificación didáctica.\n3. Tabla de amortización: qué material conviene reparar antes que comprar.\n4. Alternativas gratuitas o de bajo coste para las 3 necesidades más caras.\n5. Texto de 5 líneas para defender el presupuesto ante dirección.\n\nFormato de salida: tablas, propuesta de compra y texto de defensa.\n\nCriterios de calidad: los costes se marcan como estimación; ninguna compra se justifica solo por \"está en el currículo\"; el total no supera {presupuesto}.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "especialidad",
   "n_docentes",
   "n_grupos",
   "presupuesto",
   "inventario",
   "necesidades",
   "prioridad"
  ],
  "salida": "Inventario por uso y estado, compra priorizada en tres bloques con coste estimado, tabla de reparación y texto de defensa.",
  "consejo": "Pide precios reales de dos proveedores antes de enviar la propuesta: las estimaciones del modelo se quedan cortas.",
  "_origen": "prompts.yaml",
  "id": "p-39"
 },
 {
  "titulo": "Calendario de evaluaciones sin solapamientos",
  "categoria": "Gestión y organización",
  "nivel": "Intermedio",
  "etapa": "Todas",
  "objetivo": "Cuadrar pruebas y entregas de todo un periodo con reglas explícitas y plan de ajuste.",
  "prompt": "Actúa como jefe de estudios que cuadra el calendario de evaluaciones.\n\nContexto: {etapa}, {n_grupos} grupos, {n_materias} materias, periodo de {duracion} días. Fechas fijas: {fechas_fijas} (excursiones, festivos, actividades). Restricciones: {restricciones}.\n\nTarea:\n1. Calendario de evaluaciones por grupo y materia, con un máximo de {max_pruebas} pruebas por semana y ninguna materia con dos pruebas el mismo día.\n2. Reparto de las entregas de trabajos para no acumular todo en la última semana.\n3. Huecos para recuperaciones y para la sesión de entrega de notas.\n4. Cómo se comunica el calendario al alumnado y con cuánta antelación.\n5. Plan de ajuste si se cae una semana por imprevisto.\n\nFormato de salida: calendario en tabla por semanas, reglas aplicadas y plan B.\n\nCriterios de calidad: las restricciones se respetan; no hay dos pruebas del mismo grupo el mismo día; el calendario cabe en el periodo indicado.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "etapa",
   "n_grupos",
   "n_materias",
   "duracion",
   "fechas_fijas",
   "restricciones",
   "max_pruebas"
  ],
  "salida": "Calendario semanal por grupo, reglas de reparto, huecos de recuperación y plan de ajuste.",
  "consejo": "Publica el calendario en la web del centro: si solo circula por el claustro, las familias se enteran tarde.",
  "_origen": "prompts.yaml",
  "id": "p-40"
 },
 {
  "titulo": "Acogida de un alumno que llega a mitad de curso",
  "categoria": "Gestión y organización",
  "nivel": "Intermedio",
  "etapa": "Todas",
  "objetivo": "Organizar los primeros días, una evaluación inicial sin idioma y un seguimiento a un mes.",
  "prompt": "Actúa como tutor o tutora que recibe a un alumno nuevo en enero.\n\nContexto: {etapa}, {curso}, alumno de {origen}, incorporación el {fecha}. Lengua familiar: {lengua}. Escolarización previa: {escolarizacion}. Necesidades detectadas: {necesidades}. Duración estimada de la estancia: {duracion}.\n\nTarea:\n1. Plan de los primeros 5 días: quién le acompaña, qué se le explica, qué se evalúa y qué no.\n2. Evaluación inicial realista: 3 instrumentos que no dependan del idioma y qué hago con los resultados.\n3. Material de acogida: mapa del centro, horario, personas de referencia y normas básicas, en {lengua}.\n4. Cómo lo presento al grupo y qué pido al alumnado (tutoría entre iguales con funciones concretas).\n5. Seguimiento a 2 semanas y a 1 mes: qué indicadores miro y cuándo aviso a orientación.\n\nFormato de salida: plan por días, instrumentos, material e indicadores.\n\nCriterios de calidad: nada de evaluar contenidos que no ha podido cursar; se distingue lo que es lengua de lo que es contenido; el alumno no queda señalado ante el grupo.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "etapa",
   "curso",
   "origen",
   "fecha",
   "lengua",
   "escolarizacion",
   "necesidades",
   "duracion"
  ],
  "salida": "Plan de cinco días, tres instrumentos de evaluación sin idioma, material de acogida e indicadores de seguimiento.",
  "consejo": "Prepara el aula antes de que llegue: una silla vacía al lado de un alumno tranquilo vale más que cualquier protocolo.",
  "_origen": "prompts.yaml",
  "id": "p-41"
 },
 {
  "titulo": "Memoria de fin de curso con datos, no con adornos",
  "categoria": "Gestión y organización",
  "nivel": "Intermedio",
  "etapa": "Todas",
  "objetivo": "Redactar una memoria que sirva para decidir el curso siguiente y no solo para archivar.",
  "prompt": "Actúa como coordinador que redacta la memoria anual.\n\nContexto: {etapa} o {departamento}, curso {curso_escolar}. Datos que tengo: resultados por materia {resultados}, actividades realizadas {actividades}, incidencias {incidencias}, formación recibida {formacion} y objetivos del curso pasado {objetivos}. Quiero una memoria útil para el curso siguiente, no un trámite.\n\nTarea:\n1. Estructura con 8 apartados y qué va en cada uno, ajustada a {extension} páginas.\n2. Redacción de los apartados de resultados, actividades y formación con los datos que te he dado.\n3. Análisis: qué funcionó, qué no y por qué, separando causa de coincidencia.\n4. Propuestas para el curso siguiente con prioridad y responsables.\n5. Anexo de evidencias: qué documentos conviene guardar y dónde.\n\nFormato de salida: memoria redactada, tabla de propuestas y lista de anexos.\n\nCriterios de calidad: cada afirmación se apoya en un dato; sin autobombo ni catastrofismo; las propuestas son ejecutables con los recursos reales.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "etapa",
   "departamento",
   "curso_escolar",
   "resultados",
   "actividades",
   "incidencias",
   "formacion",
   "objetivos",
   "extension"
  ],
  "salida": "Memoria de 8 apartados con datos, análisis de causas, propuestas priorizadas con responsables y anexo de evidencias.",
  "consejo": "Escribe primero el apartado de propuestas: si no hay ninguna, la memoria es un archivo muerto.",
  "_origen": "prompts.yaml",
  "id": "p-42"
 },
 {
  "titulo": "Salida de dos días: plan por horas y contingencias",
  "categoria": "Gestión y organización",
  "nivel": "Intermedio",
  "etapa": "ESO",
  "objetivo": "Organizar una actividad con pernocta con responsables por tramo y ratios claros.",
  "prompt": "Actúa como coordinador de una actividad complementaria con pernocta.\n\nContexto: {etapa}, {curso}, {n} alumnos, {n_docentes} docentes, destino {destino}, {n_dias} días, coste {coste}, transporte {transporte}. Alumnado con necesidades: {necesidades}. Peticiones de familias: {peticiones}.\n\nTarea:\n1. Plan detallado por horas: actividad, responsable, agrupamiento, material y punto de encuentro.\n2. Ratios y asignación de docentes por grupo, con quién atiende incidencias y quién lleva la documentación.\n3. Normas para el alumnado en lenguaje claro, con las consecuencias acordadas y el procedimiento ante un incumplimiento grave.\n4. Plan de contingencia: retraso, accidente leve, alumno perdido, cancelación por meteorología y falta de un docente.\n5. Documentación: autorizaciones, seguros, botiquín, medicación, contactos de emergencia y qué se queda en el centro.\n\nFormato de salida: plan por horas en tabla, normas, contingencias y checklist de documentación.\n\nCriterios de calidad: cada hora tiene un responsable; ningún alumno queda sin docente de referencia; las normas se explican en 2 minutos.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "etapa",
   "curso",
   "n",
   "n_docentes",
   "destino",
   "n_dias",
   "coste",
   "transporte",
   "necesidades",
   "peticiones"
  ],
  "salida": "Plan por horas con responsable, asignación de ratios, normas con consecuencias, plan de contingencia y checklist documental.",
  "consejo": "Lleva impresa la lista con alergias y medicación: en una urgencia no vas a abrir el correo del centro.",
  "_origen": "prompts.yaml",
  "id": "p-43"
 },
 {
  "titulo": "Tutoría sobre el móvil y las capturas compartidas",
  "categoria": "Tutoría y convivencia",
  "nivel": "Intermedio",
  "etapa": "ESO",
  "objetivo": "Preparar una sesión que analice consecuencias reales sin morallina ni exposición personal.",
  "prompt": "Actúa como tutor o tutora que prepara una sesión sobre uso del móvil.\n\nContexto: {curso} de ESO, {n} alumnos, 55 minutos. Han pasado cosas en el grupo: {situacion} (por ejemplo, un grupo de mensajería con capturas o un vídeo compartido sin permiso). Normas del centro: {normas}.\n\nTarea:\n1. Guion de la sesión: apertura, actividad central y cierre, con tiempos.\n2. Un caso realista, sin identificar a nadie, para analizar consecuencias legales, sociales y personales.\n3. Preguntas que abran debate sin moralina y sin exposición personal.\n4. Acuerdos de grupo redactados por ellos, en 5 puntos, con consecuencias asumibles.\n5. Ficha de apoyo: qué es un dato personal, qué es el derecho a la propia imagen y qué hacer si alguien comparte algo tuyo sin permiso.\n\nFormato de salida: guion, caso, preguntas, acuerdos y ficha.\n\nCriterios de calidad: nada de dramatizar ni de culpabilizar; el caso no coincide con lo que ha pasado en el grupo; el alumnado sale con algo que puede hacer.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "n",
   "situacion",
   "normas"
  ],
  "salida": "Guion de 55 minutos, caso para analizar, preguntas de debate, cinco acuerdos de grupo y ficha sobre datos e imagen.",
  "consejo": "Si el caso se parece demasiado a lo ocurrido, cámbialo: en estos temas el grupo detecta la referencia en 10 segundos.",
  "_origen": "prompts.yaml",
  "id": "p-44"
 },
 {
  "titulo": "Entrevista con un alumno que se está aislando",
  "categoria": "Tutoría y convivencia",
  "nivel": "Avanzado",
  "etapa": "Bachillerato",
  "objetivo": "Preparar una conversación de acompañamiento con límites claros y criterios de derivación.",
  "prompt": "Actúa como tutor o tutora con formación en acompañamiento, no como terapeuta.\n\nContexto: {curso} de Bachillerato. Alumno que {senales} (por ejemplo, se queda solo en los recreos, ha bajado el rendimiento o no entrega). Lo que he observado: {observaciones}. Lo que ha dicho el equipo docente: {equipo}. Protocolo del centro: {protocolo}.\n\nTarea:\n1. Preparación de la entrevista: espacio, duración, qué no preguntar y qué garantizar (confidencialidad con límites).\n2. Guion con 12 preguntas abiertas ordenadas de menos a más comprometidas y 4 frases de apoyo si se bloquea.\n3. Cómo explorar sin diagnosticar: qué señales son de alarma y qué hago entonces.\n4. Registro de la entrevista: qué anoto y qué no (datos sensibles).\n5. Derivación a orientación: cuándo, cómo y qué información se comparte.\n\nFormato de salida: guion, registro y criterios de derivación.\n\nCriterios de calidad: no hago preguntas que induzcan respuestas; no prometo secreto absoluto; cualquier indicio de riesgo se comunica según protocolo.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "senales",
   "observaciones",
   "equipo",
   "protocolo"
  ],
  "salida": "Preparación de la entrevista, 12 preguntas graduadas, cuatro frases de apoyo, registro y criterios de derivación.",
  "consejo": "Si en la entrevista aparece cualquier indicio de riesgo, para el guion y sigue el protocolo: no improvises.",
  "_origen": "prompts.yaml",
  "id": "p-45"
 },
 {
  "titulo": "Dinámicas de cohesión para las primeras semanas",
  "categoria": "Tutoría y convivencia",
  "nivel": "Básico",
  "etapa": "Primaria",
  "objetivo": "Romper subgrupos con cuatro dinámicas sin exponer a nadie y con observación registrada.",
  "prompt": "Actúa como tutor o tutora que construye grupo.\n\nContexto: {curso} de Primaria, {n} alumnos, 4 sesiones de tutoría de 30 minutos. Hay subgrupos ya formados y {n_nuevos} alumnos nuevos. Espacio: {espacio}.\n\nTarea:\n1. Cuatro dinámicas de cohesión con: objetivo, duración, material, instrucciones para el alumnado en lenguaje de su edad, qué digo yo y cómo cierro.\n2. Una dinámica que no exponga a quien no quiere hablar y otra que implique movimiento.\n3. Cómo reparto los grupos para romper los subgrupos sin que se note.\n4. Qué señales observo para saber si el grupo mejora y cómo lo anoto.\n5. Variante para un grupo que se dispersa mucho.\n\nFormato de salida: cuatro fichas de dinámica y notas de observación.\n\nCriterios de calidad: ninguna dinámica requiere material caro ni espacio especial; nadie queda eliminado ni señalado; el cierre conecta con la convivencia del aula.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "n",
   "n_nuevos",
   "espacio"
  ],
  "salida": "Cuatro fichas de dinámica con tiempos e instrucciones, criterio de agrupación, registro de observación y variante.",
  "consejo": "Haz la dinámica tú también: si el docente no participa, el grupo imita tu distancia.",
  "_origen": "prompts.yaml",
  "id": "p-46"
 },
 {
  "titulo": "Mediación de un conflicto: guion por fases y acuerdo",
  "categoria": "Tutoría y convivencia",
  "nivel": "Intermedio",
  "etapa": "ESO",
  "objetivo": "Conducir una mediación entre iguales hasta un acuerdo escrito y verificable.",
  "prompt": "Actúa como mediador o mediadora escolar formado en mediación entre iguales.\n\nContexto: conflicto entre {partes} en {curso} de ESO. Hechos: {hechos}. Han aceptado mediar. Daños o perjuicios: {danos}. Relación previa: {relacion}. Tiempo disponible: {tiempo}.\n\nTarea:\n1. Preparación: quién está en la sala, disposición, reglas de la mediación y frase de apertura.\n2. Fases con guion literal: relato de cada parte, identificación de intereses, generación de opciones y acuerdo.\n3. Preguntas para pasar del reproche al interés (\"qué necesitabas cuando...\") y para romper un bloqueo.\n4. Modelo de acuerdo con compromisos concretos, verificables y con fecha de revisión.\n5. Seguimiento a los 7 días y al mes, y qué hago si se incumple.\n\nFormato de salida: guion por fases, modelo de acuerdo y plan de seguimiento.\n\nCriterios de calidad: no busco culpables ni impongo una solución; el acuerdo lo escriben ellos; si no hay acuerdo, salgo sin forzarlo y lo derivo.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "partes",
   "curso",
   "hechos",
   "danos",
   "relacion",
   "tiempo"
  ],
  "salida": "Guion literal por fases, preguntas de desbloqueo, modelo de acuerdo con plazos y plan de seguimiento.",
  "consejo": "No mezcles mediación con sanción: si hay expediente abierto, la mediación va después o no va.",
  "_origen": "prompts.yaml",
  "id": "p-47"
 },
 {
  "titulo": "Plan de acompañamiento para un alumno que repite",
  "categoria": "Tutoría y convivencia",
  "nivel": "Intermedio",
  "etapa": "FP",
  "objetivo": "Diseñar un plan individual realista que no se limite a repetir el curso con el mismo método.",
  "prompt": "Actúa como tutor o tutora de FP que acompaña a un alumno que repite.\n\nContexto: {ciclo}, {curso}, alumno que repite tras {motivo} (por ejemplo, no superó 3 módulos, faltó mucho o trabajaba de noche). Módulos pendientes: {pendientes}. Disponibilidad: {disponibilidad}. Recursos del centro: {recursos}.\n\nTarea:\n1. Entrevista inicial de 30 minutos: guion con 8 preguntas que le devuelvan el control y eviten el discurso de la culpa.\n2. Plan individual de 8 semanas: qué módulos, qué evidencias, cuándo y con qué apoyo.\n3. Calendario de seguimiento con 4 hitos y qué hago si falla uno.\n4. Acuerdos escritos para él y para mí (qué aporto yo y qué aporta él).\n5. Cómo implico al equipo docente: qué pido a cada profesor en una línea.\n\nFormato de salida: guion, plan en tabla, acuerdos y mensaje al equipo.\n\nCriterios de calidad: el plan es realista con su disponibilidad; no se limita a repetir el curso; los hitos son verificables y no dependen solo de su voluntad.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "ciclo",
   "curso",
   "motivo",
   "pendientes",
   "disponibilidad",
   "recursos"
  ],
  "salida": "Guion de entrevista, plan de 8 semanas por módulos, cuatro hitos de seguimiento, acuerdos escritos y mensaje al equipo.",
  "consejo": "Firma los acuerdos los dos: un plan que solo está en tu carpeta no lo cumple nadie.",
  "_origen": "prompts.yaml",
  "id": "p-48"
 },
 {
  "titulo": "Cuaderno de fuentes en NotebookLM para normativa y programación",
  "categoria": "Investigación y fuentes",
  "nivel": "Intermedio",
  "etapa": "Todas",
  "objetivo": "Montar un cuaderno que responda dudas de normativa con citas rastreables al documento.",
  "prompt": "Actúa como asesor que monta un cuaderno de fuentes para consultar normativa sin releer 200 páginas.\n\nContexto: quiero un cuaderno en NotebookLM con: {documentos} (por ejemplo, decreto de currículo, orden de evaluación, instrucciones de inicio de curso y mi programación). Materia y etapa: {materia}, {etapa}. Necesito responder dudas de {usuarios}.\n\nTarea:\n1. Lista de fuentes que conviene subir y en qué formato, con el criterio de qué dejo fuera.\n2. 12 preguntas de control para comprobar que el cuaderno responde bien, con la respuesta esperada y el documento donde debe estar.\n3. Estructura de notas: qué guardar como nota, con qué título y qué etiquetas.\n4. Tres prompts para usar dentro del cuaderno: consulta puntual, comparación entre dos documentos y resumen con citas.\n5. Protocolo de verificación: cómo comprobar que una respuesta cita el documento correcto y no mezcla versiones.\n\nFormato de salida: lista de fuentes, preguntas de control, prompts y protocolo.\n\nCriterios de calidad: cada respuesta del cuaderno se rastrea hasta un documento; no se sube nada con datos de alumnado; se advierte si hay versiones distintas de la misma norma.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "documentos",
   "materia",
   "etapa",
   "usuarios"
  ],
  "salida": "Lista de fuentes, 12 preguntas de control con respuesta esperada, tres prompts y protocolo de verificación de citas.",
  "consejo": "Empieza con cinco documentos: los cuadernos con 40 fuentes mezclan versiones y responden con la norma derogada.",
  "_origen": "prompts.yaml",
  "id": "p-49"
 },
 {
  "titulo": "Matriz de evidencia con Elicit o Consensus",
  "categoria": "Investigación y fuentes",
  "nivel": "Avanzado",
  "etapa": "Universidad",
  "objetivo": "Preparar un estado de la cuestión con ecuación de búsqueda, matriz y clasificación de la evidencia.",
  "prompt": "Actúa como investigador docente que prepara el estado de la cuestión.\n\nContexto: pregunta de investigación: {pregunta}. Población: {poblacion}. Contexto: {contexto}. Quiero saber qué dice la evidencia de 2020-2026 sobre {tema}. Herramienta de búsqueda disponible: {herramienta}.\n\nTarea:\n1. Ecuación de búsqueda con sinónimos, en inglés y castellano, y criterios de inclusión y exclusión.\n2. Matriz de evidencia con columnas: estudio, año, país, muestra, diseño, intervención, resultado principal, tamaño del efecto si consta y limitaciones.\n3. Clasificación por fuerza de la evidencia (sólida, emergente, anecdótica) con el criterio usado.\n4. Vacíos: qué no responde la literatura y qué pregunta haría yo.\n5. Advertencia: qué referencias debo verificar a mano porque pueden ser inexactas y cómo hacerlo en 2 minutos cada una.\n\nFormato de salida: matriz en tabla, síntesis de 300 palabras y lista de vacíos.\n\nCriterios de calidad: no inventes estudios, autores ni cifras; si no puedes verificar un dato, escribe \"sin dato\"; distingue correlación de causalidad.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "pregunta",
   "poblacion",
   "contexto",
   "tema",
   "herramienta"
  ],
  "salida": "Ecuación de búsqueda, matriz de estudios, síntesis de 300 palabras, vacíos y lista de referencias a verificar a mano.",
  "consejo": "Abre las tres primeras referencias antes de seguir: si el DOI no existe, toda la matriz es papel mojado.",
  "_origen": "prompts.yaml",
  "id": "p-50"
 },
 {
  "titulo": "Verificar una cita o un dato en 60 segundos",
  "categoria": "Investigación y fuentes",
  "nivel": "Básico",
  "etapa": "Todas",
  "objetivo": "Separar lo verificable de lo que hay que borrar antes de firmar un texto.",
  "prompt": "Actúa como revisor escéptico de un texto que voy a publicar o entregar.\n\nContexto: texto con referencias: {texto}. Voy a usarlo en {uso} (programación, artículo o material para el claustro). Necesito saber qué es verificable y qué no antes de firmarlo.\n\nTarea:\n1. Extrae todas las afirmaciones con dato, fecha, cita o referencia y numéralas.\n2. Para cada una: tipo (dato propio, dato de tercero, cita textual, referencia bibliográfica o afirmación general), riesgo de error y cómo la verifico (fuente primaria, boletín oficial, artículo original o contacto).\n3. Marca lo que no se puede verificar con lo que tengo y propone una redacción alternativa sin el dato.\n4. Señales de alucinación: referencias plausibles que no existen, años que no cuadran, autores cambiados y citas redondas.\n5. Checklist de 5 pasos para verificar en 60 segundos y dejarlo registrado.\n\nFormato de salida: tabla de afirmaciones, lista de lo no verificable y checklist.\n\nCriterios de calidad: no des por buena ninguna referencia sin comprobarla; si no puedes comprobar, dilo; no sustituyas un dato dudoso por otro inventado.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "texto",
   "uso"
  ],
  "salida": "Tabla de afirmaciones con riesgo y método de verificación, lista de lo no verificable con redacción alternativa y checklist de 5 pasos.",
  "consejo": "Busca el título exacto entre comillas: si solo aparece en el propio texto, la referencia no existe.",
  "_origen": "prompts.yaml",
  "id": "p-51"
 },
 {
  "titulo": "Encargo a Deep Research con auditoría de fuentes",
  "categoria": "Investigación y fuentes",
  "nivel": "Avanzado",
  "etapa": "Todas",
  "objetivo": "Redactar un encargo exigente y un plan para auditar todas las citas del informe.",
  "prompt": "Actúa como director de un encargo de investigación a un agente de búsqueda profunda.\n\nContexto: necesito un informe sobre {tema} para {uso}. Alcance: {alcance}. Periodo: {periodo}. Fuentes que acepto: {fuentes_aceptadas}. Fuentes que no acepto: blogs comerciales, notas de prensa sin informe y contenido generado sin autoría. Extensión: {extension}. Fecha de cierre de datos: {fecha_cierre}.\n\nTarea:\n1. Redacta el encargo para ChatGPT Deep Research o Gemini Deep Research, con pregunta, subpreguntas, criterios de inclusión, formato de citas y qué debe hacer si no encuentra datos.\n2. Define la estructura del informe que espero, apartado por apartado.\n3. Plan de auditoría: cómo reviso el 100 % de las citas en 30 minutos, qué muestreo hago si son más de 30 y qué señales me hacen desconfiar.\n4. Tabla de verificación: cita, URL, fecha, quién la firma, si el dato está donde dice y decisión (usar, matizar o descartar).\n5. Qué partes del informe no puedo publicar sin comprobar a mano aunque parezcan sólidas.\n\nFormato de salida: encargo listo para pegar, estructura, plan de auditoría y tabla.\n\nCriterios de calidad: el encargo prohíbe inventar y obliga a declarar vacíos; ninguna cifra entra en el informe final sin fuente primaria localizada.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "tema",
   "uso",
   "alcance",
   "periodo",
   "fuentes_aceptadas",
   "extension",
   "fecha_cierre"
  ],
  "salida": "Encargo completo para pegar, estructura del informe, plan de auditoría en 30 minutos y tabla de verificación de citas.",
  "consejo": "Reserva una hora para auditar: los agentes de búsqueda profunda citan bien lo que leen y regular lo que resumen.",
  "_origen": "prompts.yaml",
  "id": "p-52"
 },
 {
  "titulo": "Contrastar dos fuentes que dicen cosas distintas",
  "categoria": "Investigación y fuentes",
  "nivel": "Intermedio",
  "etapa": "Todas",
  "objetivo": "Explicar una discrepancia sin tomar partido y decidir qué usar con nivel de confianza.",
  "prompt": "Actúa como analista crítico de fuentes.\n\nContexto: fuente A: {fuente_a}. Fuente B: {fuente_b}. Dicen cosas distintas sobre {tema}. Necesito decidir qué uso en {uso} y cómo lo justifico.\n\nTarea:\n1. Tabla comparativa: qué afirma cada una, con qué dato, con qué muestra o alcance, quién la financia y qué fecha tiene.\n2. Explica si la discrepancia es real o aparente: definiciones distintas, poblaciones distintas, años distintos o metodología distinta.\n3. Qué evidencia haría falta para decidir y si existe.\n4. Párrafo de 120 palabras que explique la discrepancia sin tomar partido y sin ocultar el matiz.\n5. Recomendación práctica para mi contexto, con nivel de confianza (alto, medio o bajo) y por qué.\n\nFormato de salida: tabla, explicación, párrafo y recomendación.\n\nCriterios de calidad: no elijas la fuente que confirma lo que ya pensaba; si ambas tienen razón en parte, dilo; no cites datos que no estén en las fuentes dadas.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "fuente_a",
   "fuente_b",
   "tema",
   "uso"
  ],
  "salida": "Tabla comparativa de ambas fuentes, explicación de la discrepancia, párrafo de 120 palabras y recomendación con confianza.",
  "consejo": "Mira primero quién paga el estudio: la mitad de las discrepancias se explican ahí.",
  "_origen": "prompts.yaml",
  "id": "p-53"
 },
 {
  "titulo": "Piloto de aula evaluable en 6 semanas",
  "categoria": "Investigación y fuentes",
  "nivel": "Avanzado",
  "etapa": "ESO",
  "objetivo": "Diseñar una prueba pequeña con línea base, indicadores y límites de conclusión honestos.",
  "prompt": "Actúa como asesor de evaluación de impacto educativo.\n\nContexto: quiero probar {intervencion} en {materia}, {curso}, con {n} alumnos. Tengo {n_grupos} grupos: {grupos}. Tiempo disponible: 6 semanas. Lo que me preocupa: {preocupacion}.\n\nTarea:\n1. Pregunta de evaluación en una frase y 4 indicadores medibles (aprendizaje, proceso, experiencia y equidad), con instrumento y momento de medida.\n2. Línea base: qué mido antes de empezar y cómo, sin gastar más de 20 minutos de clase.\n3. Diseño realista: qué comparo con qué y qué límites tiene (efecto novedad, regresión a la media, profecía autocumplida).\n4. Plan de 6 semanas con hitos y qué hago si a la semana 3 no veo nada.\n5. Informe final de 2 páginas: qué encontré, qué no puedo concluir y qué decisión tomo.\n\nFormato de salida: diseño en tabla, calendario y plantilla de informe.\n\nCriterios de calidad: no prometas causalidad con un solo grupo; el piloto se hace con el horario real; incluye qué te haría abandonar la intervención.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "intervencion",
   "materia",
   "curso",
   "n",
   "n_grupos",
   "grupos",
   "preocupacion"
  ],
  "salida": "Pregunta evaluable, cuatro indicadores con instrumento, diseño con límites, calendario de 6 semanas y plantilla de informe.",
  "consejo": "Escribe antes de empezar qué resultado te haría abandonar: si no lo tienes, cualquier dato servirá para justificar la compra.",
  "_origen": "prompts.yaml",
  "id": "p-54"
 },
 {
  "titulo": "Podcast de repaso con NotebookLM y ficha de escucha",
  "categoria": "Imagen, audio y vídeo",
  "nivel": "Intermedio",
  "etapa": "ESO",
  "objetivo": "Generar un audio de repaso con control de contenido y una tarea de escucha verificable.",
  "prompt": "Actúa como docente que prepara material de repaso en audio.\n\nContexto: {materia}, {curso}, unidad \"{unidad}\". Fuentes que puedo subir: {fuentes} (apuntes propios, capítulo del libro escaneado o esquema). Duración objetivo del audio: 8-10 minutos. El alumnado lo escuchará en el móvil, muchos de camino al instituto.\n\nTarea:\n1. Instrucciones para NotebookLM: qué subir, cómo pedir el Audio Overview y qué indicar en la personalización (enfoque, nivel, tono, qué debe quedar claro y qué no debe inventar).\n2. Guion de control: 10 ideas que deben aparecer y 3 errores típicos que quiero que el audio no cometa.\n3. Ficha de escucha para el alumnado: 6 preguntas y una tarea de 5 minutos después de oírlo.\n4. Cómo comprobar el audio antes de publicarlo (datos, pronunciación, ejemplos y duración).\n5. Alternativa si el centro no permite NotebookLM: guion para grabar con el móvil.\n\nFormato de salida: instrucciones, guion de control, ficha y checklist de revisión.\n\nCriterios de calidad: no subas materiales con datos de alumnado ni con derechos que no puedas usar; el audio no sustituye la explicación del docente; revisa que los datos científicos sean correctos.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "materia",
   "curso",
   "unidad",
   "fuentes"
  ],
  "salida": "Instrucciones para NotebookLM, guion de control con 10 ideas, ficha de escucha, checklist de revisión y alternativa grabada.",
  "consejo": "Escucha el audio entero antes de publicarlo: la entonación de dos voces sintéticas sorprende a la tercera frase.",
  "_origen": "prompts.yaml",
  "id": "p-55"
 },
 {
  "titulo": "Infografía de repaso a partir de un esquema",
  "categoria": "Imagen, audio y vídeo",
  "nivel": "Básico",
  "etapa": "Primaria",
  "objetivo": "Convertir un esquema en una infografía legible, accesible y con datos comprobados.",
  "prompt": "Actúa como docente que convierte un esquema en una infografía legible.\n\nContexto: {materia}, {curso} de Primaria, contenido \"{contenido}\". Esquema base: {esquema}. Formato: A3 para colgar en el aula y versión digital para Aules. Herramienta: {herramienta} (Canva o Napkin AI). Alumnado con baja visión: {n} casos.\n\nTarea:\n1. Estructura visual: una idea central, 4 bloques, jerarquía y qué va en cada uno.\n2. Texto de la infografía: titulares de 5 palabras máximo y cuerpos de 25 palabras, en lenguaje de la etapa.\n3. Tres recursos visuales que ayuden a entender (comparación, secuencia y mapa) descritos para poder montarlos.\n4. Indicaciones de diseño accesible: contraste, tamaño mínimo de letra y no usar solo el color para diferenciar.\n5. Instrucciones para pedir a {herramienta} el diseño o la plantilla, y qué revisar al recibirlo.\n\nFormato de salida: guion de contenido, indicaciones de diseño y prompt para la herramienta.\n\nCriterios de calidad: se lee a 2 metros de distancia; no hay párrafos; cada dato es correcto y está en el esquema original.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "materia",
   "curso",
   "contenido",
   "esquema",
   "herramienta",
   "n"
  ],
  "salida": "Guion de contenido por bloques, textos ajustados, tres recursos visuales, pautas de accesibilidad y prompt para la herramienta.",
  "consejo": "Imprime en A4 y pégalo en la pared: si no lo lees desde la otra punta del pasillo, la letra es pequeña.",
  "_origen": "prompts.yaml",
  "id": "p-56"
 },
 {
  "titulo": "Ilustraciones coherentes para material de Infantil",
  "categoria": "Imagen, audio y vídeo",
  "nivel": "Básico",
  "etapa": "Infantil",
  "objetivo": "Definir un estilo reutilizable y generar una serie de imágenes sin texto y sin estereotipos.",
  "prompt": "Actúa como docente que necesita imágenes para tarjetas y cuentos.\n\nContexto: {etapa}, {edad} años, contenido \"{contenido}\". Necesito {n_imagenes} ilustraciones con el mismo estilo para que el material parezca un conjunto. Herramienta: {herramienta}. Uso: impresión en A5 y proyección.\n\nTarea:\n1. Define un estilo reutilizable: técnica, paleta con nombres de color, trazo, fondo, iluminación y encuadre.\n2. Escribe el prompt base y {n_imagenes} prompts específicos, uno por imagen, manteniendo el estilo.\n3. Indicaciones para evitar texto dentro de la imagen y para que caras y manos no salgan deformadas.\n4. Qué revisar antes de usar cada imagen: coherencia, estereotipos, diversidad, adecuación a la edad y licencia de uso.\n5. Cómo archivar prompts e imágenes para reutilizarlos el curso que viene.\n\nFormato de salida: estilo, prompt base, prompts numerados, checklist y sistema de archivo.\n\nCriterios de calidad: nada de imágenes que representen al alumnado real; revisa sesgos de género, cuerpo y cultura; comprueba la licencia antes de publicar.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "etapa",
   "edad",
   "contenido",
   "n_imagenes",
   "herramienta"
  ],
  "salida": "Estilo definido, prompt base, prompts numerados por imagen, checklist de revisión y sistema de archivo con nombres.",
  "consejo": "Genera primero tres imágenes y compáralas en una hoja: si cambian de estilo, el prompt base es demasiado vago.",
  "_origen": "prompts.yaml",
  "id": "p-57"
 },
 {
  "titulo": "Listening con voces sintéticas y nivel de examen",
  "categoria": "Imagen, audio y vídeo",
  "nivel": "Intermedio",
  "etapa": "Bachillerato",
  "objetivo": "Crear un audio de comprensión oral con información que se matiza y preguntas de inferencia.",
  "prompt": "Actúa como profesor de idiomas que prepara un listening sin depender de grabaciones caras.\n\nContexto: {idioma}, {curso} de Bachillerato, nivel {nivel_mcer}, tema \"{tema}\". Duración: 2 minutos de audio. Acento: {acento}. Quiero que se parezca a una prueba de acceso a la universidad, no a un diálogo de libro.\n\nTarea:\n1. Guion de audio de 280-320 palabras con dos hablantes, información que se da y luego se matiza, y una cifra que se corrige.\n2. Indicaciones para generar el audio con {herramienta}: voz, velocidad, pausas y pronunciación de {terminos_dificiles}.\n3. 8 preguntas: 4 de comprensión global, 3 de detalle y 1 de inferencia, con opciones plausibles.\n4. Transcripción con marcas de tiempo y glosario de 6 expresiones.\n5. Cómo comprobar la calidad del audio antes de usarlo en clase.\n\nFormato de salida: guion, indicaciones de generación, preguntas y transcripción.\n\nCriterios de calidad: el audio suena natural, sin pausas raras ni números mal leídos; el nivel corresponde a {nivel_mcer}; no uses voces de personas reales sin permiso.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "idioma",
   "curso",
   "nivel_mcer",
   "tema",
   "acento",
   "herramienta",
   "terminos_dificiles"
  ],
  "salida": "Guion de 280-320 palabras, indicaciones de generación, ocho preguntas con opciones y transcripción con tiempos.",
  "consejo": "Escucha los números y los nombres propios: es donde fallan casi todas las voces sintéticas.",
  "_origen": "prompts.yaml",
  "id": "p-58"
 },
 {
  "titulo": "Vídeo de procedimiento con subtítulos para taller",
  "categoria": "Imagen, audio y vídeo",
  "nivel": "Intermedio",
  "etapa": "FP",
  "objetivo": "Grabar una demostración de 4 minutos accesible y con ficha de práctica posterior.",
  "prompt": "Actúa como docente de FP que graba una demostración de procedimiento.\n\nContexto: {ciclo}, módulo {modulo}, procedimiento \"{procedimiento}\". Duración objetivo: 4 minutos. Se verá en el taller y también en casa. Alumnado con {necesidades} (por ejemplo, dos con hipoacusia y uno con dificultad de atención).\n\nTarea:\n1. Guion por planos: qué se ve, qué se dice (texto literal), duración y qué texto va en pantalla.\n2. Qué debe quedar claro en los primeros 20 segundos y qué se puede consultar después.\n3. Indicaciones de accesibilidad: subtítulos, ritmo, contraste, vocabulario y avisos de seguridad visuales.\n4. Cómo generar la voz o el vídeo con {herramienta} y qué revisar (pronunciación técnica, sincronía y tecnicismos).\n5. Ficha de práctica para después del vídeo: 5 pasos y 2 comprobaciones de calidad.\n\nFormato de salida: guion por planos, indicaciones y ficha.\n\nCriterios de calidad: el procedimiento es seguro y correcto; los subtítulos coinciden con la voz; el vídeo no sustituye la supervisión del docente en el taller.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "ciclo",
   "modulo",
   "procedimiento",
   "necesidades",
   "herramienta"
  ],
  "salida": "Guion por planos con texto literal, pautas de accesibilidad, indicaciones de generación y ficha de práctica de 5 pasos.",
  "consejo": "Graba un plano de prueba y míralo sin sonido: si no se entiende, los subtítulos no van a arreglarlo todo.",
  "_origen": "prompts.yaml",
  "id": "p-59"
 },
 {
  "titulo": "Subtitular y transcribir un vídeo propio",
  "categoria": "Imagen, audio y vídeo",
  "nivel": "Básico",
  "etapa": "Todas",
  "objetivo": "Hacer accesible un vídeo ya grabado con un plan de seis pasos y revisión completa del texto.",
  "prompt": "Actúa como docente que hace accesible un vídeo que ya tiene grabado.\n\nContexto: vídeo de {duracion} minutos sobre {contenido}, grabado por mí para {etapa}. Calidad del audio: {calidad_audio}. Herramientas disponibles: {herramientas} (Whisper, YouTube Studio o CapCut). Necesito subtítulos en castellano y, si es posible, en {segunda_lengua}.\n\nTarea:\n1. Plan de trabajo en 6 pasos: extraer audio, transcribir, corregir, sincronizar, revisar y publicar.\n2. Qué herramienta usar en cada paso y por qué, con la opción gratuita primero.\n3. Errores típicos de transcripción automática en {contenido} (términos técnicos, nombres y siglas) y cómo corregirlos.\n4. Revisión de accesibilidad: velocidad de lectura, dos líneas máximo, sonidos relevantes entre corchetes, mayúsculas y puntuación.\n5. Cómo publicar los subtítulos para que se activen por defecto en Aules o en el reproductor.\n\nFormato de salida: plan de 6 pasos, tabla herramienta por paso, lista de correcciones y checklist final.\n\nCriterios de calidad: los subtítulos no inventan palabras ni cambian el sentido; revisa el 100 % del texto generado; no publiques el vídeo con datos de alumnado visible.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "duracion",
   "contenido",
   "etapa",
   "calidad_audio",
   "herramientas",
   "segunda_lengua"
  ],
  "salida": "Plan de seis pasos, tabla de herramientas por paso, errores de transcripción a corregir y checklist de publicación.",
  "consejo": "Corrige con el vídeo en pausa cada 30 segundos: leer la transcripción seguida hace que se cuelen errores de sentido.",
  "_origen": "prompts.yaml",
  "id": "p-60"
 },
 {
  "titulo": "Asistente de departamento con instrucciones y documentos",
  "categoria": "Asistentes y agentes",
  "nivel": "Avanzado",
  "etapa": "FP",
  "objetivo": "Crear un asistente reutilizable que responda con las fuentes del departamento y no invente criterios.",
  "prompt": "Actúa como diseñador de asistentes personalizados para uso docente.\n\nContexto: quiero crear un asistente en ChatGPT (GPT propio), Gemini (Gem) o Claude (Project) para el departamento de {especialidad}. Documentos que subiré: {documentos} (programaciones, criterios, plantillas y normativa). Usuarios: {n} profesores del departamento. Tareas que debe resolver: {tareas}.\n\nTarea:\n1. Instrucciones del sistema, listas para pegar, en este orden: rol, alcance, fuentes que debe usar, formato de respuesta, qué no debe hacer y cuándo debe preguntar.\n2. Reglas de citación: cómo indicar de qué documento sale cada afirmación.\n3. Tres plantillas de respuesta: consulta rápida, borrador de documento y revisión crítica.\n4. Mensaje de bienvenida y 5 preguntas de ejemplo para los usuarios.\n5. Plan de mantenimiento: cuándo actualizar los documentos y cómo saber si el asistente se ha quedado obsoleto.\n\nFormato de salida: instrucciones completas en bloque de texto, reglas, plantillas y bienvenida.\n\nCriterios de calidad: las instrucciones caben en la ventana de contexto con los documentos; el asistente no inventa criterios que no estén en las fuentes; queda claro que no evalúa alumnado.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "especialidad",
   "documentos",
   "n",
   "tareas"
  ],
  "salida": "Instrucciones del sistema listas para pegar, reglas de citación, tres plantillas de respuesta, bienvenida y plan de mantenimiento.",
  "consejo": "Prueba el asistente con una pregunta cuya respuesta conozcas: si la inventa, faltan reglas de citación.",
  "_origen": "prompts.yaml",
  "id": "p-61"
 },
 {
  "titulo": "Asistente de corrección con rúbrica y trazabilidad",
  "categoria": "Asistentes y agentes",
  "nivel": "Avanzado",
  "etapa": "ESO",
  "objetivo": "Configurar un asistente que aplique la rúbrica, cite evidencias y no firme la nota.",
  "prompt": "Actúa como diseñador de un asistente de corrección asistida.\n\nContexto: quiero un asistente que aplique mi rúbrica a producciones de {materia}, {curso}, sin decidir la nota. Rúbrica: {rubrica}. Volumen: {n} producciones por tanda. Los textos llegarán anonimizados.\n\nTarea:\n1. Instrucciones del sistema: qué hace, qué no hace, cómo trata los textos y qué formato de salida usa.\n2. Protocolo de entrada: cómo pido la rúbrica, cómo pego las producciones, cómo las numero y qué hago si el texto está incompleto.\n3. Formato de salida por producción: criterio, nivel, dos evidencias citadas, comentario de 2 frases, confianza y aviso de \"revisar a mano\" cuando toque.\n4. Reglas anti-alucinación: no citar lo que no está, no completar frases del alumno y no inventar nivel si falta evidencia.\n5. Prueba de validación: 3 producciones de prueba (excelente, media e incompleta) y qué debería devolver en cada caso.\n6. Cómo reviso por muestreo y qué tasa de coincidencia acepto antes de usarlo con el grupo.\n\nFormato de salida: instrucciones, protocolo, formato, prueba y plan de muestreo.\n\nCriterios de calidad: el asistente nunca firma la nota; toda puntuación lleva evidencia localizable; los datos del alumnado no salen del centro.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "materia",
   "curso",
   "rubrica",
   "n"
  ],
  "salida": "Instrucciones del sistema, protocolo de entrada, formato por producción, tres casos de validación y plan de muestreo.",
  "consejo": "Corrige veinte a mano y compara: si la coincidencia baja del 80 %, el problema está en la rúbrica, no en el modelo.",
  "_origen": "prompts.yaml",
  "id": "p-62"
 },
 {
  "titulo": "Tutor socrático que no da la respuesta",
  "categoria": "Asistentes y agentes",
  "nivel": "Avanzado",
  "etapa": "Universidad",
  "objetivo": "Diseñar un asistente que ayude a pensar con pistas graduadas y reglas anti-dependencia.",
  "prompt": "Actúa como diseñador de un asistente conversacional para aprender, no para copiar.\n\nContexto: asignatura {asignatura}, {curso} de {titulacion}. Temas: {temas}. Quiero un asistente que ayude a pensar y no resuelva. Se usará en {entorno} (Aules, Moodle, Claude Project o Gem).\n\nTarea:\n1. Instrucciones del sistema: rol, método socrático, límite de pistas, cuándo negarse a dar la solución y cómo cerrar cada sesión.\n2. Secuencia de ayuda en 4 niveles: reformular la pregunta, dar una pista conceptual, proponer un ejemplo análogo y pedir al alumno que lo explique con sus palabras.\n3. Reglas anti-dependencia: máximo de turnos seguidos, preguntas de comprobación y cierre con autoevaluación.\n4. Cómo detecta y corrige un error conceptual sin decir \"está mal\" y sin dar la respuesta.\n5. Tres diálogos de prueba con alumnado distinto: uno que no sabe por dónde empezar, uno que se equivoca y uno que quiere la solución.\n6. Qué registra para que yo pueda revisar el uso y cómo se lo cuento al alumnado.\n\nFormato de salida: instrucciones, secuencia, reglas, diálogos y política de registro.\n\nCriterios de calidad: el asistente no entrega trabajos resueltos; no guarda datos personales; el alumnado sabe que habla con una IA y para qué se usa.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "asignatura",
   "curso",
   "titulacion",
   "temas",
   "entorno"
  ],
  "salida": "Instrucciones del tutor, ayuda en cuatro niveles, reglas anti-dependencia, tres diálogos de prueba y política de registro.",
  "consejo": "Hazle la pregunta del examen de este año: si la contesta, el instruccional tiene un agujero.",
  "_origen": "prompts.yaml",
  "id": "p-63"
 },
 {
  "titulo": "Flujo en n8n: de la hoja de cálculo a los informes",
  "categoria": "Asistentes y agentes",
  "nivel": "Avanzado",
  "etapa": "Todas",
  "objetivo": "Automatizar borradores de informes trimestrales con un punto de control humano antes de enviarlos.",
  "prompt": "Actúa como automatizador docente que monta un flujo sin programar.\n\nContexto: cada trimestre redacto {n} informes de {etapa}. Tengo una hoja de cálculo con código de alumno (nunca el nombre), notas por criterio, observaciones breves y medidas de apoyo. Quiero que n8n prepare borradores y que yo los revise uno a uno. Herramientas: {herramientas} (n8n, Google Sheets y un modelo como ChatGPT o Gemini).\n\nTarea:\n1. Diseño del flujo nodo a nodo: disparador, lectura de filas, filtro de filas vacías, construcción del prompt con los datos de cada fila, llamada al modelo, formato de salida, escritura en documento y aviso final.\n2. Prompt que va dentro del nodo, con instrucciones de tono, longitud y qué hacer si faltan datos.\n3. Cómo evitar que se envíe nada automáticamente a familias: punto de control humano obligatorio y dónde se coloca.\n4. Prueba con 3 filas de datos ficticios, errores esperables (fila sin notas, texto con comillas, límite de la API) y cómo tratarlos.\n5. Coste estimado por tanda y registro de ejecuciones para poder auditar.\n\nFormato de salida: esquema del flujo, prompt del nodo, checklist de pruebas y coste.\n\nCriterios de calidad: ningún dato identificativo en la hoja, solo códigos; nada se envía sin revisión; el flujo se puede parar y repetir sin duplicar informes.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "n",
   "etapa",
   "herramientas"
  ],
  "salida": "Esquema nodo a nodo, prompt del nodo, punto de control humano, pruebas con datos ficticios y coste estimado por tanda.",
  "consejo": "Prueba el flujo con tres filas inventadas antes de tocar datos reales: los errores de formato se ven ahí y no en el informe.",
  "_origen": "prompts.yaml",
  "id": "p-64"
 },
 {
  "titulo": "Recordatorio semanal del claustro automatizado",
  "categoria": "Asistentes y agentes",
  "nivel": "Intermedio",
  "etapa": "Todas",
  "objetivo": "Montar un resumen semanal automático que avise si la fuente falla en lugar de enviar algo vacío.",
  "prompt": "Actúa como coordinador TIC que monta un recordatorio automático.\n\nContexto: cada lunes quiero enviar al claustro un resumen con entregas de la semana, reuniones, plazos administrativos y una tarea prioritaria. La información está en {fuente} (calendario compartido, hoja de cálculo o documento de acuerdos). Herramientas: {herramientas}.\n\nTarea:\n1. Flujo paso a paso en n8n o Make: disparador semanal, lectura de la fuente, filtrado por fechas, generación del resumen, formato de correo y envío.\n2. Prompt de redacción del resumen: máximo 120 palabras, 4 apartados, tono neutro y sin adornos.\n3. Qué hacer si la fuente está vacía o cambia de formato (avisar al coordinador, no enviar un correo vacío).\n4. Prueba con una semana ficticia y comprobación de que no se duplican envíos.\n5. Cómo parar el flujo en vacaciones y cómo reactivarlo.\n\nFormato de salida: esquema del flujo, prompt, reglas de error y procedimiento de parada.\n\nCriterios de calidad: el correo no incluye datos de alumnado; si falla una fuente, avisa en lugar de enviar algo incompleto; el flujo es reversible.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "fuente",
   "herramientas"
  ],
  "salida": "Esquema del flujo, prompt de resumen de 120 palabras, reglas ante errores, prueba con semana ficticia y procedimiento de parada.",
  "consejo": "Desactiva el envío y revisa dos lunes seguidos en borrador antes de dejarlo al claustro.",
  "_origen": "prompts.yaml",
  "id": "p-65"
 },
 {
  "titulo": "Ficha de agente con permisos y control humano",
  "categoria": "Asistentes y agentes",
  "nivel": "Avanzado",
  "etapa": "Todas",
  "objetivo": "Documentar un agente antes de construir nada, clasificando cada acción por nivel de autonomía.",
  "prompt": "Actúa como arquitecto de agentes educativos.\n\nContexto: quiero diseñar un agente que {objetivo_agente}. Usuarios: {usuarios}. Datos a los que accede: {datos}. Acciones que ejecuta: {acciones}. Plataforma prevista: {plataforma}.\n\nTarea:\n1. Ficha completa: problema, usuarios, entradas, herramientas, permisos por herramienta (leer, escribir o enviar), salidas, criterios de calidad, control humano y registro.\n2. Clasificación de cada acción: automática, con aprobación previa o prohibida. Justifica las tres.\n3. Guardarraíles: mínimo privilegio, límite de gasto, límite de iteraciones, datos sintéticos para pruebas y parada de emergencia.\n4. Escenarios de fallo: 5 formas en que puede equivocarse y qué pasa en cada una.\n5. Plan de despliegue en 3 fases con criterios para pasar de una a otra y criterios para retirarlo.\n\nFormato de salida: ficha en tabla, clasificación, guardarraíles, escenarios y plan.\n\nCriterios de calidad: ninguna acción irreversible es automática; el agente no toca datos de alumnado sin base jurídica; todo queda registrado y es reversible.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "objetivo_agente",
   "usuarios",
   "datos",
   "acciones",
   "plataforma"
  ],
  "salida": "Ficha de agente en tabla, acciones clasificadas por autonomía, guardarraíles, cinco escenarios de fallo y despliegue en tres fases.",
  "consejo": "Enséñale la ficha a la persona que lleva protección de datos antes de crear el agente: ahorra un mes de trabajo.",
  "_origen": "prompts.yaml",
  "id": "p-66"
 },
 {
  "titulo": "Diez casos de prueba para validar un asistente",
  "categoria": "Asistentes y agentes",
  "nivel": "Avanzado",
  "etapa": "Todas",
  "objetivo": "Comprobar con pruebas límite y de seguridad si un asistente está listo para el aula.",
  "prompt": "Actúa como responsable de calidad de un asistente educativo antes de publicarlo.\n\nContexto: he creado un asistente que {funcion_del_asistente}. Usuarios: {usuarios}. Documentos que usa: {documentos}. Quiero saber si está listo o si va a fallar en el aula.\n\nTarea:\n1. Batería de 10 casos: 3 normales, 3 límite (pregunta ambigua, dato que no está en las fuentes, petición fuera de alcance), 2 de seguridad (intento de obtener datos de terceros, instrucción maliciosa dentro de un documento) y 2 de calidad (respuesta larga, pregunta con dos respuestas posibles).\n2. Para cada caso: entrada exacta, respuesta esperada, respuesta inaceptable y criterio de aprobado.\n3. Tabla de resultados: caso, resultado, tiempo, fallo detectado, gravedad y corrección propuesta.\n4. Umbral de aceptación: qué porcentaje debe pasar para usarlo con alumnado y qué fallos son bloqueantes.\n5. Plan de revisión periódica: cada cuánto repito las pruebas y qué hago cuando cambie el modelo o los documentos.\n\nFormato de salida: tabla de casos, tabla de resultados vacía, umbral y calendario.\n\nCriterios de calidad: cada caso tiene definida su respuesta inaceptable; los casos de seguridad no se saltan; si el asistente suspende, se dice claramente.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "funcion_del_asistente",
   "usuarios",
   "documentos"
  ],
  "salida": "Tabla de 10 casos con entrada, esperado e inaceptable, tabla de resultados, umbral de aceptación y calendario de revisión.",
  "consejo": "Guarda los diez casos en un documento: cada vez que cambie el modelo, repites la batería y comparas.",
  "_origen": "prompts.yaml",
  "id": "p-67"
 },
 {
  "titulo": "Agente de atención a familias con escalado a persona",
  "categoria": "Asistentes y agentes",
  "nivel": "Intermedio",
  "etapa": "Todas",
  "objetivo": "Automatizar consultas repetitivas con derivación explícita y reglas de privacidad claras.",
  "prompt": "Actúa como diseñador de un asistente de atención a familias con derivación humana.\n\nContexto: el centro recibe {n} consultas semanales de familias sobre {temas}. Horario de secretaría: {horario}. Quiero un asistente que responda lo repetitivo y derive lo delicado. Canal: {canal}. Base de conocimiento: {base}.\n\nTarea:\n1. Árbol de decisión: 8 consultas frecuentes, respuesta breve para cada una y cuándo deriva a secretaría, tutoría, orientación o dirección.\n2. Instrucciones del asistente: tono, longitud máxima, qué no responde nunca (notas, diagnósticos, datos de otros alumnos, quejas nominales) y cómo pide datos mínimos.\n3. Mensajes de derivación: qué dice y qué registra para que la persona que recoge el caso tenga contexto.\n4. Reglas de privacidad: qué datos puede pedir, dónde se guardan y cuánto tiempo.\n5. Prueba con 6 consultas reales anonimizadas y qué debería responder en cada una.\n\nFormato de salida: árbol, instrucciones, mensajes de derivación, reglas y prueba.\n\nCriterios de calidad: el asistente no da información académica individual; siempre ofrece una persona; ninguna consulta queda sin respuesta humana cuando la pide.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "n",
   "temas",
   "horario",
   "canal",
   "base"
  ],
  "salida": "Árbol de 8 consultas, instrucciones con límites, mensajes de derivación, reglas de privacidad y seis pruebas.",
  "consejo": "Escribe en la primera pantalla que se trata de un asistente automático: ocultarlo genera más enfado que una respuesta lenta.",
  "_origen": "prompts.yaml",
  "id": "p-68"
 },
 {
  "titulo": "Asistente de estudio para el alumnado de Bachillerato",
  "categoria": "Asistentes y agentes",
  "nivel": "Intermedio",
  "etapa": "Bachillerato",
  "objetivo": "Enseñar a configurar un asistente que pregunte y no resuma, con reglas de privacidad y evaluación del uso.",
  "prompt": "Actúa como docente que enseña a su alumnado a configurar un asistente de estudio con criterio.\n\nContexto: {curso} de Bachillerato, {materia}, {n} alumnos. Van a crear un asistente para preparar {prueba} con sus propios apuntes. Muchos no saben qué instrucciones darle ni qué compartir.\n\nTarea:\n1. Instrucciones listas para pegar en ChatGPT, Gemini o Claude, adaptadas a estudiar {materia}: rol, método (preguntar, no resumir), formato de respuesta y qué debe hacer si el apunte no contiene la respuesta.\n2. Reglas de privacidad para el alumnado: qué no subir nunca y por qué.\n3. Tres ejercicios guiados en clase para comprobar si el asistente ayuda de verdad: uno de repaso, uno de autoevaluación y uno de detección de errores en una respuesta del modelo.\n4. Cómo detectar cuándo el asistente les está haciendo el trabajo y qué hacer entonces.\n5. Mini-rúbrica de 3 criterios para evaluar el uso que hacen del asistente durante una semana.\n\nFormato de salida: instrucciones, reglas, ejercicios, señales de alarma y rúbrica.\n\nCriterios de calidad: el asistente pregunta antes de resumir; no se suben datos personales ni material con derechos del centro; la rúbrica evalúa el proceso, no la herramienta.\n\nSi falta información, pregúntame antes de inventar.\n",
  "variables": [
   "curso",
   "materia",
   "n",
   "prueba"
  ],
  "salida": "Instrucciones para el alumnado, reglas de privacidad, tres ejercicios de clase, señales de dependencia y mini-rúbrica de 3 criterios.",
  "consejo": "Pruébalo con el tema más difícil del trimestre: si el asistente se limita a resumir, las instrucciones no se están aplicando.",
  "_origen": "prompts.yaml",
  "id": "p-69"
 }
];

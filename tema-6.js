/* Tema 6: lo que pregunta el cuestionario y no está en los apuntes.
   Mismo formato que los demás temas. Las secciones no llevan preguntas propias (q vacío):
   el «Compruébalo» usa las del cuestionario que apuntan a la sección. */

TEMAS.push({ n: 6, t: 'Lo que falta en tus apuntes', r: 'Lo que pregunta el cuestionario y no aparece en los otros cinco temas.', s: [
  { id: 'x-ingenieria', t: 'Crisis, mitos y retos',
    i: `<p>El software no se gasta como una máquina. <b>Se deteriora al cambiarlo</b>: cada corrección o mejora puede meter errores nuevos.</p>
      <p>La industria ha tenido sobre todo problemas de <b>mantenimiento</b>, por no pensar en él desde el principio. A esa época de proyectos tardíos, caros y difíciles de mantener se la llama <b>crisis del software</b>.</p>`,
    d: [
      ['Objetivo de la ingeniería del software', 'Mejorar la calidad de los productos y de los procesos de desarrollo y mantenimiento.'],
      ['Crisis del software', 'Época de proyectos tardíos, caros y difíciles de mantener. Contribuyó no considerar el mantenimiento desde el comienzo.'],
      ['Retos actuales del software', 'Que los sistemas se entiendan entre sí, reducir el coste de mantenimiento y entregar antes sin perder calidad.'],
      ['Leyes de Lehman: velocidad de desarrollo', 'Es prácticamente constante e independiente de los recursos dedicados.'],
      ['Resultado más habitual de los proyectos', 'Acabar, pero con problemas: tarde, más caros o con menos funciones.']],
    x: tabla(['Mito', 'Realidad'], [
        ['El análisis se simplifica al máximo', 'Un requisito mal entendido es el error más caro.'],
        ['Hay que programar cuanto antes', 'Primero, entender el problema y diseñar.'],
        ['Las pruebas se dejan para el final', 'Se prueba durante todo el desarrollo.'],
        ['No hace falta estimar el esfuerzo', 'Sin estimación no hay plan.'],
        ['Los cambios se prohíben', 'Se gestionan: se estudian y se deciden.']]) +
      `<p>Aumentan las probabilidades de éxito unos requisitos <b>claros y consistentes</b>, un <b>método</b>, un diseño <b>fácil de mantener</b> e <b>implicar al cliente</b>.</p>`,
    q: [] },

  { id: 'x-vocabulario', t: 'Modelo, método, técnica y paradigma',
    i: `<p>Cuatro palabras que suenan parecido y que el cuestionario intenta que confundas. Cada una responde a una pregunta distinta.</p>`,
    d: [
      ['Paradigma', '¿Con qué enfoque? Un modelo de ciclo de vida ejemplar, extendido y aceptado por la comunidad.'],
      ['Método', '¿Qué pasos sigo? La secuencia de pasos para desarrollar el software: cómo analizar, cómo diseñar…'],
      ['Técnica', '¿Con qué herramienta? Una herramienta que se usa en los procesos, como la entrevista o el diagrama de clases.'],
      ['Modelo del proceso', 'Representa las tareas que hay que realizar. Por ejemplo, un diagrama de tareas para diseñar el software.'],
      ['Modelo del producto', 'Representa el propio software. Por ejemplo, un diagrama de clases o la descripción de una operación.']],
    x: truco('Busca la palabra <b>tareas</b>. Si está, es un modelo del proceso. Si se habla del software, es del producto.'),
    g: { k: 'cla', t: '¿Modelo del proceso o del producto?', cats: ['Proceso', 'Producto'], items: [
      ['Un diagrama de clases', 1], ['Un modelo de ciclo de vida', 0], ['La especificación de un caso de uso', 1], ['Un diagrama de las tareas para diseñar', 0], ['La especificación de requisitos', 1], ['Un diagrama de actividades de prueba', 0]] },
    q: [] },

  { id: 'x-normas', t: 'ISO, IEEE, SEI, CMM y SWEBOK',
    i: `<p>Son siglas de dos clases: <b>organizaciones</b>, que publican, y <b>documentos o modelos</b>, que son lo publicado. Casi todas las preguntas van de no mezclarlas.</p>`,
    d: [
      ['ISO, IEEE y SEI', 'Las principales organizaciones de estandarización.'],
      ['SEI', 'Software Engineering Institute: organización que creó el modelo CMM.'],
      ['CMM', 'Modelo que evalúa la madurez de una organización en cinco niveles y sirve de marco para la mejora continua. Es una aportación del SEI.'],
      ['SWEBOK', 'Guía que delimita el cuerpo de conocimiento de la ingeniería del software.'],
      ['Para qué sirven los estándares', 'Engloban conocimientos, unifican criterios y dan continuidad y entendimiento entre las personas del proyecto.']],
    g: { k: 'cla', t: '¿Organización o publicación?', cats: ['Organización', 'Modelo o guía'], items: [
      ['ISO', 0], ['CMM', 1], ['SEI', 0], ['SWEBOK', 1], ['IEEE', 0], ['CMMI', 1]] },
    q: [] },

  { id: 'x-paradigmas', t: 'Los paradigmas clásicos',
    i: `<p>Tus apuntes explican los modelos predictivo, iterativo e incremental. El cuestionario usa otra lista, más antigua. Quédate con <b>la pista</b> de cada uno.</p>` +
      tabla(['Paradigma', 'Pista', 'Cuándo'], [
        ['Ciclo de vida clásico', 'Cada fase, una sola vez', 'Requisitos bien especificados desde el principio'],
        ['Aproximación evolutiva', 'Prototipos que evolucionan', 'Requisitos poco claros, hace falta la experiencia del usuario o falta tecnología'],
        ['Aproximación incremental', 'Varias versiones que funcionan', 'Se quiere entregar por partes'],
        ['Espiral', 'Análisis de riesgos en cada vuelta', 'Hay riesgos que reducir'],
        ['DRA', 'Equipos en paralelo y componentes', 'Se puede dividir en módulos y hay gente suficiente'],
        ['Basada en transformaciones', 'De una especificación formal al código', 'Hace falta mucha precisión'],
        ['Ágil', 'Aceptar los cambios', 'Entorno muy cambiante']]),
    d: [
      ['Ciclo de vida en espiral', 'Las fases se repiten de forma iterativa. Analiza los riesgos en cada vuelta y usa prototipos para reducirlos.'],
      ['DRA (Desarrollo Rápido de Aplicaciones)', 'Varios equipos en paralelo con componentes reutilizables. No conviene si falta gente, si cuesta dividir en módulos o si depende mucho de otros programas.'],
      ['Prototipado', 'Construir una versión preliminar. Ayuda a identificar y validar requisitos. Facilita, pero no garantiza.'],
      ['Cleanroom', 'Enfoque de desarrollo formal: especificaciones matemáticas para no introducir errores.'],
      ['Pruebas de regresión', 'Repetir pruebas para comprobar que lo nuevo no ha roto lo que ya funcionaba.'],
      ['Métodos ágiles', 'Scrum, XP, Lean Development y DSDM (Dynamic Systems Development Method).']],
    x: ojo('¿Requisitos completos desde el principio? El cuestionario responde «clásico» cuando pregunta cuál <b>es útil</b> y «todos» cuando pregunta cuál <b>se puede utilizar</b>.'),
    g: { k: 'cla', t: 'Adivina el paradigma', cats: ['Clásico', 'Evolutiva', 'Incremental', 'Espiral', 'DRA'], items: [
      ['Analiza los riesgos en cada vuelta', 3], ['Cada fase se hace una sola vez', 0], ['Entrega varias versiones operativas', 2], ['Necesita varios equipos a la vez', 4], ['Los requisitos no están claros al principio', 1], ['Es sistemático y secuencial', 0], ['Requiere dividir bien en módulos', 4]] },
    q: [] },

  { id: 'x-analisis', t: 'El análisis del software',
    i: `<p>Analizar es entender el problema antes de resolverlo. Se empieza por el <b>dominio de información</b>: los datos que maneja el sistema y los sucesos a los que responde.</p>
      <p>Se va siempre <b>de lo esencial al detalle</b>.</p>` +
      tabla(['Método orientado a', 'Se fija en', 'Herramienta típica'], [
        ['La función', 'Qué procesos transforman los datos', 'Diagrama de flujo de datos'],
        ['Los datos', 'La estructura de la información. No usa módulos de forma explícita', 'Diagrama entidad-relación'],
        ['Los objetos', 'Datos y funciones juntos', 'Diagrama de clases']]),
    d: [
      ['Dominio de información', 'Los datos y los sucesos que maneja el software. Entenderlo es un principio del análisis.'],
      ['Visiones del dominio de información', 'Tres: contenido, flujo y estructura de la información.'],
      ['Diagrama de flujo de datos', 'Muestra cómo se mueve y se transforma la información.'],
      ['Diagrama entidad-relación', 'Muestra los datos y cómo se relacionan.'],
      ['Diagrama de transición de estados', 'Muestra el comportamiento que depende del tiempo: cómo pasa de un estado a otro.'],
      ['Diccionario de datos', 'Define los datos del sistema. No modela el comportamiento.'],
      ['Modelo objeto-comportamiento', 'Muestra cómo responde un sistema orientado a objetos a los sucesos externos. Es la parte dinámica.']],
    g: { k: 'cla', t: '¿Datos, función o comportamiento?', cats: ['Datos', 'Función', 'Comportamiento'], items: [
      ['Diagrama entidad-relación', 0], ['Diagrama de flujo de datos', 1], ['Diagrama de transición de estados', 2], ['Diccionario de datos', 0], ['Respuesta a sucesos externos', 2]] },
    q: [] },

  { id: 'x-requisitos', t: 'Ingeniería y gestión de requisitos',
    i: `<p>La ingeniería de requisitos ayuda a <b>entender</b> lo que necesita el cliente, <b>evaluar</b> si es factible, <b>negociar</b> una solución razonable y <b>especificarla</b> sin ambigüedades.</p>
      <p>Después los requisitos cambian, y eso también se gestiona. Un cambio puede pedirlo cualquiera, incluido el propio equipo.</p>`,
    d: [
      ['Trazabilidad o rastreabilidad', 'Conocer las dependencias entre los artefactos del proyecto. Sirve para analizar el impacto de un cambio.'],
      ['Comité de Cambios', 'Grupo que decide si se acepta o se rechaza un cambio en los requisitos.'],
      ['TFEA', 'Técnicas para Facilitar las Especificaciones de la Aplicación. Reúnen a cliente y desarrolladores para resolver problemas y negociar.'],
      ['Tareas de la negociación de requisitos', 'Discutir los requisitos conflictivos, priorizarlos y alcanzar un compromiso final.'],
      ['Herramientas de gestión de requisitos', 'Mejoran la productividad y la calidad del desarrollo.']],
    g: { k: 'ord', t: 'Ordena el trabajo con los requisitos', items: ['Obtención', 'Negociación', 'Especificación', 'Validación'] },
    q: [] },

  { id: 'x-diseno', t: 'Fundamentos del diseño',
    i: `<p>En el diseño <b>se asienta la calidad</b> del producto. La idea central es dividir en módulos, y un buen módulo tiene dos rasgos:</p>
      <div class="dos"><div class="ficha"><b>Cohesión alta</b><p>Todo lo que hay dentro del módulo sirve para una sola cosa.</p></div><div class="ficha"><b>Acoplamiento bajo</b><p>El módulo depende poco de los demás.</p></div></div>`,
    d: [
      ['Cohesión', 'Mide la fuerza funcional de un módulo: cuánto tienen que ver entre sí sus tareas. Debe ser alta.'],
      ['Acoplamiento', 'Mide la dependencia entre módulos. Debe ser bajo.'],
      ['Refinamiento', 'Ampliar una declaración original dando cada vez más detalles.'],
      ['Ocultación de información', 'El interior de un módulo no es accesible para los demás. Evita que se propaguen los errores.'],
      ['Diseño modular', 'Reduce la complejidad y facilita las pruebas y los cambios.'],
      ['Cohesión procedimental', 'Las tareas del módulo se ejecutan en un orden específico.'],
      ['Cohesión temporal', 'Las tareas del módulo se ejecutan en el mismo momento.'],
      ['Cohesión de comunicación', 'Las tareas del módulo trabajan con los mismos datos.'],
      ['Cohesión coincidental', 'Las tareas no tienen nada que ver. Es la peor.'],
      ['Acoplamiento por contenido', 'Un módulo usa el interior de otro. Es el peor.'],
      ['Criterios de un método modular', 'Descomposición, composición, comprensión, continuidad y protección.']],
    x: truco('<b>Co</b>hesión mira hacia dentro. <b>A</b>coplamiento mira hacia afuera.') +
      `<h3>Consejos (heurísticas) de diseño</h3>` + lista(['El efecto de un módulo se queda dentro de lo que controla.', 'Las interfaces entre módulos son sencillas.', '<b>Evitar</b> módulos demasiado restrictivos.', 'Una cohesión media es casi tan buena como una alta.']),
    g: { k: 'cla', t: '¿Cohesión o acoplamiento?', cats: ['Cohesión', 'Acoplamiento'], items: [
      ['Fuerza funcional de un módulo', 0], ['Dependencia entre módulos', 1], ['Debe ser alta', 0], ['Debe ser bajo', 1], ['«Por contenido» es la peor clase', 1], ['«Coincidental» es la peor clase', 0]] },
    q: [] },

  { id: 'x-arquitectura', t: 'Arquitectura y tipos de diseño',
    i: `<p>El diseño arquitectónico toma tres decisiones: cómo se <b>estructura</b> el sistema, cómo se <b>controla</b> y en qué <b>componentes</b> se divide. Hay estilos ya conocidos para las dos primeras.</p>`,
    d: [
      ['Partes del diseño de un software', 'Arquitectónico, de interfaces, de datos y procedimental.'],
      ['Modelo de capas o de máquina abstracta', 'Estructura. Cada capa da servicios a la de encima.'],
      ['Modelo cliente-servidor', 'Estructura. Unos programas piden servicios y otros los dan.'],
      ['Modelo de depósito', 'Estructura. Todos comparten los datos en un lugar central.'],
      ['Modelo de llamada-retorno', 'Control. Un programa principal llama a otros y recupera el control al terminar.'],
      ['Modelo de administrador', 'Control. Un componente coordina a los demás.'],
      ['Modelo de transmisión', 'Control. Un evento se envía a todos y responde quien sepa tratarlo.']],
    g: { k: 'cla', t: '¿Sirve para la estructura o para el control?', cats: ['Estructura', 'Control'], items: [
      ['Capas', 0], ['Llamada-retorno', 1], ['Depósito', 0], ['Administrador', 1], ['Cliente-servidor', 0], ['Transmisión', 1], ['Máquina abstracta', 0]] },
    q: [] },

  { id: 'x-uml', t: 'El UML que faltaba',
    i: `<p>Detalles del diagrama de clases que salen en el cuestionario y no están en el tema 1.</p>`,
    d: [
      ['Atributo derivado', 'Su valor se calcula a partir de otros. Se escribe con una barra delante: <code>/edad</code>.'],
      ['Asociación derivada', 'Se deduce de otras asociaciones. Si un usuario tiene compras y las compras tienen productos, se deduce qué productos ha comprado.'],
      ['Atributo estático', 'Tiene el mismo valor para todas las instancias de la clase. Va subrayado.'],
      ['{xor}', 'Entre dos asociaciones: se da una o la otra, nunca las dos.'],
      ['Calificador', 'Cajita pegada a una clase con el dato por el que se agrupan los objetos del otro lado.'],
      ['Calificador con 1 y *', 'Partición: cada libro está en un solo género, así que los grupos no se solapan.'],
      ['Calificador con 1..* y *', 'Relación: un libro puede estar en varios géneros, así que los grupos se solapan.'],
      ['Herencia en Java', 'Palabra clave <code>extends</code>. Las interfaces usan <code>implements</code>.'],
      ['Implementar una composición', 'El todo contiene la colección de partes y un método para crearlas.']],
    x: fig('k264', 'Calificador <code>genre</code> con 1..*: un libro puede tener varios géneros. Es una relación.') +
      fig('k286', 'El mismo diagrama con 1: cada libro tiene un único género. Es una partición.') +
      fig('k259', 'Con {xor}, cada pago corresponde a un ticket o a una suscripción.'),
    q: [] },

  { id: 'x-interfaz', t: 'Manipulación directa e indirecta',
    i: `<p>Son dos formas de actuar en una interfaz. La pregunta que las separa: <b>¿tocas el objeto, o algo que actúa sobre él?</b></p>`,
    d: [
      ['Manipulación directa', 'Actúas sobre el propio objeto. Por ejemplo, seleccionar un vídeo en YouTube.'],
      ['Manipulación indirecta', 'Actúas a través de un intermediario. Por ejemplo, seleccionar una herramienta en Paint.']],
    q: [] }
] });

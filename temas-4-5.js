/* Contenido de los temas 4 y 5. Mismo formato que temas-1-3.js */

TEMAS.push(
{ n: 4, t: 'Requisitos del software', r: 'Qué tiene que hacer el sistema, y cómo averiguarlo, escribirlo y comprobarlo.', s: [
  { id: 'que-es-requisito', t: 'Qué es un requisito',
    i: `<p>Un requisito es una característica del sistema que es <b>condición para que lo acepten</b>. Se puede ver desde dos lados:</p>` +
      lista(['<b>El usuario:</b> lo que necesita para resolver un problema o lograr un objetivo.', '<b>El sistema:</b> lo que debe tener para cumplir un contrato, una norma o una especificación.', '<b>El documento:</b> también se llama requisito a la condición ya puesta por escrito (IEEE 610).']) +
      `<p>Sirven para obtener sistemas <b>útiles</b>, que satisfagan las expectativas de clientes y usuarios, y para saber <b>qué solución</b> desarrollar y cómo implementarla.</p>` + truco('Brooks lo resumió así: lo más difícil de construir software es <b>decidir qué construir</b>. Si se hace mal, nada cuesta más de arreglar después.'),
    d: [['Requisito', 'Característica del sistema que es una condición para su aceptación.']] },

  { id: 'atributos-requisito', t: 'Los atributos de un requisito',
    i: `<p>Cada requisito es una <b>ficha</b> con sus propios datos. Los tres últimos cambian a lo largo del proyecto.</p>` +
      tabla(['Atributo', 'Qué contiene'], [
        ['Identificador único', 'Tipo de requisito y número'], ['Nombre descriptivo', 'Un nombre corto'], ['Versión y fecha', '1.0, 01/01/2021'],
        ['Autores', 'Quién lo redacta (trazabilidad)'], ['Fuentes', 'Quién da la información (trazabilidad)'], ['Dependencias', 'Requisitos con los que se relaciona (trazabilidad)'],
        ['Importancia', 'Relevancia para clientes y usuarios'], ['Estabilidad', 'Probabilidad de que no cambie en el resto del desarrollo'], ['Comentarios', 'Otra información'],
        ['Estado', 'Borrador, analizado, verificado…'], ['Prioridad', 'Ayuda a decidir en qué iteración se implementa'], ['Coste estimado', 'Valor según su complejidad, por ejemplo en horas-persona']]),
    d: [
      ['Autores de un requisito', 'Las personas que lo redactan.'], ['Fuentes de un requisito', 'Las personas que proporcionan la información.'],
      ['Dependencias de un requisito', 'Con qué otros requisitos se relaciona.'],
      ['Estabilidad de un requisito', 'Probabilidad de que no cambie durante el resto del desarrollo. Si cambia mucho, puede ser un mal requisito.'],
      ['Estado de un requisito', 'Situación en su ciclo de vida (borrador, analizado, verificado). Se va actualizando.'],
      ['Coste estimado', 'El tiempo o el dinero que costará implementar el requisito.']],
    x: truco('No confundas <b>importancia</b> con <b>prioridad</b>. La importancia es para el cliente; la prioridad decide en qué iteración se hace.') },

  { id: 'caracteristicas-requisito', t: 'Cómo es un buen requisito',
    i: `<p>Seis adjetivos: <b>necesario</b>, <b>conciso</b>, <b>completo</b>, <b>consistente</b>, <b>inequívoco</b> y <b>verificable</b>.</p><p>El enemigo es la ambigüedad. «El sistema debe ser <b>fácil de usar</b>» no se puede comprobar. «Un usuario nuevo completa el registro en menos de 2 minutos», sí.</p>` +
      tabla(['Ambiguo', 'Verificable'], [['Se recuperará tras un fallo', 'Volverá a funcionar en un máximo de 5 minutos'], ['Dará una respuesta rápida', 'Soportará 1000 usuarios a la vez sin que la respuesta tarde más de un 10 % extra'], ['Será fácil de usar', 'Tras 2 horas de formación, el usuario cometerá como mucho 3 errores al día']]),
    g: { k: 'cla', t: '¿Se puede verificar tal como está escrito?', cats: ['Sí', 'No, es ambiguo'], items: [['El sistema debe ser fácil de usar', 1], ['La búsqueda responde en menos de 2 segundos', 0], ['El sistema proporcionará una respuesta rápida', 1], ['Funciona en Chrome 120 o superior', 0], ['Se ejecutará en cualquier tipo de dispositivo', 1], ['La contraseña tiene 8 caracteres como mínimo', 0], ['Los cambios deben hacerse lo antes posible', 1]] },
    c: [['Di las 6 características deseables de un requisito.', 'Necesario, conciso, completo, consistente, inequívoco y verificable.']] },

  { id: 'furps', t: 'Clasificación FURPS',
    i: `<p>Una regla mnemotécnica para no olvidarte de ningún tipo de requisito:</p>`,
    d: [['F de FURPS', 'Functionality: funcionalidad. Lo que hace el software, incluida la seguridad.'], ['U de FURPS', 'Usability: usabilidad. Factores humanos, estética, consistencia y documentación.'], ['R de FURPS', 'Reliability: fiabilidad. Precisión, frecuencia de fallos y capacidad de recuperación.'], ['P de FURPS', 'Performance: rendimiento. Velocidad, uso de recursos y tiempo de respuesta.'], ['S de FURPS', 'Supportability: capacidad de mantenimiento. Que se pueda ampliar, adaptar y configurar.'], ['+ de FURPS+', 'Implementación, interoperabilidad, requisitos legales…']],
    x: ojo('Tus apuntes ponen «inoperabilidad» en FURPS+. Es <b>interoperabilidad</b>: la capacidad de funcionar junto a otros sistemas.') },

  { id: 'audiencia', t: 'Según la audiencia',
    i: `<p>El mismo requisito se escribe dos veces, porque lo leen personas distintas.</p>`,
    d: [['Requisitos del usuario', 'Descripción general y fácil de entender de los servicios y restricciones. Dirigida al usuario final.'], ['Requisitos del sistema', 'Descripción detallada y lo más precisa posible de los servicios y restricciones. Dirigida a los diseñadores.']] },

  { id: 'funcionales', t: 'Funcionales y no funcionales',
    i: `<p>Los funcionales dicen <b>qué hace</b> el sistema. Los no funcionales, <b>cómo de bien</b> y con qué límites.</p>`,
    d: [
      ['Requisitos funcionales', 'Servicios que el sistema debe proporcionar: cómo responde a las entradas y cómo se comporta en ciertas situaciones.'],
      ['Requisitos no funcionales', 'Restringen la ejecución, pero no son funciones en sí mismas. Afectan a los servicios sin ser uno.'],
      ['Requisitos de información', 'Datos necesarios para ofrecer los servicios: de entrada, de salida y los que se almacenan. Por ejemplo, NIF, nombre y teléfono de los estudiantes.'],
      ['Reglas de negocio', 'Restricciones y políticas del negocio que el sistema debe respetar. Por ejemplo, solo se puede pedir cita médica si no hay otra pendiente.']],
    x: `<p>Los funcionales se suelen escribir <b>en positivo</b> (lo que hace), aunque también pueden ir en negativo (lo que no debe hacer). Tienen que responder a:</p>` + lista(['¿Qué software queremos construir?', '¿Para qué debe servir?', '¿Qué servicios debe proporcionar?', '¿Qué operaciones debe llevar a cabo?']),
    g: { k: 'cla', t: '¿Qué tipo de requisito es?', cats: ['Funcional', 'No funcional', 'De información', 'Regla de negocio'], items: [['El usuario puede cancelar su reserva', 0], ['La página carga en menos de 1 segundo', 1], ['Se guardará el NIF y el domicilio del cliente', 2], ['Un socio no puede tener más de 3 préstamos a la vez', 3], ['El sistema envía un correo de confirmación', 0], ['Está programado en Java', 1], ['Se almacenará el historial de notas', 2], ['Solo se devuelve el dinero en los primeros 14 días', 3]] } },

  { id: 'no-funcionales', t: 'Los tres grupos de no funcionales',
    i: `<p>Pregúntate <b>de dónde viene</b> la restricción: del propio producto, de las organizaciones implicadas o de fuera.</p><h3>Del producto</h3>`,
    d: [
      ['Usabilidad', 'Producto. Esfuerzo necesario para aprender y usar el software.'],
      ['Eficiencia', 'Producto. Rendimiento: tiempo de respuesta, operaciones por segundo, uso de recursos.'],
      ['Fiabilidad', 'Producto. Disponibilidad, confiabilidad, seguridad industrial, integridad y mantenibilidad.'],
      ['Seguridad', 'Producto. Seguridad lógica y de datos, restricciones de acceso, autenticidad y privacidad.'],
      ['Requisitos de entorno', 'Organizacionales. Factores que condicionan el funcionamiento del sistema.'],
      ['Requisitos operacionales', 'Organizacionales. Procedimientos que describen cómo se usará el sistema.'],
      ['Requisitos de desarrollo', 'Organizacionales. Lenguaje, estándares de código, patrones, herramientas y entornos de desarrollo y pruebas.'],
      ['Requisitos regulatorios', 'Externos. Lo que exige una entidad u órgano regulador para aceptar el software.'],
      ['Requisitos legislativos', 'Externos. Lo necesario para cumplir la ley.'],
      ['Requisitos éticos', 'Externos. Adaptarse a la sociedad, a los usuarios y al público en general.']],
    g: { k: 'cla', t: '¿De qué grupo es?', cats: ['Producto', 'Organizacional', 'Externo'], items: [['Tiempo de respuesta máximo', 0], ['Cumplir la ley de protección de datos', 2], ['Usar Java y Git', 1], ['Control de acceso con contraseña', 0], ['Aprobación de un órgano regulador', 2], ['Seguir los estándares de codificación de la empresa', 1], ['Disponible el 99,9 % del tiempo', 0], ['Que el contenido no ofenda a los usuarios', 2]] },
    c: [['¿En qué tres grupos se dividen los requisitos no funcionales?', 'Del producto, organizacionales y externos.'], ['Tipos de requisitos del producto.', 'Usabilidad, eficiencia, fiabilidad y seguridad.'], ['Tipos de requisitos organizacionales.', 'De entorno, operacionales y de desarrollo.'], ['Tipos de requisitos externos.', 'Regulatorios, legislativos y éticos.']] },

  { id: 'actividades-requisitos', t: 'Las tres actividades del proceso',
    i: `<p>Averiguar, escribir, comprobar. Todo el resto del tema cuelga de aquí.</p>`,
    d: [['Adquisición y análisis', 'Descubrir los requisitos trabajando con los stakeholders.'], ['Especificación', 'Convertir los requisitos a un formato estándar.'], ['Validación', 'Comprobar que los requisitos definen realmente el sistema que quiere el cliente.'], ['Stakeholders', 'Entidades afectadas por el desarrollo del sistema: usuarios finales, desarrolladores de sistemas relacionados, responsables de negocio, expertos, sindicatos…']] },

  { id: 'adquisicion', t: 'Adquisición y análisis',
    i: `<p>Es un <b>ciclo</b>: con cada vuelta se entienden mejor los requisitos.</p>` +
      pasos(['<b>Descubrir</b> y comprender, junto a los stakeholders.', '<b>Clasificar</b> y organizar: agrupar los relacionados.', '<b>Priorizar</b> y negociar: ordenar y resolver conflictos.', '<b>Documentar</b>: escribirlos ayuda a descubrir otros en la siguiente vuelta.', 'Volver al paso 1.']) +
      `<h3>De dónde salen</h3><p>De las metas de la organización, el conocimiento del dominio, los stakeholders, el entorno operacional y el entorno de la organización.</p><h3>Por qué es difícil</h3>` +
      lista(['A los stakeholders les cuesta <b>expresar</b> lo que quieren, y pueden pedir cosas <b>inviables</b>.', 'Usan su propia <b>jerga</b>, y los analistas pueden no entenderla.', 'Hay que encontrar <b>todas las fuentes</b>, con sus similitudes y conflictos.', 'La <b>política y los mercados</b> pueden influir.']),
    g: { k: 'ord', t: 'Ordena el ciclo', items: ['Descubrir y comprender', 'Clasificar y organizar', 'Priorizar y negociar', 'Documentar', 'Volver a empezar'] },
    c: [['Pasos del ciclo de adquisición y análisis.', '1. Descubrir y comprender. 2. Clasificar y organizar. 3. Priorizar y negociar. 4. Documentar. Y se vuelve al 1.'], ['Di las 5 fuentes de requisitos.', 'Metas de la organización, conocimiento del dominio, stakeholders, entorno operacional y entorno de la organización.'], ['Principales dificultades al adquirir requisitos.', 'Los stakeholders no saben expresarse o piden cosas inviables, usan su jerga, hay que hallar todas las fuentes y sus conflictos, e influyen la política y los mercados.']] },

  { id: 'especificacion-req', t: 'Especificación',
    i: `<p>Los requisitos se documentan de forma <b>clara, sin ambigüedades, comprensible, completa y consistente</b>. Y se hace <b>dos veces</b>:</p>` +
      tabla(['Requisitos', 'Para quién', 'Cómo'], [['Del usuario', 'Los usuarios', 'Lenguaje natural, tablas sencillas y diagramas intuitivos. Describen los funcionales y los no funcionales.'], ['Del sistema', 'Los desarrolladores', 'Versión ampliada de los anteriores: una especificación completa y detallada.']]),
    c: [['¿Por qué se documentan los requisitos de dos formas?', 'Para que los entiendan los usuarios y para que sean útiles a los desarrolladores.']] },

  { id: 'validacion-req', t: 'Validación: cinco comprobaciones',
    i: `<p>Un error en los requisitos sale <b>mucho más caro</b> si se descubre durante el desarrollo o cuando el sistema ya está en uso. Por eso se comprueban antes.</p>`,
    d: [['Validez', 'Reflejan las necesidades reales de los usuarios, incluso tras posibles cambios.'], ['Consistencia', 'No se contradicen entre ellos.'], ['Completitud', 'Definen todas las funciones y restricciones que pide el usuario.'], ['Viabilidad', 'Se pueden implementar con la tecnología, el presupuesto y los plazos que hay.'], ['Verificabilidad', 'Se pueden comprobar con un conjunto de pruebas.']],
    g: { k: 'cla', t: '¿Qué comprobación falla?', cats: ['Consistencia', 'Completitud', 'Viabilidad', 'Verificabilidad'], items: [['R1 pide login obligatorio y R7 permite entrar sin login', 0], ['Nadie ha escrito qué pasa al cancelar', 1], ['Hay que entregarlo en 2 días y sin presupuesto', 2], ['«La interfaz será bonita»', 3], ['La tecnología necesaria todavía no existe', 2], ['Un requisito pide fondo negro y otro, fondo blanco', 0]] },
    c: [['Di las 5 comprobaciones de la validación.', 'Validez, consistencia, completitud, viabilidad y verificabilidad.']] },

  { id: 'tecnicas-mapa', t: 'Mapa de técnicas',
    i: `<p>Hay muchas técnicas. No las memorices sueltas: colócalas primero en su <b>cajón</b>.</p>` +
      tabla(['Para…', 'Técnicas'], [['Identificar y analizar', 'Entrevista, observación, cuestionario, documentación, brainstorming, workshop, mapas conceptuales, glosarios y ontologías, storyboard, escenario, prototipo, historias de usuario'], ['Especificar', 'Lenguaje natural, plantillas o lenguaje estructurado, notaciones gráficas, casos de uso, historias de usuario'], ['Validar', 'Prototipo, revisión, auditoría, casos de prueba, matriz de trazabilidad']]) +
      truco('Dos técnicas están en dos cajones. El <b>prototipo</b> sirve para identificar y validar. La <b>historia de usuario</b>, para identificar y especificar.'),
    g: { k: 'cla', t: '¿En qué cajón va?', cats: ['Identificar', 'Especificar', 'Validar'], items: [['Entrevista', 0], ['Matriz de trazabilidad', 2], ['Lenguaje estructurado', 1], ['Brainstorming', 0], ['Auditoría', 2], ['Storyboard', 0], ['Notaciones gráficas (UML)', 1], ['Casos de prueba', 2], ['Observación', 0], ['Revisión o walk-through', 2]] } },

  { id: 'tecnicas-identificar', t: 'Técnicas para identificar',
    i: `<p>Once formas de descubrir lo que hace falta. Fíjate en el <b>rasgo único</b> de cada una.</p>`,
    d: [
      ['Entrevista', 'Conocer el problema de forma natural. Pasos: identificar a los entrevistados, preparar, realizar y documentar. Exige experiencia.'],
      ['Observación', 'Obtener información precisa sin que los observados se den cuenta. Revela cómo se trabaja de verdad, incluso lo que nadie sabe explicar. Se suele combinar con prototipos.'],
      ['Cuestionario', 'Documento con preguntas de respuesta corta y concreta, o de elegir entre opciones. Puede acompañar a una entrevista o usarse solo.'],
      ['Documentación', 'Estudiar los documentos del ámbito y entorno del software: impresos, informes, documentación de otros sistemas.'],
      ['Brainstorming', 'Reunión donde se exponen ideas libremente. Útil en los primeros encuentros, da visión general. Máximo 10 personas y 1 moderador.'],
      ['Workshop', 'Taller intensivo con un propósito concreto. Promueve participación y compromiso. Lo dirige un facilitador y dura 3 horas como mínimo.'],
      ['Mapas conceptuales', 'Grafos: los vértices son conceptos y las aristas, relaciones. Se desarrollan con el usuario.'],
      ['Glosario', 'Recoge los términos comunes entre stakeholders y desarrolladores.'],
      ['Ontología', 'Recoge los términos y también las relaciones entre ellos.'],
      ['Storyboard', 'Bocetos en viñetas que representan cómo se usará el sistema en una tarea. Es la noción más simple de prototipo.'],
      ['Escenario', 'Describe parcialmente el comportamiento en una situación determinada, como secuencia de pasos o diagrama de flujo.']],
    x: truco('Dos parejas que caen: <b>brainstorming</b> (máximo 10 personas, moderador) frente a <b>workshop</b> (mínimo 3 horas, facilitador). Y <b>glosario</b> (términos) frente a <b>ontología</b> (términos y relaciones).'),
    c: [['Los 4 pasos de una entrevista.', '1. Identificar a los entrevistados. 2. Prepararla. 3. Realizarla. 4. Documentar los resultados.']] },

  { id: 'tecnicas-especificar', t: 'Técnicas para especificar',
    i: `<p>Van de menos a más estructura.</p>`,
    d: [['Lenguaje natural', 'Escribir los requisitos sin reglas. Es lo más fácil, pero puede ser vago e impreciso. Muy criticado y muy usado.'], ['Lenguaje estructurado', 'Lenguaje natural que sigue una plantilla. Elimina parte de la ambigüedad.'], ['Notaciones gráficas', 'Diagramas UML para especificar requisitos funcionales.'], ['Casos de uso (como técnica)', 'Definen los requisitos funcionales y son muy fáciles de entender por los stakeholders.']],
    x: `<p>Consejos si usas lenguaje natural:</p>` + lista(['Un formato estándar.', 'Una sola oración por requisito.', 'Diferenciar los obligatorios de los deseables.', 'Sin jerga técnica.', 'Asociar una razón a cada uno.']) },

  { id: 'tecnicas-validar', t: 'Técnicas para validar',
    i: `<p>Cinco maneras de comprobar que el documento de requisitos es bueno.</p>`,
    d: [
      ['Prototipo', 'Visión preliminar del sistema para simular la interfaz o la funcionalidad. El usuario muestra si está conforme.'],
      ['Revisión o walk-through', 'Un grupo que incluye al cliente y a los usuarios revisa el documento. Pasos: identificar problemas, convocar reunión y adoptar acuerdos.'],
      ['Auditoría', 'Chequear el documento buscando problemas habituales, normalmente con checklists.'],
      ['Casos de prueba', 'Diseñar pruebas para detectar problemas. Si una prueba es difícil de diseñar, el requisito será difícil de implementar.'],
      ['Matriz de trazabilidad', 'Tabla que relaciona cada requisito con su origen y permite seguirlo hasta los entregables. Hay que mantenerla siempre actualizada.']] },

  { id: 'historias', t: 'Historias de usuario',
    i: `<p>Una explicación <b>general e informal</b> de una funcionalidad, escrita desde el punto de vista del usuario final. Su propósito es dejar claro <b>qué valor aporta</b>.</p><pre>Como <b>rol</b>, quiero <b>meta</b> para poder <b>beneficio</b>.</pre><p>Una buena historia cumple <b>INVEST</b>:</p>`,
    d: [['I de INVEST', 'Independiente.'], ['N de INVEST', 'Negociable.'], ['V de INVEST', 'Valiosa.'], ['E de INVEST', 'Estimable.'], ['S de INVEST', 'Small: pequeña.'], ['T de INVEST', 'Testable: comprobable.']],
    c: [['¿Cuál es el formato de una historia de usuario?', 'Como [rol], quiero [meta o deseo] para poder [beneficio].'], ['¿Qué significa INVEST?', 'Independiente, Negociable, Valiosa, Estimable, Small (pequeña) y Testable (comprobable).']] },

  { id: 'spidr', t: 'Dividir historias: SPIDR',
    i: `<p>Si una historia es demasiado grande, hay cinco formas de partirla.</p>`,
    d: [['Spikes', 'Investigar y explorar antes, para tener el conocimiento necesario para dividir una historia compleja.'], ['Paths', 'Dividir por los distintos caminos posibles.'], ['Interfaces', 'Dividir por las interfaces que soporta: navegador, hardware…'], ['Data', 'Dividir por tipos de datos o parámetros.'], ['Rules', 'Dividir por las reglas que debe seguir, como las de negocio.']],
    g: { k: 'cla', t: '¿Con qué criterio se ha dividido?', cats: ['Spikes', 'Paths', 'Interfaces', 'Data', 'Rules'], items: [['Pagar con tarjeta / pagar con PayPal', 1], ['En la web / en el móvil', 2], ['Investigar primero la API del banco', 0], ['Subir fotos / subir vídeos', 3], ['Primero sin límite de compra, luego con límite', 4]] } },

  { id: 'gherkin', t: 'Criterios de aceptación y Gherkin',
    i: `<p>La historia va en una <b>tarjeta</b>. Por <b>delante</b>, la historia. Por <b>detrás</b>, los criterios de aceptación: lo que el usuario comprobará para darla por buena.</p>
      <div class="dos"><div class="ficha"><b>Delante</b><p>Como account manager, quiero recibir a diario un informe de ventas de mi cuenta, para poder seguir el progreso de la cartera de mi cliente.</p></div><div class="ficha"><b>Detrás</b><p>El informe llega cada día a mi bandeja. Contiene los detalles de ventas acordados. Está en CSV.</p></div></div>
      <p><b>Gherkin</b> es un lenguaje para escribir esos criterios de forma que los entiendan tanto negocio como desarrollo.</p>`,
    d: [['Gherkin', 'Lenguaje específico de dominio que facilita la comunicación entre perfiles de negocio y tecnológicos. Habitual en el desarrollo dirigido por comportamiento.'], ['Feature', 'Descripción de alto nivel de una función, que agrupa los escenarios relacionados. Puede escribirse como historia de usuario.'], ['Scenario', 'Ejemplo concreto que contiene una regla de negocio. Sigue el patrón Given-When-Then.'], ['Given', 'El contexto de partida.'], ['When', 'El evento que ocurre.'], ['Then', 'El resultado esperado.']],
    x: `<pre><b>Feature:</b> El titular saca dinero
  Como titular de una cuenta, quiero sacar dinero
  del cajero cuando el banco está cerrado.

  <b>Scenario 1:</b> Hay saldo suficiente
    <b>Given</b> el saldo es de 100 $
      <b>And</b> la tarjeta es válida
      <b>And</b> el cajero tiene dinero
    <b>When</b>  el titular pide 20 $
    <b>Then</b>  el cajero entrega 20 $
      <b>And</b> el saldo queda en 80 $
      <b>And</b> devuelve la tarjeta

  <b>Scenario 2:</b> No hay saldo suficiente
    <b>Given</b> el saldo es de 10 $
      <b>And</b> la tarjeta es válida
      <b>And</b> el cajero tiene dinero
    <b>When</b>  el titular pide 20 $
    <b>Then</b>  el cajero no entrega dinero
      <b>And</b> avisa de que no hay fondos
      <b>And</b> el saldo sigue en 10 $
      <b>And</b> devuelve la tarjeta

  <b>Scenario 3:</b> La tarjeta está desactivada
    <b>Given</b> la tarjeta está desactivada
    <b>When</b>  el titular pide 20 $
    <b>Then</b>  el cajero retiene la tarjeta
      <b>And</b> avisa de que la ha retenido</pre>`,
    g: { k: 'cla', t: '¿Given, When o Then?', cats: ['Given', 'When', 'Then'], items: [['El carrito tiene 2 productos', 0], ['El cliente pulsa «Pagar»', 1], ['Se muestra la confirmación', 2], ['El usuario ha iniciado sesión', 0], ['Se envía un correo con la factura', 2], ['El usuario borra un producto', 1]] } }
]},

{ n: 5, t: 'Procesos del software', r: 'Cómo se organiza el trabajo: de la cascada a Scrum.', s: [
  { id: 'software', t: 'Software y sus tipos',
    i: `<p>El software no es solo el programa. También lo son las <b>reglas, los procedimientos, la documentación y los datos</b> asociados.</p>` +
      `<p>Cuatro rasgos lo separan de cualquier otro producto: es <b>intangible</b>, <b>no se manufactura</b>, <b>no se desgasta</b> y <b>se queda obsoleto rápidamente</b>.</p>`,
    d: [['Software', 'Conjunto de programas, reglas, procedimientos, documentación y datos asociados que forman parte de las operaciones de un sistema de computación.'], ['Software de aplicación', 'El que usa el usuario para sus tareas: ofimática, empresa, educación, bases de datos, videojuegos…'], ['Software de programación', 'El que sirve para crear software: compiladores, editores de texto, entornos integrados…'], ['Software de sistema', 'El que hace funcionar la máquina: sistemas operativos, controladores, servidores, herramientas de diagnóstico…']],
    g: { k: 'cla', t: '¿Qué tipo de software es?', cats: ['Aplicación', 'Programación', 'Sistema'], items: [['Un videojuego', 0], ['Un compilador', 1], ['Un controlador de impresora', 2], ['Una hoja de cálculo', 0], ['Un sistema operativo', 2], ['Un editor de código', 1]] } },

  { id: 'calidad', t: 'Calidad e ingeniería',
    i: `<p>La calidad se valora con seis propiedades: <b>funcionalidad, fiabilidad, portabilidad, usabilidad, mantenibilidad y eficiencia</b>. Es el modelo de calidad <b>ISO 9126</b>.</p><p>La <b>complejidad</b> es una propiedad esencial del software (Brooks), y <b>aumenta a medida que evoluciona</b> (Lehman).</p>`,
    d: [['Ingeniería del software', 'Aplicación práctica del conocimiento científico al diseño y construcción de programas, y a la documentación necesaria para desarrollarlos, operarlos y mantenerlos.'], ['No hay bala de plata (Brooks, 1986)', 'Construir software siempre será difícil: no hay soluciones mágicas.'], ['Leyes de Lehman (1974)', 'El cambio es inherente al software y necesario para mantener el equilibrio con su contexto.']],
    c: [['Di las 6 propiedades de la calidad del software.', 'Funcionalidad, fiabilidad, portabilidad, usabilidad, mantenibilidad y eficiencia.'], ['¿Qué pasa con la complejidad cuando el software evoluciona?', 'Aumenta. Es una propiedad esencial del software.']] },

  { id: 'ciclo-vida', t: 'El ciclo de vida',
    i: `<p>Es el marco que cubre <b>toda la vida</b> del sistema: desde que se definen sus requisitos hasta que <b>deja de usarse</b>.</p>`,
    x: fig('ciclovida', 'El ciclo de vida contiene procesos; los procesos, actividades; y las actividades, tareas.') +
      `<p>El estándar <b>ISO 12207</b> pone nombre a todo eso, para que todos hablemos igual.</p>`,
    d: [['Ciclo de vida del software', 'Marco de referencia con los procesos, actividades y tareas del desarrollo, explotación y mantenimiento, desde los requisitos hasta el fin de su uso.'], ['ISO 12207', 'Estándar que establece un marco común y una terminología definida para los procesos del ciclo de vida del software.'], ['Proceso (ISO 12207)', 'Conjunto de actividades interrelacionadas que transforman entradas en salidas.']] },

  { id: 'procesos-iso', t: 'Procesos principales, de soporte y generales',
    i: `<p>ISO 12207 reparte los procesos en tres familias:</p>` +
      tabla(['Principales', 'De soporte', 'Generales'], [['Adquisición<br>Suministro<br>Desarrollo<br>Operación<br>Mantenimiento', 'Documentación<br>Gestión de configuración<br>Aseguramiento de calidad<br>Verificación<br>Validación<br>Revisión conjunta<br>Auditoría<br>Resolución de problemas', 'Gestión<br>Infraestructura<br>Mejora<br>Formación']]),
    d: [['Procesos principales', 'Sirven para iniciar o realizar el desarrollo, la explotación o el mantenimiento del software.'], ['Procesos de soporte', 'Apoyan al resto de procesos en cualquier punto del ciclo de vida.'], ['Procesos generales', 'Se emplean para la gestión, la formación del personal o la mejora del proceso.']],
    g: { k: 'cla', t: '¿De qué familia es el proceso?', cats: ['Principal', 'Soporte', 'General'], items: [['Mantenimiento', 0], ['Auditoría', 1], ['Formación', 2], ['Suministro', 0], ['Documentación', 1], ['Infraestructura', 2], ['Verificación', 1], ['Adquisición', 0], ['Mejora', 2], ['Gestión de configuración', 1]] },
    c: [['Di los 5 procesos principales de ISO 12207.', 'Adquisición, suministro, desarrollo, operación y mantenimiento.'], ['Di los 8 procesos de soporte.', 'Documentación, gestión de configuración, aseguramiento de calidad, verificación, validación, revisión conjunta, auditoría y resolución de problemas.'], ['Di los 4 procesos generales.', 'Gestión, infraestructura, mejora y formación.'], ['¿A qué proceso de ISO 12207 pertenecen la planificación y el seguimiento?', 'Al proceso de gestión.']] },

  { id: 'esa', t: 'El desarrollo por fases: estándar ESA',
    i: `<p>Las actividades principales del desarrollo son <b>análisis, diseño, implementación, pruebas e instalación o entrega</b>. El estándar <b>ESA PSS-05-0</b> las reparte en cinco fases:</p>`,
    d: [['Fase de requisitos de usuario', 'Definir el problema: qué espera el usuario del producto.'], ['Fase de requisitos de software', 'Analizar el problema: definir el software que hay que construir.'], ['Fase de diseño arquitectónico', 'Plantear la solución: definir la estructura del sistema.'], ['Fase de diseño detallado', 'Implementar: obtener el software probado.'], ['Fase de transferencia', 'Entregar: instalar y pasar las pruebas de aceptación.']],
    x: `<details><summary>Actividades y tareas de cada fase</summary>` + tabla(['Fase', 'Actividad', 'Tareas'], [
      ['Requisitos de usuario', 'Identificación', 'Capturar las necesidades y problemas del usuario.'],
      ['Requisitos de usuario', 'Determinar el entorno real', 'Describir la interacción del usuario con las entidades externas.'],
      ['Requisitos de usuario', 'Especificación', 'Describir los requisitos según sus atributos y organizarlos por categoría.'],
      ['Requisitos de software', 'Modelo lógico', 'Definir el ámbito, determinar el entorno operacional y representar el modelo.'],
      ['Requisitos de software', 'Especificación', 'Describir los requisitos según sus atributos, sin duplicidades, y organizarlos.'],
      ['Diseño arquitectónico', 'Modelo físico', 'Dividir en componentes, implementar los no funcionales y considerar alternativas de diseño.'],
      ['Diseño arquitectónico', 'Especificación', 'Describir componentes, estructuras de datos, flujos de control y recursos.'],
      ['Diseño arquitectónico', 'Elección del lenguaje', 'Considerar los requisitos no funcionales y la tecnología necesaria.'],
      ['Diseño detallado', 'Diseño', 'Refinar hasta poder expresarlo en el lenguaje de programación.'],
      ['Diseño detallado', 'Producción', 'Codificar, integrar y probar (unidad, integración y sistema).'],
      ['Transferencia', 'Instalación', 'Implantar el sistema en el entorno final del usuario.'],
      ['Transferencia', 'Pruebas de aceptación', 'Validar el software y obtener la aceptación provisional del usuario.']]) + `</details>` +
      ojo('El nombre despista: el <b>diseño detallado</b> es la fase de <b>implementación</b>. Ahí se codifica y se prueba.'),
    g: { k: 'ord', t: 'Ordena las fases ESA', items: ['Requisitos de usuario', 'Requisitos de software', 'Diseño arquitectónico', 'Diseño detallado', 'Transferencia'] } },

  { id: 'modelos-ciclo', t: 'Cuatro formas de construir',
    i: `<p>Un <b>modelo de ciclo de vida</b> describe cómo se organizan las actividades. Imagina que el producto es un retrato, y mira qué recibe el cliente en cada entrega:</p>`,
    g: { k: 'ciclo' },
    d: [
      ['Modelo de ciclo de vida', 'Representación abstracta de alto nivel de los procesos del ciclo de vida. Describe cómo se organizan las actividades, acciones y tareas.'],
      ['Modelo predictivo', 'Clásico o en cascada. Cada fase se hace una sola vez y hay una única entrega final. Exige conocer muy bien alcance, coste y plazo desde el inicio.'],
      ['Modelo iterativo', 'Prioriza la calidad. El alcance no está claro al principio y se define iteración a iteración. Cada entrega parcial mejora la anterior.'],
      ['Modelo incremental', 'Agiliza el desarrollo. El alcance se conoce y cada iteración añade una parte nueva, en intervalos predefinidos.'],
      ['Iterativo e incremental', 'Cada iteración es más estable, tiene más calidad y añade funcionalidades. Es la base de los modelos ágiles, con iteraciones de 2 a 4 semanas.']],
    x: fig('mona', 'La Mona Lisa de tus apuntes: el cuadro se va completando y mejorando a la vez.', 'mini') +
      `<p>¿Cuál elegir? Depende de la <b>naturaleza del proyecto</b>, los <b>métodos y herramientas</b>, y los <b>controles y entregas</b> requeridos.</p>` +
      ojo('Al combinar los dos se suele <b>olvidar la parte iterativa</b>: se añaden funciones, pero no se mejoran las que hay. Eso pone en riesgo la calidad.'),
    c: [['Iterativo o incremental: ¿cómo los distingues?', 'El iterativo entrega el todo con poco detalle y lo va mejorando. El incremental entrega una parte acabada y va sumando partes.'], ['¿Cuándo funciona bien el modelo en cascada?', 'En entornos poco cambiantes y proyectos largos con poca interacción con los stakeholders.'], ['¿Cuánto duran las iteraciones en los modelos adaptativos o ágiles?', 'Son cortas, de 2 a 4 semanas.']] },

  { id: 'cascada', t: 'La cascada, fase a fase',
    i: `<div class="cascada"><span>Requisitos</span><span>Análisis y diseño</span><span>Implementación</span><span>Pruebas</span><span>Mantenimiento</span></div><p>No se pasa a una fase hasta terminar la anterior. Está <b>dirigida por un plan</b> bien definido.</p><p>Los modelos iterativo e incremental repiten esa cascada en pequeño: <b>análisis, desarrollo, pruebas y feedback</b>, y otra vez.</p>`,
    g: { k: 'ord', t: 'Ordena la cascada', items: ['Requisitos', 'Análisis y diseño', 'Implementación', 'Pruebas', 'Mantenimiento'] },
    c: [['Fases del modelo en cascada.', 'Requisitos, análisis y diseño, implementación, pruebas y mantenimiento.']] },

  { id: 'agile', t: 'Agile y su manifiesto',
    i: `<p>Agile nace para superar las debilidades de los métodos convencionales. Parte de una <b>visión general</b> y produce incrementos continuos <b>en el orden que necesita el cliente</b>, hasta que se decide que el producto no necesita evolucionar más.</p><p>Encaja en entornos <b>muy cambiantes</b>, con plazos cortos y sin renunciar a la calidad.</p><h3>Los cuatro valores</h3>` +
      tabla(['Se valora más…', '…que'], [['Individuos e interacciones', 'Procesos y herramientas'], ['Software que funciona', 'Documentación extensiva'], ['Colaboración con el cliente', 'Negociación contractual'], ['Responder ante el cambio', 'Seguir un plan']]) +
      `<h3>Los doce principios</h3>` + lista(['Satisfacer al cliente con entregas <b>tempranas y continuas</b> es la mayor prioridad.', 'Se aceptan <b>cambios</b> incluso en etapas tardías.', 'Entregas frecuentes, entre <b>dos semanas y dos meses</b>.', 'Trabajo <b>conjunto</b> y diario con los responsables de negocio.', 'Personas <b>motivadas</b>: darles apoyo y confiar en ellas.', 'Conversación <b>cara a cara</b>.', 'El <b>software funcionando</b> es la medida principal de progreso.', '<b>Ritmo constante</b> que se pueda mantener indefinidamente.', '<b>Excelencia técnica</b> y buen diseño.', 'La <b>simplicidad</b> es esencial.', 'Equipos <b>autoorganizados</b>.', '<b>Reflexión</b> periódica para ajustar y mejorar.']),
    c: [['Di los 4 valores del manifiesto ágil.', 'Individuos e interacciones sobre procesos y herramientas. Software que funciona sobre documentación extensiva. Colaboración con el cliente sobre negociación contractual. Responder ante el cambio sobre seguir un plan.'], ['¿Cuál es la medida principal de progreso en Agile?', 'El software funcionando.'], ['¿Cada cuánto se entrega software en Agile?', 'Con frecuencia, entre dos semanas y dos meses.']] },

  { id: 'comparativa', t: 'Comparativa y tipos de proyecto',
    i: tabla(['', 'Predictivos', 'Iterativos e incrementales', 'Ágiles'], [
      ['Requisitos', 'Definidos antes de empezar', 'Elaborados a intervalos periódicos', 'Elaborados con frecuencia'],
      ['Entrega', 'Un único producto al final', 'Dividida en subconjuntos', 'Frecuente y valorada por el cliente'],
      ['Cambio', 'Restringido al máximo', 'Incorporado a intervalos', 'Incorporado en tiempo real'],
      ['Interesados', 'En hitos específicos', 'Periódicamente', 'Continuamente'],
      ['Riesgo y coste', 'Con planificación detallada', 'Con planes progresivos', 'A medida que surgen los requisitos']]) +
      `<h3>¿Está claro el objetivo? ¿Se conoce la solución?</h3>` +
      tabla(['', 'Solución conocida', 'Solución poco conocida'], [['Objetivo claro', '<b>Q1:</b> tradicional', '<b>Q2:</b> ágil'], ['Objetivo poco claro', 'Q4: emertxe', 'Q3: extremo']]) +
      `<p>Los proyectos de desarrollo suelen estar en los cuadrantes <b>Q1 y Q2</b> (Robert K. Wysocki). «Emertxe» es «extreme» al revés: hay solución, pero falta el objetivo.</p>`,
    g: { k: 'cla', t: '¿De qué enfoque hablamos?', cats: ['Predictivo', 'Iterativo e incremental', 'Ágil'], items: [['El cambio se incorpora en tiempo real', 2], ['Un único producto final', 0], ['Los interesados participan periódicamente', 1], ['Requisitos cerrados antes de empezar', 0], ['Los interesados participan continuamente', 2], ['El cambio se incorpora a intervalos', 1]] },
    c: [['Tipos de proyecto según Wysocki: ¿cuáles son los más habituales en desarrollo?', 'Q1 y Q2, con objetivo claro. En Q1 (tradicional) la solución es conocida y en Q2 (ágil), poco conocida.']] },

  { id: 'rup', t: 'RUP: iterativo e incremental',
    i: `<p>El <b>Rational Unified Process</b> está basado en componentes y sirve para muchos tipos de software. Su objetivo: software de calidad, dentro de un <b>calendario y un presupuesto predecibles</b>.</p>` +
      `<p>Sus cinco buenas prácticas:</p>` + lista(['<b>Orientado a objetos.</b>', '<b>Guiado por los casos de uso</b>, que capturan los requisitos funcionales y definen las iteraciones.', '<b>Dirigido por el riesgo</b>, que se trata desde el principio.', '<b>Centrado en la arquitectura</b>, definida con múltiples vistas en UML.', '<b>Iterativo e incremental</b>, con 4 fases divididas en iteraciones.']) + `<h3>Las cuatro fases</h3>`,
    d: [['Inicio (RUP)', 'Definir el alcance, identificar riesgos y proponer una visión de la arquitectura y el plan.'], ['Elaboración (RUP)', 'Elegir los casos de uso que definen la arquitectura, especificarlos y diseñar una solución preliminar.'], ['Construcción (RUP)', 'Completar la funcionalidad y hacer cambios según el feedback.'], ['Transición (RUP)', 'Comprobar que cumple las especificaciones, corregir errores, formar a los usuarios y dar soporte.']],
    x: fig('rup', 'Cuánto esfuerzo recibe cada actividad en cada fase. Los requisitos pesan al principio; el despliegue, al final.') +
      `<p>Cada iteración dura un tiempo <b>fijo, de 2 a 6 semanas</b>, y toca todas las actividades: modelado de negocio, requisitos, análisis y diseño, implementación, pruebas y despliegue. Las primeras se centran en entender el problema, eliminar riesgos críticos y fijar una línea base de la arquitectura.</p>`,
    g: { k: 'cla', t: '¿En qué fase de RUP ocurre?', cats: ['Inicio', 'Elaboración', 'Construcción', 'Transición'], items: [['Formar a los usuarios', 3], ['Definir el alcance del proyecto', 0], ['Completar la funcionalidad', 2], ['Diseñar la solución preliminar', 1], ['Dar soporte técnico', 3], ['Identificar los riesgos', 0], ['Hacer cambios según el feedback', 2], ['Elegir los casos de uso que definen la arquitectura', 1]] },
    c: [['Di las 4 fases de RUP en orden.', 'Inicio, elaboración, construcción y transición.'], ['Di las 5 buenas prácticas de RUP.', 'Orientado a objetos, guiado por casos de uso, dirigido por el riesgo, centrado en la arquitectura, e iterativo e incremental.'], ['¿Cuánto dura una iteración de RUP?', 'De 2 a 6 semanas, con duración fija.']] },

  { id: 'xp-valores', t: 'Extreme Programming: valores y principios',
    i: `<p>XP es <b>Agile</b>. Su objetivo principal es la <b>satisfacción del cliente</b>, con trabajo en equipo, aprendizaje de los desarrolladores y buen ambiente. Muy conveniente con requisitos <b>imprecisos y cambiantes</b> y alto riesgo técnico. Lo fundó <b>Kent Beck</b> a finales de los 90.</p><p>Se apoya en tres niveles: <b>5 valores</b> que son la base, <b>15 principios</b> que los concretan y <b>24 prácticas</b> que ayudan a aplicarlos.</p><h3>Cinco valores</h3>`,
    d: [['Comunicación (XP)', 'Todos los canales abiertos, a todas horas.'], ['Simplicidad (XP)', 'Las mejores soluciones son las más simples: principio KISS.'], ['Realimentación (XP)', 'Desde el inicio, de forma frecuente y por parte de todos.'], ['Coraje (XP)', 'Hace falta para superar el miedo, la incertidumbre y las dudas.'], ['Respeto (XP)', 'Respeto mutuo entre los miembros del equipo.'], ['Tarjeta CRC', 'Tarjeta con el nombre de la clase, sus responsabilidades y sus colaboradores.']],
    x: `<h3>Los cinco principios principales</h3>` + tabla(['Principio', 'Significa'], [['Retroalimentación rápida', 'El equipo la entiende y reacciona enseguida.'], ['Simplicidad asumida', 'Centrarse en lo importante ahora. YAGNI: no lo vas a necesitar. DRY: no te repitas.'], ['Cambios incrementales', 'Mejor pequeños cambios que grandes.'], ['Aceptar el cambio', 'Si el cliente necesita cambiar, el equipo le apoya y estudia cómo.'], ['Trabajo de calidad', 'Un equipo que trabaja bien se siente orgulloso del producto.']]),
    c: [['Di los 5 valores de XP.', 'Comunicación, simplicidad, realimentación, coraje y respeto.'], ['Di los 5 principios principales de XP.', 'Retroalimentación rápida, simplicidad asumida, cambios incrementales, aceptar el cambio y trabajo de calidad.']] },

  { id: 'xp-practicas', t: 'Las buenas prácticas de XP',
    i: `<p>Agrupadas por actividad se recuerdan mucho mejor:</p>` +
      tabla(['Actividad', 'Prácticas'], [['Requisitos', 'Juego de planificación, pruebas de aceptación, cliente in situ'], ['Diseño', 'Diseño simple, metáfora, refactorización'], ['Implementación', 'Estándares de programación, programación en parejas, propiedad colectiva del código'], ['Gestión de proyectos', '40 horas semanales, entregas pequeñas, reuniones de pie'], ['Gestión del cambio', 'Integración continua, habitación común'], ['Pruebas', 'Desarrollo dirigido por las pruebas']]),
    x: fig('xppracticas', 'El mapa completo, con las relaciones entre prácticas.'),
    g: { k: 'cla', t: '¿A qué actividad pertenece?', cats: ['Requisitos', 'Diseño', 'Implementación', 'Gestión'], items: [['Cliente in situ', 0], ['Refactorización', 1], ['Programación en parejas', 2], ['40 horas semanales', 3], ['Metáfora', 1], ['Juego de planificación', 0], ['Propiedad colectiva del código', 2], ['Reuniones de pie', 3]] },
    c: [['Prácticas de XP para la implementación.', 'Estándares de programación, programación en parejas y propiedad colectiva del código.'], ['Prácticas de XP para el diseño.', 'Diseño simple, metáfora y refactorización.'], ['Prácticas de XP para los requisitos.', 'Juego de planificación, pruebas de aceptación y cliente in situ.'], ['Prácticas de XP para la gestión de proyectos.', '40 horas semanales, entregas pequeñas y reuniones de pie.']] },

  { id: 'xp-proceso', t: 'El proceso de XP, zoom a zoom',
    i: `<p>Cuatro diagramas que son <b>el mismo proceso con cada vez más zoom</b>. La caja roja de cada uno se abre en el siguiente. Pulsa para ampliar.</p>`,
    x: fig('xpproyecto', '<b>Proyecto.</b> Las historias alimentan el plan de entregas. Cada iteración pasa las pruebas de aceptación y, con el visto bueno del cliente, sale una entrega pequeña.') +
      fig('xpiteracion', '<b>Iteración.</b> Se planifica, se desarrolla día a día y sale la última versión. Las tareas sin terminar vuelven a la planificación.') +
      fig('xpdesarrollo', '<b>Desarrollo.</b> Cada día empieza con una reunión de pie. De ahí se toma la siguiente tarea.') +
      fig('xpcodigo', '<b>Propiedad colectiva del código.</b> En parejas: primero la prueba, luego el código, y se integra de forma continua cuando pasa el 100 % de las pruebas unitarias.'),
    c: [['En XP, ¿qué se escribe antes, la prueba unitaria o el código?', 'La prueba unitaria. Después se programa en parejas hasta que pasa.'], ['¿Qué hace falta en XP para publicar una entrega pequeña?', 'Superar las pruebas de aceptación y tener la aprobación del cliente.']] },

  { id: 'scrum', t: 'Scrum: fundamentos y roles',
    i: `<p>Scrum es un <b>framework ágil</b> con roles, reuniones, reglas y artefactos. Es un proceso <b>empírico</b>: se decide a partir de la observación, la experiencia y la experimentación. Lo crearon Jeff Sutherland y Ken Schwaber a principios de los 90.</p><p>Tres pilares: <b>transparencia, inspección y adaptación</b>.</p>` +
      lista(['<b>Desarrollo incremental</b>, en bloques cortos y fijos.', '<b>Priorización</b> por valor para el cliente y coste de desarrollo.', '<b>Control empírico</b>: al final de cada iteración se enseña el resultado al cliente.', '<b>Potenciación del equipo</b>, con autoridad para organizarse.', '<b>Sistematización</b> de la colaboración y la comunicación.', '<b>Timeboxing</b>: cada actividad tiene un tiempo limitado.']) + `<h3>Tres roles</h3>`,
    d: [['Product Owner', 'Representa al cliente y tiene capacidad para tomar las decisiones necesarias.'], ['Project Team', 'Equipo de 4 a 8 personas, cohesionado y autoorganizado, que realiza cada sprint.'], ['Scrum Manager', 'Asesora y forma, revisa y valida la pila del producto, modera las reuniones, gestiona la dinámica del grupo y resuelve incidencias.'], ['Timeboxing', 'Limitar el tiempo de cada actividad para ayudar a tomar decisiones y lograr resultados.']],
    x: extra('En otras fuentes verás <b>Scrum Master</b> en lugar de Scrum Manager, y tamaños de equipo algo distintos. En el examen, usa los términos de tu asignatura.'),
    g: { k: 'cla', t: '¿A quién le toca?', cats: ['Product Owner', 'Project Team', 'Scrum Manager'], items: [['Moderar las reuniones', 2], ['Priorizar la pila del producto', 0], ['Hacer las tareas del sprint', 1], ['Representar al cliente', 0], ['Resolver incidencias del grupo', 2], ['Modificar el sprint backlog', 1]] },
    c: [['Di los 6 fundamentos de Scrum.', 'Desarrollo incremental, priorización, control empírico, potenciación del equipo, sistematización de la colaboración y timeboxing.'], ['Di los 3 roles de Scrum.', 'Product Owner, Project Team y Scrum Manager.'], ['Di los 3 pilares de Scrum.', 'Transparencia, inspección y adaptación.']] },

  { id: 'sprint', t: 'El sprint y sus reuniones',
    i: `<p>Un <b>sprint</b> es una iteración de <b>duración fija</b>, de <b>un mes o menos</b>, que genera un incremento <b>potencialmente entregable</b>.</p>`,
    x: fig('scrum', 'De la visión al producto, sprint tras sprint. Abajo, lo que ocurre dentro de cada iteración.'),
    d: [['Sprint', 'Iteración de duración fija (1 mes o menos) que genera un incremento de producto potencialmente entregable.'], ['Planificación del sprint', 'Reunión inicial para planear el sprint.'], ['Reunión diaria', 'Una reunión cada día durante el sprint.'], ['Revisión del sprint', 'Después del sprint, para repasar el resultado.'], ['Retrospectiva', 'Después de la revisión, para reflexionar sobre cómo ha ido el sprint.'], ['Product increment', 'Parte del producto hecha en un sprint, terminada y probada: se podría entregar ya.']],
    g: { k: 'ord', t: 'Ordena un sprint completo', items: ['Planificación del sprint', 'Reuniones diarias', 'Revisión del sprint', 'Retrospectiva', 'Planificación del siguiente sprint'] } },

  { id: 'backlogs', t: 'Historias y backlogs',
    i: `<p>Las <b>tarjetas de historia</b> tienen en cuenta el <b>valor</b> para el cliente, el <b>esfuerzo</b> estimado del equipo y el <b>riesgo</b>. Y hay dos listas que no debes confundir:</p>` +
      tabla(['', 'Product backlog', 'Sprint backlog'], [['Contiene', 'Funcionalidades y mejoras del producto', 'Tareas en que se dividen esas funcionalidades'], ['Lo hace', 'El Product Owner', 'El Project Team'], ['Cambia', 'Está en constante evolución', 'Solo lo modifica el equipo durante el sprint'], ['Detalles', 'Ordenado por prioridad y conocido por todo el equipo', 'Cada tarea indica su responsable y el tiempo previsto']]),
    d: [['Product backlog', 'Lista de funcionalidades y mejoras del producto, ordenadas por prioridad. La realiza el Product Owner y evoluciona constantemente.'], ['Sprint backlog', 'Lista de tareas en las que se descomponen las funcionalidades. La realiza el Project Team y solo él la modifica durante el sprint.'], ['Product burndown chart', 'Trabajo pendiente para completar el producto. Sale del product backlog.'], ['Sprint burndown chart', 'Horas pendientes para completar la iteración. Sale del sprint backlog.']],
    x: `<p>En el sprint backlog cada tarea ocupa <b>entre 2 y 16 horas</b>, y el equipo actualiza <b>a diario</b> el tiempo que queda.</p><h3>Gráficos burndown</h3>` +
      dib(D.burndown, 'Trabajo pendiente día a día. La línea discontinua es el ritmo ideal: si vas por encima, vas tarde.'),
    g: { k: 'cla', t: '¿Product backlog o sprint backlog?', cats: ['Product backlog', 'Sprint backlog'], items: [['Lo realiza el Product Owner', 0], ['Se compone de tareas', 1], ['Está en constante evolución', 0], ['Cada elemento tiene una persona asignada', 1], ['Ordenado por la prioridad del cliente', 0], ['Solo lo modifica el equipo', 1]] } }
]});

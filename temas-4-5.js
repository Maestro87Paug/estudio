/* Contenido de los temas 4 y 5. Mismo formato que temas-1-3.js */

TEMAS.push(
{ n: 4, t: 'Requisitos del software', r: 'Qué tiene que hacer el sistema, y cómo averiguarlo, escribirlo y comprobarlo.', s: [
  { id: 'que-es-requisito', t: 'Qué es un requisito',
    i: `<p>Un requisito es una característica del sistema que es <b>condición para que lo acepten</b>. Se puede ver desde dos lados:</p>` +
      lista(['<b>El usuario:</b> lo que necesita para resolver un problema o lograr un objetivo.', '<b>El sistema:</b> lo que debe tener para cumplir un contrato, una norma o una especificación.']) +
      `<p>Sirven para obtener sistemas <b>útiles</b>, que satisfagan las expectativas de clientes y usuarios, y para saber <b>qué solución</b> desarrollar y cómo implementarla.</p>`,
    d: [['Requisito', 'Característica del sistema que es una condición para su aceptación.']],
    q: [['¿Qué define mejor un requisito?', 'Una condición para aceptar el sistema', ['Una sugerencia del programador', 'Una parte del código fuente', 'Un error detectado en las pruebas'], 'Si no se cumple, el sistema no se acepta.']] },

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
    x: truco('No confundas <b>importancia</b> con <b>prioridad</b>. La importancia es para el cliente; la prioridad decide en qué iteración se hace.'),
    q: [
      ['¿Qué tres atributos dan trazabilidad?', 'Autores, fuentes y dependencias', ['Estado, prioridad y coste', 'Nombre, versión y fecha', 'Importancia, estabilidad y estado'], 'Permiten saber de dónde viene y con qué se conecta.'],
      ['¿Qué mide la estabilidad?', 'La probabilidad de que no cambie', ['El número de fallos que provoca', 'El tiempo que cuesta implementarlo', 'Lo importante que es para el cliente'], 'Un requisito muy inestable puede ser un mal requisito.']] },

  { id: 'caracteristicas-requisito', t: 'Cómo es un buen requisito',
    i: `<p>Seis adjetivos: <b>necesario</b>, <b>conciso</b>, <b>completo</b>, <b>consistente</b>, <b>inequívoco</b> y <b>verificable</b>.</p><p>El enemigo es la ambigüedad. «El sistema debe ser <b>fácil de usar</b>» no se puede comprobar. «Un usuario nuevo completa el registro en menos de 2 minutos», sí.</p>`,
    g: { k: 'cla', t: '¿Se puede verificar tal como está escrito?', cats: ['Sí', 'No, es ambiguo'], items: [['El sistema debe ser fácil de usar', 1], ['La búsqueda responde en menos de 2 segundos', 0], ['El sistema proporcionará una respuesta rápida', 1], ['Funciona en Chrome 120 o superior', 0], ['Se ejecutará en cualquier tipo de dispositivo', 1], ['La contraseña tiene 8 caracteres como mínimo', 0], ['Los cambios deben hacerse lo antes posible', 1]] },
    c: [['Di las 6 características deseables de un requisito.', 'Necesario, conciso, completo, consistente, inequívoco y verificable.']],
    q: [
      ['«El sistema proporcionará una respuesta rápida». ¿Qué falla?', 'No es inequívoco ni verificable', ['No es conciso', 'No es necesario', 'Es demasiado específico'], '¿Cuánto es «rápida»? Hace falta un número.'],
      ['¿Cuál NO es una característica deseable de un requisito?', 'Flexible', ['Conciso', 'Consistente', 'Verificable'], 'Las seis son: necesario, conciso, completo, consistente, inequívoco y verificable.']] },

  { id: 'furps', t: 'Clasificación FURPS',
    i: `<p>Una regla mnemotécnica para no olvidarte de ningún tipo de requisito:</p>`,
    d: [['F de FURPS', 'Functionality: funcionalidad.'], ['U de FURPS', 'Usability: usabilidad, que incluye la estética.'], ['R de FURPS', 'Reliability: fiabilidad.'], ['P de FURPS', 'Performance: rendimiento.'], ['S de FURPS', 'Supportability: capacidad de mantenimiento o soporte técnico.'], ['+ de FURPS+', 'Implementación, interoperabilidad, requisitos legales…']],
    x: ojo('Tus apuntes ponen «inoperabilidad» en FURPS+. Es <b>interoperabilidad</b>: la capacidad de funcionar junto a otros sistemas.'),
    q: [
      ['¿Dónde encaja la estética en FURPS?', 'Usability', ['Functionality', 'Performance', 'Supportability'], 'La U incluye la estética.'],
      ['¿Qué significa la S de FURPS?', 'Supportability', ['Security', 'Stability', 'Simplicity'], 'Mantenimiento y soporte. No es seguridad, aunque lo parezca.']] },

  { id: 'audiencia', t: 'Según la audiencia',
    i: `<p>El mismo requisito se escribe dos veces, porque lo leen personas distintas.</p>`,
    d: [['Requisitos del usuario', 'Descripción general y fácil de entender de los servicios y restricciones. Dirigida al usuario final.'], ['Requisitos del sistema', 'Descripción detallada y lo más precisa posible de los servicios y restricciones. Dirigida a los diseñadores.']],
    q: [['¿A quién van dirigidos los requisitos del sistema?', 'A los diseñadores', ['Al usuario final', 'Al departamento de ventas', 'A los sindicatos'], 'Son la versión detallada y precisa.']] },

  { id: 'funcionales', t: 'Funcionales y no funcionales',
    i: `<p>Los funcionales dicen <b>qué hace</b> el sistema. Los no funcionales, <b>cómo de bien</b> y con qué límites.</p>`,
    d: [
      ['Requisitos funcionales', 'Servicios que el sistema debe proporcionar: cómo responde a las entradas y cómo se comporta en ciertas situaciones.'],
      ['Requisitos no funcionales', 'Restringen la ejecución, pero no son funciones en sí mismas. Afectan a los servicios sin ser uno.'],
      ['Requisitos de información', 'Datos necesarios para ofrecer los servicios: de entrada, de salida y los que se almacenan. Por ejemplo, NIF, nombre y teléfono de los estudiantes.'],
      ['Reglas de negocio', 'Restricciones y políticas del negocio que el sistema debe respetar. Por ejemplo, solo se puede pedir cita médica si no hay otra pendiente.']],
    x: `<p>Los funcionales se suelen escribir <b>en positivo</b> (lo que hace), aunque también pueden ir en negativo (lo que no debe hacer). Tienen que responder a:</p>` + lista(['¿Qué software queremos construir?', '¿Para qué debe servir?', '¿Qué servicios debe proporcionar?', '¿Qué operaciones debe llevar a cabo?']),
    g: { k: 'cla', t: '¿Qué tipo de requisito es?', cats: ['Funcional', 'No funcional', 'De información', 'Regla de negocio'], items: [['El usuario puede cancelar su reserva', 0], ['La página carga en menos de 1 segundo', 1], ['Se guardará el NIF y el domicilio del cliente', 2], ['Un socio no puede tener más de 3 préstamos a la vez', 3], ['El sistema envía un correo de confirmación', 0], ['Está programado en Java', 1], ['Se almacenará el historial de notas', 2], ['Solo se devuelve el dinero en los primeros 14 días', 3]] },
    q: [
      ['«Un paciente solo puede pedir cita si no tiene otra pendiente» es…', 'Una regla de negocio', ['Un requisito de información', 'Un requisito no funcional', 'Un requisito ético'], 'Es una política del negocio que afecta a la funcionalidad.'],
      ['¿Se puede escribir un requisito funcional en negativo?', 'Sí, aunque lo normal es en positivo', ['No, nunca', 'Solo los de información', 'Es la forma recomendada'], 'Lo que el sistema no debe hacer también es un requisito.']] },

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
    c: [['¿En qué tres grupos se dividen los requisitos no funcionales?', 'Del producto, organizacionales y externos.'], ['Tipos de requisitos del producto.', 'Usabilidad, eficiencia, fiabilidad y seguridad.'], ['Tipos de requisitos organizacionales.', 'De entorno, operacionales y de desarrollo.'], ['Tipos de requisitos externos.', 'Regulatorios, legislativos y éticos.']],
    q: [
      ['«Se programará en Python» es un requisito…', 'Organizacional, de desarrollo', ['Del producto, de eficiencia', 'Externo, regulatorio', 'Funcional'], 'El lenguaje es una decisión de las organizaciones implicadas.'],
      ['¿Cuáles son los requisitos externos?', 'Regulatorios, legislativos y éticos', ['De entorno, operacionales y de desarrollo', 'Usabilidad, eficiencia y seguridad', 'De usuario, de sistema y de negocio'], 'Vienen de fuera del sistema y de las organizaciones.'],
      ['¿A qué grupo pertenece la fiabilidad?', 'Producto', ['Organizacional', 'Externo', 'Ninguno, es funcional'], 'Producto: usabilidad, eficiencia, fiabilidad y seguridad.']] },

  { id: 'actividades-requisitos', t: 'Las tres actividades del proceso',
    i: `<p>Averiguar, escribir, comprobar. Todo el resto del tema cuelga de aquí.</p>`,
    d: [['Adquisición y análisis', 'Descubrir los requisitos trabajando con los stakeholders.'], ['Especificación', 'Convertir los requisitos a un formato estándar.'], ['Validación', 'Comprobar que los requisitos definen realmente el sistema que quiere el cliente.'], ['Stakeholders', 'Entidades afectadas por el desarrollo del sistema: usuarios finales, desarrolladores de sistemas relacionados, responsables de negocio, expertos, sindicatos…']],
    q: [
      ['Comprobar que los requisitos reflejan lo que quiere el cliente es…', 'Validación', ['Especificación', 'Adquisición', 'Negociación'], 'Averiguar, escribir, comprobar: esta es la tercera.'],
      ['¿Quiénes son los stakeholders?', 'Todas las entidades afectadas por el desarrollo', ['Solo los usuarios finales', 'Solo quienes pagan el proyecto', 'El equipo de programación'], 'Incluye incluso a sindicatos o a desarrolladores de otros sistemas.']] },

  { id: 'adquisicion', t: 'Adquisición y análisis',
    i: `<p>Es un <b>ciclo</b>: con cada vuelta se entienden mejor los requisitos.</p>` +
      pasos(['<b>Descubrir</b> y comprender, junto a los stakeholders.', '<b>Clasificar</b> y organizar: agrupar los relacionados.', '<b>Priorizar</b> y negociar: ordenar y resolver conflictos.', '<b>Documentar</b>: escribirlos ayuda a descubrir otros en la siguiente vuelta.', 'Volver al paso 1.']) +
      `<h3>De dónde salen</h3><p>De las metas de la organización, el conocimiento del dominio, los stakeholders, el entorno operacional y el entorno de la organización.</p><h3>Por qué es difícil</h3>` +
      lista(['A los stakeholders les cuesta <b>expresar</b> lo que quieren, y pueden pedir cosas <b>inviables</b>.', 'Usan su propia <b>jerga</b>, y los analistas pueden no entenderla.', 'Hay que encontrar <b>todas las fuentes</b>, con sus similitudes y conflictos.', 'La <b>política y los mercados</b> pueden influir.']),
    g: { k: 'ord', t: 'Ordena el ciclo', items: ['Descubrir y comprender', 'Clasificar y organizar', 'Priorizar y negociar', 'Documentar', 'Volver a empezar'] },
    c: [['Pasos del ciclo de adquisición y análisis.', '1. Descubrir y comprender. 2. Clasificar y organizar. 3. Priorizar y negociar. 4. Documentar. Y se vuelve al 1.'], ['Di las 5 fuentes de requisitos.', 'Metas de la organización, conocimiento del dominio, stakeholders, entorno operacional y entorno de la organización.'], ['Principales dificultades al adquirir requisitos.', 'Los stakeholders no saben expresarse o piden cosas inviables, usan su jerga, hay que hallar todas las fuentes y sus conflictos, e influyen la política y los mercados.']],
    q: [
      ['¿Qué se hace justo después de clasificar y organizar?', 'Priorizar y negociar', ['Documentar', 'Validar', 'Descubrir y comprender'], 'Primero se agrupan y después se resuelven los conflictos.'],
      ['¿Cuál de estas es una fuente de requisitos?', 'El conocimiento del dominio', ['El código fuente final', 'Los casos de prueba superados', 'El manual de usuario terminado'], 'También las metas, los stakeholders y los entornos operacional y de la organización.']] },

  { id: 'especificacion-req', t: 'Especificación',
    i: `<p>Los requisitos se documentan de forma <b>clara, sin ambigüedades, comprensible, completa y consistente</b>. Y se hace <b>dos veces</b>:</p>` +
      tabla(['Requisitos', 'Para quién', 'Cómo'], [['Del usuario', 'Los usuarios', 'Lenguaje natural, tablas sencillas y diagramas intuitivos. Describen los funcionales y los no funcionales.'], ['Del sistema', 'Los desarrolladores', 'Versión ampliada de los anteriores: una especificación completa y detallada.']]),
    c: [['¿Por qué se documentan los requisitos de dos formas?', 'Para que los entiendan los usuarios y para que sean útiles a los desarrolladores.']],
    q: [['Los requisitos del sistema son…', 'Una versión ampliada de los del usuario', ['Un resumen de los del usuario', 'Independientes de los del usuario', 'Los que redacta el cliente'], 'Añaden detalle para los desarrolladores.']] },

  { id: 'validacion-req', t: 'Validación: cinco comprobaciones',
    i: `<p>Un error en los requisitos sale <b>mucho más caro</b> si se descubre durante el desarrollo o cuando el sistema ya está en uso. Por eso se comprueban antes.</p>`,
    d: [['Validez', 'Reflejan las necesidades reales de los usuarios, incluso tras posibles cambios.'], ['Consistencia', 'No se contradicen entre ellos.'], ['Completitud', 'Definen todas las funciones y restricciones que pide el usuario.'], ['Viabilidad', 'Se pueden implementar con la tecnología, el presupuesto y los plazos que hay.'], ['Verificabilidad', 'Se pueden comprobar con un conjunto de pruebas.']],
    g: { k: 'cla', t: '¿Qué comprobación falla?', cats: ['Consistencia', 'Completitud', 'Viabilidad', 'Verificabilidad'], items: [['R1 pide login obligatorio y R7 permite entrar sin login', 0], ['Nadie ha escrito qué pasa al cancelar', 1], ['Hay que entregarlo en 2 días y sin presupuesto', 2], ['«La interfaz será bonita»', 3], ['La tecnología necesaria todavía no existe', 2], ['Un requisito pide fondo negro y otro, fondo blanco', 0]] },
    c: [['Di las 5 comprobaciones de la validación.', 'Validez, consistencia, completitud, viabilidad y verificabilidad.']],
    q: [
      ['Dos requisitos se contradicen. ¿Qué falla?', 'La consistencia', ['La completitud', 'La viabilidad', 'La validez'], 'Consistente significa sin contradicciones.'],
      ['¿Qué tiene en cuenta la viabilidad?', 'Tecnología, presupuesto y plazos', ['Usuarios, roles y permisos', 'Contradicciones entre requisitos', 'Casos de prueba superados'], '¿Se puede hacer con lo que tenemos?']] },

  { id: 'tecnicas-mapa', t: 'Mapa de técnicas',
    i: `<p>Hay muchas técnicas. No las memorices sueltas: colócalas primero en su <b>cajón</b>.</p>` +
      tabla(['Para…', 'Técnicas'], [['Identificar y analizar', 'Entrevista, observación, cuestionario, documentación, brainstorming, workshop, mapas conceptuales, glosarios y ontologías, storyboard, escenario, prototipo'], ['Especificar', 'Lenguaje natural, lenguaje estructurado, notaciones gráficas, casos de uso'], ['Validar', 'Prototipo, revisión, auditoría, casos de prueba, matriz de trazabilidad']]) +
      truco('El <b>prototipo</b> es el único que está en dos cajones: sirve para identificar y también para validar.'),
    g: { k: 'cla', t: '¿En qué cajón va?', cats: ['Identificar', 'Especificar', 'Validar'], items: [['Entrevista', 0], ['Matriz de trazabilidad', 2], ['Lenguaje estructurado', 1], ['Brainstorming', 0], ['Auditoría', 2], ['Storyboard', 0], ['Notaciones gráficas (UML)', 1], ['Casos de prueba', 2], ['Observación', 0], ['Revisión o walk-through', 2]] },
    q: [['¿Qué técnica sirve tanto para identificar como para validar?', 'El prototipo', ['La entrevista', 'La auditoría', 'El glosario'], 'Explora ideas y además permite ver si el usuario está conforme.']] },

  { id: 'tecnicas-identificar', t: 'Técnicas para identificar',
    i: `<p>Diez formas de descubrir lo que hace falta. Fíjate en el <b>rasgo único</b> de cada una.</p>`,
    d: [
      ['Entrevista', 'Conocer el problema de forma natural. Pasos: identificar a los entrevistados, preparar, realizar y documentar. Exige experiencia.'],
      ['Observación', 'Obtener información precisa sin que los observados se den cuenta. Revela cómo se trabaja de verdad.'],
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
    c: [['Los 4 pasos de una entrevista.', '1. Identificar a los entrevistados. 2. Prepararla. 3. Realizarla. 4. Documentar los resultados.']],
    q: [
      ['¿Quién dirige un workshop?', 'Un facilitador', ['Un moderador', 'El product owner', 'El cliente'], 'El moderador es el del brainstorming.'],
      ['¿Qué añade una ontología respecto a un glosario?', 'Las relaciones entre los términos', ['Las viñetas', 'Las preguntas cerradas', 'Los casos de prueba'], 'El glosario solo recoge los términos.'],
      ['¿Qué técnica descubre cómo se trabaja de verdad en la organización?', 'Observación', ['Cuestionario', 'Brainstorming', 'Storyboard'], 'La gente no siempre hace lo que dice que hace.'],
      ['¿Cuántas personas como máximo en un brainstorming?', '10, con 1 moderador', ['5, con 2 moderadores', '20, sin moderador', 'No hay límite'], 'Con más gente deja de ser ágil.']] },

  { id: 'tecnicas-especificar', t: 'Técnicas para especificar',
    i: `<p>Van de menos a más estructura.</p>`,
    d: [['Lenguaje natural', 'Escribir los requisitos sin reglas. Es lo más fácil, pero puede ser vago e impreciso. Muy criticado y muy usado.'], ['Lenguaje estructurado', 'Lenguaje natural que sigue una plantilla. Elimina parte de la ambigüedad.'], ['Notaciones gráficas', 'Diagramas UML para especificar requisitos funcionales.'], ['Casos de uso (como técnica)', 'Definen los requisitos funcionales y son muy fáciles de entender por los stakeholders.']],
    x: `<p>Consejos si usas lenguaje natural:</p>` + lista(['Un formato estándar.', 'Una sola oración por requisito.', 'Diferenciar los obligatorios de los deseables.', 'Sin jerga técnica.', 'Asociar una razón a cada uno.']),
    q: [
      ['¿Qué ventaja tiene el lenguaje estructurado frente al natural?', 'Reduce la ambigüedad', ['Es más fácil de escribir', 'No necesita plantilla', 'Solo lo entienden los técnicos'], 'La plantilla obliga a rellenar lo importante.'],
      ['¿Qué consejo es correcto para el lenguaje natural?', 'Una sola oración por requisito', ['Agrupar varios requisitos en un párrafo', 'Usar toda la jerga técnica posible', 'No explicar las razones'], 'Corto, sin jerga y con su razón.']] },

  { id: 'tecnicas-validar', t: 'Técnicas para validar',
    i: `<p>Cinco maneras de comprobar que el documento de requisitos es bueno.</p>`,
    d: [
      ['Prototipo', 'Visión preliminar del sistema para simular la interfaz o la funcionalidad. El usuario muestra si está conforme.'],
      ['Revisión o walk-through', 'Un grupo que incluye al cliente y a los usuarios revisa el documento. Pasos: identificar problemas, convocar reunión y adoptar acuerdos.'],
      ['Auditoría', 'Chequear el documento buscando problemas habituales, normalmente con checklists.'],
      ['Casos de prueba', 'Diseñar pruebas para detectar problemas. Si una prueba es difícil de diseñar, el requisito será difícil de implementar.'],
      ['Matriz de trazabilidad', 'Tabla que relaciona cada requisito con su origen y permite seguirlo hasta los entregables. Hay que mantenerla siempre actualizada.']],
    q: [
      ['¿Qué técnica suele usar checklists?', 'Auditoría', ['Revisión', 'Prototipo', 'Casos de prueba'], 'Se repasa una lista de problemas habituales.'],
      ['No consigues diseñar una prueba para un requisito. ¿Qué indica?', 'Que el requisito será difícil de implementar', ['Que el requisito es correcto', 'Que sobra la prueba', 'Que falta un actor'], 'Es una señal de alarma muy útil.'],
      ['¿Qué permite la matriz de trazabilidad?', 'Seguir un requisito desde su origen hasta los entregables', ['Dibujar la interfaz del sistema', 'Calcular el coste del proyecto', 'Ordenar las clases por dependencia'], 'Alinea los requisitos del usuario con los objetivos del negocio.']] },

  { id: 'historias', t: 'Historias de usuario',
    i: `<p>Una explicación <b>general e informal</b> de una funcionalidad, escrita desde el punto de vista del usuario final. Su propósito es dejar claro <b>qué valor aporta</b>.</p><pre>Como <b>rol</b>, quiero <b>meta</b> para poder <b>beneficio</b>.</pre><p>Una buena historia cumple <b>INVEST</b>:</p>`,
    d: [['I de INVEST', 'Independiente.'], ['N de INVEST', 'Negociable.'], ['V de INVEST', 'Valiosa.'], ['E de INVEST', 'Estimable.'], ['S de INVEST', 'Small: pequeña.'], ['T de INVEST', 'Testable: comprobable.']],
    c: [['¿Cuál es el formato de una historia de usuario?', 'Como [rol], quiero [meta o deseo] para poder [beneficio].'], ['¿Qué significa INVEST?', 'Independiente, Negociable, Valiosa, Estimable, Small (pequeña) y Testable (comprobable).']],
    q: [
      ['¿Qué significa la N de INVEST?', 'Negociable', ['Necesaria', 'Numerada', 'Natural'], 'La historia abre una conversación, no es un contrato.'],
      ['¿Qué parte le falta a «Como alumno, quiero ver mis notas»?', 'El beneficio', ['El rol', 'La meta', 'El criterio de estabilidad'], 'Falta el «para poder…», que es donde está el valor.']] },

  { id: 'spidr', t: 'Dividir historias: SPIDR',
    i: `<p>Si una historia es demasiado grande, hay cinco formas de partirla.</p>`,
    d: [['Spikes', 'Investigar y explorar antes, para tener el conocimiento necesario para dividir una historia compleja.'], ['Paths', 'Dividir por los distintos caminos posibles.'], ['Interfaces', 'Dividir por las interfaces que soporta: navegador, hardware…'], ['Data', 'Dividir por tipos de datos o parámetros.'], ['Rules', 'Dividir por las reglas que debe seguir, como las de negocio.']],
    g: { k: 'cla', t: '¿Con qué criterio se ha dividido?', cats: ['Spikes', 'Paths', 'Interfaces', 'Data', 'Rules'], items: [['Pagar con tarjeta / pagar con PayPal', 1], ['En la web / en el móvil', 2], ['Investigar primero la API del banco', 0], ['Subir fotos / subir vídeos', 3], ['Primero sin límite de compra, luego con límite', 4]] },
    q: [['Dividir una historia en «versión web» y «versión móvil» es usar…', 'Interfaces', ['Paths', 'Data', 'Rules'], 'Cambia la interfaz, no el camino ni los datos.']] },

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
    g: { k: 'cla', t: '¿Given, When o Then?', cats: ['Given', 'When', 'Then'], items: [['El carrito tiene 2 productos', 0], ['El cliente pulsa «Pagar»', 1], ['Se muestra la confirmación', 2], ['El usuario ha iniciado sesión', 0], ['Se envía un correo con la factura', 2], ['El usuario borra un producto', 1]] },
    q: [
      ['¿Dónde se escriben los criterios de aceptación?', 'Detrás de la tarjeta', ['Delante de la tarjeta', 'En el sprint backlog', 'En la matriz de trazabilidad'], 'Delante va la historia.'],
      ['En Gherkin, «el cajero entrega 20 $» es un…', 'Then', ['Given', 'When', 'Feature'], 'Es el resultado esperado.'],
      ['¿Qué agrupa una Feature?', 'Los scenarios relacionados', ['Los sprints de un proyecto', 'Los actores de un DCU', 'Las tareas de una persona'], 'Es la descripción de alto nivel.']] }
]},

{ n: 5, t: 'Procesos del software', r: 'Cómo se organiza el trabajo: de la cascada a Scrum.', s: [
  { id: 'software', t: 'Software y sus tipos',
    i: `<p>El software no es solo el programa. También lo son las <b>reglas, los procedimientos, la documentación y los datos</b> asociados.</p>`,
    d: [['Software', 'Conjunto de programas, reglas, procedimientos, documentación y datos asociados que forman parte de las operaciones de un sistema de computación.'], ['Software de aplicación', 'El que usa el usuario para sus tareas: ofimática, empresa, educación, bases de datos, videojuegos…'], ['Software de programación', 'El que sirve para crear software: compiladores, editores de texto, entornos integrados…'], ['Software de sistema', 'El que hace funcionar la máquina: sistemas operativos, controladores, servidores, herramientas de diagnóstico…']],
    g: { k: 'cla', t: '¿Qué tipo de software es?', cats: ['Aplicación', 'Programación', 'Sistema'], items: [['Un videojuego', 0], ['Un compilador', 1], ['Un controlador de impresora', 2], ['Una hoja de cálculo', 0], ['Un sistema operativo', 2], ['Un editor de código', 1]] },
    q: [['¿Forma parte del software la documentación?', 'Sí, igual que los datos y procedimientos', ['No, solo los programas', 'Solo si es para el usuario', 'Solo si está en el código'], 'Es una pregunta trampa muy típica.'],
      ['Un compilador es software de…', 'Programación', ['Aplicación', 'Sistema', 'Diagnóstico'], 'Sirve para crear otro software.']] },

  { id: 'calidad', t: 'Calidad e ingeniería',
    i: `<p>La calidad se valora con seis propiedades: <b>funcionalidad, fiabilidad, portabilidad, usabilidad, mantenibilidad y eficiencia</b>.</p><p>La <b>complejidad</b> es una propiedad esencial del software, y <b>aumenta a medida que evoluciona</b>.</p>`,
    d: [['Ingeniería del software', 'Aplicación práctica del conocimiento científico al diseño y construcción de programas, y a la documentación necesaria para desarrollarlos, operarlos y mantenerlos.']],
    c: [['Di las 6 propiedades de la calidad del software.', 'Funcionalidad, fiabilidad, portabilidad, usabilidad, mantenibilidad y eficiencia.'], ['¿Qué pasa con la complejidad cuando el software evoluciona?', 'Aumenta. Es una propiedad esencial del software.']],
    q: [['¿Cuál NO es una de las propiedades de calidad de tus apuntes?', 'Popularidad', ['Portabilidad', 'Mantenibilidad', 'Eficiencia'], 'Funcionalidad, fiabilidad, portabilidad, usabilidad, mantenibilidad y eficiencia.']] },

  { id: 'ciclo-vida', t: 'El ciclo de vida',
    i: `<p>Es el marco que cubre <b>toda la vida</b> del sistema: desde que se definen sus requisitos hasta que <b>deja de usarse</b>.</p>`,
    x: fig('ciclovida', 'El ciclo de vida contiene procesos; los procesos, actividades; y las actividades, tareas.') +
      `<p>El estándar <b>ISO 12207</b> pone nombre a todo eso, para que todos hablemos igual.</p>`,
    d: [['Ciclo de vida del software', 'Marco de referencia con los procesos, actividades y tareas del desarrollo, explotación y mantenimiento, desde los requisitos hasta el fin de su uso.'], ['ISO 12207', 'Estándar que establece un marco común y una terminología definida para los procesos del ciclo de vida del software.'], ['Proceso (ISO 12207)', 'Conjunto de actividades interrelacionadas que transforman entradas en salidas.']],
    q: [
      ['¿Cuándo termina el ciclo de vida del software?', 'Cuando deja de usarse', ['Cuando se entrega', 'Cuando pasa las pruebas', 'Cuando se termina de programar'], 'Incluye la explotación y el mantenimiento.'],
      ['¿Cuál es el orden de mayor a menor?', 'Procesos, actividades, tareas', ['Tareas, actividades, procesos', 'Actividades, procesos, tareas', 'Procesos, tareas, actividades'], 'Cada nivel se descompone en el siguiente.']] },

  { id: 'procesos-iso', t: 'Procesos principales, de soporte y generales',
    i: `<p>ISO 12207 reparte los procesos en tres familias:</p>` +
      tabla(['Principales', 'De soporte', 'Generales'], [['Adquisición<br>Suministro<br>Desarrollo<br>Operación<br>Mantenimiento', 'Documentación<br>Gestión de configuración<br>Aseguramiento de calidad<br>Verificación<br>Validación<br>Revisión conjunta<br>Auditoría<br>Resolución de problemas', 'Gestión<br>Infraestructura<br>Mejora<br>Formación']]),
    d: [['Procesos principales', 'Sirven para iniciar o realizar el desarrollo, la explotación o el mantenimiento del software.'], ['Procesos de soporte', 'Apoyan al resto de procesos en cualquier punto del ciclo de vida.'], ['Procesos generales', 'Se emplean para la gestión, la formación del personal o la mejora del proceso.']],
    g: { k: 'cla', t: '¿De qué familia es el proceso?', cats: ['Principal', 'Soporte', 'General'], items: [['Mantenimiento', 0], ['Auditoría', 1], ['Formación', 2], ['Suministro', 0], ['Documentación', 1], ['Infraestructura', 2], ['Verificación', 1], ['Adquisición', 0], ['Mejora', 2], ['Gestión de configuración', 1]] },
    c: [['Di los 5 procesos principales de ISO 12207.', 'Adquisición, suministro, desarrollo, operación y mantenimiento.'], ['Di los 8 procesos de soporte.', 'Documentación, gestión de configuración, aseguramiento de calidad, verificación, validación, revisión conjunta, auditoría y resolución de problemas.'], ['Di los 4 procesos generales.', 'Gestión, infraestructura, mejora y formación.']],
    q: [
      ['¿Qué familia incluye la verificación y la validación?', 'Soporte', ['Principales', 'Generales', 'Desarrollo'], 'Apoyan a los demás procesos en cualquier momento.'],
      ['¿Cuál es el proceso principal más importante?', 'Desarrollo', ['Adquisición', 'Gestión', 'Documentación'], 'Se estructura en fases según el modelo de ciclo de vida.']] },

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
    g: { k: 'ord', t: 'Ordena las fases ESA', items: ['Requisitos de usuario', 'Requisitos de software', 'Diseño arquitectónico', 'Diseño detallado', 'Transferencia'] },
    q: [
      ['¿En qué fase ESA se escribe el código?', 'Diseño detallado', ['Diseño arquitectónico', 'Requisitos de software', 'Transferencia'], 'Su objetivo es obtener el software probado.'],
      ['¿Cuándo se elige el lenguaje de programación?', 'En el diseño arquitectónico', ['En los requisitos de usuario', 'En el diseño detallado', 'En la transferencia'], 'Según los requisitos no funcionales y la tecnología necesaria.'],
      ['¿Dónde se hacen las pruebas de aceptación?', 'En la transferencia', ['En el diseño detallado', 'En los requisitos de usuario', 'En el diseño arquitectónico'], 'Las de unidad, integración y sistema son del diseño detallado.']] },

  { id: 'modelos-ciclo', t: 'Cuatro formas de construir',
    i: `<p>Un <b>modelo de ciclo de vida</b> describe cómo se organizan las actividades. Imagina que el producto es un retrato, y mira qué recibe el cliente en cada entrega:</p>`,
    g: { k: 'ciclo' },
    d: [
      ['Modelo de ciclo de vida', 'Representación abstracta de alto nivel de los procesos del ciclo de vida. Describe cómo se organizan las actividades, acciones y tareas.'],
      ['Modelo predictivo', 'Clásico o en cascada. Cada fase se hace una sola vez y hay una única entrega final. Exige conocer muy bien alcance, coste y plazo desde el inicio.'],
      ['Modelo iterativo', 'Prioriza la calidad. El alcance no está claro al principio y se define iteración a iteración. Cada entrega parcial mejora la anterior.'],
      ['Modelo incremental', 'Agiliza el desarrollo. El alcance se conoce y cada iteración añade una parte nueva, en intervalos predefinidos.'],
      ['Iterativo e incremental', 'Cada iteración es más estable, tiene más calidad y añade funcionalidades. Es la base de los modelos ágiles.']],
    x: fig('mona', 'La Mona Lisa de tus apuntes: el cuadro se va completando y mejorando a la vez.', 'mini') +
      `<p>¿Cuál elegir? Depende de la <b>naturaleza del proyecto</b>, los <b>métodos y herramientas</b>, y los <b>controles y entregas</b> requeridos.</p>` +
      ojo('Al combinar los dos se suele <b>olvidar la parte iterativa</b>: se añaden funciones, pero no se mejoran las que hay. Eso pone en riesgo la calidad.'),
    c: [['Iterativo o incremental: ¿cómo los distingues?', 'El iterativo entrega el todo con poco detalle y lo va mejorando. El incremental entrega una parte acabada y va sumando partes.'], ['¿Cuándo funciona bien el modelo en cascada?', 'En entornos poco cambiantes y proyectos largos con poca interacción con los stakeholders.'], ['¿Cuánto duran las iteraciones en los modelos adaptativos o ágiles?', 'Son cortas, de 2 a 4 semanas.']],
    q: [
      ['Cada entrega muestra el producto entero, cada vez con más detalle. ¿Qué modelo es?', 'Iterativo', ['Incremental', 'Predictivo', 'En cascada'], 'El incremental entregaría una parte terminada.'],
      ['¿En qué modelo se conoce el alcance y cada iteración añade funcionalidad?', 'Incremental', ['Iterativo', 'Predictivo', 'Ninguno'], 'En el iterativo, el alcance se va aclarando por el camino.'],
      ['¿Qué supone un cambio a mitad de un proyecto en cascada?', 'Rehacer trabajo y más coste', ['Una iteración más', 'Nada, está previsto', 'Una mejora de la calidad'], 'Es el modelo menos flexible.'],
      ['¿Qué se descuida a menudo al unir iterativo e incremental?', 'La parte iterativa', ['La parte incremental', 'La entrega final', 'El presupuesto'], 'Se añaden cosas sin mejorar las que ya había.']] },

  { id: 'cascada', t: 'La cascada, fase a fase',
    i: `<div class="cascada"><span>Requisitos</span><span>Análisis y diseño</span><span>Implementación</span><span>Pruebas</span><span>Mantenimiento</span></div><p>No se pasa a una fase hasta terminar la anterior. Está <b>dirigida por un plan</b> bien definido.</p><p>Los modelos iterativo e incremental repiten esa cascada en pequeño: <b>análisis, desarrollo, pruebas y feedback</b>, y otra vez.</p>`,
    g: { k: 'ord', t: 'Ordena la cascada', items: ['Requisitos', 'Análisis y diseño', 'Implementación', 'Pruebas', 'Mantenimiento'] },
    c: [['Fases del modelo en cascada.', 'Requisitos, análisis y diseño, implementación, pruebas y mantenimiento.']],
    q: [['¿Qué fase va justo después de la implementación?', 'Pruebas', ['Mantenimiento', 'Análisis y diseño', 'Requisitos'], 'Requisitos, análisis y diseño, implementación, pruebas, mantenimiento.']] },

  { id: 'agile', t: 'Agile y su manifiesto',
    i: `<p>Agile nace para superar las debilidades de los métodos convencionales. Parte de una <b>visión general</b> y produce incrementos continuos <b>en el orden que necesita el cliente</b>, hasta que se decide que el producto no necesita evolucionar más.</p><p>Encaja en entornos <b>muy cambiantes</b>, con plazos cortos y sin renunciar a la calidad.</p><h3>Los cuatro valores</h3>` +
      tabla(['Se valora más…', '…que'], [['Individuos e interacciones', 'Procesos y herramientas'], ['Software que funciona', 'Documentación extensiva'], ['Colaboración con el cliente', 'Negociación contractual'], ['Responder ante el cambio', 'Seguir un plan']]) +
      `<h3>Los principios</h3>` + lista(['Satisfacer al cliente con entregas <b>tempranas y continuas</b> es la mayor prioridad.', 'Se aceptan <b>cambios</b> incluso en etapas tardías.', 'Entregas frecuentes, entre <b>dos semanas y dos meses</b>.', 'Trabajo <b>conjunto</b> con los responsables de negocio.', 'Conversación <b>cara a cara</b>.', 'El <b>software funcionando</b> es la medida principal de progreso.', '<b>Ritmo constante</b> que se pueda mantener indefinidamente.', '<b>Excelencia técnica</b> y buen diseño.', 'La <b>simplicidad</b> es esencial.', 'Equipos <b>autoorganizados</b>.', '<b>Reflexión</b> periódica para ajustar y mejorar.']) +
      extra('El manifiesto original tiene doce principios. En tus apuntes falta uno: construir los proyectos en torno a individuos <b>motivados</b>, darles apoyo y confiar en ellos.'),
    c: [['Di los 4 valores del manifiesto ágil.', 'Individuos e interacciones sobre procesos y herramientas. Software que funciona sobre documentación extensiva. Colaboración con el cliente sobre negociación contractual. Responder ante el cambio sobre seguir un plan.'], ['¿Cuál es la medida principal de progreso en Agile?', 'El software funcionando.'], ['¿Cada cuánto se entrega software en Agile?', 'Con frecuencia, entre dos semanas y dos meses.']],
    q: [
      ['El manifiesto ágil valora el software que funciona por encima de…', 'La documentación extensiva', ['La colaboración con el cliente', 'Los individuos', 'La respuesta al cambio'], 'No dice que la documentación no valga, sino que vale menos.'],
      ['Según Agile, ¿cuál es la mejor forma de comunicar información?', 'La conversación cara a cara', ['El correo electrónico', 'La documentación detallada', 'Los diagramas UML'], 'Es el método más eficiente y efectivo.'],
      ['Un cliente cambia un requisito al final del proyecto. ¿Qué dice Agile?', 'Se acepta, incluso en etapas tardías', ['Se rechaza', 'Se deja para otro proyecto', 'Se renegocia el contrato primero'], 'Responder ante el cambio sobre seguir un plan.']] },

  { id: 'comparativa', t: 'Comparativa y tipos de proyecto',
    i: tabla(['', 'Predictivos', 'Iterativos e incrementales', 'Ágiles'], [
      ['Requisitos', 'Definidos antes de empezar', 'Elaborados a intervalos periódicos', 'Elaborados con frecuencia'],
      ['Entrega', 'Un único producto al final', 'Dividida en subconjuntos', 'Frecuente y valorada por el cliente'],
      ['Cambio', 'Restringido al máximo', 'Incorporado a intervalos', 'Incorporado en tiempo real'],
      ['Interesados', 'En hitos específicos', 'Periódicamente', 'Continuamente'],
      ['Riesgo y coste', 'Con planificación detallada', 'Con planes progresivos', 'A medida que surgen los requisitos']]) +
      `<h3>¿Está claro el objetivo? ¿Se conoce la solución?</h3>` +
      tabla(['', 'Solución conocida', 'Solución poco conocida'], [['Objetivo claro', '<b>Tipo 1</b>', '<b>Tipo 2</b>'], ['Objetivo poco claro', 'Tipo 3', 'Tipo 4']]) +
      `<p>Los proyectos de desarrollo suelen ser de los <b>tipos 1 y 2</b> (Robert K. Wysocki, 2009).</p>`,
    g: { k: 'cla', t: '¿De qué enfoque hablamos?', cats: ['Predictivo', 'Iterativo e incremental', 'Ágil'], items: [['El cambio se incorpora en tiempo real', 2], ['Un único producto final', 0], ['Los interesados participan periódicamente', 1], ['Requisitos cerrados antes de empezar', 0], ['Los interesados participan continuamente', 2], ['El cambio se incorpora a intervalos', 1]] },
    c: [['Tipos de proyecto según Wysocki: ¿cuáles son los más habituales en desarrollo?', 'Los tipos 1 y 2, con objetivo claro. En el 1 la solución es conocida y en el 2, poco conocida.']],
    q: [
      ['Objetivo claro, pero solución poco conocida. ¿Qué tipo de proyecto es?', 'Tipo 2', ['Tipo 1', 'Tipo 3', 'Tipo 4'], 'El 1 tiene ambas cosas claras.'],
      ['¿Cuándo participan los interesados en un modelo predictivo?', 'En hitos específicos', ['Continuamente', 'Periódicamente', 'Nunca'], 'Cuanto más ágil, más participación.']] },

  { id: 'rup', t: 'RUP: iterativo e incremental',
    i: `<p>El <b>Rational Unified Process</b> está basado en componentes y sirve para muchos tipos de software. Su objetivo: software de calidad, dentro de un <b>calendario y un presupuesto predecibles</b>.</p>` +
      `<p>Sus cinco buenas prácticas:</p>` + lista(['<b>Orientado a objetos.</b>', '<b>Guiado por los casos de uso</b>, que capturan los requisitos funcionales y definen las iteraciones.', '<b>Dirigido por el riesgo</b>, que se trata desde el principio.', '<b>Centrado en la arquitectura</b>, definida con múltiples vistas en UML.', '<b>Iterativo e incremental</b>, con 4 fases divididas en iteraciones.']) + `<h3>Las cuatro fases</h3>`,
    d: [['Inicio (RUP)', 'Definir el alcance, identificar riesgos y proponer una visión de la arquitectura y el plan.'], ['Elaboración (RUP)', 'Elegir los casos de uso que definen la arquitectura, especificarlos y diseñar una solución preliminar.'], ['Construcción (RUP)', 'Completar la funcionalidad y hacer cambios según el feedback.'], ['Transición (RUP)', 'Comprobar que cumple las especificaciones, corregir errores, formar a los usuarios y dar soporte.']],
    x: fig('rup', 'Cuánto esfuerzo recibe cada actividad en cada fase. Los requisitos pesan al principio; el despliegue, al final.') +
      `<p>Cada iteración dura un tiempo <b>fijo, de 2 a 6 semanas</b>, y toca todas las actividades: modelado de negocio, requisitos, análisis y diseño, implementación, pruebas y despliegue. Las primeras se centran en entender el problema, eliminar riesgos críticos y fijar una línea base de la arquitectura.</p>`,
    g: { k: 'cla', t: '¿En qué fase de RUP ocurre?', cats: ['Inicio', 'Elaboración', 'Construcción', 'Transición'], items: [['Formar a los usuarios', 3], ['Definir el alcance del proyecto', 0], ['Completar la funcionalidad', 2], ['Diseñar la solución preliminar', 1], ['Dar soporte técnico', 3], ['Identificar los riesgos', 0], ['Hacer cambios según el feedback', 2], ['Elegir los casos de uso que definen la arquitectura', 1]] },
    c: [['Di las 4 fases de RUP en orden.', 'Inicio, elaboración, construcción y transición.'], ['Di las 5 buenas prácticas de RUP.', 'Orientado a objetos, guiado por casos de uso, dirigido por el riesgo, centrado en la arquitectura, e iterativo e incremental.'], ['¿Cuánto dura una iteración de RUP?', 'De 2 a 6 semanas, con duración fija.']],
    q: [
      ['¿Qué guía el proceso en RUP?', 'Los casos de uso', ['Las historias de usuario', 'El sprint backlog', 'Las tarjetas CRC'], 'Capturan los requisitos funcionales y definen las iteraciones.'],
      ['¿Cuál es el orden de las fases de RUP?', 'Inicio, elaboración, construcción, transición', ['Elaboración, inicio, construcción, transición', 'Inicio, construcción, elaboración, transición', 'Inicio, elaboración, transición, construcción'], 'Transición es la entrega: va al final.'],
      ['¿En qué fase se corrigen los errores detectados en las pruebas y se forma a los usuarios?', 'Transición', ['Construcción', 'Elaboración', 'Inicio'], 'Es el paso del sistema a manos de los usuarios.']] },

  { id: 'xp-valores', t: 'Extreme Programming: valores y principios',
    i: `<p>XP es <b>Agile</b>. Su objetivo principal es la <b>satisfacción del cliente</b>, con trabajo en equipo, aprendizaje de los desarrolladores y buen ambiente. Muy conveniente con requisitos <b>imprecisos y cambiantes</b> y alto riesgo técnico.</p><h3>Cinco valores</h3>`,
    d: [['Comunicación (XP)', 'Todos los canales abiertos, a todas horas.'], ['Simplicidad (XP)', 'Las mejores soluciones son las más simples.'], ['Realimentación (XP)', 'Desde el inicio, de forma frecuente y por parte de todos.'], ['Coraje (XP)', 'Hace falta para superar el miedo, la incertidumbre y las dudas.'], ['Respeto (XP)', 'El quinto valor de XP. Tus apuntes lo nombran sin desarrollarlo.'], ['Tarjeta CRC', 'Tarjeta con el nombre de la clase, sus responsabilidades y sus colaboradores.']],
    x: `<h3>Cinco principios</h3>` + tabla(['Principio', 'Significa'], [['Retroalimentación rápida', 'El equipo la entiende y reacciona enseguida.'], ['Simplicidad asumida', 'Centrarse en lo importante en cada momento.'], ['Cambios incrementales', 'Mejor pequeños cambios que grandes.'], ['Aceptar el cambio', 'Si el cliente necesita cambiar, el equipo le apoya y estudia cómo.'], ['Trabajo de calidad', 'Un equipo que trabaja bien se siente orgulloso del producto.']]),
    c: [['Di los 5 valores de XP.', 'Comunicación, simplicidad, realimentación, coraje y respeto.'], ['Di los 5 principios de XP.', 'Retroalimentación rápida, simplicidad asumida, cambios incrementales, aceptar el cambio y trabajo de calidad.']],
    q: [
      ['¿Qué contiene una tarjeta CRC?', 'Clase, responsabilidades y colaboradores', ['Coste, riesgo y calendario', 'Cliente, rol y criterio', 'Código, revisión y cambios'], 'CRC: Class, Responsibilities, Collaborators.'],
      ['¿Cuál de estos es un valor de XP?', 'Coraje', ['Transparencia', 'Autoridad', 'Trazabilidad'], 'Comunicación, simplicidad, realimentación, coraje y respeto.']] },

  { id: 'xp-practicas', t: 'Las buenas prácticas de XP',
    i: `<p>Agrupadas por actividad se recuerdan mucho mejor:</p>` +
      tabla(['Actividad', 'Prácticas'], [['Requisitos', 'Juego de planificación, pruebas de aceptación, cliente in situ'], ['Diseño', 'Diseño simple, metáfora, refactorización'], ['Implementación', 'Estándares de programación, programación en parejas, propiedad colectiva del código'], ['Gestión de proyectos', '40 horas semanales, entregas pequeñas, reuniones de pie'], ['Gestión del cambio', 'Integración continua, habitación común'], ['Pruebas', 'Desarrollo dirigido por las pruebas']]),
    x: fig('xppracticas', 'El mapa completo, con las relaciones entre prácticas.'),
    g: { k: 'cla', t: '¿A qué actividad pertenece?', cats: ['Requisitos', 'Diseño', 'Implementación', 'Gestión'], items: [['Cliente in situ', 0], ['Refactorización', 1], ['Programación en parejas', 2], ['40 horas semanales', 3], ['Metáfora', 1], ['Juego de planificación', 0], ['Propiedad colectiva del código', 2], ['Reuniones de pie', 3]] },
    c: [['Prácticas de XP para la implementación.', 'Estándares de programación, programación en parejas y propiedad colectiva del código.'], ['Prácticas de XP para el diseño.', 'Diseño simple, metáfora y refactorización.'], ['Prácticas de XP para los requisitos.', 'Juego de planificación, pruebas de aceptación y cliente in situ.'], ['Prácticas de XP para la gestión de proyectos.', '40 horas semanales, entregas pequeñas y reuniones de pie.']],
    q: [['¿Cuál es una práctica de XP?', 'Programación en parejas', ['Diagrama de contexto', 'Sprint review', 'Contrato cerrado'], 'Dos personas, un teclado y propiedad colectiva del código.']] },

  { id: 'xp-proceso', t: 'El proceso de XP, zoom a zoom',
    i: `<p>Cuatro diagramas que son <b>el mismo proceso con cada vez más zoom</b>. La caja roja de cada uno se abre en el siguiente. Pulsa para ampliar.</p>`,
    x: fig('xpproyecto', '<b>Proyecto.</b> Las historias alimentan el plan de entregas. Cada iteración pasa las pruebas de aceptación y, con el visto bueno del cliente, sale una entrega pequeña.') +
      fig('xpiteracion', '<b>Iteración.</b> Se planifica, se desarrolla día a día y sale la última versión. Las tareas sin terminar vuelven a la planificación.') +
      fig('xpdesarrollo', '<b>Desarrollo.</b> Cada día empieza con una reunión de pie. De ahí se toma la siguiente tarea.') +
      fig('xpcodigo', '<b>Propiedad colectiva del código.</b> En parejas: primero la prueba, luego el código, y se integra de forma continua cuando pasa el 100 % de las pruebas unitarias.'),
    c: [['En XP, ¿qué se escribe antes, la prueba unitaria o el código?', 'La prueba unitaria. Después se programa en parejas hasta que pasa.'], ['¿Qué hace falta en XP para publicar una entrega pequeña?', 'Superar las pruebas de aceptación y tener la aprobación del cliente.']],
    q: [
      ['¿Con qué empieza el día de desarrollo en XP?', 'Con una reunión de pie', ['Con una revisión del contrato', 'Con una retrospectiva', 'Con un despliegue'], 'Stand up meeting: corta, y de pie para que siga siéndolo.'],
      ['¿Para qué sirve un spike en XP?', 'Para resolver estimaciones inciertas', ['Para publicar una entrega', 'Para corregir errores', 'Para formar a los usuarios'], 'Entra una estimación dudosa y sale una fiable.']] },

  { id: 'scrum', t: 'Scrum: fundamentos y roles',
    i: `<p>Scrum es un <b>framework ágil</b> con roles, reuniones, reglas y artefactos. Es un proceso <b>empírico</b>: se decide a partir de la observación, la experiencia y la experimentación.</p>` +
      lista(['<b>Desarrollo incremental</b>, en bloques cortos y fijos.', '<b>Priorización</b> por valor para el cliente y coste de desarrollo.', '<b>Control empírico</b>: al final de cada iteración se enseña el resultado al cliente.', '<b>Potenciación del equipo</b>, con autoridad para organizarse.', '<b>Sistematización</b> de la colaboración y la comunicación.', '<b>Timeboxing</b>: cada actividad tiene un tiempo limitado.']) + `<h3>Tres roles</h3>`,
    d: [['Product Owner', 'Representa al cliente y tiene capacidad para tomar las decisiones necesarias.'], ['Project Team', 'Equipo de 4 a 8 personas, cohesionado y autoorganizado, que realiza cada sprint.'], ['Scrum Manager', 'Asesora y forma, revisa y valida la pila del producto, modera las reuniones, gestiona la dinámica del grupo y resuelve incidencias.'], ['Timeboxing', 'Limitar el tiempo de cada actividad para ayudar a tomar decisiones y lograr resultados.']],
    x: extra('En otras fuentes verás <b>Scrum Master</b> en lugar de Scrum Manager, y tamaños de equipo algo distintos. En el examen, usa los términos de tu asignatura.'),
    g: { k: 'cla', t: '¿A quién le toca?', cats: ['Product Owner', 'Project Team', 'Scrum Manager'], items: [['Moderar las reuniones', 2], ['Priorizar la pila del producto', 0], ['Hacer las tareas del sprint', 1], ['Representar al cliente', 0], ['Resolver incidencias del grupo', 2], ['Modificar el sprint backlog', 1]] },
    c: [['Di los 6 fundamentos de Scrum.', 'Desarrollo incremental, priorización, control empírico, potenciación del equipo, sistematización de la colaboración y timeboxing.'], ['Di los 3 roles de Scrum.', 'Product Owner, Project Team y Scrum Manager.']],
    q: [
      ['¿Quién representa al cliente en Scrum?', 'Product Owner', ['Scrum Manager', 'Project Team', 'Account Manager'], 'Y tiene capacidad para tomar decisiones.'],
      ['¿Qué significa que Scrum es empírico?', 'Que decide según observación y experiencia', ['Que sigue un plan cerrado', 'Que se basa en documentación', 'Que no hace reuniones'], 'Observación, experiencia y experimentación.'],
      ['¿Cuántas personas forman el Project Team, según tus apuntes?', 'De 4 a 8', ['De 1 a 3', 'De 10 a 15', 'Exactamente 5'], 'Pequeño para poder autoorganizarse.']] },

  { id: 'sprint', t: 'El sprint y sus reuniones',
    i: `<p>Un <b>sprint</b> es una iteración de <b>duración fija</b>, de aproximadamente un mes, que genera un incremento <b>potencialmente entregable</b>.</p>`,
    x: fig('scrum', 'De la visión al producto, sprint tras sprint. Abajo, lo que ocurre dentro de cada iteración.'),
    d: [['Sprint', 'Iteración de duración fija (alrededor de 1 mes) que genera un incremento de producto potencialmente entregable.'], ['Planificación del sprint', 'Reunión inicial para planear el sprint.'], ['Reunión diaria', 'Una reunión cada día durante el sprint.'], ['Revisión del sprint', 'Después del sprint, para repasar el resultado.'], ['Retrospectiva', 'Después de la revisión, para reflexionar sobre cómo ha ido el sprint.']],
    g: { k: 'ord', t: 'Ordena un sprint completo', items: ['Planificación del sprint', 'Reuniones diarias', 'Revisión del sprint', 'Retrospectiva', 'Planificación del siguiente sprint'] },
    q: [
      ['¿Qué va antes, la revisión o la retrospectiva?', 'La revisión', ['La retrospectiva', 'Son simultáneas', 'Depende del equipo'], 'Primero se mira el producto y después, cómo se ha trabajado.'],
      ['¿Qué debe producir cada sprint?', 'Un incremento potencialmente entregable', ['La versión final del producto', 'Un documento de requisitos', 'Un nuevo product backlog'], 'Algo que se podría entregar.']] },

  { id: 'backlogs', t: 'Historias y backlogs',
    i: `<p>Las <b>tarjetas de historia</b> tienen en cuenta el <b>valor</b> para el cliente, el <b>esfuerzo</b> estimado del equipo y el <b>riesgo</b>. Y hay dos listas que no debes confundir:</p>` +
      tabla(['', 'Product backlog', 'Sprint backlog'], [['Contiene', 'Funcionalidades y mejoras del producto', 'Tareas en que se dividen esas funcionalidades'], ['Lo hace', 'El Product Owner', 'El Project Team'], ['Cambia', 'Está en constante evolución', 'Solo lo modifica el equipo durante el sprint'], ['Detalles', 'Ordenado por prioridad y conocido por todo el equipo', 'Cada tarea indica su responsable y un tiempo']]),
    d: [['Product backlog', 'Lista de funcionalidades y mejoras del producto, ordenadas por prioridad. La realiza el Product Owner y evoluciona constantemente.'], ['Sprint backlog', 'Lista de tareas en las que se descomponen las funcionalidades. La realiza el Project Team y solo él la modifica durante el sprint.']],
    x: ojo('Tu PDF se corta a mitad de frase justo aquí: «se indica la persona que la tiene asignada y el tiempo de tr…». Lo más probable es que siga con el <b>tiempo de trabajo</b> estimado para la tarea, pero compruébalo con otra fuente.'),
    g: { k: 'cla', t: '¿Product backlog o sprint backlog?', cats: ['Product backlog', 'Sprint backlog'], items: [['Lo realiza el Product Owner', 0], ['Se compone de tareas', 1], ['Está en constante evolución', 0], ['Cada elemento tiene una persona asignada', 1], ['Ordenado por la prioridad del cliente', 0], ['Solo lo modifica el equipo', 1]] },
    q: [
      ['¿Quién puede modificar el sprint backlog durante el sprint?', 'Solo el Project Team', ['Solo el Product Owner', 'Solo el Scrum Manager', 'Cualquier stakeholder'], 'Es su compromiso para ese sprint.'],
      ['¿Qué tiene en cuenta una tarjeta de historia en Scrum?', 'Valor, esfuerzo y riesgo', ['Clase, responsabilidades y colaboradores', 'Fecha, autor y versión', 'Coste, plazo y alcance'], 'Clase, responsabilidades y colaboradores son de las tarjetas CRC de XP.'],
      ['¿Quién realiza el product backlog?', 'El Product Owner', ['El Project Team', 'El Scrum Manager', 'El cliente final'], 'Representa los intereses del cliente, ordenados por prioridad.']] }
]});

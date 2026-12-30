/* Contenido de los temas 1 a 3.
   Cada sección:
     id  identificador (también es el enlace: #id)
     t   título
     i   explicación (HTML)
     d   definiciones [término, definición] -> cada una es también una tarjeta
     x   HTML después de las definiciones (figuras, notas)
     g   juego
     c   tarjetas extra [pregunta, respuesta]
     q   preguntas de test [enunciado, correcta, [incorrectas], explicación] */

const fig = (n, pie, extra = '') =>
  `<figure class="${extra}"><button type="button" data-zoom="${n}" aria-label="Ampliar: ${pie.replace(/<[^>]+>|"/g, '')}"><img src="img/${n}.webp" alt="${pie.replace(/<[^>]+>|"/g, '')}" loading="lazy"></button><figcaption>${pie}</figcaption></figure>`;
const dib = (svg, pie) => `<figure class="dib">${svg}<figcaption>${pie}</figcaption></figure>`;
const ojo = h => `<aside class="ojo"><b>Ojo</b><p>${h}</p></aside>`;
const truco = h => `<aside class="truco"><b>Truco</b><p>${h}</p></aside>`;
const extra = h => `<aside class="extra"><b>No está en tus apuntes</b><p>${h}</p></aside>`;
const lista = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const pasos = a => `<ol>${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const tabla = (cab, filas) =>
  `<table class="stack"><thead><tr>${cab.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${filas.map(f => `<tr>${f.map((c, i) => `<td data-l="${cab[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

/* --- dibujos UML --- */
const svg = (w, h, alt, s) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}">${s}</svg>`;
const caja = (x, y, w, h, t, c = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/><text class="${c}" x="${x + w / 2}" y="${y + h / 2 + 5}">${t}</text>`;
const elip = (x, y, rx, t, c = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="27"/><text class="${c}" x="${x}" y="${y + 5}">${t}</text>`;
const lin = (d, c = '') => `<path class="${c}" d="${d}"/>`;
const actor = (x, y, t) => `<circle cx="${x}" cy="${y}" r="9"/><path d="M${x} ${y + 9}v26M${x - 16} ${y + 18}h32M${x} ${y + 35}l-13 20M${x} ${y + 35}l13 20"/><text x="${x}" y="${y + 74}">${t}</text>`;

const D = {
  herencia: svg(440, 190, 'Círculo y Rectángulo heredan de Figura',
    caja(150, 8, 140, 44, 'Figura', 'it') + caja(20, 136, 150, 44, 'Círculo') + caja(270, 136, 150, 44, 'Rectángulo') +
    lin('M95 136V100H345V136M220 100V72') + lin('M220 53l-11 19h22z', 'hueco')),
  agregacion: svg(440, 180, 'Un conductor agrega una camiseta y un gorro, con rombo vacío',
    caja(8, 66, 140, 48, 'Conductor') + caja(300, 12, 130, 44, 'Camiseta') + caja(300, 124, 130, 44, 'Gorro') +
    lin('M172 90H236V34H300M236 90V146H300') + lin('M149 90l12-9 12 9-12 9z', 'hueco')),
  composicion: svg(440, 180, 'Una persona se compone de cabeza y cuerpo, con rombo relleno',
    caja(8, 66, 140, 48, 'Persona') + caja(300, 12, 130, 44, 'Cabeza') + caja(300, 124, 130, 44, 'Cuerpo') +
    lin('M172 90H236V34H300M236 90V146H300') + lin('M149 90l12-9 12 9-12 9z', 'lleno')),
  auto: svg(440, 150, 'Un empleado se asocia con otros empleados',
    caja(30, 50, 150, 60, 'Empleado') + lin('M180 68H260V20H105V50') +
    `<text class="iz" x="190" y="88">0..1 jefe</text><text class="iz" x="118" y="42">*</text><text class="iz" x="270" y="48">subordinado</text>`),
  dcu: svg(480, 270, 'Diagrama de casos de uso: un cliente hace un pedido; el pedido incluye identificarse y puede extenderse con aplicar un cupón',
    actor(44, 92, 'Cliente') + lin('M70 118H146') + elip(236, 118, 88, 'Hacer pedido') +
    elip(372, 28, 88, 'Identificarse') + elip(372, 232, 88, 'Aplicar cupón') +
    lin('M285 94L334 53', 'dis') + lin('M334 53l-7 1M334 53l-3 7M334 53l-12 3M334 53l-6 11') +
    lin('M334 207L287 143', 'dis') + lin('M287 143l2 13M287 143l11 6') +
    `<text class="fin" x="256" y="66">«include»</text><text class="fin" x="256" y="186">«extend»</text>`),
  gen: svg(480, 200, 'Responder tarea y publicar en el foro heredan del caso de uso abstracto añadir contribución',
    elip(240, 34, 118, 'Añadir contribución', 'it') + elip(115, 164, 104, 'Responder tarea') + elip(365, 164, 104, 'Publicar en foro') +
    lin('M145 138L212 79M335 138L268 79') + lin('M224 62l-18 7 11 14z', 'hueco') + lin('M256 62l18 7-11 14z', 'hueco')),
  estados: svg(480, 110, 'Estados de un pedido: pendiente, pagado, enviado',
    `<circle class="lleno" cx="14" cy="55" r="7"/>` + lin('M21 55H46') +
    `<rect x="48" y="33" width="112" height="44" rx="14"/><text x="104" y="60">Pendiente</text><rect x="214" y="33" width="90" height="44" rx="14"/><text x="259" y="60">Pagado</text><rect x="362" y="33" width="100" height="44" rx="14"/><text x="412" y="60">Enviado</text>` +
    lin('M160 55H212M205 50l7 5-7 5M304 55H360M353 50l7 5-7 5') + `<text class="fin" x="187" y="26">pagar</text><text class="fin" x="333" y="26">enviar</text>`)
};

const TEMAS = [
{ n: 1, t: 'Modelado conceptual', r: 'Qué elementos hay en el sistema: diagramas de clases en UML.', s: [
  { id: 'poo', t: 'Los pilares de la POO',
    i: `<p>Todo el tema se apoya en la programación orientada a objetos. Si dominas estas siete palabras, el diagrama de clases sale solo.</p>`,
    d: [
      ['Abstracción', 'Representar solo las características esenciales de un objeto.'],
      ['Encapsulamiento', 'Reunir en un mismo sitio todos los elementos que pertenecen al mismo nivel de abstracción.'],
      ['Modularidad', 'Poder dividir el sistema en partes más pequeñas.'],
      ['Polimorfismo', 'Un mismo nombre, comportamientos distintos.'],
      ['Herencia', 'Mecanismo que permite definir clases nuevas a partir de otras ya existentes.'],
      ['Clase', 'Un tipo de objeto: las características que comparten todas sus instancias. Por ejemplo, «coche».'],
      ['Objeto', 'Una instancia de una clase, con valores particulares. Por ejemplo, el coche azul de Marcos. Tiene métodos, atributos y un identificador.']],
    q: [
      ['«Coche» y «el coche azul de Marcos» son, respectivamente…', 'Clase y objeto', ['Objeto y clase', 'Clase abstracta y clase', 'Atributo y método'], 'La clase es el tipo; el objeto es una instancia concreta con sus características particulares.'],
      ['Varias figuras tienen el método <code>dibujar()</code> y cada una lo hace a su manera. ¿Qué es esto?', 'Polimorfismo', ['Encapsulamiento', 'Modularidad', 'Abstracción'], 'Mismo nombre, distinto comportamiento.'],
      ['¿Qué tiene todo objeto?', 'Métodos, atributos y un identificador', ['Solo atributos y métodos', 'Roles, atributos y multiplicidad', 'Un estereotipo y un identificador'], 'Es fácil olvidarse del identificador: es lo que distingue a dos objetos con los mismos valores.']] },

  { id: 'modelo-conceptual', t: 'Para qué sirve un modelo conceptual',
    i: `<p>Antes de programar hay que <b>identificar las necesidades y las restricciones</b>, y reflejarlas en un modelo. El modelo conceptual responde a una pregunta: <b>¿qué elementos hay?</b></p><p>Se dibuja con el <b>diagrama de clases</b>. Ayuda a entender lo que necesita el cliente y a diseñar la solución.</p>`,
    d: [['Modelado conceptual', 'Representa un conjunto de conceptos interrelacionados que describen un dominio o un sistema. Muestra qué elementos hay.']],
    c: [['¿Con qué diagrama se representa el modelo conceptual?', 'Con el diagrama de clases.'], ['¿Qué hay que identificar antes de desarrollar una aplicación?', 'Las necesidades y las restricciones, para crear un modelo que las refleje.']],
    q: [['¿Qué diagrama UML se usa para el modelado conceptual?', 'Diagrama de clases', ['Diagrama de casos de uso', 'Diagrama de secuencia', 'Diagrama de estados'], 'El de clases dice qué elementos hay. El de casos de uso, para qué se usa el sistema.']] },

  { id: 'clase-uml', t: 'Una clase en UML',
    i: `<p>Una clase es un rectángulo con tres partes, siempre en este orden: <b>nombre</b>, <b>atributos</b> y <b>métodos</b>. No se explica qué hace cada método por dentro.</p>`,
    x: fig('rectangle', 'Azul: el nombre. Verde: los atributos. Rojo: los métodos.', 'mini') +
      `<p>Tipos básicos de atributos: <code>Integer</code>, <code>String</code>, <code>Boolean</code>, <code>Real/Float</code> y <code>UnlimitedNatural</code>.</p>` +
      extra('Tus apuntes marcan <code>UnlimitedNatural</code> con un interrogante. En UML es un número natural que también puede valer «sin límite», escrito <code>*</code>. Es lo que se usa para el máximo de una multiplicidad.'),
    c: [['¿Cuáles son las tres partes de una clase en UML, en orden?', 'Nombre, atributos y métodos.'], ['Di los tipos básicos de atributos.', 'Integer, String, Boolean, Real/Float y UnlimitedNatural.']],
    q: [
      ['¿En qué orden aparecen las partes de una clase?', 'Nombre, atributos, métodos', ['Nombre, métodos, atributos', 'Atributos, nombre, métodos', 'Métodos, atributos, nombre'], 'De arriba abajo: quién es, qué tiene, qué hace.'],
      ['¿Qué información NO se pone en el diagrama?', 'Qué hace cada método por dentro', ['El tipo de cada atributo', 'Los parámetros de un método', 'El nombre de la clase'], 'Solo se indica la firma del método, no su comportamiento.']] },

  { id: 'enumerados', t: 'Enumerados',
    i: `<p>Un enumerado es una lista cerrada de valores. Lleva el estereotipo <code>«enumeration»</code> y sus valores se escriben tal cual, <b>sin tipo</b>.</p><p>Si una clase tiene un atributo que toma valores del enumerado, el nombre del atributo se pone <b>en la flecha</b> que los une.</p>`,
    x: fig('employee', 'Employee tiene un atributo <code>afternoonShift</code> cuyo valor sale de Weekday.') +
      `<p>Cómo se lee: cada empleado tiene <b>exactamente un</b> turno (el 1 obliga, no permite 0) y un mismo día puede ser el turno de <b>muchos</b> empleados.</p>` +
      ojo('Tus apuntes traducen <code>afternoonShift</code> como «turno de noche». Es el turno de <b>tarde</b>.'),
    d: [['Enumerado', 'Conjunto cerrado de valores, con el estereotipo «enumeration». Los valores se escriben sin tipo.']],
    c: [['¿Qué implica poner un 1 en la multiplicidad?', 'Que es obligatorio: no existe la opción de 0.']],
    q: [
      ['Una clase usa un enumerado como atributo. ¿Dónde se escribe el nombre del atributo?', 'En la flecha que une ambas clases', ['Dentro del enumerado', 'En la parte de métodos', 'En una nota aparte'], 'Como <code>afternoonShift</code> entre Employee y Weekday.'],
      ['¿Cómo se escriben los valores de un enumerado?', 'Sin indicar el tipo', ['Con el tipo String', 'Con el tipo Integer', 'Subrayados'], 'Se ponen sin más: Monday, Tuesday…']] },

  { id: 'atributos', t: 'Anatomía de un atributo',
    i: `<p>Un atributo puede llevar mucha información en una sola línea. Léela por piezas:</p>
      <div class="anat"><span><code>«unique»</code>estereotipo</span><span><code>-</code>visibilidad</span><span><code>address</code>nombre</span><span><code>[0..2]</code>multiplicidad</span><span><code>: Address</code>tipo</span></div>
      <p>También se puede dar un <b>valor inicial</b> con un igual: <code>+numero: Integer = 25</code>. Puede ser una operación: el beneficio sería <code>price - cost</code>.</p>`,
    d: [
      ['-', 'Visibilidad privada.'], ['~', 'Visibilidad de paquete.'], ['+', 'Visibilidad pública.'], ['#', 'Visibilidad protegida (protected).'],
      ['«unique»', 'Estereotipo: el valor del atributo no se repite.'],
      ['«immutable»', 'Estereotipo: el atributo no puede cambiar.'],
      ['Atributo subrayado', 'Es un atributo estático.'],
      ['address[2]', 'El atributo contiene exactamente 2 elementos.'],
      ['address[0..2]', 'El atributo puede contener 0, 1 o 2 elementos.']],
    x: truco('La visibilidad sigue la misma regla que al programar: <b>lo más restrictiva posible</b>, para proteger los datos. Y el estereotipo siempre va <b>antes</b> de la visibilidad.'),
    q: [
      ['¿Qué símbolo indica visibilidad de paquete?', '<code>~</code>', ['<code>#</code>', '<code>-</code>', '<code>+</code>'], '<code>-</code> privado, <code>~</code> paquete, <code>+</code> público, <code>#</code> protegido.'],
      ['¿Cómo se representa un atributo estático?', 'Subrayado', ['En cursiva', 'Con «static»', 'En negrita'], 'La cursiva se reserva para las clases abstractas.'],
      ['¿Dónde se coloca el estereotipo <code>«immutable»</code>?', 'Antes de la visibilidad', ['Después del tipo', 'Entre el nombre y el tipo', 'Al final de la línea'], 'Orden: estereotipo, visibilidad, nombre, multiplicidad, tipo, valor inicial.'],
      ['¿Qué significa <code>address[0..2]: Address</code>?', 'Puede tener 0, 1 o 2 direcciones', ['Tiene exactamente 2 direcciones', 'Tiene 0 o 2, nunca 1', 'Tiene más de 2 direcciones'], '<code>..</code> se lee «desde… hasta».']] },

  { id: 'herencia', t: 'Herencia y polimorfismo',
    i: `<p>La herencia es una flecha con la <b>punta sin rellenar</b> que va <b>del hijo al padre</b>.</p>`,
    x: dib(D.herencia, 'Círculo y Rectángulo heredan de Figura. Figura está en cursiva porque es abstracta.') +
      `<p>El padre no tiene por qué ser abstracto: también se hereda de clases normales.</p><p>El <b>polimorfismo</b> se ve en qué métodos repiten los hijos: si un hijo <b>sobrescribe</b> un método, se vuelve a poner en él. Si no aparece, se sobreentiende que lo hereda tal cual.</p>`,
    d: [['Clase abstracta', 'Se representa con el nombre de la clase en cursiva.'], ['Flecha de herencia', 'Punta sin rellenar, desde la clase hija hacia la clase padre.']],
    c: [['¿Cuándo se escribe en la clase hija un método que ya tiene el padre?', 'Solo cuando la hija lo sobrescribe, es decir, cuando se comporta de forma distinta.']],
    q: [
      ['¿Hacia dónde apunta la flecha de herencia?', 'Hacia la clase padre', ['Hacia la clase hija', 'Hacia ambas clases', 'Hacia la clase más reciente'], 'Sale del hijo y llega al padre. El hijo conoce al padre, no al revés.'],
      ['Un método del padre no aparece en la clase hija. ¿Qué significa?', 'La hija lo hereda sin cambiarlo', ['La hija no lo tiene', 'El método es privado', 'Hay un error en el diagrama'], 'Solo se repite si se sobrescribe.'],
      ['¿Se puede heredar de una clase que no es abstracta?', 'Sí, de cualquier clase normal', ['No, el padre siempre es abstracto', 'Solo si no tiene atributos', 'Solo si es un enumerado'], 'La clase abstracta es un caso frecuente, no un requisito.']] },

  { id: 'multiplicidad', t: 'Multiplicidad en las relaciones',
    i: `<p>La multiplicidad dice cuántos objetos de una clase se relacionan con uno de la otra. La regla de oro: <b>mira el extremo contrario</b>.</p><p>Para saber cuántos B tiene un A, lee el número que está <b>pegado a B</b>. Pruébalo:</p>`,
    g: { k: 'mult' },
    d: [['*', 'Todos los que quiera, incluido ninguno.'], ['1..*', 'Uno o más: como mínimo uno.'], ['0..2', 'Desde 0 hasta 2.'], ['«,» en una multiplicidad', 'Significa «o». Por ejemplo, 1,3 es uno o tres.'], ['«..» en una multiplicidad', 'Significa «desde… hasta».']],
    c: [['A está unida a B. ¿Qué extremo miras para saber cuántos B puede tener A?', 'El extremo de B, el contrario.']],
    q: [
      ['<code>Persona 1 —— * Coche</code>. ¿Cuántas personas tiene cada coche?', 'Exactamente una', ['Las que quiera', 'Una o más', 'Ninguna o una'], 'Partes de Coche, así que miras el extremo contrario: el 1 junto a Persona.'],
      ['¿Qué diferencia hay entre <code>*</code> y <code>1..*</code>?', '<code>*</code> admite cero y <code>1..*</code> no', ['Son equivalentes', '<code>1..*</code> admite cero y <code>*</code> no', '<code>*</code> exige más de uno'], 'El 1 de la izquierda marca un mínimo obligatorio.'],
      ['¿Qué significa <code>1,3</code> como multiplicidad?', 'Uno o tres', ['Desde uno hasta tres', 'Uno y luego tres', 'Trece'], 'La coma es «o»; los dos puntos seguidos son «desde hasta».']] },

  { id: 'roles', t: 'Roles',
    i: `<p>Un rol es el papel que juega una clase en la relación. Se escribe en el extremo de <b>quien lo asume</b>.</p>`,
    x: fig('roles', 'Una persona puede ser <code>owner</code> de muchos coches, y muchas personas pueden ser <code>driver</code> de muchos coches.') +
      `<p>Piensa en <b>profesiones</b>: un rol es un sustantivo, nunca una frase ni un verbo. Si el rol no aporta nada al nombre de la clase, no se pone.</p>`,
    g: { k: 'cla', t: '¿Vale como nombre de rol?', cats: ['Válido', 'No válido'], items: [['borrower', 0], ['borrows', 1], ['employee', 0], ['works for', 1], ['driver', 0], ['belongs to', 1], ['owner', 0], ['contains', 1], ['this is borrowed by', 1], ['employer', 0]] },
    c: [['¿Qué forma debe tener el nombre de un rol?', 'Un sustantivo, como una profesión (owner, driver, employee). Nunca un verbo o una frase como «belongs to».'], ['¿En qué extremo se escribe un rol?', 'En el de la clase que lo asume.']],
    q: [
      ['¿Cuáles son los roles correctos entre un empleado y una empresa?', 'employee y employer', ['works for y hires', 'has worker y has company', 'belongs to y contains'], 'Los roles son sustantivos. (Tus apuntes escriben «employeer»; la forma correcta es employer).'],
      ['¿Cuándo se omite un rol?', 'Si no aporta nada al nombre de la clase', ['Si la multiplicidad es 1', 'Si la clase es abstracta', 'Nunca se puede omitir'], 'Un rol «coche» sobre la clase Coche solo añade ruido.']] },

  { id: 'navegabilidad', t: 'Navegabilidad y autoasociación',
    i: `<p>Una relación puede ser una línea simple o una flecha que indica <b>en qué sentido</b> se puede acceder. Una <b>x</b> en un extremo prohíbe llegar a esa clase desde la otra. Con punta en ambos lados, se navega en los dos sentidos.</p>`,
    x: fig('navegabilidad', 'Employee puede acceder a Contract, pero Contract no puede acceder a Employee: la x está en su lado.') +
      `<p>Una clase también puede asociarse <b>consigo misma</b>: contiene como atributo otra instancia de su misma clase, o una colección de ellas si la multiplicidad lo dice.</p>` +
      dib(D.auto, 'Autoasociación: un empleado puede tener un jefe, que también es un empleado.'),
    d: [['x en un extremo de la relación', 'La otra clase no puede acceder a la clase que tiene la x.'], ['Autoasociación', 'Una clase asociada consigo misma: tiene como atributo una o varias instancias de su propia clase.']],
    q: [
      ['<code>Employee x———> Contract</code>. ¿Qué es cierto?', 'Employee accede a Contract, pero no al revés', ['Contract accede a Employee, pero no al revés', 'Ambas se acceden mutuamente', 'Ninguna accede a la otra'], 'La x está en Employee: a Employee no se llega.'],
      ['¿Cómo se indica que se navega en ambos sentidos?', 'Con punta de flecha en los dos extremos', ['Con una x en los dos extremos', 'Con una línea discontinua', 'Con un rombo relleno'], 'Una punta por cada sentido permitido.']] },

  { id: 'restricciones', t: 'Asociación, operación y restricciones',
    i: `<p>Una misma realidad se puede modelar de dos formas, <b>ambas correctas</b>: como una asociación («Person owns Car») o convirtiendo la operación en clase, con una <code>Sale</code> que tiene 1 persona y 1 o más coches.</p>`,
    x: fig('owns', 'Arriba, la asociación. Abajo, la operación convertida en clase.') +
      `<p>Cuando una condición no se puede dibujar, se añade una <b>restricción</b>: una nota con la esquina doblada, unida con <b>líneas discontinuas</b> a las relaciones afectadas.</p>` +
      fig('restriccion', 'Un estudiante solo puede estar en una asignatura de su misma carrera.'),
    d: [['Restricción', 'Condición que debe cumplir una asociación. Va en una nota con la esquina doblada, unida con línea discontinua a las relaciones afectadas.']],
    q: [
      ['¿Cómo se une una restricción a las relaciones que afecta?', 'Con líneas discontinuas', ['Con flechas de herencia', 'Con un rombo relleno', 'Con una línea continua'], 'La nota parece un post-it y cuelga con línea discontinua.'],
      ['¿Es correcto representar una venta como una clase Sale entre Person y Car?', 'Sí, igual que la asociación «owns»', ['No, las operaciones no son clases', 'Solo si Sale es abstracta', 'Solo si no hay multiplicidad'], 'Ambas representaciones son válidas.']] },

  { id: 'agregacion', t: 'Agregación y composición',
    i: `<p>Las dos expresan <b>todo y parte</b>. La pregunta que las separa: <b>si desaparece el todo, ¿sobrevive la parte?</b></p>`,
    x: `<div class="dos">${dib(D.agregacion, '<b>Agregación</b>, rombo vacío. La camiseta y el gorro existen sin el conductor.')}${dib(D.composicion, '<b>Composición</b>, rombo relleno. Sin persona no hay cabeza ni cuerpo.')}</div>` +
      truco('Rombo <b>relleno</b>, unión fuerte. Rombo <b>vacío</b>, unión floja. El rombo va siempre pegado al <b>todo</b>.') +
      `<p>En ninguna de las dos se añade un atributo que contenga las partes: el propio rombo ya lo dice.</p>`,
    d: [['Agregación', 'Relación todo-parte en la que las partes existen como objetos independientes. Rombo sin rellenar en el extremo del todo.'], ['Composición', 'Relación todo-parte en la que las partes no existen sin el todo. Rombo relleno en el extremo del todo.']],
    g: { k: 'cla', t: '¿Agregación o composición?', cats: ['Agregación', 'Composición'], items: [['Persona y su cabeza', 1], ['Conductor y su gorro', 0], ['Pedido y sus líneas de pedido', 1], ['Equipo de fútbol y sus jugadores', 0], ['Edificio y sus habitaciones', 1], ['Playlist y sus canciones', 0]] },
    q: [
      ['¿En qué extremo se dibuja el rombo?', 'En el del todo', ['En el de la parte', 'En los dos', 'En el centro de la línea'], 'Pegado a la clase a la que pertenecen los objetos.'],
      ['Las partes no existen si el todo no existe. ¿Qué relación es?', 'Composición, rombo relleno', ['Composición, rombo vacío', 'Agregación, rombo relleno', 'Agregación, rombo vacío'], 'Ejemplo: la cabeza y el cuerpo de una persona.'],
      ['En una composición, ¿hay que añadir un atributo que contenga las partes?', 'No, la relación ya lo deja claro', ['Sí, siempre', 'Sí, si hay más de una parte', 'Solo si es privado'], 'Lo mismo ocurre con la agregación.']] },

  { id: 'colecciones', t: 'Orden y repetición',
    i: `<p>Cuando hay varios elementos en un extremo, dos preguntas deciden el tipo: ¿<b>importa el orden</b>? ¿<b>se pueden repetir</b>? Añade canciones a la playlist y compara:</p>`,
    g: { k: 'colec' },
    d: [['{set}', 'Sin orden y sin repetidos. Es el valor por defecto si no se indica nada.'], ['{ordered}', 'Con orden y sin repetidos.'], ['{bag}', 'Sin orden y con repetidos.'], ['{sequence}', 'Con orden y con repetidos.']],
    x: ojo('Se indica en el extremo de la clase <b>que se ordena o se repite</b>. Una playlist con canciones ordenadas y repetidas lleva <code>{sequence}</code> junto a <b>Song</b>, no junto a Playlist.'),
    q: [
      ['Quieres guardar el orden, pero sin elementos repetidos. ¿Qué usas?', '<code>{ordered}</code>', ['<code>{set}</code>', '<code>{bag}</code>', '<code>{sequence}</code>'], '<code>{sequence}</code> también guarda el orden, pero permite repetir.'],
      ['Si no indicas nada, ¿qué tipo se asume?', '<code>{set}</code>', ['<code>{bag}</code>', '<code>{ordered}</code>', '<code>{sequence}</code>'], 'Sin orden y sin repetidos.'],
      ['Una bolsa de caramelos: el orden da igual y puede haber varios iguales.', '<code>{bag}</code>', ['<code>{set}</code>', '<code>{ordered}</code>', '<code>{sequence}</code>'], 'Bag es «bolsa»: dentro nada está ordenado y puede haber repetidos.'],
      ['Playlist con canciones ordenadas y repetibles. ¿Dónde va <code>{sequence}</code>?', 'En el extremo de Song', ['En el extremo de Playlist', 'Dentro de la clase Playlist', 'En los dos extremos'], 'Se pone donde están los elementos que se ordenan.']] },

  { id: 'clase-control', t: 'La clase de control del sistema',
    i: `<p>Representa <b>al propio sistema</b>, que controla las demás clases. Se dibuja como un círculo con una punta de flecha encima.</p>`,
    x: fig('bookapp', 'BookApp controla los clientes y los libros. Entre ellos se relacionan mediante reservas y pedidos.') +
      `<p>Aprovecha para repasar: el rombo relleno indica que un <code>OrderItem</code> no existe sin su <code>Order</code>.</p>`,
    d: [['Clase de control', 'Representa el sistema que controla las demás clases. En el ejemplo, BookApp gestiona clientes y libros.']],
    q: [['En el diagrama de la librería, ¿qué representa BookApp?', 'El sistema que controla las clases', ['Un usuario de la librería', 'Una clase abstracta', 'Una base de datos externa'], 'Se encarga del control de clientes y libros.']] },

  { id: 'clase-asociacion', t: 'Clase de asociación e históricos',
    i: `<p>A veces la relación entre dos clases <b>tiene datos propios</b>. Un alumno resuelve un ejercicio, y lo que los une es una respuesta con su opción elegida. Esa relación se convierte en una <b>clase de asociación</b>, que cuelga de la línea con un trazo discontinuo.</p>`,
    x: fig('answer', 'Answer cuelga de la línea que une Student y Exercise.') +
      `<p>No es lo mismo que poner Answer en medio: aquí el estudiante <b>se relaciona con el ejercicio</b>, mediante una respuesta.</p>` +
      fig('distinto', 'Arriba, clase de asociación. Abajo, clase intermedia. No significan lo mismo.', 'mini') +
      extra('La diferencia práctica: con la clase de asociación hay <b>una sola</b> Answer por cada pareja estudiante-ejercicio. Con la clase intermedia, un estudiante podría tener varias respuestas al mismo ejercicio.') +
      `<p>Los <b>históricos</b> se marcan con <code>«history»</code> en el extremo de la clase que forma parte del historial. Si una persona guarda las empresas en las que ha trabajado, va junto a <b>Company</b>.</p>`,
    d: [['Clase de asociación', 'Clase que representa la propia relación entre otras dos y tiene características propias. Se une a la línea con trazo discontinuo.'], ['«history»', 'Estereotipo que va en el extremo de la clase que formará parte de un historial de la otra.']],
    q: [
      ['¿Cuándo tiene sentido una clase de asociación?', 'Cuando la relación tiene características propias', ['Cuando una clase hereda de otra', 'Cuando hay más de diez clases', 'Cuando una clase no tiene métodos'], 'La respuesta de un alumno a un ejercicio tiene datos: la opción elegida.'],
      ['Una persona guarda un historial de empresas. ¿Dónde va <code>«history»</code>?', 'En el extremo de Company', ['En el extremo de Person', 'En ambos extremos', 'En una nota de restricción'], 'Junto a la clase que forma parte del historial.']] },

  { id: 'proceso-conceptual', t: 'El proceso, paso a paso',
    i: pasos(['<b>Analizar</b> la información del dominio (glosario) y los requisitos.', 'Identificar posibles <b>clases</b> y <b>atributos</b>.', 'Identificar posibles <b>asociaciones</b> entre las entidades.', 'Construir el modelo de forma incremental e identificar las <b>multiplicidades</b>.', 'Identificar <b>clasificaciones</b>: entidades con propiedades comunes.', 'Identificar <b>agregaciones y composiciones</b>.', 'Añadir las <b>restricciones</b> que no se puedan dibujar.']) +
      truco('Va de lo grande a lo fino: entender, cajas, líneas, números, herencia, rombos, notas.'),
    g: { k: 'ord', t: 'Ordena el proceso de memoria', items: ['Analizar el dominio y los requisitos', 'Identificar clases y atributos', 'Identificar asociaciones', 'Construir el modelo y poner multiplicidades', 'Identificar clasificaciones', 'Identificar agregaciones y composiciones', 'Añadir restricciones'] },
    c: [['Di los 7 pasos del modelado conceptual.', '1. Analizar dominio y requisitos. 2. Clases y atributos. 3. Asociaciones. 4. Construir el modelo y multiplicidades. 5. Clasificaciones. 6. Agregaciones y composiciones. 7. Restricciones.']],
    q: [
      ['¿Cuál es el último paso del modelado conceptual?', 'Añadir las restricciones no gráficas', ['Identificar las multiplicidades', 'Identificar las composiciones', 'Analizar los requisitos'], 'Primero se dibuja todo lo que se puede dibujar.'],
      ['¿Qué se busca justo después de las clases y atributos?', 'Las asociaciones entre entidades', ['Las restricciones', 'Las composiciones', 'El glosario'], 'Primero las cajas, después las líneas.']] },

  { id: 'chuleta-relaciones', t: 'Chuleta: todas las líneas',
    i: `<p>Seis trazos que tienes que reconocer de un vistazo. Pulsa cada uno:</p>`,
    g: { k: 'rel' },
    q: [
      ['Línea continua con punta triangular sin rellenar.', 'Herencia', ['Agregación', 'Composición', 'Navegabilidad'], 'Triángulo hueco: herencia, apuntando al padre.'],
      ['Rombo sin rellenar.', 'Agregación', ['Composición', 'Herencia', 'Restricción'], 'Hueco: las partes sobreviven.'],
      ['Línea discontinua hacia una nota con la esquina doblada.', 'Restricción', ['Autoasociación', 'Herencia', 'Navegabilidad'], 'La nota contiene la condición, normalmente entre llaves.']] }
]},

{ n: 2, t: 'Modelado funcional', r: 'Para qué se usa el sistema: diagramas de casos de uso.', s: [
  { id: 'casos-de-uso', t: 'El diagrama de casos de uso',
    i: `<p>Si el diagrama de clases dice <b>qué hay</b>, el de casos de uso (DCU) dice <b>para qué sirve</b>: representa la funcionalidad de la aplicación.</p>`,
    x: dib(D.dcu, 'Los actores son monigotes; los casos de uso, elipses. Dibujado para esta web: tus apuntes no traen ninguna imagen de un DCU.'),
    d: [['Diagrama de casos de uso (DCU)', 'Representa la funcionalidad de la aplicación: para qué se usa.'], ['Actor', 'Quien interactúa con el sistema: usuarios potenciales, entidades físicas o jurídicas, otro software… Se dibuja como un monigote.'], ['Caso de uso (CU)', 'Una funcionalidad del sistema. Se dibuja como una elipse.']],
    q: [
      ['¿Qué representa el modelado funcional?', 'La funcionalidad de la aplicación', ['La estructura de las clases', 'El orden de los mensajes', 'Los estados de un objeto'], 'Responde al «para qué».'],
      ['¿Puede ser un actor otro sistema software?', 'Sí, también es un actor', ['No, solo las personas', 'Solo si es una base de datos', 'Solo si está incluido en el sistema'], 'Los actores son usuarios, entidades físicas o jurídicas, software, etc.']] },

  { id: 'proceso-dcu', t: 'Cómo se elabora un DCU',
    i: pasos(['Identificar los <b>actores</b>.', 'Identificar las <b>funciones principales</b>.', 'Analizar la funcionalidad buscando elementos <b>comunes y opcionales</b>.', '<b>Clasificar y estructurar</b> la funcionalidad.', 'Hacer la <b>especificación</b> de los casos de uso: explicar su flujo.']) +
      `<p>Al clasificar funciones se agrupan de forma lógica y se separan en <b>principales y secundarias</b>, <b>comunes</b> (forman parte de las principales), <b>obligatorias y opcionales</b>.</p>` +
      truco('Las comunes y obligatorias acabarán siendo <code>«include»</code>. Las opcionales, <code>«extend»</code>.'),
    g: { k: 'ord', t: 'Ordena los pasos', items: ['Identificar actores', 'Identificar funciones principales', 'Buscar elementos comunes y opcionales', 'Clasificar y estructurar', 'Especificar los casos de uso'] },
    c: [['Di los 5 pasos para elaborar un DCU.', '1. Actores. 2. Funciones principales. 3. Elementos comunes y opcionales. 4. Clasificar y estructurar. 5. Especificar los CU.']],
    q: [
      ['¿Por dónde se empieza un DCU?', 'Por los actores', ['Por las funciones principales', 'Por la especificación', 'Por los elementos opcionales'], 'Primero quién, después qué.'],
      ['¿Cuál es el último paso de un DCU?', 'La especificación de los casos de uso', ['La clasificación de funciones', 'La identificación de actores', 'La búsqueda de elementos comunes'], 'Primero el diagrama, después la explicación de su flujo.']] },

  { id: 'nombres-cu', t: 'Cómo se nombran',
    i: `<p>El nombre de un caso de uso refleja <b>un objetivo</b>. Tiene que ser corto, simple y claro, en <b>voz activa y presente</b>.</p>`,
    g: { k: 'cla', t: '¿Buen nombre para un caso de uso?', cats: ['Bueno', 'Malo'], items: [['Reservar mesa', 0], ['La mesa fue reservada', 1], ['Pagar pedido', 0], ['Gestión de cosas varias del usuario', 1], ['Consultar saldo', 0], ['Se enviarán los correos', 1]] },
    c: [['¿Cómo debe ser el nombre de un caso de uso?', 'Reflejar el objetivo, ser corto, simple y claro, y estar en voz activa y presente.']],
    q: [['¿Cuál es el mejor nombre para un caso de uso?', 'Cancelar reserva', ['La reserva es cancelada', 'Cancelación futura de una reserva hecha', 'Reservas'], 'Corto, activo, presente y con un objetivo claro.']] },

  { id: 'include-extend', t: 'Include y extend',
    i: `<p>Es la confusión clásica del examen. Las dos son flechas <b>discontinuas</b>, pero apuntan en sentido contrario.</p>`,
    d: [['«include»', 'El CU incluido es necesario para que exista el principal. La flecha sale del principal y apunta al incluido.'], ['«extend»', 'El CU es una funcionalidad extra, no necesaria. La flecha sale del extra y apunta al principal.']],
    x: dib(D.dcu, 'Hacer pedido <b>incluye</b> identificarse: siempre ocurre. Aplicar cupón <b>extiende</b> hacer pedido: solo a veces.') +
      truco('Lee la flecha en voz alta. «Hacer pedido <b>incluye</b> identificarse». «Aplicar cupón <b>extiende</b> hacer pedido». Si la frase suena bien, la flecha está bien.'),
    g: { k: 'cla', t: 'Respecto al caso principal, ¿include o extend?', cats: ['«include»', '«extend»'], items: [['Sacar dinero: introducir el PIN', 0], ['Sacar dinero: imprimir recibo', 1], ['Comprar billete: elegir destino', 0], ['Comprar billete: añadir seguro de viaje', 1], ['Publicar foto: seleccionar foto', 0], ['Publicar foto: etiquetar amigos', 1]] },
    q: [
      ['¿Hacia dónde apunta la flecha <code>«extend»</code>?', 'Al caso de uso principal', ['Al caso de uso opcional', 'Al actor', 'A los dos casos de uso'], 'Sale del extra y llega al que extiende.'],
      ['Un CU es imprescindible para otro. ¿Qué relación es?', '<code>«include»</code>, desde el principal', ['<code>«extend»</code>, desde el principal', '<code>«include»</code>, desde el incluido', 'Generalización'], 'La flecha sale del principal hacia el incluido.'],
      ['¿Qué tienen en común include y extend?', 'La flecha discontinua', ['El sentido de la flecha', 'Que ambos son obligatorios', 'Que ambos son opcionales'], 'Se distinguen por el estereotipo y el sentido.']] },

  { id: 'generalizacion', t: 'Generalización y casos abstractos',
    i: `<p>Los casos de uso también heredan. «Añadir contribución» puede ser <b>responder a una tarea</b> o <b>publicar en el foro</b>.</p>`,
    x: dib(D.gen, 'Añadir contribución es abstracto: siempre se hace mediante uno de los otros dos.') ,
    d: [['Caso de uso abstracto', 'No se puede realizar por sí mismo, solo a través de sus casos concretos. Por ejemplo, «añadir contribución».']],
    q: [['¿Por qué «añadir contribución» es un caso de uso abstracto?', 'Porque siempre se hace a través de uno de sus casos concretos', ['Porque es opcional', 'Porque no lo usa ningún actor', 'Porque incluye otros casos de uso'], 'No se puede añadir una contribución que no sea ni respuesta ni post.']] },

  { id: 'crud', t: 'CRUD y report',
    i: `<p>En lugar de cuatro casos de uso para añadir, ver, editar y eliminar un contacto, se pone uno solo: <code>«CRUD» Contacto</code>.</p>`,
    d: [['«CRUD»', 'Estereotipo que agrupa crear, leer, actualizar y eliminar (Create, Read, Update, Delete) en un único caso de uso.'], ['«report»', 'Estereotipo para un caso de uso que es una lista. Por ejemplo, Pedidos devueltos o Alumnos aprobados.']],
    x: ojo('El nombre de un CRUD <b>no es un verbo</b>: es el nombre de la cosa. Es la excepción a la regla de los nombres.') +
      `<p>Si no se permiten las cuatro operaciones, se usan variantes: <code>CR</code>, <code>CU</code>, <code>CUD</code>, <code>RUD</code>… También se podría generalizar con un caso abstracto, pero el CRUD evita crear varios casos de uso.</p>`,
    q: [
      ['¿Cuál es el nombre correcto?', '«CRUD» Contacto', ['«CRUD» Gestionar contacto', '«CRUD» Crear contacto', '«CRUD» Editar y borrar contacto'], 'En los CRUD el nombre es el de la cosa, sin verbo.'],
      ['Un CU muestra la lista de alumnos aprobados. ¿Qué estereotipo lleva?', '<code>«report»</code>', ['<code>«CRUD»</code>', '<code>«include»</code>', '<code>«history»</code>'], 'Report es para listas.'],
      ['Un recurso se puede crear y leer, pero no modificar ni borrar. ¿Qué pones?', '<code>«CR»</code>', ['<code>«CRUD»</code>', '<code>«RUD»</code>', '<code>«CU»</code>'], 'Create y Read.']] },

  { id: 'especificacion-cu', t: 'La especificación de un caso de uso',
    i: `<p>Tras el diagrama, cada caso de uso se describe en una <b>tabla</b>. Siempre lleva nombre, descripción y flujo normal. Lo demás se añade cuando hace falta.</p>`,
    d: [
      ['Flujo normal', 'Los pasos del caso de uso cuando todo va como se espera.'],
      ['Precondiciones', 'Lo que tiene que cumplirse antes de poder realizar el caso de uso.'],
      ['Extensiones', 'Algo extra que se puede hacer. Por ejemplo, pagar en el momento en lugar de dejarlo pendiente.'],
      ['Variaciones', 'Caminos distintos para lo mismo, con pasos diferentes. Por ejemplo, pagar con tarjeta o en efectivo.'],
      ['Inclusiones', 'Un paso necesita otro caso de uso. El include debe estar también en el diagrama.'],
      ['Postcondiciones', 'Lo que tiene que suceder sí o sí después del caso de uso.'],
      ['Excepciones', 'Situaciones que suponen un problema, con los pasos para resolverlas.']],
    x: `<p>En un CRUD el flujo tiene <b>un solo paso</b>, elegir variante, y <b>cuatro variantes</b>: crear, visualizar, editar y eliminar.</p>`,
    g: { k: 'cla', t: 'Caso de uso: comprar una entrada de cine', cats: ['Precondición', 'Extensión', 'Variación', 'Postcondición', 'Excepción'], items: [['Hay sesiones disponibles', 0], ['Pagar con tarjeta o con Bizum', 2], ['La tarjeta es rechazada', 4], ['La butaca queda marcada como ocupada', 3], ['Añadir palomitas al pedido', 1], ['Se cae la conexión con el banco', 4]] },
    q: [
      ['«Pagar con tarjeta o en efectivo» es un ejemplo de…', 'Variación', ['Extensión', 'Excepción', 'Precondición'], 'Mismo objetivo, distintos caminos.'],
      ['¿Qué partes tiene siempre la especificación de un caso de uso?', 'Nombre, descripción y flujo normal', ['Nombre, precondiciones y excepciones', 'Actor, variaciones y postcondiciones', 'Descripción, extensiones e inclusiones'], 'El resto se añade solo cuando aplica.'],
      ['¿Cuántos pasos tiene el flujo de un CRUD?', 'Uno: elegir variante', ['Cuatro: uno por operación', 'Dos: elegir y confirmar', 'Ninguno'], 'Las cuatro operaciones son sus variantes.']] }
]},

{ n: 3, t: 'Modelos del software', r: 'Cuatro formas de mirar un mismo sistema.', s: [
  { id: 'utilidad-modelos', t: 'Para qué sirven los modelos',
    i: `<p>Modelar es quedarse con <b>lo más importante</b> del sistema y omitir los detalles innecesarios. Los modelos tienen tres usos:</p>`,
    d: [
      ['Documentar el sistema', 'Los modelos pueden ser incompletos (uno por cada parte), pero deben ser correctos: buena notación y descripción precisa.'],
      ['Derivar los requisitos', 'Estimulan la discusión entre los ingenieros que intervienen en el desarrollo.'],
      ['Implementar nuevos sistemas', 'Los modelos se usan como base para el código.'],
      ['Objetivo del modelado', 'Obtener representaciones que recojan las características más importantes del sistema, omitiendo detalles innecesarios.']],
    x: tabla(['Modelo', 'Para qué sirve'], [['Del sistema existente', 'Aclara lo que hace, permite discutir sus fortalezas y debilidades, y conduce a los requisitos del nuevo.'], ['Del sistema nuevo', 'Explica los requisitos, permite discutir propuestas de diseño y documenta de cara a la implementación.']]),
    q: [
      ['Al documentar un sistema, los modelos…', 'Pueden ser incompletos, pero deben ser correctos', ['Deben ser completos y correctos', 'Pueden ser incorrectos si son completos', 'No necesitan notación estándar'], 'Se pueden hacer modelos de cada parte por separado.'],
      ['¿Para qué se modela un sistema que ya existe?', 'Para ver sus fortalezas y debilidades', ['Para generar su código', 'Para calcular su precio', 'Para sustituir a las pruebas'], 'Eso lleva a los requisitos del sistema nuevo.']] },

  { id: 'perspectivas', t: 'Las cuatro perspectivas',
    i: `<p>Un sistema se puede mirar desde cuatro sitios. Cada mirada tiene sus diagramas. Si te aprendes esta tabla, tienes medio tema.</p>` +
      tabla(['Perspectiva', 'Pregunta', 'Diagramas'], [['Externa', '¿Qué hay alrededor?', 'Contexto'], ['Interacción', '¿Quién habla con quién?', 'Casos de uso, secuencia'], ['Estructural', '¿Cómo está organizado?', 'Clases, componentes'], ['Comportamiento', '¿Qué pasa cuando…?', 'Actividades, estados']]) +
      truco('<b>EIEC</b>: fuera (externa), entre (interacción), dentro (estructural), en marcha (comportamiento).'),
    g: { k: 'cla', t: '¿A qué perspectiva pertenece?', cats: ['Externa', 'Interacción', 'Estructural', 'Comportamiento'], items: [['Diagrama de secuencia', 1], ['Diagrama de clases', 2], ['Diagrama de contexto', 0], ['Diagrama de estados', 3], ['Diagrama de casos de uso', 1], ['Diagrama de actividades', 3], ['Diagrama de componentes', 2]] },
    c: [['¿Cuáles son las cuatro perspectivas de un sistema?', 'Externa, de interacción, estructural y de comportamiento.']],
    q: [['¿Qué pareja es correcta?', 'Estados, comportamiento', ['Clases, interacción', 'Secuencia, estructural', 'Contexto, comportamiento'], 'Los estados muestran cómo reacciona el sistema.']] },

  { id: 'externa', t: 'Perspectiva externa',
    i: `<p>Lo primero es decidir <b>dónde están las fronteras</b>: qué hace el sistema y qué debe proporcionar su entorno. Después se definen el contexto y las dependencias. El entorno puede incluir otros sistemas que dan o reciben datos.</p>`,
    x: fig('contexto', 'El sistema (MHC-PMS), en el centro, y todos los sistemas externos con los que se relaciona.'),
    d: [['Diagrama de contexto', 'Muestra las entidades externas que interactúan con el sistema. Es un flujo de datos de alto nivel: visión completa, sin detalles.']],
    c: [['¿Qué se decide primero en la perspectiva externa?', 'Las fronteras del sistema: qué incluye y qué proporciona su entorno.']],
    q: [
      ['¿Qué se decide primero al especificar la perspectiva externa?', 'Las fronteras del sistema', ['Los estados del sistema', 'Las clases principales', 'El lenguaje de programación'], 'Después vienen el contexto y las dependencias.'],
      ['¿Qué muestra un diagrama de contexto?', 'Las entidades externas que interactúan con el sistema', ['Los métodos de cada clase', 'El orden de los mensajes', 'Los pasos de un caso de uso'], 'Da la visión completa, sin entrar en detalles.']] },

  { id: 'interaccion', t: 'Perspectiva de interacción',
    i: `<p>Hay tres niveles de interacción, y cada uno ayuda a algo distinto:</p>` +
      tabla(['Quién interactúa', 'Ayuda a'], [['El usuario con el sistema', 'Identificar los requisitos del usuario'], ['El sistema con otros sistemas', 'Detectar problemas de comunicación'], ['Los componentes entre sí', 'Comprobar si la estructura alcanza el rendimiento y la confiabilidad requeridos']]),
    x: fig('secuencia', 'Diagrama de secuencia: el tiempo avanza hacia abajo y las flechas son mensajes. <code>loop</code> se repite y <code>opt</code> es opcional.', 'mini'),
    d: [['Diagrama de secuencia', 'Muestra la interacción entre componentes a lo largo del tiempo, como paso de mensajes entre objetos o actores.']],
    c: [['Modelar la interacción del usuario, ¿a qué ayuda y con qué diagrama se hace?', 'Ayuda a identificar los requisitos del usuario. Se hace con el diagrama de casos de uso.'], ['Modelar la interacción entre componentes, ¿a qué ayuda?', 'A comprobar si la estructura permite alcanzar el rendimiento y la confiabilidad requeridos.']],
    q: [
      ['¿Qué diagrama destaca el orden temporal de los mensajes?', 'Diagrama de secuencia', ['Diagrama de clases', 'Diagrama de contexto', 'Diagrama de componentes'], 'El tiempo va de arriba abajo.'],
      ['Modelar la interacción con otros sistemas ayuda a…', 'Identificar problemas de comunicación', ['Identificar requisitos del usuario', 'Definir las clases', 'Elegir el ciclo de vida'], 'Los requisitos del usuario salen de modelar la interacción del usuario.']] },

  { id: 'estructural', t: 'Perspectiva estructural',
    i: `<p>Muestra la <b>organización</b> del sistema: sus componentes y las relaciones entre ellos.</p>`,
    d: [['Modelo estructural estático', 'Muestra la estructura del diseño. Diagrama de clases.'], ['Modelo estructural dinámico', 'Muestra la organización mientras el sistema se ejecuta. Diagrama de componentes.']],
    q: [['Según tus apuntes, ¿qué diagrama estructural es dinámico?', 'El de componentes', ['El de clases', 'El de estados', 'El de contexto'], 'El de clases es estático. El de estados es dinámico, pero de comportamiento.']] },

  { id: 'comportamiento', t: 'Perspectiva de comportamiento',
    i: `<p>Son modelos <b>dinámicos</b>: qué ocurre cuando el sistema responde a un <b>estímulo</b> del entorno.</p>`,
    d: [['Diagrama de actividades', 'Muestra con más detalle los pasos de un caso de uso. Las actividades pueden ser secuenciales, ramificadas o concurrentes.'], ['Diagrama de estados', 'Representa todos los estados posibles y las transiciones entre ellos.'], ['Estado', 'Cada combinación de información que puede tener un objeto.']],
    x: dib(D.estados, 'Un pedido como ejemplo: las cajas son estados y las flechas, transiciones.'),
    q: [
      ['¿Cómo pueden ser las actividades de un diagrama de actividades?', 'Secuenciales, ramificadas o concurrentes', ['Privadas, públicas o protegidas', 'Estáticas o dinámicas', 'Obligatorias o inmutables'], 'Una tras otra, con decisiones, o en paralelo.'],
      ['Quieres ver un caso de uso con más detalle, paso a paso. ¿Qué usas?', 'Diagrama de actividades', ['Diagrama de estados', 'Diagrama de clases', 'Diagrama de contexto'], 'El de estados sigue a un objeto; el de actividades, a un proceso.']] }
]}
];

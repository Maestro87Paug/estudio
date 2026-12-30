/* Contenido de los temas 1 a 3.
   Cada sección:
     id  identificador (también es el enlace: #id)
     t   título
     i   explicación (HTML)
     d   definiciones [término, definición] -> cada una es también una tarjeta
     x   HTML después de las definiciones (figuras, notas)
     g   juego
     c   tarjetas extra [pregunta, respuesta]
   Las preguntas están todas en cuestionario.js. */

const fig = (n, pie, extra = '') =>
  `<figure class="${extra}"><button type="button" data-zoom="${n}" aria-label="Ampliar: ${pie.replace(/<[^>]+>|"/g, '')}"><img src="img/${n}.webp" alt="${pie.replace(/<[^>]+>|"/g, '')}" loading="lazy"></button><figcaption>${pie}</figcaption></figure>`;
const dib = (svg, pie) => `<figure class="dib">${svg}<figcaption>${pie}</figcaption></figure>`;
const ojo = h => `<aside class="ojo"><b>Ojo</b><p>${h}</p></aside>`;
const truco = h => `<aside class="truco"><b>Truco</b><p>${h}</p></aside>`;
const extra = h => `<aside class="extra"><b>Para saber más</b><p>${h}</p></aside>`;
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
  actores: svg(480, 250, 'BookApp con el cliente como actor principal y el operador de tarjetas como actor secundario',
    `<rect x="120" y="8" width="230" height="230"/><text x="235" y="32">BookApp</text>` + elip(235, 86, 92, 'Realizar pedido') + elip(235, 180, 92, 'Pagar pedido') +
    actor(48, 82, 'Cliente') + lin('M72 112L143 90M72 122L145 172') + actor(420, 130, 'Operador') + lin('M327 178L396 166') + `<text class="fin" x="420" y="112">«system»</text>`),
  genact: svg(480, 326, 'Jefe y Comercial heredan de Empleado; Empleado ve ofertas, Jefe publica ofertas y Comercial registra ventas',
    actor(240, 12, 'Empleado') + elip(392, 40, 82, 'Ver ofertas') + lin('M264 42H310') +
    actor(120, 154, 'Jefe') + actor(360, 154, 'Comercial') + lin('M120 144V128H360V144M240 128V112') + lin('M240 94l-9 17h18z', 'hueco') +
    elip(120, 292, 92, 'Publicar oferta') + elip(360, 292, 92, 'Registrar venta') + lin('M120 246V265M360 246V265')),
  componentes: svg(480, 120, 'La tienda necesita una interfaz que ofrece el inventario',
    caja(6, 38, 140, 56, 'Tienda') + caja(334, 38, 140, 56, 'Inventario') + lin('M146 66H226M254 66H334') + lin('M240 52a14 14 0 0 0 0 28') + `<circle cx="246" cy="66" r="8"/><text class="fin" x="240" y="34">buscar libro</text><text class="fin" x="186" y="100">necesita</text><text class="fin" x="294" y="100">ofrece</text>`),
  actividades: svg(480, 190, 'Actividades de una compra: elegir libro, comprobar si hay stock y pagar o avisar',
    `<circle class="lleno" cx="14" cy="95" r="7"/>` + lin('M21 95H36M29 90l7 5-7 5') + `<rect x="38" y="72" width="126" height="46" rx="16"/><text x="101" y="100">Elegir libro</text>` + lin('M164 95H190M183 90l7 5-7 5') +
    lin('M210 75l20 20-20 20-20-20z') + lin('M210 75V32H284M277 27l7 5-7 5M210 115V158H284M277 153l7 5-7 5') + `<text class="fin" x="246" y="24">hay stock</text><text class="fin" x="246" y="178">no hay</text>` +
    `<rect x="286" y="9" width="110" height="46" rx="16"/><text x="341" y="37">Pagar</text><rect x="286" y="135" width="110" height="46" rx="16"/><text x="341" y="163">Avisar</text>` +
    lin('M396 32H452V80M447 73l5 7 5-7M396 158H452V110M447 117l5-7 5 7') + `<circle cx="452" cy="95" r="12"/><circle class="lleno" cx="452" cy="95" r="6"/>`),
  burndown: svg(480, 200, 'Gráfico burndown: las horas pendientes bajan día a día hasta llegar a cero',
    lin('M50 14V160H460') + lin('M50 30L440 160', 'dis') + lin('M50 30L98 40 146 72 194 78 242 104 290 106 338 134 386 146 440 160') +
    `<text class="fin iz" x="58" y="20">horas pendientes</text><text class="fin" x="255" y="186">días del sprint</text>`),
  agenda: svg(480, 300, 'Diagrama de clases de la agenda',
    `<rect x="150" y="6" width="170" height="50"/><text class="fin" x="235" y="25">«control»</text><text x="235" y="45">AgendaManager</text>` +
    caja(170, 112, 124, 42, 'Contact', 'it') + caja(6, 112, 96, 42, 'Address') + caja(380, 112, 94, 42, 'Group') + caja(306, 196, 90, 38, 'Member') + caja(66, 250, 100, 40, 'Person') + caja(190, 250, 106, 40, 'Company') +
    lin('M216 72V112M282 72V90H427V112M154 133H102M294 133H364') + lin('M216 56l8 8-8 8-8-8zM282 56l8 8-8 8-8-8zM170 133l-8-8-8 8 8 8z', 'lleno') + lin('M380 133l-8-8-8 8 8 8z', 'hueco') +
    lin('M345 133V196', 'dis') + lin('M232 172V212H116V250M232 212V250') + lin('M232 154l-10 18h20z', 'hueco') +
    `<text class="fin" x="204" y="104">*</text><text class="fin" x="416" y="104">*</text><text class="fin" x="112" y="126">1</text><text class="fin" x="306" y="126">*</text><text class="fin" x="354" y="126">*</text>`),
  estados: svg(480, 110, 'Estados de un pedido: pendiente, pagado, enviado',
    `<circle class="lleno" cx="14" cy="55" r="7"/>` + lin('M21 55H46') +
    `<rect x="48" y="33" width="112" height="44" rx="14"/><text x="104" y="60">Pendiente</text><rect x="214" y="33" width="90" height="44" rx="14"/><text x="259" y="60">Pagado</text><rect x="362" y="33" width="100" height="44" rx="14"/><text x="412" y="60">Enviado</text>` +
    lin('M160 55H212M205 50l7 5-7 5M304 55H360M353 50l7 5-7 5') + `<text class="fin" x="187" y="26">pagar</text><text class="fin" x="333" y="26">enviar</text>`)
};

const TEMAS = [
{ n: 1, t: 'Modelado conceptual', r: 'Qué elementos hay en el sistema: diagramas de clases en UML.', s: [
  { id: 'poo', t: 'Los pilares de la POO',
    i: `<p>Todo el tema se apoya en la programación orientada a objetos. Si dominas estas ocho palabras, el diagrama de clases sale solo.</p>`,
    d: [
      ['Abstracción', 'Quedarse solo con las características esenciales de un objeto y con su comportamiento.'],
      ['Encapsulamiento', 'Reunir en una misma entidad los datos y los métodos que operan sobre ellos. Aumenta la cohesión.'],
      ['Ocultación de información', 'Proteger las propiedades de un objeto para que no las modifique quien no tenga permiso. Por eso los atributos suelen ser privados.'],
      ['Modularidad', 'Dividir la aplicación en partes más pequeñas (módulos), lo más independientes posible entre sí.'],
      ['Polimorfismo', 'Un mismo nombre, comportamientos distintos: se ejecuta el del objeto que se esté usando.'],
      ['Herencia', 'Mecanismo que permite definir clases nuevas a partir de otras ya existentes.'],
      ['Clase', 'Un tipo de objeto: las características que comparten todas sus instancias. Por ejemplo, «coche».'],
      ['Objeto', 'Una instancia de una clase, con valores particulares. Por ejemplo, el coche azul de Marcos. Tiene métodos, atributos y un identificador.']],
    x: truco('<b>Encapsular</b> es agrupar. <b>Ocultar</b> es proteger. Van juntas, pero no son lo mismo.') },

  { id: 'modelo-conceptual', t: 'Para qué sirve un modelo conceptual',
    i: `<p>Antes de programar hay que <b>identificar las necesidades y las restricciones</b>, y reflejarlas en un modelo. El modelo conceptual responde a una pregunta: <b>¿qué elementos hay?</b></p><p>Se dibuja con el <b>diagrama de clases</b>. Ayuda a entender lo que necesita el cliente y a diseñar la solución.</p>`,
    x: truco('Piensa en una navaja suiza. <b>Diagrama de clases:</b> qué elementos hay (tijeras, lima, lupa). <b>Casos de uso:</b> para qué se usa (cortar, limar, ampliar).'),
    d: [['Modelado conceptual', 'Representa un conjunto de conceptos interrelacionados que describen un dominio o un sistema. Muestra qué elementos hay.']],
    c: [['¿Con qué diagrama se representa el modelo conceptual?', 'Con el diagrama de clases.'], ['¿Qué hay que identificar antes de desarrollar una aplicación?', 'Las necesidades y las restricciones, para crear un modelo que las refleje.']] },

  { id: 'clase-uml', t: 'Una clase en UML',
    i: `<p>Una clase es un rectángulo con tres partes, siempre en este orden: <b>nombre</b>, <b>atributos</b> y <b>métodos</b>. No se explica qué hace cada método por dentro.</p>`,
    x: fig('rectangle', 'Azul: el nombre. Verde: los atributos. Rojo: los métodos.', 'mini') +
      `<p>Tipos básicos de atributos: <code>Integer</code>, <code>String</code>, <code>Boolean</code>, <code>Real/Float</code> y <code>UnlimitedNatural</code>.</p>` +
      extra('<code>UnlimitedNatural</code> es un número natural que también puede valer «sin límite», escrito <code>*</code>. Es lo que se usa para el máximo de una multiplicidad.') +
      `<h3>Cómo se escriben los nombres</h3>` + tabla(['Qué', 'Estilo', 'Ejemplo'], [['Clases', 'PascalCase: empieza en mayúscula', '<code>UserAccount</code>'], ['Atributos y métodos', 'camelCase: empieza en minúscula', '<code>firstName</code>, <code>calculateTax()</code>']]) +
      `<p>Una <b>instancia</b> se dibuja igual, pero con el nombre subrayado y los atributos con valor: <code><u>customer1: sales::Customer</u></code>. Delante de <code>::</code> va el <b>paquete</b>.</p>`,
    d: [['«primitive»', 'Tipo simple definido por ti, con sus propias reglas. Por ejemplo, un ISBN que sabe si es válido. Su método isValid() se llama en el constructor y en el set.'], ['«dataType»', 'Tipo formado por varios datos que se identifica por sus valores. Por ejemplo, una dirección: calle, número y ciudad.'], ['PascalCase', 'Cada palabra empieza en mayúscula. Se usa en los nombres de clase.'], ['camelCase', 'Como PascalCase, pero la primera letra va en minúscula. Se usa en atributos y métodos.']],
    c: [['¿Cuáles son las tres partes de una clase en UML, en orden?', 'Nombre, atributos y métodos.'], ['Di los tipos básicos de atributos.', 'Integer, String, Boolean, Real/Float y UnlimitedNatural.']] },

  { id: 'enumerados', t: 'Enumerados',
    i: `<p>Un enumerado es una lista cerrada de valores. Lleva el estereotipo <code>«enumeration»</code> y sus valores se escriben tal cual, <b>sin tipo</b>.</p><p>Si una clase tiene un atributo que toma valores del enumerado, el nombre del atributo se pone <b>en la flecha</b> que los une.</p>`,
    x: fig('employee', 'Employee tiene un atributo <code>afternoonShift</code> cuyo valor sale de Weekday.') +
      `<p>Cómo se lee: cada empleado tiene <b>exactamente un</b> turno (el 1 obliga, no permite 0) y un mismo día puede ser el turno de <b>muchos</b> empleados.</p>` +
      ojo('Tus apuntes traducen <code>afternoonShift</code> como «turno de noche». Es el turno de <b>tarde</b>.') +
      `<p>También se puede poner como un atributo normal, <code>afternoonShift: Weekday</code>. Las dos formas valen lo mismo.</p>`,
    d: [['Enumerado', 'Conjunto cerrado de valores, con el estereotipo «enumeration». Los valores se escriben sin tipo.']],
    c: [['¿Qué implica poner un 1 en la multiplicidad?', 'Que es obligatorio: no existe la opción de 0.']] },

  { id: 'atributos', t: 'Anatomía de un atributo',
    i: `<p>Un atributo puede llevar mucha información en una sola línea. Léela por piezas:</p>
      <div class="anat"><span><code>«unique»</code>estereotipo</span><span><code>-</code>visibilidad</span><span><code>address</code>nombre</span><span><code>[0..2]</code>multiplicidad</span><span><code>: Address</code>tipo</span></div>
      <p>También se puede dar un <b>valor inicial</b> con un igual: <code>+numero: Integer = 25</code>.</p><p>Si el valor <b>se calcula</b> a partir de otros, el atributo es <b>derivado</b> y lleva una barra delante: <code>+/benefit: Money = price - cost</code>.</p>`,
    d: [
      ['-', 'Visibilidad privada.'], ['~', 'Visibilidad de paquete.'], ['+', 'Visibilidad pública.'], ['#', 'Visibilidad protegida (protected).'],
      ['«unique»', 'Estereotipo: el valor del atributo no se repite.'],
      ['«immutable»', 'Estereotipo: el atributo no puede cambiar.'],
      ['Atributo estático', 'Tiene el mismo valor para todas las instancias de la clase. Va subrayado.'],
      ['Atributo derivado', 'Su valor se calcula a partir de otros. Lleva una barra delante: /benefit.'],
      ['address[2]', 'El atributo contiene exactamente 2 elementos.'],
      ['address[0..2]', 'El atributo puede contener 0, 1 o 2 elementos.']],
    x: truco('La visibilidad sigue la misma regla que al programar: <b>lo más restrictiva posible</b>, para proteger los datos. Y el estereotipo siempre va <b>antes</b> de la visibilidad.') },

  { id: 'herencia', t: 'Herencia y polimorfismo',
    i: `<p>La herencia es una flecha con la <b>punta sin rellenar</b> que va <b>del hijo al padre</b>.</p>`,
    x: dib(D.herencia, 'Círculo y Rectángulo heredan de Figura. Figura está en cursiva porque es abstracta.') +
      `<p>Subir hacia el padre es <b>generalizar</b>: sacar lo común. Bajar hacia los hijos es <b>especializar</b>. El padre no tiene por qué ser abstracto: también se hereda de clases normales.</p><p>El <b>polimorfismo</b> se ve en qué métodos repiten los hijos: si un hijo <b>sobrescribe</b> un método, se vuelve a poner en él. Si no aparece, se sobreentiende que lo hereda tal cual.</p>`,
    d: [['Clase abstracta', 'Clase de la que no se pueden crear instancias. Su nombre va en cursiva.'], ['Método abstracto', 'El padre lo declara, en cursiva, y cada hijo lo escribe a su manera. Por ejemplo, confirm() en un pago con tarjeta y en uno con PayPal.'], ['Flecha de herencia', 'Punta sin rellenar, desde la clase hija hacia la clase padre.']],
    c: [['¿Cuándo se escribe en la clase hija un método que ya tiene el padre?', 'Solo cuando la hija lo sobrescribe, es decir, cuando se comporta de forma distinta.']] },

  { id: 'multiplicidad', t: 'Multiplicidad en las relaciones',
    i: `<p>La multiplicidad dice cuántos objetos de una clase se relacionan con uno de la otra. La regla de oro: <b>mira el extremo contrario</b>.</p><p>Para saber cuántos B tiene un A, lee el número que está <b>pegado a B</b>. Pruébalo:</p>`,
    g: { k: 'mult' },
    x: ojo('La multiplicidad se decide en un <b>estado estable</b>, cuando el sistema ya está en marcha. No cuenta el momento en que acabas de crear el objeto.'),
    d: [['*', 'Todos los que quiera, incluido ninguno.'], ['1..*', 'Uno o más: como mínimo uno.'], ['0..2', 'Desde 0 hasta 2.'], ['«,» en una multiplicidad', 'Significa «o». Por ejemplo, 1,3 es uno o tres.'], ['«..» en una multiplicidad', 'Significa «desde… hasta».']],
    c: [['A está unida a B. ¿Qué extremo miras para saber cuántos B puede tener A?', 'El extremo de B, el contrario.']] },

  { id: 'roles', t: 'Roles',
    i: `<p>Un rol es el papel que juega una clase en la relación. Se escribe en el extremo de <b>quien lo asume</b>.</p>`,
    x: fig('roles', 'Una persona puede ser <code>owner</code> de muchos coches, y muchas personas pueden ser <code>driver</code> de muchos coches.') +
      `<p>Piensa en <b>profesiones</b>: un rol es un sustantivo, nunca una frase ni un verbo. Si el rol no aporta nada al nombre de la clase, no se pone.</p>` +
      `<h3>Rol o nombre de la asociación</h3><p>También se puede poner un verbo <b>en el centro</b> de la línea, con un triángulo que indica cómo se lee: <code>User borrows ▶ Book</code>. Es el nombre de la asociación, no un rol. Los roles suelen dar más información: <code>borrower</code> y <code>borrowed</code>. Evita la voz pasiva («is borrowed»).</p>`,
    g: { k: 'cla', t: '¿Vale como nombre de rol?', cats: ['Válido', 'No válido'], items: [['borrower', 0], ['borrows', 1], ['employee', 0], ['works for', 1], ['driver', 0], ['belongs to', 1], ['owner', 0], ['contains', 1], ['this is borrowed by', 1], ['employer', 0]] },
    c: [['¿Qué forma debe tener el nombre de un rol?', 'Un sustantivo, como una profesión (owner, driver, employee). Nunca un verbo o una frase como «belongs to».'], ['¿En qué extremo se escribe un rol?', 'En el de la clase que lo asume.']] },

  { id: 'navegabilidad', t: 'Navegabilidad y autoasociación',
    i: `<p>Una relación puede ser una línea simple o una flecha que indica <b>en qué sentido</b> se puede acceder. Una <b>x</b> en un extremo prohíbe llegar a esa clase desde la otra. Con punta en ambos lados, se navega en los dos sentidos.</p>`,
    x: fig('navegabilidad', 'Employee puede acceder a Contract, pero Contract no puede acceder a Employee: la x está en su lado.') +
      tabla(['Trazo', 'Qué significa'], [['Línea sin puntas', 'No se dice nada de la navegabilidad'], ['Una punta', 'Se llega a la clase de la punta'], ['Dos puntas', 'Se navega en los dos sentidos'], ['x y punta', 'Se llega a un lado y se prohíbe el otro'], ['x en los dos lados', 'Nadie llega a nadie: no tiene sentido']]) +
      `<p>Una clase también puede asociarse <b>consigo misma</b>: contiene como atributo otra instancia de su misma clase, o una colección de ellas si la multiplicidad lo dice.</p>` +
      dib(D.auto, 'Autoasociación: un empleado puede tener un jefe, que también es un empleado.'),
    d: [['x en un extremo de la relación', 'La otra clase no puede acceder a la clase que tiene la x.'], ['Autoasociación', 'Una clase asociada consigo misma: tiene como atributo una o varias instancias de su propia clase.']] },

  { id: 'restricciones', t: 'Asociación, operación y restricciones',
    i: `<p>Una misma realidad se puede modelar de dos formas, <b>ambas correctas</b>: como una asociación («Person owns Car») o convirtiendo la operación en clase, con una <code>Sale</code> que tiene 1 persona y 1 o más coches.</p>`,
    x: fig('owns', 'Arriba, la asociación. Abajo, la operación convertida en clase.') +
      `<p>Cuando una condición no se puede dibujar, se añade una <b>restricción</b>: una nota con la esquina doblada, unida con <b>líneas discontinuas</b> a las relaciones afectadas.</p>` +
      fig('restriccion', 'Un estudiante solo puede estar en una asignatura de su misma carrera.') +
      `<p>Las más habituales tienen nombre propio y se escriben junto a las asociaciones:</p>` + fig('k259', 'Con {xor}, cada pago corresponde a un ticket o a una suscripción.') +
      ojo('La restricción se aplica sobre la <b>asociación</b>, no sobre la multiplicidad.'),
    d: [['Restricción', 'Condición que debe cumplir una asociación. Va en una nota con la esquina doblada, unida con línea discontinua a las relaciones afectadas.'], ['{xor}', 'Entre dos asociaciones: se da una o la otra, nunca las dos. Un profesor supervisa un trabajo o lo evalúa.'], ['{subset}', 'Los de una asociación tienen que estar también en la otra. El presidente de una comisión es uno de sus miembros.']] },

  { id: 'agregacion', t: 'Agregación y composición',
    i: `<p>Las dos expresan <b>todo y parte</b>. La pregunta que las separa: <b>si desaparece el todo, ¿sobrevive la parte?</b></p>`,
    x: `<div class="dos">${dib(D.agregacion, '<b>Agregación</b>, rombo vacío. La camiseta y el gorro existen sin el conductor.')}${dib(D.composicion, '<b>Composición</b>, rombo relleno. Sin persona no hay cabeza ni cuerpo.')}</div>` +
      truco('Rombo <b>relleno</b>, unión fuerte. Rombo <b>vacío</b>, unión floja. El rombo va siempre pegado al <b>todo</b>.') +
      `<p>En ninguna de las dos se añade un atributo que contenga las partes: el propio rombo ya lo dice.</p>` +
      `<p>También se nota al <b>crear las partes</b>. En una agregación se añade algo que ya existía: un contacto a un grupo. En una composición, el todo crea la parte: el pedido crea sus líneas de pedido.</p>`,
    d: [['Agregación', 'Relación todo-parte en la que las partes existen como objetos independientes. Rombo sin rellenar en el extremo del todo. En inglés, <i>shared aggregation</i>.'], ['Composición', 'Relación todo-parte en la que las partes no existen sin el todo. Rombo relleno en el extremo del todo. En inglés, <i>composite aggregation</i>.']],
    g: { k: 'cla', t: '¿Agregación o composición?', cats: ['Agregación', 'Composición'], items: [['Persona y su cabeza', 1], ['Conductor y su gorro', 0], ['Pedido y sus líneas de pedido', 1], ['Equipo de fútbol y sus jugadores', 0], ['Edificio y sus habitaciones', 1], ['Playlist y sus canciones', 0]] } },

  { id: 'colecciones', t: 'Orden y repetición',
    i: `<p>Cuando hay varios elementos en un extremo, dos preguntas deciden el tipo: ¿<b>importa el orden</b>? ¿<b>se pueden repetir</b>? Añade canciones a la playlist y compara:</p>`,
    g: { k: 'colec' },
    d: [['{set}', 'Sin orden y sin repetidos. Es el valor por defecto si no se indica nada.'], ['{ordered}', 'Con orden y sin repetidos.'], ['{bag}', 'Sin orden y con repetidos.'], ['{sequence}', 'Con orden y con repetidos.']],
    x: ojo('Se indica en el extremo de la clase <b>que se ordena o se repite</b>. Una playlist con canciones ordenadas y repetidas lleva <code>{sequence}</code> junto a <b>Song</b>, no junto a Playlist.') +
      tabla(['Ejemplo de clase', 'Tipo', '¿Por qué?'], [['Estudiante y asignaturas', '{set}', 'No se matricula dos veces en la misma'], ['Polígono y vértices', '{ordered}', 'El orden da la forma'], ['Huésped y hoteles visitados', '{bag}', 'Puede volver al mismo hotel'], ['Playlist y canciones', '{sequence}', 'Suenan en orden y pueden repetirse']]) },

  { id: 'clase-control', t: 'La clase de control del sistema',
    i: `<p>Representa <b>al propio sistema</b>, que controla las demás clases. Se dibuja como un círculo con una punta de flecha encima, o como una clase normal con <code>«control»</code>.</p><p>El sistema se une a los conceptos <b>independientes</b>, los que existen por sí solos, como el cliente y el libro. A los demás se llega a través de ellos.</p>`,
    x: fig('bookapp', 'BookApp controla los clientes y los libros. Entre ellos se relacionan mediante reservas y pedidos.') +
      `<p>Aprovecha para repasar: el rombo relleno indica que un <code>OrderItem</code> no existe sin su <code>Order</code>.</p>`,
    d: [['Clase de control', 'Representa el sistema que controla las demás clases. En el ejemplo, BookApp gestiona clientes y libros.']] },

  { id: 'clase-asociacion', t: 'Clase de asociación e históricos',
    i: `<p>A veces la relación entre dos clases <b>tiene datos propios</b>. Un alumno resuelve un ejercicio, y lo que los une es una respuesta con su opción elegida. Esa relación se convierte en una <b>clase de asociación</b>, que cuelga de la línea con un trazo discontinuo.</p>`,
    x: fig('answer', 'Answer cuelga de la línea que une Student y Exercise.') +
      `<p>No es lo mismo que poner Answer en medio: aquí el estudiante <b>se relaciona con el ejercicio</b>, mediante una respuesta.</p>` +
      fig('distinto', 'Arriba, clase de asociación. Abajo, clase intermedia. No significan lo mismo.', 'mini') +
      ojo('Con la clase de asociación hay <b>una sola</b> Answer por cada pareja estudiante-ejercicio. Con la clase intermedia puede haber varias. Si quieres clase de asociación <b>y</b> repeticiones, añade <code>{bag}</code>: un usuario puede reservar dos veces el mismo libro.') +
      `<p>Los <b>históricos</b> se marcan con <code>«history»</code> en el extremo de la clase que forma parte del historial. Si una persona guarda las empresas en las que ha trabajado, va junto a <b>Company</b>.</p><p><code>«history» 0..1 job</code> resume dos asociaciones: el trabajo actual (<code>0..1 currentJob</code>) y los anteriores (<code>{sequence} * formerJob</code>).</p>`,
    d: [['Clase de asociación', 'Clase que representa la propia relación entre otras dos y tiene características propias. Se une a la línea con trazo discontinuo.'], ['«history»', 'Estereotipo que va en el extremo de la clase que formará parte de un historial de la otra.']] },

  { id: 'clases-modales', t: 'Clases de especificación y modales',
    i: `<p>Dos trucos para que cada clase guarde solo lo suyo.</p><p>En una biblioteca hay muchos ejemplares del mismo libro. El título y el ISBN se guardan una vez, en <code>Book</code>. Lo de cada ejemplar, su número y su estado, en <code>Copy</code>.</p>`,
    d: [['Clase de especificación', 'Guarda los datos comunes a muchos objetos iguales. Book (título, ISBN) describe a todas sus Copy.'], ['Clase modal', 'Clase que pasa por varios estados, guardados en un enumerado. Un pedido está en curso, terminado o pagado.']],
    x: `<p>Una factura solo tiene fecha de pago si está pagada. ¿Dónde se guarda ese dato?</p>` +
      tabla(['Solución', 'Resultado'], [['Atributos <code>«optional»</code> dentro de Invoice', '<b>Baja cohesión.</b> Hay datos que casi siempre están vacíos'], ['Una clase <code>Payment</code> aparte, unida por composición con 0..1', '<b>Fuerte cohesión y bajo acoplamiento.</b> Es la buena']]) +
      truco('Si un atributo solo tiene sentido en un estado, pide su propia clase.') },

  { id: 'uml-java', t: 'Del diagrama al código',
    i: `<p>Cada trazo del diagrama tiene su traducción en Java. Si dudas de qué significa algo, imagina el código.</p>` +
      tabla(['En el diagrama', 'En Java'], [
        ['Atributo privado <code>-</code>', '<code>private</code>'], ['Atributo estático (subrayado)', '<code>static</code>'], ['<code>«immutable»</code>', '<code>final</code>'],
        ['Enumerado', '<code>enum</code>'], ['Herencia', '<code>extends</code>'], ['Clase en cursiva', '<code>abstract class</code>'],
        ['Multiplicidad 1', 'Un atributo: <code>Person owner</code>'], ['Multiplicidad *', 'Una lista: <code>List&lt;Car&gt; cars</code>'],
        ['Autoasociación', 'Una lista de su propia clase'], ['Restricción', 'Un <code>if</code> en el método que añade']]),
    d: [['Herencia en Java', 'Palabra clave <code>extends</code>. Las interfaces usan <code>implements</code>.'], ['Implementar una composición', 'El todo contiene la colección de partes y un método para crearlas: hace el <code>new</code> él mismo.'], ['Implementar una agregación', 'El todo contiene la colección, pero recibe las partes ya creadas.']],
    x: `<pre><b>Agregación</b>
void addMember(Contact c) {
  contacts.add(c);
}

<b>Composición</b>
void addItem(Book b, int n) {
  items.add(<b>new</b> OrderItem(b, n));
}</pre>` },

  { id: 'proceso-conceptual', t: 'El proceso, paso a paso',
    i: pasos(['<b>Analizar</b> la información del dominio (glosario) y los requisitos.', 'Identificar posibles <b>clases</b> y <b>atributos</b>.', 'Identificar posibles <b>asociaciones</b> entre las entidades.', 'Construir el modelo de forma incremental e identificar las <b>multiplicidades</b>.', 'Identificar <b>clasificaciones</b>: entidades con propiedades comunes.', 'Identificar <b>agregaciones y composiciones</b>.', 'Añadir las <b>restricciones</b> que no se puedan dibujar.']) +
      truco('Va de lo grande a lo fino: entender, cajas, líneas, números, herencia, rombos, notas.'),
    g: { k: 'ord', t: 'Ordena el proceso de memoria', items: ['Analizar el dominio y los requisitos', 'Identificar clases y atributos', 'Identificar asociaciones', 'Construir el modelo y poner multiplicidades', 'Identificar clasificaciones', 'Identificar agregaciones y composiciones', 'Añadir restricciones'] },
    c: [['Di los 7 pasos del modelado conceptual.', '1. Analizar dominio y requisitos. 2. Clases y atributos. 3. Asociaciones. 4. Construir el modelo y multiplicidades. 5. Clasificaciones. 6. Agregaciones y composiciones. 7. Restricciones.']] },

  { id: 'chuleta-relaciones', t: 'Chuleta: todas las líneas',
    i: `<p>Seis trazos que tienes que reconocer de un vistazo. Pulsa cada uno:</p>`,
    g: { k: 'rel' } },

  { id: 'ejemplo-agenda', t: 'Ejemplo resuelto: la agenda',
    i: `<p>«Una agenda tiene contactos y grupos. Cada contacto es una <b>persona</b> o una <b>empresa</b>. Todos tienen teléfono, email y dirección. Un contacto puede estar en <b>varios grupos</b> y se guarda la <b>fecha</b> en que se añadió. El nombre del grupo no se puede cambiar.»</p><p>Intenta dibujarlo antes de mirar la solución.</p>`,
    x: `<details><summary>Ver la solución</summary>` + dib(D.agenda, 'Los contactos y los grupos pertenecen a la agenda. Member guarda la fecha.') +
      tabla(['Lo que dice el enunciado', 'Lo que se dibuja'], [
        ['Persona o empresa, con datos comunes', 'Contact abstracta con dos hijas'], ['Una dirección con calle, número, piso y ciudad', 'Clase Address, en composición con Contact'],
        ['Un contacto en varios grupos', 'Agregación con * en los dos lados'], ['La fecha en que se añadió', 'Member, clase de asociación con <code>date</code>'],
        ['El nombre no se puede cambiar', '<code>«immutable»</code> en el nombre de Group'], ['La agenda lo gestiona todo', 'AgendaManager con <code>«control»</code>']]) + `</details>` }
]},

{ n: 2, t: 'Modelado funcional', r: 'Para qué se usa el sistema: diagramas de casos de uso.', s: [
  { id: 'casos-de-uso', t: 'El diagrama de casos de uso',
    i: `<p>Si el diagrama de clases dice <b>qué hay</b>, el de casos de uso (DCU) dice <b>para qué sirve</b>: representa la funcionalidad de la aplicación.</p>`,
    x: dib(D.actores, 'Los actores son monigotes; los casos de uso, elipses. El rectángulo es el sistema.') +
      ojo('Un actor es un <b>rol</b>, no una persona concreta. Los actores siempre van <b>fuera</b> del rectángulo.') +
      extra('El rectángulo no lleva los pasos ni su orden: un diagrama de casos de uso no muestra secuencias.'),
    d: [['Diagrama de casos de uso (DCU)', 'Representa la funcionalidad de la aplicación: para qué se usa.'], ['Actor', 'Quien interactúa con el sistema: usuarios potenciales, entidades físicas o jurídicas, otro software… Se dibuja como un monigote.'], ['Caso de uso (CU)', 'Una funcionalidad del sistema. Se dibuja como una elipse.'], ['Actor principal', 'El que quiere conseguir algo con el sistema. Por ejemplo, el cliente que hace un pedido.'], ['Actor secundario', 'El que ayuda al sistema a completar un caso de uso. Por ejemplo, el operador de tarjetas. Si es un software, lleva «system».']] },

  { id: 'proceso-dcu', t: 'Cómo se elabora un DCU',
    i: pasos(['Identificar los <b>actores</b>.', 'Identificar las <b>funciones principales</b>.', 'Analizar la funcionalidad buscando elementos <b>comunes y opcionales</b>.', '<b>Clasificar y estructurar</b> la funcionalidad.', 'Hacer la <b>especificación</b> de los casos de uso: explicar su flujo.']) +
      `<p>Al clasificar funciones se agrupan de forma lógica y se separan en <b>principales y secundarias</b>, <b>comunes</b> (forman parte de las principales), <b>obligatorias y opcionales</b>.</p>` +
      truco('Las comunes y obligatorias acabarán siendo <code>«include»</code>. Las opcionales, <code>«extend»</code>.'),
    g: { k: 'ord', t: 'Ordena los pasos', items: ['Identificar actores', 'Identificar funciones principales', 'Buscar elementos comunes y opcionales', 'Clasificar y estructurar', 'Especificar los casos de uso'] },
    c: [['Di los 5 pasos para elaborar un DCU.', '1. Actores. 2. Funciones principales. 3. Elementos comunes y opcionales. 4. Clasificar y estructurar. 5. Especificar los CU.']] },

  { id: 'nombres-cu', t: 'Cómo se nombran',
    i: `<p>El nombre de un caso de uso refleja <b>un objetivo</b>. Tiene que ser corto, simple y claro, en <b>voz activa y presente</b>. No menciona al actor, y todos los nombres siguen el mismo estilo.</p>`,
    g: { k: 'cla', t: '¿Buen nombre para un caso de uso?', cats: ['Bueno', 'Malo'], items: [['Reservar mesa', 0], ['La mesa fue reservada', 1], ['Pagar pedido', 0], ['Gestión de cosas varias del usuario', 1], ['Consultar saldo', 0], ['Se enviarán los correos', 1]] },
    c: [['¿Cómo debe ser el nombre de un caso de uso?', 'Reflejar el objetivo, ser corto, simple y claro, y estar en voz activa y presente.']] },

  { id: 'include-extend', t: 'Include y extend',
    i: `<p>Es la confusión clásica del examen. Las dos son flechas <b>discontinuas</b>, pero apuntan en sentido contrario.</p>`,
    d: [['«include»', 'El CU incluido es necesario para que exista el principal. La flecha sale del principal y apunta al incluido.'], ['«extend»', 'El CU es una funcionalidad extra, no necesaria. La flecha sale del extra y apunta al principal.']],
    x: dib(D.dcu, 'Hacer pedido <b>incluye</b> identificarse: siempre ocurre. Aplicar cupón <b>extiende</b> hacer pedido: solo a veces.') +
      truco('Lee la flecha en voz alta. «Hacer pedido <b>incluye</b> identificarse». «Aplicar cupón <b>extiende</b> hacer pedido». Si la frase suena bien, la flecha está bien.') +
      `<h3>¿Cuál uso?</h3><p>Pagar un pedido puede ser las dos cosas. ¿Hay que pagar para completarlo? <b>Include.</b> ¿Se puede dejar pendiente? <b>Extend.</b></p>` +
      tabla(['', 'Generalización', 'Inclusión', 'Extensión'], [
        ['Qué es B', 'Un subtipo de A', 'Una parte de A', 'Un añadido opcional de A'], ['Cómo es A', 'Abstracto o concreto', 'Incompleto sin B', 'Completo por sí mismo'],
        ['¿Hace falta B?', 'Al menos uno, si A es abstracto', 'Sí', 'No'], ['Dónde ocurre', 'No se especifica', 'En un punto', 'En uno o más puntos concretos'], ['¿Con condiciones?', 'No', 'No', 'Puede tenerlas']]),
    g: { k: 'cla', t: 'Respecto al caso principal, ¿include o extend?', cats: ['«include»', '«extend»'], items: [['Sacar dinero: introducir el PIN', 0], ['Sacar dinero: imprimir recibo', 1], ['Comprar billete: elegir destino', 0], ['Comprar billete: añadir seguro de viaje', 1], ['Publicar foto: seleccionar foto', 0], ['Publicar foto: etiquetar amigos', 1]] } },

  { id: 'generalizacion', t: 'Generalización y casos abstractos',
    i: `<p>Los casos de uso también heredan. «Añadir contribución» puede ser <b>responder a una tarea</b> o <b>publicar en el foro</b>.</p>`,
    x: dib(D.gen, 'Añadir contribución es abstracto: siempre se hace mediante uno de los otros dos.') +
      `<p>También se puede heredar de un caso <b>concreto</b>: «Hacer pedido a domicilio» es una forma especial de «Hacer pedido». El hijo hereda la estructura, el comportamiento y las relaciones, y puede cambiarlos o añadir más.</p><h3>Los actores también heredan</h3>` +
      dib(D.genact, 'Todos los empleados ven las ofertas. Solo el jefe las publica y solo el comercial registra ventas.') +
      `<p>Empleado puede ser abstracto, como aquí, o un actor real. Un coordinador es un profesor que, además de consultar el acta, la edita.</p>`,
    d: [['Generalización de actores', 'Un actor hereda los casos de uso de otro y añade los suyos.'], ['Caso de uso abstracto', 'No se puede realizar por sí mismo, solo a través de sus casos concretos. Por ejemplo, «añadir contribución».']] },

  { id: 'crud', t: 'CRUD y report',
    i: `<p>En lugar de cuatro casos de uso para añadir, ver, editar y eliminar un contacto, se pone uno solo: <code>«CRUD» Contacto</code>.</p>`,
    d: [['«CRUD»', 'Estereotipo que agrupa crear, leer, actualizar y eliminar (Create, Read, Update, Delete) en un único caso de uso.'], ['«report»', 'Estereotipo para un caso de uso que muestra una lista filtrada. Por ejemplo, Pedidos devueltos o Alumnos aprobados. El Read de un CRUD, en cambio, solo enseña el elemento que elige el usuario.']],
    x: ojo('El nombre de un CRUD <b>no es un verbo</b>: es el nombre de la cosa. Es la excepción a la regla de los nombres.') +
      `<p>Si no se permiten las cuatro operaciones, se usan variantes: <code>CR</code>, <code>CU</code>, <code>CUD</code>, <code>RUD</code>… También se podría generalizar con un caso abstracto, pero el CRUD evita crear varios casos de uso.</p><p>No lo confundas con hacer la cosa: <code>«CRUD» Pedido</code> administra pedidos, y «Hacer pedido» es otro caso de uso.</p>` },

  { id: 'especificacion-cu', t: 'La especificación de un caso de uso',
    i: `<p>Tras el diagrama, cada caso de uso se describe en una <b>tabla</b>. Siempre lleva nombre, descripción y flujo normal. Lo demás se añade cuando hace falta.</p>`,
    d: [
      ['Flujo normal', 'Los pasos del caso de uso cuando todo va como se espera.'],
      ['Precondiciones', 'Lo que tiene que cumplirse antes de poder realizar el caso de uso.'],
      ['Extensiones', 'Algo extra que se puede hacer. Por ejemplo, pagar en el momento en lugar de dejarlo pendiente.'],
      ['Variantes', 'Caminos distintos para lo mismo, con pasos diferentes. Por ejemplo, pagar con tarjeta o con PayPal.'],
      ['Inclusiones', 'Un paso necesita otro caso de uso. El include debe estar también en el diagrama.'],
      ['Postcondiciones', 'Lo que tiene que suceder sí o sí después del caso de uso.'],
      ['Excepciones', 'Situaciones que suponen un problema, con los pasos para resolverlas.'],
      ['Escenario de un caso de uso', 'Una realización concreta del caso de uso. El caso de uso generaliza uno o más escenarios.']],
    x: `<pre><b>CU01 Realizar pedido</b>
El cliente pide libros a la tienda.

<b>Flujo normal</b>
1  El cliente indica palabras clave.
2  El sistema muestra los libros: título,
   autor, precio y portada.
3  El cliente elige libros y cantidades.
4  El sistema muestra el resumen y el total.
5  El cliente termina el pedido.

<b>Extensiones</b>
5  El cliente elige pagar ya: CU02 (Pagar)

<b>Excepciones</b>
3a   Se pide más cantidad que el stock.
3a.1 El sistema muestra lo disponible.
3a.2 El cliente cambia las cantidades.
3a.3 Ir al paso 4.</pre>` +
      `<p>El número dice <b>en qué paso</b> ocurre y la letra distingue los casos: 3a y 3b son dos excepciones del paso 3. Las variantes se numeran igual: 1a, 1b. Una inclusión se escribe dentro del paso: <code>INCLUDE CU03 (Pagar)</code>.</p>` +
      truco('Cada paso es un intercambio de <b>información</b> entre usuario y sistema. Escribe qué datos van y vienen, no cómo los procesa por dentro.') +
      `<p>En un CRUD el flujo tiene <b>un solo paso</b>, elegir variante, y <b>cuatro variantes</b>: crear, visualizar, editar y eliminar.</p>`,
    g: { k: 'cla', t: 'Caso de uso: comprar una entrada de cine', cats: ['Precondición', 'Extensión', 'Variante', 'Postcondición', 'Excepción'], items: [['Hay sesiones disponibles', 0], ['Pagar con tarjeta o con Bizum', 2], ['La tarjeta es rechazada', 4], ['La butaca queda marcada como ocupada', 3], ['Añadir palomitas al pedido', 1], ['Se cae la conexión con el banco', 4]] } },

  { id: 'utilidad-cu', t: 'Para qué sirven y qué evitar',
    i: `<p>Los casos de uso acompañan a todo el proyecto:</p>` + lista(['Describen la <b>funcionalidad</b> del sistema.', 'Son el punto de partida de la <b>experiencia de usuario</b>.', 'Guían el desarrollo: <b>análisis, diseño, código y prueba</b>.', 'Sirven de base para la <b>documentación</b> de usuario.', 'Permiten <b>planificar iteraciones</b>.', 'Ayudan a validar la <b>arquitectura</b> y a crear <b>casos de prueba</b>.']) +
      tabla(['Haz', 'Evita'], [['Pensar como el usuario: ¿para qué la usará?', 'Detalles técnicos o de interfaz'], ['Nombres cortos', 'Nombres muy largos'], ['Sacar lo común con <code>«include»</code>', 'Poner pasos o precondiciones como casos de uso'], ['Mostrar los datos que se intercambian', 'Explicar el procesamiento interno'], ['Buscar excepciones: datos que el sistema no puede aceptar', 'Secuencias temporales en el diagrama']]),
    g: { k: 'cla', t: 'En una librería online, ¿es un caso de uso?', cats: ['Sí', 'No'], items: [['Realizar pedido', 0], ['Calcular impuestos', 1], ['Pagar pedido', 0], ['Pulsar el botón verde', 1], ['Seleccionar libros', 1], ['Consultar mis pedidos', 0]] } }
]},

{ n: 3, t: 'Modelos del software', r: 'Cuatro formas de mirar un mismo sistema.', s: [
  { id: 'utilidad-modelos', t: 'Para qué sirven los modelos',
    i: `<p>Modelar es quedarse con <b>lo más importante</b> del sistema y omitir los detalles innecesarios. Los modelos tienen tres usos:</p>`,
    d: [
      ['Documentar el sistema', 'Los modelos pueden ser incompletos (uno por cada parte), pero deben ser correctos: buena notación y descripción precisa.'],
      ['Derivar los requisitos', 'Estimulan la discusión entre los ingenieros. Los modelos pueden ser incompletos y usar la notación de manera informal.'],
      ['Implementar nuevos sistemas', 'Los modelos se usan como base para generar el código. Deben ser completos y correctos.'],
      ['Objetivo del modelado', 'Obtener representaciones que recojan las características más importantes del sistema, omitiendo detalles innecesarios.']],
    x: tabla(['Modelo', 'Para qué sirve'], [['Del sistema existente', 'Aclara lo que hace, permite discutir sus fortalezas y debilidades, y conduce a los requisitos del nuevo.'], ['Del sistema nuevo', 'Explica los requisitos, permite discutir propuestas de diseño y documenta de cara a la implementación.']]) },

  { id: 'perspectivas', t: 'Las cuatro perspectivas',
    i: `<p>Un sistema se puede mirar desde cuatro sitios. Cada mirada tiene sus diagramas. Si te aprendes esta tabla, tienes medio tema.</p>` +
      tabla(['Perspectiva', 'Pregunta', 'Diagramas'], [['Externa', '¿Qué hay alrededor?', 'Contexto (flujo de información)'], ['Interacción', '¿Quién habla con quién?', 'Casos de uso, secuencia'], ['Estructural', '¿Cómo está organizado?', 'Clases, componentes'], ['Comportamiento', '¿Qué pasa cuando…?', 'Actividades, estados']]) +
      truco('<b>EIEC</b>: fuera (externa), entre (interacción), dentro (estructural), en marcha (comportamiento).') +
      `<p>UML divide sus diagramas en dos familias. De <b>estructura</b>: clases, objetos, paquetes, componentes y despliegue. De <b>comportamiento</b>: casos de uso, actividades, estados y los de interacción, como el de secuencia.</p>`,
    g: { k: 'cla', t: '¿A qué perspectiva pertenece?', cats: ['Externa', 'Interacción', 'Estructural', 'Comportamiento'], items: [['Diagrama de secuencia', 1], ['Diagrama de clases', 2], ['Diagrama de contexto', 0], ['Diagrama de estados', 3], ['Diagrama de casos de uso', 1], ['Diagrama de actividades', 3], ['Diagrama de componentes', 2]] },
    c: [['¿Cuáles son las cuatro perspectivas de un sistema?', 'Externa, de interacción, estructural y de comportamiento.']] },

  { id: 'externa', t: 'Perspectiva externa',
    i: `<p>Lo primero es decidir <b>dónde están las fronteras</b>: qué hace el sistema y qué debe proporcionar su entorno. Después se definen el contexto y las dependencias. El entorno puede incluir otros sistemas que dan o reciben datos.</p>`,
    x: fig('contexto', 'El sistema (MHC-PMS), en el centro, y todos los sistemas externos con los que se relaciona.'),
    d: [['Diagrama de contexto', 'Muestra las entidades externas que interactúan con el sistema. Es un flujo de datos de alto nivel: visión completa, sin detalles.']],
    c: [['¿Qué se decide primero en la perspectiva externa?', 'Las fronteras del sistema: qué incluye y qué proporciona su entorno.']] },

  { id: 'interaccion', t: 'Perspectiva de interacción',
    i: `<p>Hay tres niveles de interacción, y cada uno ayuda a algo distinto:</p>` +
      tabla(['Quién interactúa', 'Ayuda a'], [['El usuario con el sistema', 'Identificar los requisitos del usuario'], ['El sistema con otros sistemas', 'Detectar problemas de comunicación'], ['Los componentes entre sí', 'Comprobar si la estructura alcanza el rendimiento y la confiabilidad requeridos']]),
    x: fig('secuencia', 'Diagrama de secuencia: el tiempo avanza hacia abajo y las flechas son mensajes. <code>loop</code> se repite y <code>opt</code> es opcional.', 'mini'),
    d: [['Diagrama de secuencia', 'Muestra la interacción entre componentes a lo largo del tiempo, como paso de mensajes entre objetos o actores.']],
    c: [['Modelar la interacción del usuario, ¿a qué ayuda y con qué diagrama se hace?', 'Ayuda a identificar los requisitos del usuario. Se hace con el diagrama de casos de uso.'], ['Modelar la interacción entre componentes, ¿a qué ayuda?', 'A comprobar si la estructura permite alcanzar el rendimiento y la confiabilidad requeridos.']] },

  { id: 'estructural', t: 'Perspectiva estructural',
    i: `<p>Muestra la <b>organización</b> del sistema: sus componentes y las relaciones entre ellos.</p>`,
    d: [['Modelo estructural estático', 'Muestra la estructura del diseño del sistema.'], ['Modelo estructural dinámico', 'Muestra la organización del sistema mientras se ejecuta.'], ['Diagrama de clases', 'Describe la estructura estática: las clases, con sus atributos y operaciones, y las relaciones entre ellas.'], ['Diagrama de componentes', 'Descompone un sistema complejo en partes más pequeñas. Tiene tres elementos: componente, interfaz y relación de dependencia.']],
    x: dib(D.componentes, 'El círculo es la interfaz que uno ofrece; el semicírculo, la que el otro necesita.') },

  { id: 'comportamiento', t: 'Perspectiva de comportamiento',
    i: `<p>Son modelos <b>dinámicos</b>: qué ocurre cuando el sistema responde a un <b>estímulo</b> del entorno.</p>`,
    d: [['Diagrama de actividades', 'Muestra con más detalle los pasos de un caso de uso. Las actividades pueden ser secuenciales, ramificadas o concurrentes.'], ['Diagrama de estados', 'Representa todos los estados posibles y las transiciones entre ellos.'], ['Estado', 'Cada combinación de información que puede tener un objeto.']],
    x: dib(D.actividades, '<b>Actividades.</b> Sigue un proceso, con sus decisiones: el rombo.') + dib(D.estados, '<b>Estados.</b> Sigue a un objeto: las cajas son estados y las flechas, transiciones.') }
]}
];

/* Dibujos de puntos, uno por concepto. Pantalla de 21 x 15 puntos.
   DIBUJOS[id de sección] = [[texto, dibujo, definición a la que pertenece (si no es igual al texto)], …]
   Un dibujo son capas separadas por «|»: la primera está siempre; las demás se turnan y se queda la última.
   Órdenes separadas por «;». Delante: «.» tenue, «!» rojo, «~» borrar.
     p x y …      puntos              l x y X Y    línea
     r x y w h    rectángulo          f x y w h    rectángulo relleno
     o x y r R    elipse              d x y r      disco
     a x y n      flecha derecha      A izquierda  v abajo  V arriba
     t x y TEXTO  letras de 3 x 5     T x y T      letra grande
     q x y w h    documento           w x y w h    ventana     y x y w h  base de datos
     c x y        visto               x x y        aspa        @nombre x y  figura */
const FIGURAS = {
  yo: '.###.|.###.|..#..|#####|..#..|.#.#.|#...#', mini: '.#.|###|.#.|#.#',
  coche: '...#####....|..#..#..#...|###########.|############|############|.##.....##..',
  luz: '..###..|.#...#.|#.....#|#.....#|.#...#.|..###..|..###..|...#...',
  lupa: '.###....|#...#...|#...#...|#...#...|.###....|....#...|.....#..|......#.',
  mano: '.#....|.#....|.###..|.#####|######|.#####|..###.',
  candado: '..###..|.#...#.|.#...#.|#######|###.###|###.###|#######',
  ojo: '...#####...|.##.....##.|#...###...#|.##.....##.|...#####...',
  lapiz: '.....##|....###|...###.|..###..|.###...|.##....|#......',
  cubo: '..###..|#######|.......|#######|#.#.#.#|#.#.#.#|#.#.#.#|#######',
  rueda: '...###...|.#.###.#.|..#####..|####.####|###...###|####.####|..#####..|.#.###.#.|...###...',
  amor: '.##...##.|####.####|#########|#########|.#######.|..#####..|...###...|....#....',
  llave: '.##...##.|##.....##|##.....##|.#######.|...###...|...###...|...###...|...###...',
  escudo: '#########|#.......#|#.......#|#.......#|.#.....#.|..#...#..|...###...'
};
const LETRA = Object.fromEntries('A.#.#.#####.##.#|B##.#.###.#.###.|C.###..#..#...##|D##.#.##.##.###.|E####..##.#..###|F####..##.#..#..|G.###..#.##.#.##|I###.#..#..#.###|N##.#.##.##.##.#|O.#.#.##.##.#.#.|P##.#.###.#..#..|R##.#.###.#.##.#|S.###...#...###.|T###.#..#..#..#.|U#.##.##.##.####|V#.##.##.##.#.#.|X#.##.#.#.#.##.#|Z###..#.#.#..###|1.#.##..#..#.###|2##...#.#.#..###|3##...#.#...###.|*....#.###.#....|+....#.###.#....|?##...#.#.....#.|%#.#..#.#.#..#.#|={...###...###...'.replace('={', '=').split('|').map(s => [s[0], s.slice(1).padEnd(15, '.')]));
const DIBUJOS = {
  poo: [
    ['Abstracción', '@coche 4 5|.p 1 2 4 1 8 3 13 2 17 1 19 4 2 7 18 7 1 11 5 13 9 12 13 13 17 12 19 10|.p 4 1 13 2 19 4 1 11 9 12 17 12|'],
    ['Encapsulamiento', '|.f 1 1 3 3;.o 17 3 2 2;.r 2 10 4 4;.f 16 11 3 3|!r 2 1 17 13;f 5 4 3 3;o 13 5 2 2;r 5 9 4 3;f 12 9 3 3'],
    ['Modularidad', '|f 4 1 13 13|f 2 0 8 7;f 12 0 8 7;f 2 8 8 7;f 12 8 8 7'],
    ['Polimorfismo', '!f 9 0 3 3;.l 9 3 4 7;.l 10 3 10 7;.l 11 3 16 7;o 3 11 3 3;r 8 9 5 5;l 17 8 14 13;l 17 8 20 13;l 14 13 20 13'],
    ['Herencia', 'r 7 0 7 5;l 10 5 10 7;l 4 7 16 7;l 4 7 4 9;l 16 7 16 9;r 1 9 7 5;r 13 9 7 5;!f 9 2 3 1|!f 9 6 3 1|!f 3 11 3 1;!f 15 11 3 1'],
    ['Clase', '.r 1 1 19 13;.l 4 7 16 7;r 4 4 12 6;r 6 10 3 2;r 12 10 3 2'],
    ['Objeto', '@coche 4 5|!p 0 7 1 7 0 9 1 9|!p 1 7 2 7 1 9 2 9']],
  'modelo-conceptual': [
    ['La realidad', '@yo 1 5;@coche 8 6'],
    ['El modelo', 'r 0 4 7 7;.l 1 6 5 6;r 14 4 7 7;.l 15 6 19 6;l 7 8 13 8;!p 8 6 12 6'],
    ['El programa', 'w 2 0 17 11;l 10 11 10 13;l 6 14 14 14;.l 5 5 11 5;.l 5 8 9 8;!f 14 6 3 2']],
  'proceso-conceptual': [
    ['Clases', '|r 1 4 7 7|r 1 4 7 7;r 13 4 7 7'],
    ['Asociaciones', '.r 1 4 7 7;.r 13 4 7 7||l 8 7 12 7'],
    ['Multiplicidades', '.r 0 5 5 7;.r 16 5 5 7;.l 5 9 15 9||t 6 2 1;!t 12 2 *']],
  'proceso-dcu': [
    ['Los actores', '@yo 2 4;@yo 14 4'],
    ['Las funciones', '.@yo 0 4;o 14 3 5 2;o 14 11 5 2|l 6 7 8 4|l 6 7 8 4;l 6 7 8 10'],
    ['Lo común y lo opcional', 'o 4 7 4 3;!o 16 3 4 2;o 16 11 4 2;.l 8 6 11 4;.l 8 8 11 10']],
  'nombres-cu': [
    ['Corto y claro', 'o 10 5 9 4;l 6 5 14 5;c 8 11'],
    ['Largo y confuso', '.o 10 5 10 5;.l 3 4 17 4;.l 4 6 16 6;.l 6 8 14 8;!x 8 10']],
  crud: [
    ['Añadir', 'r 1 2 12 11;l 4 5 9 5;l 4 8 9 8||!f 17 5 1 5;!f 15 7 5 1'],
    ['Ver', '@ojo 5 5|!p 9 7|!p 11 7|!p 10 7'],
    ['Editar', 'l 2 12 9 12|@lapiz 9 5|@lapiz 12 5;l 10 12 11 12'],
    ['Eliminar', '@cubo 7 6|!f 9 0 3 2|!f 9 3 3 2|'],
    ['«report»', 'q 4 0 13 15;~f 5 1 11 13;.l 6 2 12 2;f 6 9 2 4;f 9 7 2 6;!f 12 5 2 8']],
  'especificacion-cu': [
    ['Flujo normal', 'a 2 7 16|!d 3 7 1|!d 10 7 1|!d 17 7 1'],
    ['Precondiciones', '!r 0 3 7 8;c 1 5;.a 8 7 11'],
    ['Extensiones', '.l 1 11 19 11;d 6 11 1;d 14 11 1||!l 6 9 6 3;!l 6 3 14 3;!l 14 3 14 9'],
    ['Variaciones', 'd 2 7 1;d 18 7 1|.l 4 6 7 2;.l 7 2 13 2;.l 13 2 16 6;l 4 8 7 12;l 7 12 13 12;l 13 12 16 8|l 4 6 7 2;l 7 2 13 2;l 13 2 16 6;.l 4 8 7 12;.l 7 12 13 12;.l 13 12 16 8'],
    ['Inclusiones', 'l 1 3 19 3;d 10 3 1;v 10 5 3;!o 10 11 8 2'],
    ['Postcondiciones', '.a 1 7 11;!r 14 3 7 8;c 15 5'],
    ['Excepciones', 'l 1 7 7 7;!x 8 5;.l 15 7 19 7||l 10 11 10 13;l 10 13 17 13;l 17 13 17 9']],
  'utilidad-modelos': [
    ['Documentar el sistema', 'r 0 1 7 5;r 0 9 7 5;l 3 6 3 8;a 8 7 3;q 13 1 8 13'],
    ['Derivar los requisitos', 'r 0 1 7 5;r 0 9 7 5;l 3 6 3 8;a 8 7 3|f 14 2 2 2;.l 17 2 20 2|f 14 2 2 2;.l 17 2 20 2;f 14 6 2 2;.l 17 6 20 6;f 14 10 2 2;.l 17 10 20 10'],
    ['Implementar nuevos sistemas', 'r 0 1 7 5;r 0 9 7 5;l 3 6 3 8;a 8 7 3||w 13 3 8 8;!f 15 7 4 2']],
  perspectivas: [
    ['Externa: ¿qué hay alrededor?', '.f 8 5 5 5;r 0 0 6 4;r 15 0 6 4;r 0 11 6 4;r 15 11 6 4;l 5 4 7 5;l 15 4 13 5;l 5 10 7 9;l 15 10 13 9', 0],
    ['Interacción: ¿quién habla con quién?', '@yo 0 4;@yo 16 4|!a 7 5 6|!A 7 9 6|!a 7 5 6;!A 7 9 6', 0],
    ['Estructural: ¿cómo está organizado?', 'r 7 0 7 4;l 10 4 10 7;l 3 7 17 7;l 3 7 3 9;l 10 7 10 9;l 17 7 17 9;r 0 10 6 4;r 8 10 5 4;r 15 10 6 4', 0],
    ['Comportamiento: ¿qué pasa?', 'o 4 7 3 3;o 16 7 3 3;.a 8 7 4|!d 4 7 1|!p 10 7|!d 16 7 1', 0]],
  estructural: [
    ['Estático: el plano', 'r 7 0 7 5;l 10 5 10 8;l 4 8 16 8;r 1 10 7 4;r 13 10 7 4;l 4 8 4 9;l 16 8 16 9', 'Modelo estructural estático'],
    ['Dinámico: en marcha', 'f 0 4 6 7;f 15 4 6 7;.l 6 7 14 7|!d 8 7 1|!d 12 7 1', 'Modelo estructural dinámico']],
  'que-es-requisito': [
    ['Lo que necesita el usuario', '@yo 1 7;p 7 7 9 5;r 10 0 11 7||!t 14 1 ?'],
    ['Lo que debe tener el sistema', 'w 2 1 17 12||c 8 6']],
  'caracteristicas-requisito': [
    ['«Fácil de usar»: ambiguo', '.l 1 3 19 3;.l 1 11 19 11;!t 9 5 ?|.t 3 5 ?|.t 15 5 ?|.t 3 5 ?;.t 15 5 ?'],
    ['«En menos de 2 minutos»: verificable', 'o 6 7 6 6;p 6 7;c 14 5|l 6 7 6 3|l 6 7 9 7|l 6 7 6 3;l 6 7 9 7']],
  furps: [
    ['Functionality: qué hace', 'T 0 2 F;@rueda 11 3', 'F de FURPS'],
    ['Usability: cómo se usa', 'T 0 2 U;.r 10 0 11 6|@mano 14 6|@mano 14 4;!p 15 2', 'U de FURPS'],
    ['Reliability: no falla', 'T 0 2 R;@escudo 11 4;c 13 5', 'R de FURPS'],
    ['Performance: va rápido', 'T 0 2 P;o 15 7 5 5|l 15 7 12 7|l 15 7 15 4|!l 15 7 18 4', 'P de FURPS'],
    ['Supportability: se mantiene', 'T 0 2 S;@llave 11 4', 'S de FURPS'],
    ['Y lo demás: leyes, límites…', 'T 0 2 +;q 11 1 9 13', '+ de FURPS+']],
  audiencia: [
    ['Para el usuario: general', '@yo 1 4;r 9 1 11 13;l 12 4 17 4;l 12 8 15 8', 'Requisitos del usuario'],
    ['Para el diseñador: con detalle', 'r 1 0 19 15;l 3 2 17 2;.l 5 4 16 4;.l 5 6 13 6;l 3 8 17 8;.l 5 10 15 10;.l 5 12 12 12;!f 15 12 3 1', 'Requisitos del sistema']],
  funcionales: [
    ['Funcionales: qué hace', 'r 0 4 5 7;@rueda 7 3;.r 17 4 4 7|!a 1 7 2|!d 11 7 1|!f 18 6 2 3', 'Requisitos funcionales'],
    ['No funcionales: cómo de bien', 'l 2 12 18 12;l 2 12 2 8;l 2 8 5 4;l 5 4 8 2;l 8 2 12 2;l 12 2 15 4;l 15 4 18 8;l 18 8 18 12|l 10 11 5 8|!l 10 11 15 7', 'Requisitos no funcionales'],
    ['Información: qué guarda', 'y 4 0 13 15|!f 7 6 7 1|!f 7 6 7 1;!f 7 10 7 1', 'Requisitos de información'],
    ['Reglas: qué está permitido', '@candado 2 4;.l 12 4 19 4;c 13 7;.l 12 12 19 12', 'Reglas de negocio']],
  'no-funcionales': [
    ['Del producto', 'r 4 2 13 11;l 4 5 16 5;!f 9 2 3 6', 0],
    ['De la organización', 'r 5 0 11 14;f 7 2 2 2;f 12 2 2 2;f 7 6 2 2;f 12 6 2 2;!f 9 10 3 4', 0],
    ['De fuera: ley y sociedad', 'l 10 1 10 13;l 6 13 14 13;l 3 3 17 3;.l 3 4 1 8;.l 3 4 5 8;.l 17 4 15 8;.l 17 4 19 8;f 0 9 7 1;f 14 9 7 1', 0]],
  'actividades-requisitos': [
    ['Averiguar', '.l 1 3 19 3;.l 1 7 19 7;.l 1 11 19 11|@lupa 1 2|@lupa 11 2|@lupa 6 2', 'Adquisición y análisis'],
    ['Escribir', 'r 1 0 12 15;.l 3 3 10 3;.l 3 6 10 6|@lapiz 7 5|@lapiz 11 5;l 3 11 10 11', 'Especificación'],
    ['Comprobar', 'q 1 0 12 15||!f 15 9 1 1;c 15 6', 'Validación'],
    ['Stakeholders', '@mini 1 2;@mini 9 2;@mini 17 2;@mini 1 10;@mini 17 10;!r 7 8 7 6']],
  adquisicion: [
    ['1. Descubrir', '@lupa 6 4|!p 3 3|!p 3 3 16 4|!p 3 3 16 4 14 12'],
    ['2. Clasificar', '|f 1 2 3 3;o 9 3 1 1;f 15 9 3 3;o 4 11 1 1;f 9 8 3 3|r 0 1 9 13;r 12 1 9 13;f 3 3 3 2;f 3 6 3 2;f 3 9 3 2;d 16 4 1;d 16 10 1'],
    ['3. Priorizar', '|f 1 1 6 2;f 1 5 18 2;f 1 9 10 2;f 1 13 13 1|!f 1 1 18 2;f 1 5 13 2;f 1 9 9 2;f 1 13 5 1'],
    ['4. Documentar y otra vuelta', 'q 6 3 9 9|!l 17 3 19 6;!l 19 6 19 9|!l 17 3 19 6;!l 19 6 19 9;!l 3 11 1 8;!l 1 8 1 5']],
  'especificacion-req': [
    ['Del usuario: palabras y dibujos', 'l 1 2 12 2;l 1 5 9 5;.@mini 3 9;.o 14 11 4 2'],
    ['Del sistema: ampliado y preciso', 'r 1 0 19 15;l 1 3 19 3;l 7 3 7 14;.l 9 5 17 5;.l 9 7 15 7;l 1 9 19 9;.l 9 11 17 11;.l 9 13 14 13']],
  'validacion-req': [
    ['Validez', 'o 10 7 7 7;.o 10 7 4 4||!d 10 7 1'],
    ['Consistencia', 'q 0 1 8 13;q 13 1 8 13||!f 9 6 3 1;!f 9 8 3 1'],
    ['Completitud', 'r 3 0 7 7;r 11 0 7 7;r 3 8 7 7||!f 11 8 7 7'],
    ['Viabilidad', '|o 4 7 4 4;r 10 2 11 11;l 10 5 20 5;.p 12 7 15 7 18 7 12 10 15 10|o 4 7 4 4;r 10 2 11 11;l 10 5 20 5;.p 12 7 15 7 18 7 12 10 15 10;!f 17 9 3 3;f 4 5 1 5'],
    ['Verificabilidad', 'r 0 5 21 6;l 3 6 3 7;l 6 6 6 8;l 9 6 9 7;l 12 6 12 8;l 15 6 15 7;l 18 6 18 8|!v 3 0 3|!v 12 0 3']],
  'tecnicas-mapa': [
    ['Identificar', '@lupa 6 3|!p 8 5'], ['Especificar', '@lapiz 9 2;l 2 12 12 12'], ['Validar', 'r 3 0 15 15;c 8 5']],
  'tecnicas-identificar': [
    ['Entrevista', '@yo 0 8;@yo 16 8|r 2 0 9 5;p 5 2 7 2|r 10 0 9 5;p 13 2 15 2'],
    ['Observación', '.@yo 14 7;@ojo 1 1|!p 6 3|!p 7 3'],
    ['Cuestionario', 'r 3 0 15 15;r 5 2 3 3;.l 10 3 15 3;r 5 6 3 3;.l 10 7 15 7;r 5 10 3 3;.l 10 11 15 11|!p 6 3|!p 6 3 6 11'],
    ['Documentación', '.r 8 0 11 12;~f 5 2 12 12;.r 5 1 11 12;q 2 3 11 12'],
    ['Brainstorming', '@luz 7 4|!p 3 4 17 4|!p 3 4 17 4 10 1 2 8 18 8 4 1 16 1'],
    ['Workshop', 'r 6 5 9 5;@mini 1 1;@mini 1 9;@mini 17 1;@mini 17 9;!@mini 9 0'],
    ['Mapas conceptuales', 'o 10 2 3 2;o 3 11 3 2;o 17 11 3 2;.l 8 5 5 8;.l 12 5 15 8;.l 7 11 13 11'],
    ['Glosario', 'r 3 0 15 15;l 6 0 6 14;t 8 2 A;.l 12 4 15 4;t 8 8 B;.l 12 10 15 10'],
    ['Ontología', 't 9 0 A;t 1 9 B;t 9 9 C;t 17 9 D||!l 8 5 4 8;!l 10 6 10 8;!l 12 5 16 8'],
    ['Storyboard', 'r 0 3 6 8;r 7 3 6 8;r 14 3 7 8|@mini 1 5|@mini 1 5;@mini 8 5|@mini 1 5;@mini 8 5;@mini 15 5;!p 19 5'],
    ['Escenario', '.l 2 13 6 13;.l 6 13 6 10;.l 6 10 11 10;.l 11 10 11 7;.l 11 7 16 7;!f 17 3 3 2;l 17 3 17 7|@mini 2 8|@mini 7 5|@mini 12 2']],
  'tecnicas-especificar': [
    ['Lenguaje natural', 'r 1 1 19 10;l 5 11 5 13;p 6 12 7 11;.l 4 3 16 3;.l 4 6 12 6;.l 4 8 14 8'],
    ['Lenguaje estructurado', 'r 1 0 19 15;l 7 0 7 14;l 1 5 19 5;l 1 10 19 10;.l 9 2 16 2;.l 9 7 14 7;.l 9 12 17 12'],
    ['Notaciones gráficas', 'r 1 1 7 5;r 13 9 7 5;l 8 3 16 3;l 16 3 16 7;!p 15 7 17 7'],
    ['Casos de uso', '@yo 0 4;l 6 7 9 7;o 15 7 5 3', 'Casos de uso (como técnica)']],
  'tecnicas-validar': [
    ['Prototipo', '.r 1 1 19 13;.l 1 4 19 4;.f 4 7 6 4|@mano 13 7|@mano 6 8;!p 7 6'],
    ['Revisión', 'q 7 1 7 9;@mini 1 3;@mini 17 3;@mini 4 11;@mini 14 11;!@mini 9 11', 'Revisión o walk-through'],
    ['Auditoría', 'q 0 0 11 15|@lupa 5 1|@lupa 9 6'],
    ['Casos de prueba', '.l 8 2 19 2;.l 8 7 19 7;.l 8 12 19 12|c 1 0|c 1 0;c 1 5|c 1 0;c 1 5;!x 1 10'],
    ['Matriz de trazabilidad', '.l 0 4 20 4;.l 0 8 20 8;.l 0 12 20 12;.l 5 0 5 14;.l 10 0 10 14;.l 15 0 15 14;f 7 5 2 2;f 12 1 2 2;f 17 9 2 2||!f 0 5 5 2;!f 7 0 2 4']],
  historias: [
    ['Independiente', 'r 0 4 6 7;r 15 4 6 7||!r 8 1 5 7'],
    ['Negociable', '@yo 0 4;@yo 16 4|r 7 5 3 5|r 11 5 3 5|!r 9 5 3 5'],
    ['Valiosa', '@amor 6 3||!@amor 6 3'],
    ['Estimable', 'o 6 7 5 5;l 6 7 6 4;l 6 7 8 7;t 14 5 3'],
    ['Small: pequeña', '.r 1 0 14 14;!f 16 11 3 3'],
    ['Testable: comprobable', 'r 2 1 11 13|.l 5 4 10 4;.l 5 7 10 7;.l 5 10 10 10|c 5 5;!p 16 7 18 7']]
    .map(([a, b], i) => [a, b, 'INVEST'[i] + ' de INVEST']),
  spidr: [
    ['Spikes: investigar', '@lupa 3 4;t 14 2 ?||@lupa 3 4;!t 14 2 ?', 'Spikes'],
    ['Paths: por caminos', 'd 2 7 1;l 4 7 8 7;l 8 7 12 2;l 8 7 12 12|a 12 2 6;.l 12 12 18 12|!a 12 2 6;!a 12 12 6', 'Paths'],
    ['Interfaces: por pantallas', 'w 0 1 13 9;l 6 10 6 12;l 3 13 9 13;r 15 3 6 11;!p 17 12 18 12', 'Interfaces'],
    ['Data: por datos', 'y 1 1 8 13;y 12 1 8 13;!f 4 8 2 1;!f 15 8 2 1;!f 15 11 2 1', 'Data'],
    ['Rules: por reglas', 'c 1 1;.l 8 3 19 3;c 1 8;.l 8 10 19 10', 'Rules']],
  gherkin: [
    ['Given: la luz está apagada', '.@luz 7 1;.r 5 11 11 4', 'Given'],
    ['When: pulsas el botón', '.@luz 0 1;f 9 12 9 2|@mano 11 1|@mano 11 5;!f 9 12 9 2', 'When'],
    ['Then: se enciende', '@luz 7 3;f 9 4 3 4|!p 10 0|!p 10 0 4 2 16 2 3 6 17 6', 'Then']],
  software: [
    ['De aplicación: para el usuario', 'w 1 1 19 12;f 4 9 2 2;f 8 7 2 4;!f 12 5 2 6', 'Software de aplicación'],
    ['De programación: para crear', 'w 1 0 19 15;l 7 5 4 8;l 4 8 7 11;l 14 5 17 8;l 17 8 14 11;!l 11 5 9 11', 'Software de programación'],
    ['De sistema: para la máquina', 'f 6 3 9 9;~f 8 5 5 5;!f 9 6 3 3;p 7 1 10 1 13 1 7 13 10 13 13 13 4 4 4 7 4 10 16 4 16 7 16 10', 'Software de sistema']],
  calidad: [
    ['Funcionalidad', '@rueda 6 3|!d 10 7 1|'], ['Fiabilidad', '@escudo 6 4;c 8 5'],
    ['Portabilidad', 'w 0 2 9 8;r 14 2 6 11|!f 3 6 3 2|!a 8 13 3|!f 16 6 2 3'], ['Usabilidad', '.r 3 0 15 7|@mano 8 7|@mano 8 5;!p 9 3'],
    ['Mantenibilidad', '@llave 6 3'], ['Eficiencia', 'o 10 7 7 7|l 10 7 6 7|!l 10 7 14 3']].map(x => [...x, 0]),
  'procesos-iso': [
    ['Principales: hacen el producto', 'f 0 5 5 5;a 6 7 2;f 9 5 5 5;a 15 7 2;!f 18 5 3 5', 'Procesos principales'],
    ['De soporte: apoyan al resto', '.f 1 1 19 4;f 2 6 3 8;f 9 6 3 8;f 16 6 3 8', 'Procesos de soporte'],
    ['Generales: gestión y formación', 'r 7 0 7 4;.l 10 4 10 7;.l 3 7 17 7;@mini 2 9;@mini 9 9;@mini 16 9', 'Procesos generales']],
  esa: [
    ['1. ¿Qué espera el usuario?', '@yo 1 7;r 9 0 11 8;t 13 1 ?', 'Fase de requisitos de usuario'],
    ['2. ¿Qué software hace falta?', 'q 2 0 11 15;@lupa 12 5', 'Fase de requisitos de software'],
    ['3. La estructura', 'r 7 0 7 4;.l 10 4 10 7;.l 4 7 16 7;r 1 9 7 5;r 13 9 7 5', 'Fase de diseño arquitectónico'],
    ['4. El software, probado', 'w 1 0 19 15;.l 4 5 12 5;.l 6 7 14 7;.l 4 9 10 9;c 13 9', 'Fase de diseño detallado'],
    ['5. La entrega', '@yo 15 6;.l 0 14 20 14|!f 1 9 4 4|!f 5 9 4 4|!f 10 9 4 4', 'Fase de transferencia']],
  agile: [
    ['Personas antes que procesos', '@yo 1 4;@yo 7 4;.@rueda 12 3'],
    ['Que funcione antes que documentarlo', 'w 0 2 11 10;c 3 6;.r 14 2 7 11;.l 16 5 18 5;.l 16 8 18 8'],
    ['Colaborar antes que negociar', '@yo 0 4;@yo 7 4;!p 5 7 6 7;.r 14 2 7 11;.l 16 10 18 10'],
    ['Adaptarse antes que seguir el plan', '.a 1 12 18||!l 1 9 7 9;!l 7 9 12 3;!a 12 3 6']],
  comparativa: [
    ['Predictivo: una entrega al final', '.l 0 13 20 13|.f 1 11 3 2|.f 1 11 3 2;.f 5 11 3 2;.f 9 11 3 2|.f 1 11 3 2;.f 5 11 3 2;.f 9 11 3 2;!f 14 1 6 12'],
    ['Iterativo: varias entregas', '.l 0 13 20 13|!f 1 10 5 3|!f 1 10 5 3;!f 8 6 5 7|!f 1 10 5 3;!f 8 6 5 7;!f 15 1 5 12'],
    ['Ágil: muchas y seguidas', '.l 0 13 20 13|!f 0 11 2 2;!f 3 9 2 4|!f 0 11 2 2;!f 3 9 2 4;!f 6 8 2 5;!f 9 6 2 7|!f 0 11 2 2;!f 3 9 2 4;!f 6 8 2 5;!f 9 6 2 7;!f 12 4 2 9;!f 15 2 2 11;!f 18 0 2 13']],
  'xp-valores': [
    ['Comunicación', '|r 0 0 12 7;p 2 7 2 8;p 3 3 6 3 9 3|r 0 0 12 7;p 2 7 2 8;p 3 3 6 3 9 3;!r 9 6 12 7;!p 18 13 18 14', 'Comunicación (XP)'],
    ['Simplicidad', '|.l 1 2 8 12;.l 8 12 3 9;.l 3 9 17 3;.l 17 3 12 13;.l 12 13 19 9;.l 19 9 5 5|a 2 7 16', 'Simplicidad (XP)'],
    ['Realimentación', '.o 10 7 7 6|!d 10 1 1|!d 17 7 1|!d 10 13 1|!d 3 7 1', 'Realimentación (XP)'],
    ['Coraje', 'l 0 14 10 5;l 10 5 20 14;l 10 0 10 5|@mini 1 8|@mini 6 4|!f 11 0 5 3', 'Coraje (XP)'],
    ['Respeto', '@yo 0 6;@yo 16 6;!@amor 6 1', 'Respeto (XP)'],
    ['Tarjeta CRC', 'r 0 1 21 13;l 6 3 14 3;l 0 5 20 5;l 12 5 12 13;.l 2 8 9 8;.l 2 11 8 11;.l 14 8 18 8']],
  scrum: [
    ['Product Owner: decide', '@yo 1 4;.f 10 9 10 2;.f 10 13 10 2|f 10 1 10 2;f 10 5 10 2|!f 10 1 10 2;f 10 5 10 2', 'Product Owner'],
    ['Project Team: construye', '@yo 1 1;@yo 8 1;@yo 15 1;f 1 10 5 4|f 8 10 5 4|f 8 10 5 4;!f 15 10 5 4', 'Project Team'],
    ['Scrum Manager: quita obstáculos', '.l 0 14 20 14|@yo 1 7;!f 12 9 5 5|@yo 5 7;!f 16 9 5 5|@yo 9 7', 'Scrum Manager'],
    ['Timeboxing: tiempo con tope', 'r 2 0 17 15;o 10 7 5 5|l 10 7 10 4|l 10 7 13 7|l 10 7 10 10|!l 10 7 10 3', 'Timeboxing']],
  backlogs: [
    ['Product backlog: todo', 'f 4 0 13 2;f 4 3 13 2;f 4 6 13 2;.f 4 9 13 2;.f 4 12 13 2', 'Product backlog'],
    ['Sprint backlog: lo de ahora', '.f 0 0 8 2;.f 0 3 8 2;.f 0 6 8 2;.f 0 9 8 2;.f 0 12 8 2;!r 11 0 10 9|f 0 0 8 2|a 8 4 1|f 13 2 2 2;f 17 2 2 2;f 13 5 2 2;f 17 5 2 2', 'Sprint backlog']],
  'x-ingenieria': [
    ['La máquina se gasta con el uso', '.l 0 0 0 14;.l 0 14 20 14;l 2 11 11 11;l 11 11 15 8|!l 15 8 18 1'],
    ['El software, al cambiarlo', '.l 0 0 0 14;.l 0 14 20 14;l 2 12 5 12;l 5 12 5 8;l 5 8 9 10;l 9 10 9 5;l 9 5 13 7;l 13 7 13 2;l 13 2 18 4|!d 5 8 1|!d 9 5 1|!p 5 8 9 5 13 2']],
  'x-vocabulario': [
    ['Paradigma: el enfoque', 'o 10 7 7 7;.p 10 2 10 12 5 7 15 7|l 10 7 7 4|!l 10 7 13 4', 'Paradigma'],
    ['Método: los pasos', 'l 0 13 5 13;l 5 13 5 10;l 5 10 10 10;l 10 10 10 7;l 10 7 15 7;l 15 7 15 4;l 15 4 20 4|@mini 1 9|@mini 6 6|@mini 11 3|!@mini 17 0', 'Método'],
    ['Técnica: la herramienta', '@llave 6 3', 'Técnica'],
    ['Modelo del proceso: las tareas', 'r 0 5 5 5;a 6 7 1;r 8 5 5 5;a 14 7 1;r 16 5 5 5|!f 1 6 3 3|!f 9 6 3 3|!f 17 6 3 3', 'Modelo del proceso'],
    ['Modelo del producto: el software', 'r 1 1 8 13;l 1 4 8 4;l 1 9 8 9;r 13 4 7 7;l 13 6 19 6;l 9 7 12 7', 'Modelo del producto']],
  'x-normas': [
    ['Organizaciones: publican', 'l 10 0 1 4;l 10 0 19 4;l 1 4 19 4;f 3 6 2 6;f 9 6 3 6;f 16 6 2 6;f 1 13 19 2'],
    ['CMM y SWEBOK: lo publicado', '.r 8 0 11 12;~f 5 2 12 12;.r 5 1 11 12;q 2 3 11 12']],
  'x-paradigmas': [
    ['Espiral', '|l 10 7 12 7;l 12 7 12 9;l 12 9 8 9;l 8 9 8 5|l 10 7 12 7;l 12 7 12 9;l 12 9 8 9;l 8 9 8 5;l 8 5 15 5;l 15 5 15 11;l 15 11 5 11;l 5 11 5 2;!l 5 2 18 2;!l 18 2 18 13', 'Ciclo de vida en espiral'],
    ['DRA: equipos en paralelo', '@mini 0 0;@mini 0 5;@mini 0 10;.l 17 1 17 12|f 4 1 5 2;f 4 6 4 2;f 4 11 6 2|f 4 1 12 2;f 4 6 12 2;f 4 11 12 2;!f 18 6 3 2', 'DRA (Desarrollo Rápido de Aplicaciones)'],
    ['Prototipado', '|.r 2 1 17 12;.l 2 4 18 4|.r 2 1 17 12;.l 2 4 18 4;.f 5 7 5 3;!t 13 6 ?', 'Prototipado'],
    ['Cleanroom: matemáticas', 't 1 5 X;t 7 5 =;t 13 5 2;t 17 5 3;.l 0 12 20 12;.l 0 2 20 2', 'Cleanroom'],
    ['Pruebas de regresión', 'f 0 8 5 3;f 7 8 5 3;!f 16 8 5 3||c 0 2|c 0 2;c 7 2', 'Pruebas de regresión']],
  'x-analisis': [
    ['Flujo de datos', 'o 10 7 4 4;r 0 5 3 5;r 18 5 3 5|!p 4 7|!d 10 7 1|!p 16 7', 'Diagrama de flujo de datos'],
    ['Entidad-relación', 'r 0 4 5 7;r 16 4 5 7;l 10 3 14 7;l 14 7 10 11;l 10 11 6 7;l 6 7 10 3', 'Diagrama entidad-relación'],
    ['Transición de estados', 'o 3 3 3 2;o 17 3 3 2;o 10 12 3 2;.l 7 3 13 3;.l 16 6 13 10;.l 7 10 4 6|!p 3 3|!p 17 3|!p 10 12', 'Diagrama de transición de estados'],
    ['Diccionario de datos', 'r 3 0 15 15;l 6 0 6 14;t 8 2 D;.l 12 4 15 4;t 8 8 E;.l 12 10 15 10', 'Diccionario de datos']],
  'x-requisitos': [
    ['Trazabilidad', 'r 0 5 5 5;r 8 5 5 5;r 16 5 5 5;.l 5 7 7 7;.l 13 7 15 7|!f 1 6 3 3|!f 1 6 3 3;!f 9 6 3 3|!f 1 6 3 3;!f 9 6 3 3;!f 17 6 3 3', 'Trazabilidad o rastreabilidad'],
    ['Comité de Cambios', '@mini 2 5;@mini 9 5;@mini 16 5;f 0 10 21 2|c 8 0|!x 8 0|c 3 0;!x 13 0', 'Comité de Cambios'],
    ['TFEA: cliente y equipo juntos', '@yo 1 1;@yo 15 1;f 0 10 21 2;!f 9 7 3 3', 'TFEA'],
    ['Negociación', '|a 0 7 6;A 14 7 6|a 0 7 7;A 13 7 7;!f 10 4 1 7', 'Tareas de la negociación de requisitos']],
  'x-diseno': [
    ['Cohesión alta: todo para lo mismo', 'r 3 0 15 15;f 5 2 4 4;f 12 2 4 4;f 5 9 4 4;f 12 9 4 4;!d 10 7 1', 'Cohesión'],
    ['Acoplamiento bajo: pocos hilos', 'f 0 3 7 9;f 14 3 7 9||!l 7 7 13 7', 'Acoplamiento'],
    ['Refinamiento: más detalle', '|f 6 3 9 9|f 6 3 4 4;f 11 3 4 4;f 6 8 4 4;f 11 8 4 4|f 5 2 2 2;f 8 2 2 2;f 11 2 2 2;f 14 2 2 2;f 5 5 2 2;f 8 5 2 2;f 11 5 2 2;f 14 5 2 2;f 5 8 2 2;f 8 8 2 2;f 11 8 2 2;f 14 8 2 2;f 5 11 2 2;f 8 11 2 2;f 11 11 2 2;f 14 11 2 2', 'Refinamiento'],
    ['Ocultación: el interior no se toca', 'r 0 1 13 13;.@rueda 2 3;@candado 14 7', 'Ocultación de información'],
    ['Cohesión temporal: a la vez', 'o 5 7 4 4;l 5 7 5 5;l 5 7 7 7|.f 13 1 7 3;.f 13 6 7 3;.f 13 11 7 3|!f 13 1 7 3;!f 13 6 7 3;!f 13 11 7 3', 'Cohesión temporal'],
    ['Cohesión coincidental: al azar', '.r 1 0 19 15;@amor 2 2;t 14 2 ?;f 3 11 4 3;o 14 11 3 2', 'Cohesión coincidental'],
    ['Por contenido: uno entra en otro', 'r 0 3 9 9;r 12 3 9 9|!a 5 7 6|!a 5 7 11', 'Acoplamiento por contenido']],
  'x-arquitectura': [
    ['Capas', 'f 1 11 19 3;f 1 6 19 3;f 1 1 19 3|!f 9 9 3 2|!f 9 4 3 2', 'Modelo de capas o de máquina abstracta'],
    ['Cliente-servidor', 'r 0 0 6 4;r 0 5 6 4;r 0 10 6 4;f 15 2 6 11|!a 7 7 6|!A 7 7 6', 'Modelo cliente-servidor'],
    ['Depósito', 'y 7 3 7 9;r 0 0 4 4;r 17 0 4 4;r 0 11 4 4;r 17 11 4 4|!p 5 4 15 4 5 10 15 10|!p 6 5 14 5 6 9 14 9', 'Modelo de depósito'],
    ['Llamada-retorno', 'f 6 0 9 4;r 1 10 7 4;r 13 10 7 4|!v 5 4 4|!V 5 4 4|!v 15 4 4|!V 15 4 4', 'Modelo de llamada-retorno'],
    ['Administrador', '!f 8 5 5 5;r 0 0 4 4;r 17 0 4 4;r 0 11 4 4;r 17 11 4 4;.l 4 4 7 5;.l 16 4 13 5;.l 4 10 7 9;.l 16 10 13 9', 'Modelo de administrador'],
    ['Transmisión', 'd 3 7 1;r 16 0 5 4;r 16 5 5 5;r 16 11 5 4|!p 6 6 6 7 6 8|!p 9 4 10 5 10 6 10 7 10 8 10 9 9 10|!f 17 6 3 3', 'Modelo de transmisión']],
  'x-interfaz': [
    ['Directa: tocas el objeto', '|f 3 1 6 5;@mano 5 6|!f 11 1 6 5;@mano 13 6', 'Manipulación directa'],
    ['Indirecta: tocas la herramienta', 'r 0 0 5 15;f 1 2 3 2;f 1 6 3 2;f 1 10 3 2|.f 12 4 7 6;@mano 1 7|!f 12 4 7 6;@mano 1 7', 'Manipulación indirecta']]
};
const pintaDibujo = (() => {
  const W = 21, H = 15;
  const capa = txt => {
    const g = new Map();
    txt.split(';').filter(Boolean).forEach(o => {
      let n = 'b'; if ('.!~'.includes(o[0])) { n = { '.': 't', '!': 'j', '~': '' }[o[0]]; o = o.slice(1); }
      const [k, ...a] = o.trim().split(' '), v = a.map(Number), [x, y, w, h] = v;
      const p = (X, Y, m = n) => { if (X < 0 || Y < 0 || X >= W || Y >= H) return; m ? g.set(Y * W + X, m) : g.delete(Y * W + X); };
      const l = (x0, y0, x1, y1, m) => { const s = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= s; i++) p(Math.round(x0 + (x1 - x0) * i / s), Math.round(y0 + (y1 - y0) * i / s), m); };
      const r = (x, y, w, h) => { l(x, y, x + w - 1, y); l(x, y + h - 1, x + w - 1, y + h - 1); l(x, y, x, y + h - 1); l(x + w - 1, y, x + w - 1, y + h - 1); };
      const o2 = (x, y, a, b) => { for (let i = 0; i < 96; i++) p(Math.round(x + a * Math.cos(i * Math.PI / 48)), Math.round(y + b * Math.sin(i * Math.PI / 48))); };
      const mapa = (f, x, y) => f.split('|').forEach((q, j) => [...q].forEach((c, i) => c === '#' && p(x + i, y + j)));
      if (k[0] === '@') return mapa(FIGURAS[k.slice(1)], x, y);
      ({
        p() { for (let i = 0; i < v.length; i += 2) p(v[i], v[i + 1]); }, l() { l(...v); }, r() { r(...v); },
        f() { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) p(x + i, y + j); },
        o() { o2(x, y, w, h ?? w); }, d() { for (let j = -w; j <= w; j++) for (let i = -w; i <= w; i++) if (i * i + j * j <= w * w + .5) p(x + i, y + j); },
        a() { l(x, y, x + w, y); p(x + w - 1, y - 1); p(x + w - 1, y + 1); }, A() { l(x, y, x + w, y); p(x + 1, y - 1); p(x + 1, y + 1); },
        v() { l(x, y, x, y + w); p(x - 1, y + w - 1); p(x + 1, y + w - 1); }, V() { l(x, y, x, y + w); p(x - 1, y + 1); p(x + 1, y + 1); },
        t() { [...a[2]].forEach((c, q) => [...LETRA[c]].forEach((b, i) => b === '#' && p(x + q * 4 + i % 3, y + (i / 3 | 0)))); },
        T() { [...LETRA[a[2]]].forEach((b, i) => { if (b === '#') for (let q = 0; q < 4; q++) p(x + i % 3 * 2 + q % 2, y + (i / 3 | 0) * 2 + (q >> 1)); }); },
        q() { r(...v); for (let j = y + 2; j < y + h - 1; j += 2) l(x + 2, j, x + w - 3 - (j % 4 ? 2 : 0), j, 't'); },
        w() { r(...v); l(x, y + 2, x + w - 1, y + 2); p(x + 2, y + 1); },
        y() { const c = x + (w - 1) / 2, R = (w - 1) / 2; o2(c, y + 1.5, R, 1.5); l(x, y + 2, x, y + h - 2); l(x + w - 1, y + 2, x + w - 1, y + h - 2); l(x + 1, y + h - 1, x + w - 2, y + h - 1); },
        c() { mapa('....#|...##|#.##.|###..|.#...', x, y); }, x() { mapa('#...#|.#.#.|..#..|.#.#.|#...#', x, y); }
      })[k]();
    });
    return [...g].map(([c, m]) => `<circle class="${m}" cx="${c % W + .5}" cy="${(c / W | 0) + .5}" r=".42"/>`).join('');
  };
  return d => {
    const [b, ...fr] = d.split('|').map(capa);
    return `<svg class="pto" viewBox="-.75 -.75 22.5 16.5" aria-hidden="true"><rect width="21" height="15" fill="url(#rejilla)"/>${b}${fr.map((f, i) => `<g${i === fr.length - 1 ? ' class="on"' : ''}>${f}</g>`).join('')}</svg>`;
  };
})();

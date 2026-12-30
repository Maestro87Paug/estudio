/* Dibujos, uno por concepto. Lienzo de 21 x 15.
   DIBUJOS[id de sección] = [[texto, dibujo, definición a la que pertenece (si no es igual al texto; 0 = ninguna)], …]
   Un dibujo son órdenes separadas por «;». Delante, el color: «.» gris, «!» rojo, «*» verde, «$» amarillo, «%» morado, «-» blanco. Sin nada, azul.
     r x y w h    caja clara          f x y w h    bloque de color
     o x y r R    elipse              d x y r      círculo de color
     l x y X Y …  línea               k x y X Y …  línea discontinua
     g x y X Y …  flecha              h x y w h    clase UML
     t x y texto  letras (x es el centro)          T x y texto  letra grande
     q x y w h    documento           w x y w h    ventana      m x y w h  móvil
     y x y w h    base de datos       z x y w h n  bocadillo (n: 0 pico a la izquierda, 1 a la derecha)
     s x y w      renglón             c x y        visto        x x y      aspa
     n x y w h    nota adhesiva       v x y x y …  polígono     @nombre x y [tamaño]  figura */
const DIBUJOS = {
  poo: [
    ['Abstracción', '@coche 0.3 5.2 .62;.p 1.3 9.6;.s 1.5 11 6;g 9.2 7.5 11.6 7.5;l 13 9 14.5 6.6 17.6 6.6 19 9 20 9 20 11.2 12.4 11.2 12.4 9 13 9;-d 14.5 11.3 1;-d 18 11.3 1'],
    ['Encapsulamiento', 'r 2 1.5 17 12;t 10.5 4.4 Termómetro;l 2 5.4 19 5.4;!f 4 7 5 2;.s 10.5 8 6;*f 4 10.2 5 2;.s 10.5 11.2 6'],
    ['Ocultación de información', 'r 1.5 1.5 13 12;!f 4 4 5 2;!f 4 8.4 5 2;.s 10 5 3;.s 10 9.4 3;@candado 12 6 1'],
    ['Modularidad', 'f 1.5 1 8 6;*f 11.5 1 8 6;$f 1.5 8.5 8 5.5;%f 11.5 8.5 8 5.5;-d 9.5 4 1;-d 11.5 11.2 1'],
    ['Polimorfismo', 't 10.5 3 dibujar();g 8.5 4 4.5 7;g 10.5 4 10.5 7;g 12.5 4 16.5 7;!d 3.8 10.8 2.8;f 8 8.2 5 5.2;$v 17.2 7.8 20.3 13.4 14.1 13.4'],
    ['Herencia', 'h 6.5 .8 8 4.6;-v 10.5 5.4 11.7 7.2 9.3 7.2;l 10.5 7.2 10.5 8.3;l 4.5 10 4.5 8.3 16.5 8.3 16.5 10;*h 1 10 7 4.2;*h 13 10 7 4.2'],
    ['Clase', '.r 1.5 1 18 13;k 3 11.8 3 9.4 4.8 9 6.6 5.6 12.6 5.6 14.8 9 18 9.4 18 11.8 3 11.8;-d 6.5 12 1.3;-d 14 12 1.3;.s 8 3 5'],
    ['Objeto', '@coche 2 4.6 1.3']],
  'modelo-conceptual': [
    ['La realidad', '@yo 1 4 1.1;@coche 8 6.6 1'],
    ['El modelo', 'h 1 4 7 7;*h 13 4 7 7;l 8 7.5 13 7.5;!t 10.5 6.6 *'],
    ['El programa', 'w 2 .8 17 11;.s 4 5 7;s 4 7 9;.s 4 9 5;!f 13.5 8 3.5 1.8;l 10.5 11.8 10.5 13.8;l 7 13.8 14 13.8']],
  'proceso-conceptual': [
    ['Clases', 'h 1.5 4 7 7;*h 12.5 4 7 7'],
    ['Asociaciones', '.h 1 4 6.5 7;.h 13.5 4 6.5 7;!l 7.5 7.5 13.5 7.5'],
    ['Multiplicidades', '.h .8 4 5.5 7;.h 14.7 4 5.5 7;l 6.3 8.5 14.7 8.5;!t 7.8 7.6 1;!t 13 8.2 *']],
  'proceso-dcu': [
    ['Los actores', '@yo 2.5 3 1.2;!@yo 12.5 3 1.2'],
    ['Las funciones', '@yo .8 4 1;o 15 4 5 2.6;*o 15 11 5 2.6;l 6.6 7.2 10 4.6;l 6.6 7.8 10 10.4'],
    ['Lo común y lo opcional', 'o 5.5 7.5 4.7 2.8;!o 16 3.4 4.2 2.3;$o 16 11.6 4.2 2.3;k 9.6 6.2 12.2 4.4;k 9.6 8.8 12.2 10.6']],
  'nombres-cu': [
    ['Corto y claro', 'o 10.5 5.6 9 4.6;t 10.5 6.6 Pagar;*c 9 11'],
    ['Largo y confuso', '.o 10.5 5.6 9.4 4.8;.s 5 3.6 11;.s 3.6 5.6 14;.s 5.4 7.6 10;!x 9 10.8']],
  crud: [
    ['Añadir', '@ficha 1.5 2;*d 16.6 7.5 3.2;-l 16.6 5.9 16.6 9.1;-l 15 7.5 18.2 7.5'],
    ['Ver', '@ficha 1.5 2;@lupa 11 5 .9'],
    ['Editar', '@ficha 1.5 2;@lapiz 11.5 4.5 1'],
    ['Eliminar', '@ficha 1.5 2;@cubo 13 4 .85'],
    ['«report»', 'q 3 .6 15 13.8;f 5.5 8.6 2.4 3.6;*f 9.2 6.6 2.4 5.6;!f 12.9 4.8 2.4 7.4']],
  'especificacion-cu': [
    ['Flujo normal', 'g 2 7.5 19.6 7.5;d 3 7.5 1.9;d 9.8 7.5 1.9;*d 16 7.5 1.9;-t 3 8.6 1;-t 9.8 8.6 2;-t 16 8.6 3'],
    ['Precondiciones', '$r .8 3.6 7 7.8;*c 2.2 5.2;g 8.8 7.5 12.5 7.5;.d 15.8 7.5 2.4;.t 15.8 8.6 1'],
    ['Extensiones', 'l 1 11.5 20 11.5;d 5 11.5 1.6;d 16 11.5 1.6;!k 5 9.6 5 4.4;!k 16 9.6 16 4.4;!f 3.4 1.6 14.2 3;-t 10.5 4 + extra'],
    ['Variantes', 'l 3 7.5 7 3.4 14 3.4 18 7.5 14 11.6 7 11.6 3 7.5;d 3 7.5 1.6;*d 18 7.5 1.6;$f 7.6 1.9 5.8 3;$f 7.6 10.1 5.8 3;t 10.5 4.2 1a;t 10.5 12.4 1b'],
    ['Inclusiones', 'l 1 3.4 20 3.4;d 10.5 3.4 1.7;k 10.5 5.1 10.5 8.4;!o 10.5 11.2 7 2.7;t 10.5 12.2 include'],
    ['Postcondiciones', '.d 3.4 7.5 2;g 6.4 7.5 11 7.5;*r 12.4 3.6 7.6 7.8;*c 14.2 5.2'],
    ['Excepciones', 'l 1 6 7.6 6;!v 10.5 1.6 14.2 8.4 6.8 8.4;-t 10.5 7.6 !;g 13.6 6 19.6 6;k 10.5 9 10.5 12.6 17 12.6 17 7'],
    ['Un escenario', '.l 2 7.5 7 3 13 3 19 7.5;.l 2 7.5 7 12 13 12 19 7.5;!l 2 7.5 7 3 13 3 19 7.5;@mini 8.4 3.2 1.1', 'Escenario de un caso de uso']],
  'utilidad-modelos': [
    ['Documentar el sistema', 'h .8 1.6 6 5;h .8 8.4 6 5;l 3.8 6.6 3.8 8.4;g 7.8 7.5 11.2 7.5;q 12.4 1.6 8 11.8'],
    ['Derivar los requisitos', 'h .8 1.6 6 5;h .8 8.4 6 5;l 3.8 6.6 3.8 8.4;g 7.8 7.5 11.2 7.5;*f 12.4 2 2 2;.s 15.4 3 5;*f 12.4 6.5 2 2;.s 15.4 7.5 5;*f 12.4 11 2 2;.s 15.4 12 5'],
    ['Implementar nuevos sistemas', 'h .8 1.6 6 5;h .8 8.4 6 5;l 3.8 6.6 3.8 8.4;g 7.8 7.5 11.2 7.5;w 12.2 3.4 8.2 8.2;!f 14 7.6 4.6 1.8']],
  perspectivas: [
    ['Externa: ¿qué hay alrededor?', 'l 4 3 17 12;l 17 3 4 12;d 10.5 7.5 3;.r 1 1 5.4 3.6;.r 14.6 1 5.4 3.6;.r 1 10.4 5.4 3.6;.r 14.6 10.4 5.4 3.6', 0],
    ['Interacción: ¿quién habla con quién?', '@yo .6 4.4 1;!@yo 14.9 4.4 1;g 7.2 6 13.4 6;g 13.4 9 7.2 9', 0],
    ['Estructural: ¿cómo está organizado?', 'l 10.5 5 10.5 7.4;l 3.8 9.4 3.8 7.4 17.2 7.4 17.2 9.4;l 10.5 7.4 10.5 9.4;f 6.8 1 7.4 4;*f 1 9.4 5.6 4.4;*f 7.7 9.4 5.6 4.4;*f 14.4 9.4 5.6 4.4', 0],
    ['Comportamiento: ¿qué pasa?', '$d 4.4 7.5 3.2;*d 16.6 7.5 3.2;g 6.6 4.4 14.2 4.4;g 14.2 10.6 6.6 10.6', 0]],
  estructural: [
    ['Estático: el plano', 'h 6.5 .8 8 5;l 10.5 5.8 10.5 7.8;l 4.4 9.6 4.4 7.8 16.6 7.8 16.6 9.6;h 1 9.6 7 4.4;h 13 9.6 7 4.4', 'Modelo estructural estático'],
    ['Dinámico: en marcha', 'r .8 3.6 6.4 7.8;r 13.8 3.6 6.4 7.8;@rueda 1.6 5.2 .55;*@rueda 14.6 5.2 .55;g 7.8 6 13 6;g 13 9 7.8 9', 'Modelo estructural dinámico'],
    ['Diagrama de componentes', 'r .8 3.8 6.6 7.4;-f 0 5.2 2 1.4;-f 0 8.4 2 1.4;*r 13.8 3.8 6.6 7.4;l 7.4 7.5 9.4 7.5;l 11.8 7.5 13.8 7.5;$d 10.6 7.5 1.2']],
  comportamiento: [
    ['Diagrama de actividades', '-d 2 7.5 1;l 3 7.5 4 7.5;*r 4 5.6 5 3.8;$v 12 5 14.5 7.5 12 10 9.5 7.5;l 12 5 12 3 15 3;l 12 10 12 12 15 12;r 15 1.2 5 3.6;r 15 10.2 5 3.6'],
    ['Diagrama de estados', '$r 1 1.4 7.4 4.2;*r 12.6 1.4 7.4 4.2;!r 6.8 9.6 7.4 4.2;g 8.6 3.5 12.2 3.5;g 16.3 5.8 13 9.4;g 8 9.4 4.7 6']],
  'que-es-requisito': [
    ['Lo que necesita el usuario', '@yo .8 5.6 1.05;z 8 .8 12.4 7.6 0;!T 14.2 7.4 ?'],
    ['Lo que debe tener el sistema', 'w 2 1.2 17 12.4;*c 4 4.8;.s 8 6 8;*c 4 9;.s 8 10.2 8']],
  'caracteristicas-requisito': [
    ['«Fácil de usar»: ambiguo', '@cara 6.2 4 1;!t 3 5 ?;!T 17.6 5.6 ?;!t 18 12.6 ?;!t 3.4 12.6 ?'],
    ['«En menos de 2 minutos»: verificable', '@reloj 1 1.4 1.05;*c 14.6 5']],
  furps: [
    ['Functionality: qué hace', 'T 4.4 10.8 F;@rueda 10 3 1', 'F de FURPS'],
    ['Usability: cómo se usa', 'T 4.4 10.8 U;m 11 1 7.6 13;@mano 13.4 6.4 .9', 'U de FURPS'],
    ['Reliability: no falla', 'T 4.4 10.8 R;*@escudo 10.4 2.6 1.1', 'R de FURPS'],
    ['Performance: va rápido', 'T 4.4 10.8 P;@reloj 9 1.8 .95', 'P de FURPS'],
    ['Supportability: se mantiene', 'T 4.4 10.8 S;@llave 10 2.6 1.1', 'S de FURPS'],
    ['Y lo demás: leyes, límites…', 'T 4.4 10.8 +;q 10.6 1 9 13;!d 17 11.4 1.4', '+ de FURPS+']],
  audiencia: [
    ['Para el usuario: general', '@yo .8 5 1.1;q 9 1 11 13', 'Requisitos del usuario'],
    ['Para el diseñador: con detalle', 'w 1 .8 19 13.4;h 3 4.6 5.4 4;*h 12.6 8.4 5.4 4;l 8.4 6.6 15.3 6.6 15.3 8.4;.s 3 11 7', 'Requisitos del sistema']],
  funcionales: [
    ['Funcionales: qué hace', '@rueda 6 3 1;g .8 7.5 5 7.5;*g 16 7.5 20.2 7.5', 'Requisitos funcionales'],
    ['No funcionales: cómo de bien', '@medidor 2.5 1.6 1', 'Requisitos no funcionales'],
    ['Información: qué guarda', 'y 5 1 11 13', 'Requisitos de información'],
    ['Reglas: qué está permitido', '@candado 1.4 2.6 1.25;*c 12 2.4;.s 16 3.6 4;!x 12 8.4;.s 16.6 10.2 3.6', 'Reglas de negocio']],
  'no-funcionales': [
    ['Del producto', '$v 10.5 1 18.5 4.6 18.5 11 10.5 14.4 2.5 11 2.5 4.6;l 2.5 4.6 10.5 8.2 18.5 4.6;l 10.5 8.2 10.5 14.4', 0],
    ['De la organización', '@edificio 5 .8 1', 0],
    ['De fuera: ley y sociedad', '@balanza 3 1 1', 0]],
  'actividades-requisitos': [
    ['Averiguar', '.s 1.5 3 17;.s 1.5 6.4 14;.s 1.5 9.8 17;.s 1.5 13 10;@lupa 7.4 2.6 1.15', 'Adquisición y análisis'],
    ['Escribir', 'q 1.4 .8 12 13.4;@lapiz 10.6 4.4 1.1', 'Especificación'],
    ['Comprobar', 'q 1.4 .8 12 13.4;*d 15.4 9.4 3.8;-c 13.2 7.6', 'Validación'],
    ['Stakeholders', '$r 6.6 5.4 7.8 4.6;@mini 1.4 1.2 1.2;!@mini 8.7 .2 1.2;*@mini 16 1.2 1.2;%@mini 1.4 9 1.2;$@mini 16 9 1.2']],
  adquisicion: [
    ['1. Descubrir', '@lupa 1.6 2.4 1.3;$d 16.4 3.4 1.2;*d 18 8 1.2;!d 14.8 12 1.2'],
    ['2. Clasificar', '-r .8 1 9 13;-r 11.2 1 9 13;f 3.4 2.6 3.8 2.6;f 3.4 6.3 3.8 2.6;f 3.4 10 3.8 2.6;!d 15.7 4 1.5;!d 15.7 7.6 1.5;!d 15.7 11.2 1.5'],
    ['3. Priorizar', '!f 1.6 1 17.8 2.6;$f 1.6 4.6 13 2.6;*f 1.6 8.2 9 2.6;.f 1.6 11.8 5 2.4'],
    ['4. Documentar y otra vuelta', 'q 6 2.6 9 9.8;!g 16.8 3 18.8 4.8 19.4 7.5 18.8 10.2 16.6 12;!g 4.2 12 2.2 10.2 1.6 7.5 2.2 4.8 4.4 3']],
  'especificacion-req': [
    ['Del usuario: palabras y dibujos', 'z .8 1 12 6.4 0;.s 2.8 3.2 8;.s 2.8 5.2 6;@mini 2 9 1.3;*o 15 11 5 2.6'],
    ['Del sistema: ampliado y preciso', 'q 1 .6 8.6 13.8;h 11.4 1 8.4 5.6;*h 11.4 8.4 8.4 5.6;l 15.6 6.6 15.6 8.4']],
  'validacion-req': [
    ['Validez', '-o 9.6 7.8 6.6 6.6;!o 9.6 7.8 4.3 4.3;-o 9.6 7.8 2 2;!d 9.6 7.8 .9;g 19.6 1.4 10.4 7.2'],
    ['Consistencia', 'q .8 1.6 7.2 11.8;q 13 1.6 7.2 11.8;*f 8.9 5.6 3.2 1.3;*f 8.9 8.4 3.2 1.3'],
    ['Completitud', '@puzle 3.4 .6 1'],
    ['Viabilidad', '$d 5.2 7.5 4;-t 5.2 8.9 €;@calendario 11.4 2.6 1'],
    ['Verificabilidad', '$r .8 6 19.4 5.4;l 3 6 3 8.4;l 5.4 6 5.4 7.4;l 7.8 6 7.8 8.4;l 10.2 6 10.2 7.4;l 12.6 6 12.6 8.4;l 15 6 15 7.4;l 17.4 6 17.4 8.4;!g 3 1.4 3 5.2;!g 12.6 1.4 12.6 5.2']],
  'tecnicas-mapa': [
    ['Identificar', '@lupa 4.6 1.4 1.4'], ['Especificar', 'q 2 .8 12 13.4;@lapiz 11 4 1.1'], ['Validar', 'q 3 .8 12 13.4;*d 15.4 9.6 3.6;-c 13.2 7.8']],
  'tecnicas-identificar': [
    ['Entrevista', '@yo .6 6.4 .95;!@yo 15 6.4 .95;z 2.8 .8 7 4.2 0;t 6.3 4 ?;-z 11.2 .8 7 4.2 1;.s 12.8 2.9 3.6'],
    ['Observación', '@ojo .8 2 1;.@yo 13.8 5.2 1.1'],
    ['Cuestionario', 'q 3 .6 15 13.8 1;-r 5 2.4 2.4 2.4;.s 9 3.6 6.4;*r 5 6.3 2.4 2.4;.s 9 7.5 6.4;-r 5 10.2 2.4 2.4;.s 9 11.4 6.4;*c 5 6'],
    ['Documentación', '$q 9.4 .6 9 11;-q 6 1.8 9 11;q 2.4 3 9 11'],
    ['Brainstorming', '@luz 6.4 2.2 1.15;$l 2 7 4.4 7;$l 16.6 7 19 7;$l 4 2 5.8 3.6;$l 17 2 15.2 3.6;$l 10.5 .4 10.5 1.6'],
    ['Workshop', '$r 5.4 4.8 10.2 6;-n 7 6 2.6 2.6;*n 11 6.8 2.6 2.6;@mini 1 1.4 1.1;*@mini 1 8.8 1.1;%@mini 16.8 1.4 1.1;$@mini 16.8 8.8 1.1;!@mini 8.8 0 1.1'],
    ['Mapas conceptuales', 'l 10.5 3.4 4.4 11.4 16.6 11.4 10.5 3.4;o 10.5 3.4 4 2.4;*o 4.4 11.4 3.8 2.4;$o 16.6 11.4 3.8 2.4'],
    ['Glosario', '@libro 2 1.4 1;t 6.2 6.6 A;.s 4.4 9 3.6;t 14.8 6.6 B;.s 13 9 3.6'],
    ['Ontología', '!g 9 4.6 5.2 9;!g 10.5 5 10.5 8.8;!g 12 4.6 15.8 9;d 10.5 3 2.4;*d 4 11.4 2.4;$d 10.5 11.4 2.4;%d 17 11.4 2.4;-t 10.5 4.1 A;-t 4 12.5 B;-t 10.5 12.5 C;-t 17 12.5 D'],
    ['Storyboard', '-r .6 2.6 6.2 9.8;-r 7.4 2.6 6.2 9.8;-r 14.2 2.6 6.2 9.8;@mini 2.2 5.4 1.1;@mini 8 5.4 1.1;m 11 6 2 3.6;@mini 15.5 8 1.1;*c 15.2 3.2'],
    ['Escenario', '$v 1 14 1 11.4 6 11.4 6 8.6 11 8.6 11 5.8 20 5.8 20 14;@mini 2 7.4 1.1;!l 17.6 5.8 17.6 1;!v 17.6 1 13.8 2.3 17.6 3.6']],
  'tecnicas-especificar': [
    ['Lenguaje natural', 'z 1 1 19 10 0;.s 3.4 3.8 14;.s 3.4 6 10;.s 3.4 8.2 12'],
    ['Lenguaje estructurado', '-r 1.4 .8 18.2 13.4;f 1.4 .8 6 13.4;l 1.4 5.3 19.6 5.3;l 1.4 9.8 19.6 9.8;.s 9 3 8;.s 9 7.5 6;.s 9 12 8'],
    ['Notaciones gráficas', 'h 1 1.4 7.4 5.6;*h 12.6 8 7.4 5.6;g 8.4 4.2 16.3 4.2 16.3 7.6'],
    ['Casos de uso', '@yo .8 4 1.1;l 7 7.5 9 7.5;o 14.6 7.5 5.6 3.6', 'Casos de uso (como técnica)']],
  'tecnicas-validar': [
    ['Prototipo', '-r 1.6 1 17.8 12.6;k 1.6 4 19.4 4;.r 4 5.8 6 5.4;$f 12 6 5 2.2;@mano 13.4 7.4 .95'],
    ['Revisión', 'q 6.8 .8 7.4 9;@mini 1.4 3.2 1.2;!@mini 16.2 3.2 1.2;*@mini 3.6 9.4 1.2;%@mini 14 9.4 1.2;$@mini 8.8 10 1.1', 'Revisión o walk-through'],
    ['Auditoría', 'q 1.4 .6 11.6 13.8;@lupa 9 4 1.1'],
    ['Casos de prueba', '*c 1.6 1;.s 7 2.4 12;*c 1.6 5.4;.s 7 6.8 12;!x 1.8 10;.s 7 11.6 12'],
    ['Matriz de trazabilidad', '-r 1 1 19 13;l 1 4.2 20 4.2;l 1 7.5 20 7.5;l 1 10.8 20 10.8;l 5.8 1 5.8 14;l 10.5 1 10.5 14;l 15.3 1 15.3 14;*d 8.1 5.9 1.1;*d 12.9 9.1 1.1;*d 17.6 5.9 1.1;*d 8.1 12.4 1.1']],
  historias: [
    ['Independiente', '.n .8 5 5.6 6;.n 14.6 5 5.6 6;!n 7.6 2.6 5.8 6.4'],
    ['Negociable', '@yo .6 5 1;!@yo 14.9 5 1;$n 8 4.8 5 5.6;g 7 13 14 13;g 14 13 7 13'],
    ['Valiosa', '!@amor 4 1.6 1.4'],
    ['Estimable', '$n 1.6 2.4 8 10;t 5.6 9 5;@reloj 11.4 3.4 .72'],
    ['Small: pequeña', '.k 1.4 1 14.6 1 14.6 13.6 1.4 13.6 1.4 1;!n 13 8.6 5.4 5.4'],
    ['Testable: comprobable', '$n 2.4 1.4 10 12;.s 4.4 5 6;.s 4.4 8 6;*d 15.4 9.4 3.6;-c 13.2 7.6']]
    .map(([a, b], i) => [a, b, 'INVEST'[i] + ' de INVEST']),
  spidr: [
    ['Spikes: investigar', '@lupa 1.4 2 1.3;!T 16.8 10.6 ?', 'Spikes'],
    ['Paths: por caminos', 'l 1 7.5 8 7.5;g 8 7.5 12.4 3 19.4 3;*g 8 7.5 12.4 12 19.4 12;$d 8 7.5 1.4', 'Paths'],
    ['Interfaces: por pantallas', 'w .8 1.6 12 8.4;l 6.8 10 6.8 12.6;l 3.6 12.6 10 12.6;m 14.6 2.4 5.4 10.8', 'Interfaces'],
    ['Data: por datos', 'y .8 2 8.6 11;*y 11.6 2 8.6 11', 'Data'],
    ['Rules: por reglas', '*c 1.6 2.2;.s 7 3.6 12;*c 1.6 8.4;.s 7 9.8 12;.s 7 12 7', 'Rules']],
  gherkin: [
    ['Given: la luz está apagada', '.@luz 6.4 2.2 1.15', 'Given'],
    ['When: pulsas el botón', '-r 2.4 1.6 9 12;!f 4.6 5 4.6 5;@mano 7.6 6.4 1.15', 'When'],
    ['Then: se enciende', '@luz 6.4 2.2 1.15;$l 2 7 4.4 7;$l 16.6 7 19 7;$l 4 2 5.8 3.6;$l 17 2 15.2 3.6;$l 10.5 .4 10.5 1.6', 'Then']],
  software: [
    ['De aplicación: para el usuario', 'w 1.4 1 18.2 12.6;f 4 9 2.8 3;*f 9 7 2.8 5;!f 14 5.4 2.8 6.6', 'Software de aplicación'],
    ['De programación: para crear', 'w 1.4 1 18.2 12.6;l 7 6 4.4 8.8 7 11.6;l 14 6 16.6 8.8 14 11.6;!l 11.6 5.8 9.4 11.8', 'Software de programación'],
    ['De sistema: para la máquina', '@chip 3.6 .8 1', 'Software de sistema']],
  calidad: [
    ['Funcionalidad', '@rueda 5.6 2.6 1.1'], ['Fiabilidad', '*@escudo 5.4 2 1.2'],
    ['Portabilidad', 'w .8 2.6 10.6 8;m 15 1.8 5 10;g 11.8 12.4 15 12.4;$f 3.6 6.4 5 2.2;$f 16 5.6 3 1.8'], ['Usabilidad', 'm 6.6 .8 7.8 13.4;@mano 9.4 6.6 1'],
    ['Mantenibilidad', '@llave 5.4 2 1.25'], ['Eficiencia', '@medidor 2.5 1.6 1']].map(x => [...x, 0]),
  'procesos-iso': [
    ['Principales: hacen el producto', 'g 5 7.5 7 7.5;g 12.4 7.5 14.6 7.5;f .8 5 4.4 5;f 7.6 5 4.8 5;*v 17.6 3.4 20.4 5.2 20.4 9.8 17.6 11.6 14.9 9.8 14.9 5.2', 'Procesos principales'],
    ['De soporte: apoyan al resto', '$f 1 1.6 19 3.4;f 2.6 5 3 8.6;f 9 5 3 8.6;f 15.4 5 3 8.6;l 1 13.8 20 13.8', 'Procesos de soporte'],
    ['Generales: gestión y formación', '-r 5 .8 11 6.4;s 7 3 7;.s 7 5 4;@mini 2 8.8 1.3;!@mini 8.8 8.8 1.3;*@mini 15.6 8.8 1.3', 'Procesos generales']],
  esa: [
    ['1. ¿Qué espera el usuario?', '@yo .8 5.6 1.05;z 8 .8 12.4 7.6 0;!T 14.2 7.4 ?', 'Fase de requisitos de usuario'],
    ['2. ¿Qué software hace falta?', 'q 1.4 .6 11.6 13.8;@lupa 9 4 1.1', 'Fase de requisitos de software'],
    ['3. La estructura', 'l 10.5 5 10.5 7.4;l 4.4 9.4 4.4 7.4 16.6 7.4 16.6 9.4;f 6.8 1 7.4 4;*f 1.2 9.4 6.4 4.4;$f 13.4 9.4 6.4 4.4', 'Fase de diseño arquitectónico'],
    ['4. El software, probado', 'w 1.4 1 18.2 12.6;.s 4 5.6 7;s 5.4 7.8 7;.s 4 10 5;*d 15.4 9.6 3;-c 13.2 7.8', 'Fase de diseño detallado'],
    ['5. La entrega', '$f 1.4 7 6.4 6.4;l 1.4 9.4 7.8 9.4;l 4.6 7 4.6 9.4;g 8.8 10 12.6 10;@yo 14 4.6 1.15', 'Fase de transferencia']],
  agile: [
    ['Personas antes que procesos', '@yo .8 4.2 1;!@yo 6.8 4.2 1;.@rueda 13.4 5.2 .72'],
    ['Que funcione antes que documentarlo', 'w .8 2 11.4 9.6;*c 4.4 5.6;.q 14 2 6.4 10.4'],
    ['Colaborar antes que negociar', '@yo .4 4.4 1;!@yo 6.6 4.4 1;.q 14 2 6.4 10.4'],
    ['Adaptarse antes que seguir el plan', '.k 1 12 19.6 12;!g 1 12 7 12 12 4 19.6 4']],
  comparativa: [
    ['Predictivo: una entrega al final', 'l .8 13.6 20.2 13.6;.f 1.6 11.6 3 2;.f 5.8 11.6 3 2;.f 10 11.6 3 2;!f 14.8 2 4.6 11.6'],
    ['Iterativo: varias entregas', 'l .8 13.6 20.2 13.6;$f 1.6 10 5 3.6;$f 8 6.4 5 7.2;*f 14.4 2 5 11.6'],
    ['Ágil: muchas y seguidas', 'l .8 13.6 20.2 13.6;*f 1.2 11.8 2.2 1.8;*f 4.4 10 2.2 3.6;*f 7.6 8.2 2.2 5.4;*f 10.8 6.4 2.2 7.2;*f 14 4.4 2.2 9.2;*f 17.2 2 2.2 11.6']],
  'xp-valores': [
    ['Comunicación', 'z .8 .8 12 7.4 0;.s 3 3.4 7.4;.s 3 5.4 5;*z 9.4 6 11 6.6 1;-l 11.6 9.2 18 9.2', 'Comunicación (XP)'],
    ['Simplicidad', '.l 1 3 6 5.4 2.4 5.8 7.6 1.4 8 5.6 3.4 3 1.6 6;*g 1.4 11 19.4 11', 'Simplicidad (XP)'],
    ['Realimentación', '@yo .6 4.6 1;w 13 4.6 7.2 6.4;g 6 3.6 10 2 14.4 3.6;!g 14.4 12 10 13.6 6 12', 'Realimentación (XP)'],
    ['Coraje', '.v 11 4.6 20.2 14 1 14;-v 11 4.6 13.4 7 11.6 6.6 10.4 7.8 8.6 7;l 11 4.6 11 .6;!v 11 .6 15.6 1.8 11 3;@mini 4.4 6 1.1', 'Coraje (XP)'],
    ['Respeto', '@yo .4 5.4 1;*@yo 15.1 5.4 1;!@amor 7.4 2.4 .7', 'Respeto (XP)'],
    ['Tarjeta CRC', '-r .8 1.6 19.4 11.8;f .8 1.6 19.4 3;-t 10.5 4 Clase;l 12.6 4.6 12.6 13.4;.s 2.6 7 8;.s 2.6 9.4 6;.s 14.2 7 4.4;.s 14.2 9.4 3']],
  scrum: [
    ['Product Owner: decide', '@yo .8 3.8 1.1;!f 9.4 1.4 10.4 3;$f 9.4 5.8 10.4 3;.f 9.4 10.2 10.4 3;-t 14.6 4 1;t 14.6 8.4 2', 'Product Owner'],
    ['Project Team: construye', '@yo .8 .8 1;*@yo 7.8 .8 1;%@yo 14.8 .8 1;$f .8 9.6 19.4 4;l 7.2 9.6 7.2 13.6;l 13.8 9.6 13.8 13.6', 'Project Team'],
    ['Scrum Manager: quita obstáculos', '$@yo 1.4 4.4 1.15;g 8 9.6 11 9.6;!f 12 6.4 7.6 7;l 12 9.8 19.6 9.8;l 15.8 6.4 15.8 9.8;l .8 13.6 20.2 13.6', 'Scrum Manager'],
    ['Timeboxing: tiempo con tope', '$r 3 .6 15 13.8;@reloj 4.9 1.8 .95', 'Timeboxing']],
  sprint: [
    ['Planificación del sprint', '-r 2 1 17 9.6;$n 4 2.8 3.4 3.4;*n 8.8 2.8 3.4 3.4;!n 13.6 2.8 3.4 3.4;$n 4 6.6 2.6 2.6;l 6 10.6 4.4 14;l 15 10.6 16.6 14'],
    ['Reunión diaria', '@mini 2 5.4 1.4;*@mini 8.2 5.4 1.4;!@mini 14.4 5.4 1.4;$d 10.5 2.6 1.6;l .8 12 20.2 12'],
    ['Revisión del sprint', 'w 1 1.4 11.4 9;*c 4.4 4.8;@yo 14 4.6 1.1'],
    ['Retrospectiva', '*@cara 1 3.6 .72;!@cara 12.2 3.6 .72 1;g 17 1.6 10.5 .8 4 1.8'],
    ['Product increment', '$v 10.5 1 18.5 4.6 18.5 11 10.5 14.4 2.5 11 2.5 4.6;l 2.5 4.6 10.5 8.2 18.5 4.6;l 10.5 8.2 10.5 14.4;*d 16.4 11 3;-c 14.2 9.2']],
  backlogs: [
    ['Product backlog: todo', '!f 4 .8 13 2.3;$f 4 3.6 13 2.3;$f 4 6.4 13 2.3;.f 4 9.2 13 2.3;.f 4 12 13 2.3', 'Product backlog'],
    ['Sprint backlog: lo de ahora', '!f .8 1.4 7 2.4;$f .8 4.8 7 2.4;.f .8 8.2 7 2.4;.f .8 11.6 7 2.4;g 8.4 4.4 11 4.4;-r 11.8 1 8.4 9.4;!n 13 2.4 2.6 2.6;!n 16.6 2.4 2.6 2.6;$n 13 6.4 2.6 2.6;$n 16.6 6.4 2.6 2.6', 'Sprint backlog'],
    ['Burndown: lo que queda', 'l 2 1 2 13 20 13;.k 2 2 19 13;!l 2 2 5 3 8 6 11 6.6 14 9.6 19 13', 'Sprint burndown chart']],
  'casos-de-uso': [
    ['Actor', '@yo 7 2.6 1.35'],
    ['Caso de uso', 'o 10.5 7.5 9 4.8;t 10.5 8.5 Comprar', 'Caso de uso (CU)'],
    ['Actor principal: lo inicia', '@yo .8 4 1.1;g 7 7.5 11 7.5;-r 12 1.4 8.4 12.2;o 16.2 7.5 3.4 2.2', 'Actor principal'],
    ['Actor secundario: ayuda', '-r .6 1.4 8.4 12.2;o 4.8 7.5 3.4 2.2;g 9.6 7.5 13 7.5;.@yo 14 4 1.1', 'Actor secundario']],
  'clases-modales': [
    ['Clase de especificación', '@libro .4 3.4 .55;g 10 7.5 12.6 7.5;f 14 1.6 5.4 3.4;f 14 5.8 5.4 3.4;f 14 10 5.4 3.4'],
    ['Clase modal', '$r .8 5 5.4 5;f 7.8 5 5.4 5;*r 14.8 5 5.4 5;g 6.2 7.5 7.6 7.5;g 13.2 7.5 14.6 7.5;*c 15.6 5.4']],
  'uml-java': [
    ['Agregación: la parte ya existía', '-r .8 1.4 11 12.2;*@mini 3 4.6 1.6;g 16 7.5 12.4 7.5;*@mini 16.4 4.8 1.4', 'Implementar una agregación'],
    ['Composición: el todo la crea', '-r 1.4 1.4 18.2 12.2;@rueda 2.6 4 .72;g 9.6 7.5 12.4 7.5;$f 12.8 4.6 6.2 5.8;t 15.9 8.5 new', 'Implementar una composición']],
  'x-ingenieria': [
    ['La máquina se gasta con el uso', 'l 2 1 2 13.4 20 13.4;!l 3 11.4 11 11 15 8.6 18.6 2;.@rueda 5 2 .55'],
    ['El software, al cambiarlo', 'l 2 1 2 13.4 20 13.4;!l 3 12 5.6 12 6 7.6 9 10 9.6 5 13 7.8 13.6 2.6 18.6 5;d 6 7.6 .8;d 9.6 5 .8;d 13.6 2.6 .8']],
  'x-vocabulario': [
    ['Paradigma: el enfoque', '@brujula 4 1 1', 'Paradigma'],
    ['Método: los pasos', '$v 1 14 1 11 6 11 6 8 11 8 11 5 20 5 20 14;-t 3.5 13.6 1;-t 8.5 12.4 2;-t 15.5 10.6 3;@mini 14 .6 1.1', 'Método'],
    ['Técnica: la herramienta', '@llave 5.4 2 1.25', 'Técnica'],
    ['Modelo del proceso: las tareas', '*f .8 5 5 5;f 8 5 5 5;$f 15.2 5 5 5;g 5.8 7.5 7.6 7.5;g 13 7.5 14.8 7.5', 'Modelo del proceso'],
    ['Modelo del producto: el software', 'h 1 1.4 8 11.6;*h 13 4 7 6.6;l 9 7.4 13 7.4', 'Modelo del producto']],
  'x-normas': [
    ['Organizaciones: publican', '@templo 2.5 1 1'],
    ['CMM y SWEBOK: lo publicado', '$q 9.4 .6 9 11;-q 6 1.8 9 11;q 2.4 3 9 11']],
  'x-paradigmas': [
    ['Espiral', '!g 10.9 7.5 11 7.66 11.04 7.87 10.98 8.11 10.83 8.35 10.57 8.53 10.23 8.63 9.84 8.61 9.45 8.45 9.1 8.15 8.84 7.72 8.73 7.2 8.78 6.63 9.03 6.07 9.46 5.58 10.05 5.24 10.75 5.08 11.51 5.15 12.25 5.46 12.88 6 13.34 6.74 13.57 7.62 13.51 8.57 13.16 9.49 12.53 10.29 11.65 10.89 10.6 11.2 9.46 11.19 8.34 10.82 7.36 10.11 6.61 9.11 6.18 7.9 6.13 6.57 6.49 5.26 7.25 4.08 8.36 3.15 9.72 2.59 11.23 2.45 12.75 2.78 14.14 3.57 15.25 4.76 15.97 6.26 16.22 7.95 15.95 9.67 15.16 11.27 13.9 12.59 12.27 13.49 10.42 13.87 8.49 13.68', 'Ciclo de vida en espiral'],
    ['DRA: equipos en paralelo', '@mini .8 .4 .95;*@mini .8 5.2 .95;%@mini .8 10 .95;f 5 1.6 9 2.2;*f 5 6.4 9 2.2;%f 5 11.2 9 2.2;l 14 2.7 16 2.7 16 12.3 14 12.3;g 14 7.5 17 7.5;$f 17.4 5.8 3 3.4', 'DRA (Desarrollo Rápido de Aplicaciones)'],
    ['Prototipado', '-r 1.6 1 17.8 12.6;k 1.6 4 19.4 4;.r 4 5.8 6 5.4;!T 14.6 11.6 ?', 'Prototipado'],
    ['Cleanroom: matemáticas', '-r 1.4 1.4 18.2 12.2;T 10.5 10.2 f(x)', 'Cleanroom'],
    ['Pruebas de regresión', 'f .8 7.6 5.4 5;f 7.8 7.6 5.4 5;!f 14.8 7.6 5.4 5;*c 1.8 2.4;*c 8.8 2.4;-t 17.5 11.2 +', 'Pruebas de regresión']],
  'x-analisis': [
    ['Flujo de datos', 'g 5 7.5 7 7.5;g 13.8 7.5 15.8 7.5;$r .8 5 4.2 5;o 10.4 7.5 3.4 3.4;*r 16 5 4.2 5', 'Diagrama de flujo de datos'],
    ['Entidad-relación', 'l 6 7.5 15 7.5;r .8 4.6 5.6 5.8;*r 14.6 4.6 5.6 5.8;$v 10.5 4 13.4 7.5 10.5 11 7.6 7.5', 'Diagrama entidad-relación'],
    ['Transición de estados', '$o 4.4 3.6 3.6 2.4;*o 16.6 3.6 3.6 2.4;!o 10.5 11.6 3.6 2.4;g 8.2 3.6 12.6 3.6;g 16 6.2 12.8 9.4;g 8.2 9.4 5 6.4', 'Diagrama de transición de estados'],
    ['Diccionario de datos', '@libro 2 1.4 1;t 6.2 6.6 D;.s 4.4 9 3.6;t 14.8 6.6 E;.s 13 9 3.6', 'Diccionario de datos']],
  'x-requisitos': [
    ['Trazabilidad', 'g 5.4 7.5 7.4 7.5;g 13 7.5 15 7.5;q .8 4.4 4.8 6.2;h 7.8 4.4 5.2 6.2;w 15.2 4.4 5.2 6.2', 'Trazabilidad o rastreabilidad'],
    ['Comité de Cambios', '@mini 2 5 1.4;!@mini 8.6 5 1.4;$@mini 15.2 5 1.4;f .8 11 19.4 2.6;*c 5 0;!x 12.6 .2', 'Comité de Cambios'],
    ['TFEA: cliente y equipo juntos', '@yo 1 2 1.05;!@yo 14.4 2 1.05;$f .8 10 19.4 3.4;-n 9 7.2 3 3', 'TFEA'],
    ['Negociación', 'g 1 4 9 4;!g 20 4 12 4;*r 4 6.8 13 6.4;*c 8.4 8', 'Tareas de la negociación de requisitos']],
  'x-diseno': [
    ['Cohesión alta: todo para lo mismo', '-r 2.4 .8 16.2 13.4;l 6.6 4.4 14.4 10.6;l 14.4 4.4 6.6 10.6;f 4.6 2.8 4 3.2;f 12.4 2.8 4 3.2;f 4.6 9 4 3.2;f 12.4 9 4 3.2;$d 10.5 7.5 1.9', 'Cohesión'],
    ['Acoplamiento bajo: pocos hilos', 'l 7.6 7.5 13.4 7.5;f .8 2.6 6.8 9.8;*f 13.4 2.6 6.8 9.8', 'Acoplamiento'],
    ['Refinamiento: más detalle', 'f .8 4 5 7;g 6.2 7.5 7.4 7.5;f 7.8 4 2.4 3.2;f 10.6 4 2.4 3.2;f 7.8 7.8 2.4 3.2;f 10.6 7.8 2.4 3.2;g 13.4 7.5 14.6 7.5;h 15 3.4 5.4 8.2', 'Refinamiento'],
    ['Ocultación: el interior no se toca', '-r 1 1.4 12.6 12.2;.@rueda 2.8 3.4 .9;@candado 12 5.6 1.05', 'Ocultación (en el diseño)'],
    ['Cohesión temporal: a la vez', '@reloj .6 3.6 .7;g 9 7.5 12 3.4;g 9 7.5 12 7.5;g 9 7.5 12 11.6;f 12.8 1.6 7.2 3.2;*f 12.8 5.9 7.2 3.2;$f 12.8 10.2 7.2 3.2', 'Cohesión temporal'],
    ['Cohesión coincidental: al azar', '-r 1.4 .8 18.2 13.4;!@amor 3 2.2 .55;@llave 12 1.8 .55;$@luz 3.6 8 .62;*d 14.6 10.6 2', 'Cohesión coincidental'],
    ['Por contenido: uno entra en otro', 'f .8 3 8 9;-r 11.4 3 8.8 9;.f 14 5.4 3.6 4.2;!g 6 7.5 15.4 7.5', 'Acoplamiento por contenido']],
  'x-arquitectura': [
    ['Capas', '$f 2 1 17 3.6;*f 2 5.7 17 3.6;f 2 10.4 17 3.6;g 10.5 10.4 10.5 8;g 10.5 5.7 10.5 3.3', 'Modelo de capas o de máquina abstracta'],
    ['Cliente-servidor', 'm 1.4 .8 3.4 6;w .6 8.8 6 5;@servidor 14 1.6 1;g 7.4 6 13 6;g 13 9 7.4 9', 'Modelo cliente-servidor'],
    ['Depósito', 'l 3.4 3 17.6 12;l 17.6 3 3.4 12;.r .8 1 5 3.6;.r 15.2 1 5 3.6;.r .8 10.4 5 3.6;.r 15.2 10.4 5 3.6;y 7 3 7 9', 'Modelo de depósito'],
    ['Llamada-retorno', 'f 6.4 1 8.2 4;*f 1 10 7.4 4;*f 12.6 10 7.4 4;g 8 5.4 4 9.6;k 5.6 9.6 9.4 5.6;g 13 5.4 17 9.6;k 15.4 9.6 11.6 5.6', 'Modelo de llamada-retorno'],
    ['Administrador', 'l 3.4 3 17.6 12;l 17.6 3 3.4 12;.r .8 1 5 3.6;.r 15.2 1 5 3.6;.r .8 10.4 5 3.6;.r 15.2 10.4 5 3.6;!f 7.2 5 6.6 5', 'Modelo de administrador'],
    ['Transmisión', '@altavoz .8 3.4 1;-r 15.4 1 4.8 3.4;*f 15.4 5.8 4.8 3.4;-r 15.4 10.6 4.8 3.4;.k 11 5.4 14.8 2.8;*g 11 7.5 15 7.5;.k 11 9.6 14.8 12.2', 'Modelo de transmisión']],
  'x-interfaz': [
    ['Directa: tocas el objeto', '!f 3.4 1.6 11 7.6;-v 7.6 3.4 11 5.4 7.6 7.4;@mano 10 5.6 1.15', 'Manipulación directa'],
    ['Indirecta: tocas la herramienta', '-r .8 1 5.4 13;!f 2.2 2.4 2.6 2.6;f 2.2 6.2 2.6 2.6;$f 2.2 10 2.6 2.6;@mano 4 7 1;k 9.6 9 12 9;.r 12.6 3.4 7.4 8.4', 'Manipulación indirecta']]
};
const pintaDibujo = (() => {
  const COLOR = { '.': 'g', '!': 'r', '*': 'v', '$': 'a', '%': 'm', '-': 'w' };
  const n = v => +v.toFixed(2);
  const rect = (x, y, w, h, c, r = .7) => `<rect class="${c}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${Math.min(r, w / 5, h / 5).toFixed(2)}"/>`;
  const circ = (x, y, r, c) => `<circle class="${c}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
  const pts = v => v.reduce((s, a, i) => s + (i % 2 ? ' ' : i ? 'L' : 'M') + n(a), '');
  const tra = (d, c = 'l') => `<path class="${c}" d="${d}"/>`;
  const texto = (x, y, t, c, g = 3) => `<text class="${c}" x="${x}" y="${y}" font-size="${g}">${t}</text>`;
  const cabe = (a, g) => n(Math.min(g, 24 / a.slice(2).join(' ').length)); /* que el texto no se salga */
  /* figuras: k es el color principal (A azul por defecto) */
  const FIG = {
    yo: k => tra('M.4 8.6V7.6A2.3 2.8 0 0 1 5 7.6V8.6Z'.replace('.4', '.3'), 'B' + k) + tra('M0 8.6C0 5.6 1 4.4 2.8 4.4S5.6 5.6 5.6 8.6Z', 'B' + k) + circ(2.8, 2.3, 1.9, 'piel') + tra('M.9 2.2A1.9 1.9 0 0 1 4.7 2.2C3.6 2.2 2.8 1.7 2.4 1.1 2.1 1.7 1.6 2.1 .9 2.2Z', 'pelo'),
    mini: k => tra('M0 4C0 2.7 .6 2 1.6 2S3.2 2.7 3.2 4Z', 'B' + k) + circ(1.6, 1.1, 1, 'piel'),
    coche: k => tra('M.6 5V3.6C.6 3 1 2.7 1.6 2.6L2.6 2.4 4 .5C4.2 .2 4.5 0 5 0H8C8.5 0 8.9 .2 9.2 .6L10.4 2.4 11.4 2.7C12 2.9 12.4 3.3 12.4 4V5Z', 'B' + k) + tra('M3.7 2.4 4.8 .9H6.2V2.4ZM7 .9H8.1L9.2 2.4H7Z', 'Bw') + circ(3.4, 5, 1.2, 'Bn') + circ(9.6, 5, 1.2, 'Bn') + circ(3.4, 5, .45, 'Bw') + circ(9.6, 5, .45, 'Bw'),
    luz: k => tra('M1.8 6.2C.7 5.4 0 4.4 0 3.2A3.6 3.2 0 0 1 7.2 3.2C7.2 4.4 6.5 5.4 5.4 6.2V7H1.8Z', 'B' + (k === 'b' ? 'a' : k)) + rect(2, 7, 3.2, 1.8, 'Bg', .4) + tra('M2 7.9H5.2M3.6 7V4.6M2.6 3.8 3.6 4.6 4.6 3.8'),
    lupa: k => tra('M5.3 5.3 8 8', 'mango') + circ(3.2, 3.2, 2.9, 'P' + k) + tra('M1.6 3A1.7 1.7 0 0 1 3 1.6', 'brillo'),
    mano: () => tra('M1.4 7.6 .2 5C-.1 4.3 .8 3.7 1.4 4.3L2 5V.8C2 -.2 3.4 -.2 3.4 .8V3.2C3.6 2.7 4.7 2.8 4.7 3.5 5 3.1 5.9 3.3 5.9 3.9V6L5.3 7.6Z', 'piel'),
    candado: k => tra('M1.4 3.4V2.2A2.1 2.1 0 0 1 5.6 2.2V3.4', 'aro') + rect(0, 3.2, 7, 4.8, 'B' + (k === 'b' ? 'a' : k)) + circ(3.5, 5.2, .7, 'Bn') + tra('M3.5 5.4V6.7'),
    ojo: k => tra('M0 5C2.4 1.4 9.6 1.4 12 5 9.6 8.6 2.4 8.6 0 5Z', 'Bw') + circ(6, 5, 2.3, 'B' + k) + circ(6, 5, 1, 'Bn'),
    lapiz: () => tra('M1 5.2 6 .2 7.8 2 2.8 7Z', 'Ba') + tra('M6 .2 6.5 -.3C6.8 -.6 7.2 -.6 7.5 -.3L8.3 .5C8.6 .8 8.6 1.2 8.3 1.5L7.8 2Z', 'Br') + tra('M1 5.2 .1 7.9 2.8 7Z', 'piel'),
    cubo: k => tra('M.8 2.6H6.4L5.8 9H1.4Z', 'B' + (k === 'b' ? 'r' : k)) + rect(0, 1.2, 7.2, 1.4, 'B' + (k === 'b' ? 'r' : k), .4) + tra('M2.5 1.2V.2H4.7V1.2M2.7 4V7.6M4.5 4V7.6'),
    rueda: k => { let d = ''; for (let i = 0; i < 8; i++) for (const [a, r] of [[-.24, 3.4], [-.15, 4.6], [.15, 4.6], [.24, 3.4]]) { const t = i * Math.PI / 4 + a; d += `${d ? 'L' : 'M'}${n(4.6 + r * Math.cos(t))} ${n(4.6 + r * Math.sin(t))}`; } return tra(d + 'Z', 'B' + k) + circ(4.6, 4.6, 1.6, 'Bw'); },
    amor: () => tra('M4.6 8C1.6 5.8 0 4.2 0 2.4A2.4 2.4 0 0 1 4.6 1.4 2.4 2.4 0 0 1 9.2 2.4C9.2 4.2 7.6 5.8 4.6 8Z', 'Br'),
    llave: k => tra('M6.7 .3A2.6 2.6 0 0 0 3.7 3.6L.4 6.9A1.1 1.1 0 0 0 2 8.5L5.3 5.2A2.6 2.6 0 0 0 8.6 2.2L7 3.6 5.6 3.3 5.3 1.9Z', 'B' + (k === 'b' ? 'g' : k)),
    escudo: k => tra('M4.4 0 8.8 1.4V4.6C8.8 7 6.8 8.6 4.4 9.6 2 8.6 0 7 0 4.6V1.4Z', 'B' + k) + tra('M2.5 4.7 4 6.2 6.5 3.4', 'blanca'),
    cara: (k, triste) => circ(4.4, 4.4, 4.2, 'Ba') + circ(3, 3.6, .5, 'Bn') + circ(5.8, 3.6, .5, 'Bn') + tra(triste ? 'M2.6 6.6Q4.4 5 6.2 6.6' : 'M2.4 5.6Q4.4 7.6 6.4 5.6'),
    reloj: () => rect(5, -.4, 2, 1.4, 'Br', .3) + circ(6, 6.4, 5.4, 'Bw') + tra('M6 2.2V3M6 9.8V10.6M1.8 6.4H2.6M9.4 6.4H10.2') + tra('M6 6.4V3.6M6 6.4 8.2 7.6', 'aguja'),
    medidor: () => tra('M0 10.4A8 8 0 0 1 16 10.4Z', 'Bw') + tra('M1.7 10.2A6.3 6.3 0 0 1 4.6 5', 'arcoR') + tra('M5.5 4.5A6.3 6.3 0 0 1 10.5 4.5', 'arcoA') + tra('M11.4 5A6.3 6.3 0 0 1 14.3 10.2', 'arcoV') + tra('M8 10 11.6 6.4', 'aguja') + circ(8, 10, .9, 'Bn'),
    edificio: () => rect(0, 0, 11, 13, 'Bb', .4) + [1.6, 4.6, 7.6].map(x => [1.6, 4.4, 7.2].map(y => rect(x, y, 1.8, 1.7, 'Ba', .2)).join('')).join('') + rect(4.2, 10, 2.6, 3, 'Br', .2),
    balanza: () => tra('M7.5 1.4V12M4.4 12.4H10.6M1.8 2.6H13.2') + tra('M2.6 2.6 .6 7.4M2.6 2.6 4.6 7.4M12.4 2.6 10.4 7.4M12.4 2.6 14.4 7.4') + tra('M0 7.4H5.2A2.6 2 0 0 1 0 7.4ZM9.8 7.4H15A2.6 2 0 0 1 9.8 7.4Z', 'Ba') + circ(7.5, 1.2, .9, 'Br'),
    libro: () => tra('M8.5 1.6C6 0 3 0 0 .8V11.4C3 10.6 6 10.6 8.5 12.2 11 10.6 14 10.6 17 11.4V.8C14 0 11 0 8.5 1.6Z', 'Pb') + tra('M8.5 1.6V12.2'),
    chip: () => tra('M3.4 0V13.4M7 0V13.4M10.6 0V13.4M0 3.2H14M0 6.7H14M0 10.2H14') + rect(1.6, 1.6, 10.8, 10.2, 'Bv') + rect(4.4, 4.2, 5.2, 5, 'Bn', .3),
    puzle: () => rect(0, 0, 6.6, 6.4, 'Bb', .3) + rect(7.4, 0, 6.6, 6.4, 'Bv', .3) + rect(0, 7.2, 6.6, 6.4, 'Ba', .3) + rect(7.4, 7.2, 6.6, 6.4, 'Br', .3) + circ(6.9, 3.2, 1.1, 'Bb') + circ(3.3, 6.9, 1.1, 'Ba') + circ(10.7, 6.9, 1.1, 'Bv') + circ(7.1, 10.4, 1.1, 'Br'),
    calendario: () => rect(0, .8, 8.6, 9, 'Bw') + rect(0, .8, 8.6, 2.6, 'Br') + tra('M2.4 0V1.8M6.2 0V1.8') + [1.4, 3.6, 5.8].map(x => [4.6, 6.8].map(y => rect(x, y, 1.4, 1.2, x + y > 12 ? 'Bv' : 'Bg', .2)).join('')).join(''),
    brujula: () => circ(6.5, 6.5, 6.2, 'Bw') + tra('M6.5 1.2V2.2M6.5 10.8V11.8M1.2 6.5H2.2M10.8 6.5H11.8') + tra('M9.6 3.4 7.4 7.4 5.6 5.6Z', 'Br') + tra('M3.4 9.6 5.6 5.6 7.4 7.4Z', 'Bb'),
    templo: () => tra('M8 0 16 4.4H0Z', 'Ba') + [1.4, 5.2, 9, 12.8].map(x => rect(x, 4.4, 1.8, 6.2, 'Bw', .2)).join('') + rect(0, 10.6, 16, 2, 'Bb', .3),
    servidor: () => [0, 4, 8].map(y => rect(0, y, 6.4, 3.6, 'Bb', .4) + circ(1.6, y + 1.8, .5, 'Bv') + tra(`M3.2 ${y + 1.8}H5.2`)).join(''),
    altavoz: () => tra('M0 2.8H2.6L7.4 0V8.4L2.6 5.6H0Z', 'Br') + tra('M8.6 2.6Q9.8 4.2 8.6 5.8'),
    ficha: () => rect(0, 0, 9, 11, 'Pb') + circ(4.5, 3.4, 1.6, 'piel') + tra('M2 7.6C2 5.9 3 5.3 4.5 5.3S7 5.9 7 7.6Z', 'Bb') + tra('M2 9.4H7', 'renglon')
  };
  const flecha = (x, y, X, Y) => { const a = Math.atan2(Y - y, X - x), p = t => `${n(X - 1.15 * Math.cos(a + t))} ${n(Y - 1.15 * Math.sin(a + t))}`; return `M${p(.55)}L${n(X)} ${n(Y)}L${p(-.55)}`; };
  return d => {
    const s = d.split(';').filter(Boolean).map(o => {
      const c = COLOR[o[0]] || 'b'; if (COLOR[o[0]]) o = o.slice(1);
      const [k, ...a] = o.split(' '), v = a.map(Number), [x, y, w, h] = v, lin = c === 'b' ? 'l' : 'l L' + c, P = 'P' + c, B = 'B' + c;
      const caja = (cls, cab, extra) => rect(x, y, w, h, cls) + (cab ? tra(`M${x} ${y + cab}H${n(x + w)}`) : '') + (extra || '');
      const filas = (y0, y1) => { let r = ''; for (let j = y0, i = 0; j < y1; j += 1.9, i++) r += `M${n(x + 1.3)} ${n(j)}H${n(x + w - 1.3 - (i % 3 === 1 ? w * .22 : 0))}`; return r ? tra(r, 'renglon') : ''; };
      if (k[0] === '@') return `<g transform="translate(${x} ${y})${w && w !== 1 ? ` scale(${w})` : ''}">${FIG[k.slice(1)](c, h)}</g>`;
      return {
        r: () => rect(x, y, w, h, P), f: () => rect(x, y, w, h, B, .5), o: () => `<ellipse class="${P}" cx="${x}" cy="${y}" rx="${w}" ry="${h}"/>`, d: () => circ(x, y, w, B),
        l: () => tra(pts(v), lin), k: () => tra(pts(v), lin + ' dis'), g: () => tra(pts(v) + flecha(...v.slice(-4)), lin), v: () => tra(pts(v) + 'Z', B),
        h: () => rect(x, y, w, h, P, .4) + rect(x, y, w, Math.min(1.8, h * .36), B, .3) + tra(`M${n(x + .9)} ${n(y + h * .56)}H${n(x + w * .75)}M${n(x + .9)} ${n(y + h * .78)}H${n(x + w * .6)}`, 'renglon'),
        t: () => texto(x, y, a.slice(2).join(' '), 't t' + c, cabe(a, 3)), T: () => texto(x, y, a.slice(2).join(' '), 't t' + c, cabe(a, 8.5)),
        q: () => tra(`M${x} ${y}H${n(x + w - 2)}L${n(x + w)} ${y + 2}V${n(y + h)}H${x}Z`, c === 'b' ? 'Bw' : 'P' + c) + tra(`M${n(x + w - 2)} ${y}V${y + 2}H${n(x + w)}`) + (v[4] ? '' : filas(y + 3, y + h - 1)),
        w: () => rect(x, y, w, h, 'Bw') + rect(x, y, w, 2.2, 'Bb', .6) + [1.1, 2.3, 3.5].map(i => circ(x + i, y + 1.1, .32, 'luz')).join(''),
        m: () => rect(x, y, w, h, 'Bn', 1.1) + rect(x + .5, y + 1, w - 1, h - 2.2, 'plana', .3) + circ(x + w / 2, y + h - .6, .28, 'luz'),
        y: () => tra(`M${x} ${y + 1.6}V${n(y + h - 1.6)}A${w / 2} 1.6 0 0 0 ${n(x + w)} ${n(y + h - 1.6)}V${y + 1.6}`, B) + `<ellipse class="${P}" cx="${n(x + w / 2)}" cy="${y + 1.6}" rx="${w / 2}" ry="1.6"/>` + tra([.36, .66].map(t => `M${x} ${n(y + h * t)}A${w / 2} 1.6 0 0 0 ${n(x + w)} ${n(y + h * t)}`).join('')),
        z: () => { const e = v[4] ? x + w - 2.4 : x + 2.4, u = v[4] ? 1 : -1; return tra(`M${x + 1} ${y}H${n(x + w - 1)}Q${n(x + w)} ${y} ${n(x + w)} ${y + 1}V${n(y + h - 1)}Q${n(x + w)} ${n(y + h)} ${n(x + w - 1)} ${n(y + h)}H${n(Math.max(e, e - u * 1.6))}L${n(e + u * .8)} ${n(y + h + 1.8)}L${n(Math.min(e, e - u * 1.6))} ${n(y + h)}H${x + 1}Q${x} ${n(y + h)} ${x} ${n(y + h - 1)}V${y + 1}Q${x} ${y} ${x + 1} ${y}Z`, c === 'b' ? 'Pb' : B); },
        s: () => tra(`M${x} ${y}h${w}`, c === 'g' ? 'renglon' : 'renglon azul'), p: () => '',
        n: () => tra(`M${x} ${y}H${n(x + w)}V${n(y + h - w * .28)}L${n(x + w * .72)} ${n(y + h)}H${x}Z`, B) + tra(`M${n(x + w)} ${n(y + h - w * .28)}H${n(x + w * .72)}V${n(y + h)}`),
        c: () => tra(`M${x} ${y + 2.2}l1.6 1.6L${x + 4.4} ${y + .4}`, 'gr G' + c), x: () => tra(`M${x} ${y}l3.4 3.4M${x + 3.4} ${y}l-3.4 3.4`, 'gr G' + c)
      }[k]();
    });
    return `<svg class="dibu" viewBox="-.6 -.6 22.2 16.2" aria-hidden="true">${s.join('')}</svg>`;
  };
})();

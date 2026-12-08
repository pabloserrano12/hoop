'use strict';
// Banco de preguntas — Tema 1: El cuerpo humano (3º ESO)
// Q(tema, pregunta, correcta, [3 incorrectas], explicación)   V(tema, afirmación, esVerdadera, explicación)

const TOPICS = [
  { name: 'Definiciones y anatomía', icon: '🧍' },
  { name: 'Seres vivos y niveles', icon: '🌿' },
  { name: 'Bioelementos, agua y sales', icon: '⚛️' },
  { name: 'Biomoléculas orgánicas', icon: '🍬' },
  { name: 'La célula', icon: '🔬' },
  { name: 'Membrana y transporte', icon: '🚪' },
  { name: 'Orgánulos', icon: '🏭' },
  { name: 'Núcleo, ADN y división', icon: '🧬' },
  { name: 'Medio interno y células madre', icon: '💧' },
  { name: 'Los tejidos', icon: '🧱' },
  { name: 'Órganos, sistemas y aparatos', icon: '🫀' },
  { name: 'Reto integrado', icon: '🧩' },
];

const Q = (t, q, a, w, e) => ({ t, q, type: 'mc', a, w, e });
const V = (t, q, truth, e) => ({ t, q, type: 'tf', truth, e });

const BANK = [
  // 0 · Definiciones y anatomía
  Q(0, '¿Qué estudia la anatomía?', 'La estructura y disposición de las partes del cuerpo', ['La función de cada parte del cuerpo', 'Las enfermedades de los órganos', 'Solo los tejidos'], 'Anatomía = estructura. Fisiología = función.'),
  Q(0, 'La fisiología es la ciencia que estudia…', 'Las funciones de las distintas partes del cuerpo', ['La forma y posición de los huesos', 'Las alteraciones de los órganos enfermos', 'Las células al microscopio'], 'Fisiología = cómo funciona cada parte.'),
  Q(0, '¿Cómo se llama la rama de la anatomía que estudia los tejidos?', 'Histología', ['Patología', 'Fisiología', 'Trastorno'], 'Histología = estudio de los tejidos.'),
  Q(0, 'Una alteración anatómica y/o fisiológica de tejidos u órganos enfermos se llama…', 'Patología', ['Histología', 'Fisiología', 'Anatomía'], 'Patología = enfermedad o dolencia con alteración de tejidos u órganos.'),
  Q(0, '¿En qué se diferencia un trastorno de una patología?', 'En el trastorno no hace falta que haya una causa orgánica clara', ['El trastorno solo afecta a la piel', 'El trastorno siempre es hereditario', 'No hay ninguna diferencia'], 'Un trastorno altera el funcionamiento normal sin causa orgánica evidente.'),
  V(0, 'En la posición anatómica, las palmas de las manos miran hacia delante.', true, 'Cabeza recta, mirada al frente, brazos extendidos junto al cuerpo y palmas hacia delante.'),
  Q(0, '¿Cuál describe correctamente la posición anatómica?', 'Cabeza recta, brazos junto al cuerpo con palmas al frente y pies paralelos', ['Brazos cruzados y pies separados en V', 'Palmas hacia atrás y cabeza ladeada', 'Sentado con las piernas cruzadas'], 'Es una posición de referencia fijada por convenio.'),
  Q(0, 'El plano que divide el cuerpo en mitad derecha y mitad izquierda es el…', 'Sagital', ['Frontal (coronal)', 'Transversal', 'Oblicuo'], 'Sagital: derecha/izquierda. Frontal: delante/detrás. Transversal: arriba/abajo.'),
  Q(0, 'El plano frontal o coronal separa el cuerpo en…', 'Parte anterior y parte posterior', ['Derecha e izquierda', 'Superior e inferior', 'Cabeza y tronco'], 'Frontal o coronal = delante y detrás.'),
  Q(0, 'Un corte transversal (u horizontal) divide el cuerpo en…', 'Parte superior y parte inferior', ['Mitad derecha e izquierda', 'Parte anterior y posterior', 'Dos mitades idénticas'], 'Transversal = arriba y abajo.'),

  // 1 · Seres vivos y niveles
  Q(1, '¿Cuál de estos NO es un reino de seres vivos?', 'Reino mineral', ['Reino hongos', 'Reino protista', 'Reino monera'], 'Los cinco reinos: animal, vegetal, hongos, protista y monera.'),
  Q(1, 'Setas, mohos y levaduras pertenecen al reino…', 'Hongos', ['Vegetal', 'Protista', 'Monera'], 'Setas, mohos y levaduras = reino hongos.'),
  Q(1, 'Las bacterias pertenecen al reino…', 'Monera (procariota)', ['Protista', 'Hongos', 'Animal'], 'Monera o procariota: bacterias.'),
  Q(1, 'Protozoos y algas forman parte del reino…', 'Protista o protoctista', ['Monera', 'Hongos', 'Vegetal'], 'Protista = protozoos y algas.'),
  Q(1, 'El ser humano es un organismo…', 'Pluricelular eucariota del reino animal', ['Unicelular procariota', 'Pluricelular procariota', 'Unicelular eucariota del reino protista'], 'Tenemos muchas células y todas con núcleo.'),
  Q(1, '¿Cuál es el orden correcto de los niveles de organización, de menor a mayor?', 'Atómico, molecular, celular, tisular, órgano, sistema/aparato, organismo', ['Atómico, celular, molecular, tisular, órgano, sistema/aparato, organismo', 'Molecular, atómico, celular, órgano, tisular, sistema/aparato, organismo', 'Atómico, molecular, tisular, celular, órgano, organismo, sistema/aparato'], 'Átomo ⇒ molécula ⇒ célula ⇒ tejido ⇒ órgano ⇒ sistema/aparato ⇒ organismo.'),
  Q(1, 'Según el principio de emergencia, cada nivel de organización superior…', 'Engloba a todos los niveles anteriores', ['Es independiente de los anteriores', 'Sustituye a los anteriores', 'No aporta nada nuevo'], 'El nivel superior contiene a los inferiores y suma propiedades nuevas.'),
  Q(1, 'Una propiedad emergente es aquella que…', 'Aparece en un nivel de organización y no estaba en el anterior', ['Comparten todos los niveles', 'Se hereda de los padres', 'Desaparece al subir de nivel'], 'Ej.: las neuronas por separado no «piensan», pero el cerebro sí.'),

  // 2 · Bioelementos, agua y sales
  Q(2, 'Los bioelementos primarios más abundantes (~96 %) son…', 'C, H, O y N', ['Na, K, Ca y Cl', 'Fe, Cu, Mo y Cr', 'P, S, Na y K'], 'C, H, O y N. Además P y S (~3 %).'),
  Q(2, 'Na, K, Ca y Cl son bioelementos…', 'Secundarios (~1 %)', ['Primarios', 'Oligoelementos', 'Inertes'], 'Secundarios: Na, K, Ca, Cl.'),
  Q(2, 'Los oligoelementos (Fe, Cu, Mo, Cr…) se caracterizan por…', 'Estar en cantidades muy pequeñas (~0,1 %) pero ser necesarios', ['Ser los más abundantes', 'No ser necesarios', 'Existir solo en la materia inerte'], 'Poca cantidad, pero imprescindibles.'),
  Q(2, '¿Qué biomoléculas están presentes tanto en seres vivos como en materia inerte?', 'Las inorgánicas (agua y sales minerales)', ['Las proteínas', 'Los ácidos nucleicos', 'Las orgánicas'], 'Las orgánicas son exclusivas de los seres vivos.'),
  Q(2, '¿Cuál de estas NO es una biomolécula orgánica?', 'Agua', ['Glúcidos', 'Lípidos', 'Proteínas'], 'Orgánicas: glúcidos, lípidos, proteínas, ácidos nucleicos y vitaminas.'),
  Q(2, '¿Qué porcentaje aproximado del organismo es agua?', 'Un 65 %', ['Un 10 %', 'Un 30 %', 'Un 95 %'], 'Aproximadamente dos tercios de nuestro cuerpo.'),
  Q(2, '¿Cuál NO es una función principal del agua?', 'Almacenar la información genética', ['Regular la temperatura corporal', 'Transportar sustancias', 'Ser el medio de las reacciones celulares'], 'La información genética la guarda el ADN. El agua también ayuda a eliminar desechos.'),
  Q(2, 'El oxígeno (O₂) en la célula sirve para…', 'Obtener energía (función energética)', ['Formar los huesos', 'Guardar la información genética', 'Defender de infecciones'], 'Se usa en la respiración celular.'),
  Q(2, 'Las sales minerales disueltas (iones) tienen función…', 'Reguladora', ['Estructural', 'Energética', 'Defensiva'], 'Disueltas regulan reacciones; sólidas (huesos) dan estructura.'),
  Q(2, 'Los huesos contienen sales minerales sin disolver. ¿Qué función cumplen ahí?', 'Estructural', ['Reguladora', 'Energética', 'Transporte'], 'Sales en estado sólido = función estructural.'),

  // 3 · Biomoléculas orgánicas
  Q(3, 'La fructosa es un…', 'Monosacárido', ['Disacárido', 'Polisacárido', 'Lípido'], 'La fructosa es un monosacárido. La sacarosa (glucosa + fructosa) sí es un disacárido.'),
  Q(3, '¿Cuál de estos azúcares es un disacárido?', 'Sacarosa', ['Glucosa', 'Fructosa', 'Celulosa'], 'Disacáridos: sacarosa, lactosa, maltosa.'),
  Q(3, '¿Cuál de estos glúcidos es un polisacárido?', 'Glucógeno', ['Lactosa', 'Glucosa', 'Sacarosa'], 'Polisacáridos: almidón, glucógeno y celulosa.'),
  Q(3, 'Los polisacáridos…', 'No tienen sabor dulce y están formados por muchos monosacáridos', ['Son dulces y se absorben rápido', 'Son lípidos de reserva', 'Están formados por aminoácidos'], 'Los dulces y de absorción rápida son mono y disacáridos.'),
  Q(3, 'En el ser humano, la celulosa actúa como…', 'Fibra alimentaria', ['Fuente de aminoácidos', 'Hormona', 'Vitamina'], 'En las plantas forma la pared celular; en nosotros es fibra.'),
  Q(3, '¿Cuánta energía aporta 1 g de grasa?', '9 kcal', ['4 kcal', '1 kcal', '2 kcal'], 'Grasa: 9 kcal/g. Glucosa: 4 kcal/g.'),
  Q(3, '¿Cuánta energía aporta 1 g de glucosa?', '4 kcal', ['9 kcal', '7 kcal', '12 kcal'], 'Glucosa: 4 kcal/g.'),
  Q(3, 'El aceite de oliva es un ejemplo de grasa…', 'Insaturada', ['Saturada', 'TRANS', 'Fosfolípido'], 'Saturada: mantequilla. Insaturada: aceite de oliva. TRANS: margarina.'),
  Q(3, 'Los fosfolípidos y el colesterol forman parte de…', 'Las membranas biológicas', ['La pared celular', 'Los ribosomas', 'Los cromosomas'], 'Es la función estructural de los lípidos.'),
  Q(3, '¿Cuál de estas vitaminas NO es liposoluble?', 'Vitamina C', ['Vitamina A', 'Vitamina D', 'Vitamina K'], 'Liposolubles: A, D, E y K. Hidrosolubles: C y complejo B.'),
  Q(3, 'Las hormonas sexuales y las vitaminas liposolubles son ejemplos de la función… de los lípidos', 'Reguladora', ['Estructural', 'Energética', 'Defensiva'], 'Los lípidos también regulan procesos del organismo.'),
  Q(3, 'Las proteínas son moléculas grandes formadas por…', 'Aminoácidos', ['Monosacáridos', 'Nucleótidos', 'Ácidos grasos'], 'Unidades más pequeñas: aminoácidos (aa).'),
  Q(3, 'Los ácidos nucleicos (ADN y ARN) están formados por la unión de…', 'Nucleótidos', ['Aminoácidos', 'Monosacáridos', 'Vitaminas'], 'ADN = ácido desoxirribonucleico; ARN = ácido ribonucleico.'),
  Q(3, 'Las enzimas, la insulina y la hemoglobina son ejemplos de…', 'Proteínas', ['Lípidos', 'Glúcidos', 'Ácidos nucleicos'], 'Las proteínas tienen función reguladora, de transporte y de defensa (anticuerpos).'),
  Q(3, '¿Qué vitamina favorece la absorción de calcio?', 'Vitamina D (calciferol)', ['Vitamina C', 'Vitamina K', 'Vitamina A'], 'La D se encuentra en pescados azules y leche.'),
  Q(3, '¿Qué vitamina es fundamental en la coagulación de la sangre?', 'Vitamina K', ['Vitamina A', 'Vitamina C', 'Vitamina D'], 'Se encuentra en verduras de hoja verde.'),
  Q(3, 'El retinol (vitamina A) está relacionado con…', 'La visión (percepción de la luz)', ['La coagulación', 'La absorción de calcio', 'La formación de glóbulos rojos'], 'Abunda en frutas y verduras naranjas y en la leche.'),
  Q(3, '¿Cuántas vitaminas forman el complejo B?', '8', ['3', '5', '12'], 'Intervienen en el sistema nervioso y en la formación de glóbulos rojos.'),
  Q(3, 'El ácido ascórbico es la vitamina…', 'C', ['A', 'D', 'K'], 'Vitamina C: crecimiento de tejidos; abunda en los cítricos.'),
  V(3, 'Las vitaminas se necesitan en grandes cantidades.', false, 'Se necesitan en pequeña cantidad, pero son indispensables.'),

  // 4 · La célula
  Q(4, '¿Qué tres funciones vitales realiza la célula?', 'Nutrición, relación y reproducción', ['Respiración, digestión y excreción', 'Movimiento, crecimiento y sueño', 'Nutrición, circulación y locomoción'], 'La célula es la unidad más pequeña capaz de realizar las tres.'),
  Q(4, 'Las células (5–120 µm) solo pueden observarse con…', 'Un microscopio', ['Una lupa de bolsillo', 'Rayos X', 'Un telescopio'], 'Ópticos (m.o.) o electrónicos (m.e.).'),
  Q(4, 'En las células procariotas el ADN está disperso en el citoplasma, en una zona llamada…', 'Nucleoide', ['Nucleolo', 'Cromatina', 'Matriz'], 'No tienen núcleo: tienen nucleoide.'),
  Q(4, '¿Qué caracteriza a las células procariotas?', 'Son unicelulares, sin núcleo ni orgánulos membranosos', ['Forman seres pluricelulares', 'Tienen membrana nuclear', 'Tienen mitocondrias y Golgi'], 'Las bacterias son procariotas.'),
  Q(4, 'En las células eucariotas el ADN está separado del citoplasma por…', 'La membrana nuclear', ['La pared celular', 'El nucleoide', 'El citoesqueleto'], 'Eucariota = con núcleo verdadero.'),
  Q(4, 'Nutrición autótrofa, cloroplastos, pared celular y una gran vacuola: ¿qué célula es?', 'Eucariota vegetal', ['Eucariota animal', 'Procariota', 'Ninguna'], 'La célula vegetal fabrica su propia materia orgánica.'),
  Q(4, 'Una célula eucariota con centrosoma, nutrición heterótrofa y muchas vacuolas pequeñas es…', 'Animal', ['Vegetal', 'Procariota', 'Una bacteria autótrofa'], 'Las animales son heterótrofas.'),
  Q(4, 'Nutrición autótrofa significa…', 'Fabricar la propia materia orgánica', ['Tomar la materia orgánica de otros seres vivos', 'No necesitar nutrientes', 'Alimentarse solo de grasas'], 'En vegetales se hace en los cloroplastos.'),
  V(4, 'Las células humanas tienen pared celular.', false, 'La pared celular es propia de las células vegetales.'),

  // 5 · Membrana y transporte
  Q(5, '¿Qué función tiene la membrana plasmática?', 'Separa el medio interno del externo y controla qué entra y sale (semipermeable)', ['Fabrica proteínas', 'Produce energía', 'Guarda el ADN'], 'Es semipermeable: tiene permeabilidad selectiva.'),
  Q(5, 'La membrana plasmática está formada principalmente por una bicapa de…', 'Fosfolípidos', ['Glúcidos', 'Ácidos nucleicos', 'Vitaminas'], 'Con proteínas y otros lípidos insertados.'),
  Q(5, 'En la bicapa de fosfolípidos, las colas apolares quedan…', 'Hacia el interior de la membrana', ['Hacia el exterior', 'Hacia el núcleo', 'Sin orientación fija'], 'Cabezas polares hacia fuera; colas apolares hacia dentro.'),
  Q(5, 'La difusión pasiva se produce…', 'A favor de gradiente y sin gasto de energía', ['En contra de gradiente con gasto de ATP', 'Solo en células vegetales', 'Mediante vesículas'], 'De mayor a menor concentración.'),
  Q(5, 'La ósmosis es el paso de…', 'Agua (disolvente) de la zona más diluida a la menos diluida', ['Proteínas mediante vesículas', 'Solutos en contra de gradiente', 'Sólidos por fagocitosis'], 'Es un tipo de difusión pasiva.'),
  Q(5, 'El equilibrio osmótico se alcanza cuando…', 'Las concentraciones a ambos lados se igualan', ['Desaparece la membrana', 'Se gasta todo el ATP', 'Sale toda el agua'], 'Cuando se igualan, cesa el movimiento neto de agua.'),
  Q(5, 'El transporte activo necesita…', 'Energía en forma de ATP y va en contra de gradiente', ['Nada de energía', 'Solo vesículas', 'Solo agua'], 'De menor a mayor concentración.'),
  Q(5, '«En contra de gradiente» significa ir de…', 'Menor a mayor concentración', ['Mayor a menor concentración', 'Dentro del núcleo al citoplasma', 'Una célula animal a una vegetal'], 'Por eso hace falta energía.'),
  Q(5, 'La membrana se hunde, rodea la sustancia y forma una vesícula interna. ¿Qué proceso es?', 'Endocitosis', ['Exocitosis', 'Ósmosis', 'Difusión pasiva'], 'La fagocitosis es un caso particular.'),
  Q(5, 'Una vesícula se fusiona con la membrana y libera su contenido al exterior. Es…', 'Exocitosis', ['Endocitosis', 'Ósmosis', 'Fagocitosis'], 'Exocitosis = sale; endocitosis = entra.'),
  Q(5, 'La fagocitosis es un caso particular de…', 'Endocitosis', ['Exocitosis', 'Ósmosis', 'Transporte activo'], 'La célula «engulle» partículas grandes.'),
  Q(5, 'Las moléculas grandes entran y salen de la célula mediante…', 'Endocitosis y exocitosis', ['Difusión simple', 'Ósmosis', 'No pueden atravesar la membrana'], 'Las pequeñas (H₂O, O₂) usan difusión o transporte activo.'),

  // 6 · Orgánulos
  Q(6, 'El citosol es…', 'La disolución gelatinosa rica en agua donde flotan los orgánulos', ['La membrana del núcleo', 'Un orgánulo de doble membrana', 'El material genético'], 'Forma parte del citoplasma.'),
  Q(6, '¿Qué orgánulo tiene ribosomas pegados y produce, almacena y transporta proteínas?', 'Retículo endoplasmático rugoso (RER)', ['Retículo endoplasmático liso (REL)', 'Lisosoma', 'Centrosoma'], 'El RER está cerca del núcleo.'),
  Q(6, 'El retículo endoplasmático liso (REL) se encarga de los…', 'Lípidos', ['Glúcidos', 'Ácidos nucleicos', 'Vitaminas hidrosolubles'], 'No tiene ribosomas.'),
  Q(6, '¿Qué orgánulo fabrica proteínas y NO tiene membrana?', 'Ribosoma', ['Mitocondria', 'Lisosoma', 'Aparato de Golgi'], 'Libres o adosados al RER.'),
  Q(6, '¿Qué orgánulo modifica las sustancias del retículo y las empaqueta en vesículas?', 'Aparato de Golgi', ['Mitocondria', 'Ribosoma', 'Vacuola'], 'Formado por dictiosomas.'),
  Q(6, '¿Qué orgánulos realizan la digestión celular?', 'Lisosomas', ['Mitocondrias', 'Ribosomas', 'Centriolos'], 'Se forman a partir del Golgi.'),
  Q(6, '¿Dónde se realiza la respiración celular?', 'En las mitocondrias', ['En los ribosomas', 'En el núcleo', 'En el aparato de Golgi'], 'Doble membrana con pliegues. Necesita oxígeno y da energía.'),
  Q(6, 'El centrosoma está formado por…', 'Dos centriolos (cilindros huecos)', ['Dos membranas', 'Ribosomas', 'Cromosomas'], 'Interviene en la división celular y en el citoesqueleto.'),
  Q(6, '¿Cuál de estas estructuras NO es un verdadero orgánulo?', 'Citoesqueleto', ['Mitocondria', 'Aparato de Golgi', 'Lisosoma'], 'Es una red dinámica de filamentos proteicos.'),
  Q(6, 'Las vacuolas son vesículas que…', 'Almacenan agua con sustancias de reserva o de desecho', ['Fabrican proteínas', 'Producen energía', 'Contienen el ADN'], 'Pequeñas y numerosas en animales; una grande en vegetales.'),
  V(6, 'Los ribosomas tienen membrana.', false, 'Son estructuras no membranosas.'),

  // 7 · Núcleo, ADN y división
  Q(7, 'El núcleo dirige la actividad celular porque contiene…', 'El ADN (la información genética)', ['Los ribosomas', 'El ATP', 'Los lisosomas'], 'Está rodeado por doble membrana porosa.'),
  Q(7, 'El nucleolo está formado por fibras de ARN y sirve para…', 'Fabricar los ribosomas', ['Digerir sustancias', 'Obtener energía', 'Transportar lípidos'], 'Los ribosomas luego pasan al citoplasma.'),
  Q(7, 'En el núcleo interfásico el ADN está en forma de…', 'Cromatina', ['Cromosomas', 'Ribosomas', 'Nucleolo'], 'En interfase también se duplica el ADN.'),
  Q(7, 'En el núcleo en división el ADN se condensa en…', 'Cromosomas', ['Cromatina', 'Vesículas', 'Nucleoide'], 'Cromatina en interfase, cromosomas en división.'),
  Q(7, 'El ser humano tiene…', '46 cromosomas (23 de cada progenitor)', ['23 cromosomas', '44 cromosomas', '48 cromosomas'], '23 del padre + 23 de la madre.'),
  Q(7, 'De los 23 pares de cromosomas humanos, ¿cuántos son autosomas?', '22 pares', ['23 pares', '21 pares', '1 par'], '22 pares de autosomas + el par 23 sexual (XX mujer, XY hombre).'),
  Q(7, 'La mitosis produce…', 'Dos células hijas iguales a la madre', ['Cuatro células haploides', 'Gametos', 'Una sola célula'], 'La realizan las células somáticas.'),
  Q(7, 'La meiosis produce…', 'Cuatro células haploides (n)', ['Dos células diploides', 'Dos células iguales', 'Una célula 4n'], 'Forma las células germinales para perpetuar la especie.'),
  Q(7, 'Una herida en la piel se cura gracias a…', 'La mitosis', ['La meiosis', 'La endocitosis', 'La ósmosis'], 'La mitosis permite crecimiento y regeneración de tejidos.'),
  Q(7, 'Una célula haploide (n) tiene…', 'Un solo juego de cromosomas (23 en humanos)', ['46 cromosomas', '92 cromosomas', 'Ningún cromosoma'], 'Diploide (2n) = 46; haploide (n) = 23.'),
  Q(7, '¿Qué es un gen?', 'Un fragmento de ADN que codifica una proteína', ['Un tipo de lípido', 'Un orgánulo', 'Un tipo de célula'], 'Cada proteína realiza una función específica.'),
  Q(7, 'Una mutación en el gen TYR (cromosoma 11), que codifica la tirosinasa, provoca…', 'Albinismo', ['Diabetes', 'Daltonismo', 'Anemia'], 'La tirosinasa produce melanina.'),
  Q(7, 'El dogma central de la biología molecular es…', 'ADN → ARN → proteína', ['Proteína → ARN → ADN', 'ARN → ADN → proteína', 'ADN → proteína → ARN'], 'Transcripción y traducción.'),

  // 8 · Medio interno y células madre
  Q(8, 'El medio interno del organismo es…', 'El líquido extracelular que rodea a las células', ['El citosol', 'El interior del núcleo', 'El contenido del estómago'], 'Con él las células realizan intercambios.'),
  Q(8, '¿Qué compartimento del medio interno baña directamente a las células, fuera de los vasos?', 'Intersticial', ['Intravascular', 'Nuclear', 'Citoplasmático'], 'Intravascular = dentro de los vasos.'),
  Q(8, 'La homeostasis es…', 'El mantenimiento del equilibrio del medio interno', ['La división de las células', 'La digestión celular', 'La formación de tejidos'], 'Mantiene la composición y propiedades del medio interno.'),
  Q(8, 'La sustancia más o menos sólida del medio interno se llama…', 'Matriz extracelular', ['Citoplasma', 'Nucleoplasma', 'Cromatina'], 'También: sustancia intercelular.'),
  Q(8, 'Las células madre se caracterizan por…', 'Multiplicarse y dar lugar a otras células especializadas', ['No poder dividirse', 'Tener una sola función', 'Carecer de ADN'], 'Todas las demás células proceden de ellas.'),
  Q(8, 'Las células especializadas…', 'Tienen una forma y características adecuadas para una función concreta', ['Pueden hacer cualquier función', 'No tienen núcleo', 'Viven aisladas'], 'Por separado no sobreviven: se unen en tejidos.'),
  Q(8, '¿Qué es un tejido?', 'Un conjunto de células similares que cooperan en una función común', ['Un conjunto de órganos', 'Una célula especializada', 'Una molécula grande'], 'Nivel tisular.'),

  // 9 · Los tejidos
  Q(9, '¿Cuál NO es uno de los cuatro tipos básicos de tejido?', 'Tejido óseo', ['Epitelial', 'Nervioso', 'Muscular'], 'El óseo es un tipo de tejido conectivo. Básicos: conectivo, epitelial, nervioso y muscular.'),
  Q(9, '¿Qué tejido tiene abundante matriz extracelular y sirve para unir, sostener y proteger?', 'Conectivo', ['Epitelial', 'Nervioso', 'Muscular'], 'Está repartido por todo el cuerpo.'),
  Q(9, 'Las fibras de colágeno de ligamentos y tendones las sintetizan los…', 'Fibroblastos', ['Adipocitos', 'Condrocitos', 'Osteocitos'], 'Tejido conjuntivo.'),
  Q(9, 'Los adipocitos forman el tejido…', 'Adiposo', ['Cartilaginoso', 'Óseo', 'Muscular'], 'Aislante térmico y mecánico, y reserva de energía.'),
  Q(9, 'Las células del tejido cartilaginoso se llaman…', 'Condrocitos', ['Osteocitos', 'Adipocitos', 'Fibroblastos'], 'Matriz dura pero elástica.'),
  Q(9, 'Las células del tejido óseo se llaman…', 'Osteocitos', ['Condrocitos', 'Adipocitos', 'Miocitos'], 'Rodeadas de matriz dura mineralizada.'),
  Q(9, 'El tejido sanguíneo está formado por glóbulos rojos, blancos y plaquetas inmersos en…', 'Plasma (matriz líquida)', ['Matriz mineralizada', 'Colágeno', 'Citosol'], 'Es un tipo de tejido conectivo.'),
  Q(9, 'La médula ósea roja, dentro de algunos huesos, se encarga de…', 'Producir células sanguíneas', ['Fabricar colágeno', 'Almacenar grasa', 'Transmitir impulsos nerviosos'], 'La médula roja forma las células de la sangre.'),
  Q(9, '¿Qué caracteriza al tejido epitelial?', 'Células muy unidas entre sí y poca matriz', ['Abundante matriz extracelular', 'Células capaces de contraerse', 'Neuronas y glía'], 'Puede ser de revestimiento o glandular.'),
  Q(9, 'El epitelio de una sola capa que cubre el interior de los vasos sanguíneos y del corazón es…', 'El endotelio', ['La epidermis', 'Una mucosa', 'Una glándula'], 'La epidermis tiene muchas capas.'),
  Q(9, 'La epidermis es un epitelio de revestimiento…', 'De muchas capas, en la parte externa de la piel', ['De una sola capa, dentro de los vasos', 'Que protege el tubo digestivo', 'Que produce hormonas'], 'Mucosas: tubo digestivo y vías respiratorias.'),
  Q(9, '¿Qué glándulas vierten hormonas a la sangre y no tienen conductos?', 'Endocrinas', ['Exocrinas', 'Sudoríparas', 'Ninguna'], 'Ej.: tiroides. Las exocrinas (sudoríparas) usan conductos.'),
  Q(9, '¿Qué glándula es mixta (endocrina y exocrina)?', 'El páncreas', ['El tiroides', 'Las sudoríparas', 'La epidermis'], 'Ej. de endocrina: tiroides. Ej. de exocrina: sudoríparas.'),
  Q(9, 'Las neuronas se encargan de…', 'Transmitir el impulso nervioso', ['Contraerse', 'Fabricar colágeno', 'Almacenar grasa'], 'Las células gliales las nutren, protegen y dan soporte.'),
  Q(9, 'Contracción lenta e involuntaria, mueve órganos como el estómago o el útero: es el tejido muscular…', 'Liso', ['Esquelético', 'Cardiaco', 'Adiposo'], 'Sin estrías.'),
  Q(9, '¿Qué tejido muscular es estriado pero de contracción involuntaria?', 'El cardiaco', ['El esquelético', 'El liso', 'El conectivo'], 'Exclusivo del corazón; contracción rápida e involuntaria.'),
  Q(9, 'El tejido muscular esquelético se caracteriza por una contracción…', 'Rápida y voluntaria', ['Lenta e involuntaria', 'Rápida e involuntaria', 'Nula'], 'Permite mover el esqueleto.'),

  // 10 · Órganos, sistemas y aparatos
  Q(10, '¿Qué es un órgano?', 'Varios tejidos que colaboran para realizar una función', ['Un conjunto de células iguales', 'Un conjunto de sistemas', 'Una molécula grande'], 'Ej.: el corazón.'),
  Q(10, 'Un aparato se diferencia de un sistema en que sus órganos están formados por…', 'Tejidos diferentes', ['Tejidos similares', 'Una sola célula', 'Átomos'], 'Sistema = tejidos similares; aparato = tejidos diferentes.'),
  Q(10, '¿Cuál de estos es un ejemplo de aparato?', 'Aparato locomotor', ['Sistema nervioso', 'Sistema endocrino', 'Corazón'], 'El locomotor combina huesos, músculos y más.'),
  Q(10, '¿Cuál NO interviene en la función de nutrición?', 'Sistema nervioso', ['Aparato digestivo', 'Aparato respiratorio', 'Aparato circulatorio'], 'Nutrición: digestivo, respiratorio, excretor y circulatorio.'),
  Q(10, '¿Cuál interviene en la función de relación?', 'Sistema endocrino', ['Aparato excretor', 'Aparato digestivo', 'Aparato circulatorio'], 'Relación: receptores sensoriales, sistema nervioso, sistema endocrino y aparato locomotor.'),
  Q(10, 'El nivel de organismo es…', 'El conjunto de sistemas y aparatos que forman un ser vivo', ['Un grupo de tejidos', 'Un conjunto de células iguales', 'Un conjunto de órganos del mismo tejido'], 'El nivel más alto.'),

  // 11 · Reto integrado
  Q(11, 'La insulina es una proteína. ¿Cómo se fabrica y sale de la célula?', 'Ribosomas del RER → aparato de Golgi → vesícula → exocitosis', ['Mitocondria → núcleo → endocitosis', 'Lisosoma → REL → ósmosis', 'Nucleolo → centrosoma → difusión pasiva'], 'Ribosomas fabrican, Golgi empaqueta y la vesícula libera por exocitosis.'),
  Q(11, 'Una neurona gasta mucha energía. ¿Qué orgánulo y qué sustancias intervienen?', 'Mitocondrias, con glucosa y oxígeno', ['Cloroplastos, con luz solar', 'Lisosomas, con vitamina K', 'Núcleo, con agua'], 'Respiración celular: glucosa + O₂ en las mitocondrias.'),
  Q(11, 'Una célula del tejido muscular que se contrae constantemente tendrá muchas…', 'Mitocondrias', ['Paredes celulares', 'Cloroplastos', 'Vacuolas gigantes'], 'Necesita mucha energía.'),
  Q(11, 'La hemoglobina transporta O₂ por la sangre. ¿Qué es y en qué tejido está?', 'Una proteína, en el tejido sanguíneo (conectivo)', ['Un glúcido, en el tejido epitelial', 'Un lípido, en el tejido muscular', 'Un ácido nucleico, en el tejido nervioso'], 'Las proteínas pueden transportar sustancias.'),
  Q(11, 'Una célula de la epidermis se divide para regenerar la piel. ¿Qué división y cuántos cromosomas tienen las hijas?', 'Mitosis; 46', ['Meiosis; 23', 'Mitosis; 23', 'Meiosis; 46'], 'Células somáticas: mitosis, hijas idénticas con 46.'),
  Q(11, 'Un espermatozoide es una célula germinal. ¿Cómo se forma y cuántos cromosomas tiene?', 'Por meiosis; 23', ['Por mitosis; 46', 'Por meiosis; 46', 'Por mitosis; 23'], 'Meiosis → células haploides (n = 23).'),
  Q(11, 'Un óvulo (23) y un espermatozoide (23) se unen. El cigoto resultante tiene…', '46 cromosomas y se desarrollará por mitosis', ['23 cromosomas y se dividirá por meiosis', '92 cromosomas', '46 cromosomas y se dividirá por meiosis'], 'Se recupera el número diploide; el embrión crece por mitosis.'),
  Q(11, 'Un glóbulo blanco atrapa una bacteria (reino monera). ¿Qué proceso y qué orgánulo la digiere?', 'Fagocitosis (endocitosis); lisosomas', ['Exocitosis; aparato de Golgi', 'Ósmosis; mitocondrias', 'Difusión pasiva; ribosomas'], 'La vesícula se fusiona con lisosomas.'),
  Q(11, 'Ordena de menor a mayor: tejido muscular, glucosa, corazón, célula muscular.', 'Glucosa, célula muscular, tejido muscular, corazón', ['Célula muscular, glucosa, tejido muscular, corazón', 'Glucosa, tejido muscular, célula muscular, corazón', 'Corazón, tejido muscular, célula muscular, glucosa'], 'Molecular ⇒ celular ⇒ tisular ⇒ órgano.'),
  Q(11, '¿Qué tienen en común el colesterol y los fosfolípidos?', 'Son lípidos y forman parte de las membranas biológicas', ['Son proteínas de la membrana', 'Son glúcidos de reserva', 'Son ácidos nucleicos'], 'Función estructural de los lípidos.'),
  Q(11, '¿Qué relación hay entre vitamina D, calcio y tejido óseo?', 'La vitamina D ayuda a absorber calcio, que forma la matriz mineralizada del hueso', ['La vitamina D fabrica osteocitos a partir de grasa', 'El calcio es un glúcido que da energía al hueso', 'La vitamina D se almacena en el cartílago'], 'Une biomoléculas, sales minerales y tejidos.'),
  Q(11, 'Al hacer deporte sudamos. ¿Qué tipo de glándula es la sudorípara y qué función cumple el agua que se evapora?', 'Exocrina; regula la temperatura corporal', ['Endocrina; transporta hormonas', 'Mixta; da energía', 'Exocrina; forma la estructura de la piel'], 'Vierte al exterior mediante conductos; el agua regula la temperatura.'),
  Q(11, 'Si el cuerpo suda para bajar la temperatura cuando tienes fiebre, estamos viendo un ejemplo de…', 'Homeostasis', ['Mitosis', 'Endocitosis', 'Principio de emergencia'], 'Mantener el equilibrio del medio interno.'),
  Q(11, 'La tirosinasa (gen TYR) es una enzima. ¿Qué es y cómo se obtiene?', 'Una proteína, fabricada por los ribosomas siguiendo ADN → ARN → proteína', ['Un lípido, fabricado por el REL', 'Un glúcido, fabricado por el Golgi', 'Un ácido nucleico, fabricado por el nucleolo'], 'Gen → ARN → proteína.'),
  Q(11, 'Las neuronas aisladas no piensan, pero el cerebro sí. ¿Qué ilustra esto?', 'Las propiedades emergentes', ['La homeostasis', 'La ósmosis', 'La mitosis'], 'Surgen propiedades nuevas en cada nivel.'),
  Q(11, '¿Qué tienen en común una célula vegetal y una célula humana?', 'Ambas son eucariotas, con núcleo y mitocondrias', ['Ambas tienen pared celular', 'Ambas tienen cloroplastos', 'Ambas son autótrofas'], 'Pared y cloroplastos son solo vegetales.'),
  Q(11, '¿Qué transporte necesita ATP, producido sobre todo en las mitocondrias?', 'El transporte activo', ['La ósmosis', 'La difusión pasiva', 'La difusión simple del O₂'], 'Va en contra de gradiente.'),
  Q(11, 'Las neuronas y las células gliales forman el tejido nervioso. El cerebro, formado por varios tejidos, es un…', 'Órgano', ['Sistema', 'Aparato', 'Tejido'], 'Varios tejidos = órgano.'),
  Q(11, 'El ADN es una biomolécula orgánica formada por…', 'Nucleótidos, y se encuentra en el núcleo (cromatina o cromosomas)', ['Aminoácidos, y está en el citosol', 'Monosacáridos, y está en la membrana', 'Ácidos grasos, y está en las vacuolas'], 'Ácido nucleico en doble hélice.'),
  Q(11, 'El almidón se forma al unirse muchas moléculas de glucosa. ¿Qué tipo de glúcido es y cómo sabe?', 'Polisacárido; no es dulce', ['Disacárido; dulce', 'Monosacárido; dulce', 'Proteína; no es dulce'], 'Polisacáridos: almidón, glucógeno y celulosa.'),
];

const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Elige n preguntas repartidas por todos los temas (el reto integrado pesa el doble),
// ordenadas siguiendo el temario y terminando con el reto integrado.
function buildQuestions(n) {
  const pools = TOPICS.map((_, t) => shuffle(BANK.filter((q) => q.t === t)));
  const slots = [];
  TOPICS.forEach((_, t) => { slots.push(t); if (t === TOPICS.length - 1) slots.push(t); });
  const chosen = [];
  let order = shuffle(slots);
  let guard = 0;
  while (chosen.length < n && guard++ < 1000) {
    for (const t of order) {
      if (chosen.length >= n) break;
      if (pools[t].length) chosen.push(pools[t].pop());
    }
    order = shuffle(slots);
  }
  chosen.sort((a, b) => a.t - b.t);
  return chosen.map((q) => {
    if (q.type === 'tf') {
      return { type: 'tf', topic: q.t, text: q.q, options: ['Verdadero', 'Falso'], correct: q.truth ? 0 : 1, explanation: q.e };
    }
    const options = shuffle([q.a, ...q.w]);
    return { type: 'mc', topic: q.t, text: q.q, options, correct: options.indexOf(q.a), explanation: q.e };
  });
}

module.exports = { TOPICS, BANK, buildQuestions };

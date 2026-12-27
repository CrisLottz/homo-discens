// The catalogue. It holds nothing about any person.
//
// Regions: one per body part. Each line of a region is a skill:
//   id | name | icon (game-icons.net) | role | five proofs, from beginner to master, separated by ";"
// The first skills of a region sit closest to the body. Each proof is something you can show you did.

const LEVELS = ["Sin tocar", "Iniciado", "Aprendiz", "Practicante", "Avanzado", "Maestro"];

const REGIONS = [
  { id: "cerebro",  name: "Cerebro",  motto: "Lo que entiendes" },
  { id: "ojos",     name: "Ojos",     motto: "Lo que ves y haces ver" },
  { id: "oidos",    name: "Oídos",    motto: "Lo que haces sonar" },
  { id: "boca",     name: "Boca",     motto: "Lo que dices" },
  { id: "hombros",  name: "Hombros",  motto: "Lo que cargas" },
  { id: "pulmones", name: "Pulmones", motto: "Lo que aguantas" },
  { id: "corazon",  name: "Corazón",  motto: "Lo que sientes" },
  { id: "estomago", name: "Estómago", motto: "Lo que comes y das de comer" },
  { id: "brazos",   name: "Brazos",   motto: "Tu fuerza" },
  { id: "oficios",  name: "Palma",    motto: "Tus oficios" },
  { id: "destreza", name: "Dedos",    motto: "Tu destreza" },
  { id: "pelvis",   name: "Pelvis",   motto: "Tu intimidad" },
  { id: "piernas",  name: "Piernas",  motto: "Cómo te mueves" },
  { id: "pies",     name: "Pies",     motto: "Hasta dónde llegas" },
];

const CATALOGUE = {
  cerebro: `
programacion | Programación | laptop | Ingeniero | Escribes un script que te resuelve algo real; Haces una aplicación pequeña completa, con sus datos; Mantienes una aplicación que usan otras personas; Diseñas y operas sistemas en producción para una empresa; Otros ingenieros aprenden de tu trabajo, con más de diez años de oficio
datos | Datos y SQL | database | Analista | Consultas una tabla con filtros y sumas; Diseñas una base de datos sin duplicados; Construyes reportes que una empresa usa a diario; Mueves y limpias datos de varios sistemas sin perder nada; Diseñas la plataforma de datos de una organización grande
ia | Agentes de IA | artificial-intelligence | Artífice | Usas un modelo a diario y sabes cuándo se equivoca; Automatizas una tarea tuya con un agente; Publicas un agente que funciona fuera de tu PC; Lo mides con pruebas y otras personas dependen de él; Creas técnicas que otros adoptan
sistemas | Diseño de sistemas | organigram | Arquitecto | Dibujas las partes de una aplicación y cómo se hablan; Explicas por qué eliges una base de datos o una cola; Diseñas un sistema que otros construyen; Tu diseño aguanta fallos y mucho tráfico; Defines la arquitectura de una empresa grande
matematicas | Matemáticas | abacus | Matemático | Resuelves porcentajes y proporciones sin calculadora; Manejas álgebra y funciones con soltura; Aplicas cálculo a un problema tuyo; Escribes demostraciones correctas; Publicas un resultado nuevo
psicologia | Psicología | inner-self | Psicólogo | Explicas tres sesgos y los reconoces en ti; Lees a sus autores principales; Interpretas un test o un estudio con sus límites; Ejerces con formación clínica o investigas; Tu trabajo cambia cómo se trata algo
filosofia | Filosofía | philosopher-bust | Filósofo | Explicas la idea central de tres filósofos; Lees una obra original completa; Defiendes una postura y su mejor objeción; Publicas ensayos que otros discuten; Creas una idea que lleva tu nombre
nube | Nube | server-rack | Administrador | Levantas un servidor y entras por SSH; Publicas una aplicación con dominio y HTTPS; Administras accesos, respaldos y parches de una empresa; Diseñas infraestructura automatizada que aguanta fallos; Respondes por plataformas con millones de usuarios
redes | Redes | mesh-network | Ingeniero de redes | Explicas qué es una IP y arreglas tu Wi-Fi; Diseñas una red local y calculas sus subredes; Montas esa red con equipos reales, VLAN y firewall; Administras la red de varias sedes; Diseñas redes de operador o centros de datos
seguridad | Ciberseguridad | cog-lock | Centinela | Usas gestor de contraseñas y doble factor en todo; Auditas una web y encuentras fallos comunes; Corriges vulnerabilidades reales en producción; Haces una prueba de intrusión autorizada, con informe; Descubres fallos nuevos y los publicas con su CVE
estadistica | Estadística | histogram | Estadístico | Distingues media, mediana y correlación; Detectas un gráfico engañoso; Analizas datos propios con una prueba adecuada; Diseñas experimentos o modelos que guían decisiones; Desarrollas métodos nuevos
fisica | Física | atom | Físico | Explicas las leyes de Newton con ejemplos; Resuelves problemas de energía y electricidad; Entiendes la relatividad y la cuántica con sus fórmulas; Trabajas o investigas en física; Publicas un descubrimiento
economia | Economía | chart | Economista | Explicas inflación, interés y oferta; Lees una noticia económica con criterio; Comparas modelos de país con datos; Analizas mercados o políticas como trabajo; Tus ideas influyen en una política
historia | Historia | ancient-columns | Historiador | Ordenas en el tiempo diez hechos clave; Explicas las causas de una guerra o revolución; Contrastas fuentes que se contradicen; Investigas en archivos; Escribes la obra de referencia de un tema
medicina | Medicina | stethoscope | Médico | Haces RCP y primeros auxilios; Explicas cómo funcionan los sistemas del cuerpo; Apruebas las ciencias básicas de la carrera; Ejerces como médico; Eres especialista y enseñas a otros médicos
biologia | Biología | dna1 | Biólogo | Explicas qué son la célula y el ADN; Explicas la selección natural con un ejemplo; Usas un microscopio y sabes qué miras; Trabajas en un laboratorio o en campo; Describes algo que nadie conocía
quimica | Química | round-bottom-flask | Químico | Lees la tabla periódica; Balanceas una reacción y prevés qué sale; Haces síntesis sencillas con seguridad; Trabajas en un laboratorio; Creas un compuesto o proceso nuevo
astronomia | Astronomía | ringed-planet | Astrónomo | Reconoces cinco constelaciones; Localizas planetas con telescopio; Fotografías el cielo profundo; Aportas observaciones a proyectos científicos; Descubres un objeto
paleontologia | Paleontología | ammonite-fossil | Naturalista | Ordenas las eras y sabes qué vivía en cada una; Explicas las cinco grandes extinciones; Lees artículos del tema y comparas hipótesis; Trabajas en una excavación o una colección; Describes una especie
geografia | Geografía | globe | Geógrafo | Ubicas 50 países; Ubicas casi todos y sus capitales; Explicas un país por su relieve, clima y vecinos; Haces mapas o análisis territorial; Enseñas o investigas geografía
botanica | Botánica | ginkgo-leaf | Botánico | Reconoces diez plantas de tu zona; Mantienes varias especies vivas durante un año; Identificas una planta desconocida con una clave; Haces un herbario o injertos que prenden; Describes una especie
derecho | Derecho | gavel | Jurista | Lees un contrato y entiendes a qué te obliga; Haces tú mismo un trámite legal; Redactas un contrato que se usa; Ejerces como abogado; Sientas un precedente
ajedrez | Ajedrez | chess-knight | Ajedrecista | Juegas una partida completa sin errores de reglas; Ganas con mates y tácticas básicas; Llegas a 1500 de Elo; Llegas a 2000 o ganas un torneo local; Obtienes un título internacional
memoria | Memoria | brainstorm | Mnemonista | Recuerdas los nombres de un grupo nuevo; Usas un palacio mental para una lista de 20; Memorizas una baraja completa; Compites en memoria; Bates un récord`,

  ojos: `
cine | Cine | film-projector | Cinéfilo | Eliges películas por quien las dirige; Reconoces el plano, el montaje y la fotografía; Has visto más de 200 y defiendes tus notas con argumentos; Publicas crítica o diriges un corto; Vives de hacer o estudiar cine
diseno | Diseño visual | pencil-ruler | Diseñador | Eliges letra y color con una intención; Construyes una interfaz completa a partir de un diseño; Creas con tus manos una identidad coherente; Clientes te pagan por diseñar; Tu estilo influye en otros
dibujo | Dibujo | pencil | Dibujante | Dibujas un objeto y se reconoce; Manejas proporción y perspectiva; Dibujas personas de memoria en varias poses; Vendes ilustraciones o publicas una obra; Tu trazo se reconoce sin firma
fotografia | Fotografía | photo-camera | Fotógrafo | Encuadras con intención; Manejas apertura, velocidad e ISO; Haces una serie con una idea; Te pagan por tus fotos; Expones o publicas tu obra
estilo | Vestir bien | bow-tie | Dandi | Conoces tus medidas y compras tu talla; Combinas corte y color según tu cuerpo; Tienes un estilo propio que los demás reconocen; Encargas ropa a medida y asesoras a otros; Diseñas ropa que otros visten
arte | Historia del arte | mona-lisa | Curador | Reconoces diez obras y su época; Distingues movimientos por su estilo; Explicas una obra por su contexto; Trabajas en un museo o publicas; Organizas una exposición
video | Edición de video | film-strip | Montador | Cortas y unes clips con sentido; Editas con música, títulos y ritmo; Publicas un video que otros ven completo; Editas para clientes; Montas una película
pintura | Pintura | palette | Pintor | Mezclas el color que buscas; Terminas un cuadro del natural; Dominas una técnica, óleo o acuarela; Vendes cuadros; Expones en solitario
animacion | Animación | wireframe-globe | Animador | Haces rebotar una pelota con peso; Animas un ciclo de caminar; Terminas un corto de un minuto; Animas como trabajo; Diriges animación
modelado | Modelado 3D | cube | Escultor digital | Modelas un objeto sencillo; Le pones materiales y luz creíbles; Modelas un personaje completo; Vendes o usas modelos en un producto; Tu trabajo sale en cine o juegos
caligrafia | Caligrafía | fountain-pen | Calígrafo | Escribes con letra clara y pareja; Dominas un alfabeto con pluma; Compones una lámina completa; Haces encargos; Creas tu propia tipografía
interiores | Interiores | sofa | Interiorista | Ordenas tu cuarto con una idea; Eliges luz, color y muebles que combinan; Renuevas una habitación completa; Diseñas espacios para clientes; Publican tus proyectos`,

  oidos: `
escucha | Escucha musical | headphones | Melómano | Escuchas discos enteros, de principio a fin; Distingues géneros y épocas; Has comparado más de 100 discos y explicas tu orden; Reconoces de oído la estructura y la producción; Haces crítica o curaduría que otros siguen
piano | Piano | piano-keys | Pianista | Tocas una melodía sencilla con una mano; Tocas una pieza fácil con las dos manos; Tocas varias piezas completas delante de otros; Interpretas repertorio clásico o improvisas; Das conciertos
guitarra | Guitarra | guitar | Guitarrista | Cambias entre tres acordes sin parar; Acompañas una canción completa; Tocas un solo que te gusta, a su velocidad; Tocas en vivo con una banda; Otros guitarristas estudian lo que tocas
teoria | Teoría musical | musical-score | Teórico | Lees notas en un pentagrama; Construyes escalas y acordes; Analizas la armonía de una canción; Arreglas para varios instrumentos; Enseñas en un conservatorio
composicion | Composición | musical-notes | Compositor | Inventas una melodía y la grabas; Terminas una canción; Publicas varias canciones; Compones por encargo; Otros interpretan tu obra
bateria | Batería | drum-kit | Baterista | Mantienes un ritmo básico con manos y pies; Tocas una canción completa a tempo; Cambias de estilo y haces rellenos; Tocas en vivo con una banda; Eres músico de sesión
bajo | Bajo | guitar-bass-head | Bajista | Sigues la raíz de cada acorde; Tocas una canción completa a tempo; Creas tus propias líneas; Tocas en vivo con una banda; Eres músico de sesión
produccion | Producción musical | sound-waves | Productor | Grabas una idea en tu PC; Mezclas una canción que suena bien en cualquier sitio; Publicas un disco o EP; Produces a otros artistas; Tus producciones marcan un sonido
violin | Violín | violin | Violinista | Sacas un sonido limpio; Tocas una melodía afinada; Tocas en un conjunto; Tocas en una orquesta; Eres solista
dj | Mezclar en vivo | compact-disc | DJ | Unes dos canciones sin que se note; Mezclas una hora seguida; Lees a la gente y llenas la pista; Te contratan en fiestas; Tocas en festivales`,

  boca: `
ingles | Inglés | talk | Políglota | Te presentas y pides lo que necesitas; Mantienes una conversación sencilla; Trabajas o estudias en inglés; Negocias y escribes con precisión profesional; Bromeas, discutes y matizas como un nativo
oratoria | Oratoria | public-speaker | Orador | Expones ante un grupo con tus notas; Expones sin leer; Defiendes un tema técnico ante un jurado y respondes; Te invitan a dar charlas; Llenas una sala por tu nombre
narrar | Contar historias | campfire | Narrador | Cuentas una anécdota y te escuchan hasta el final; Mantienes el suspenso y rematas bien; La gente te pide que la cuentes otra vez; Publicas o actúas historias; Vives de contarlas
interpretacion | Interpretación | caduceus | Intérprete | Traduces en vivo para un familiar; Interpretas una llamada completa sin perder el hilo; Trabajas como intérprete profesional; Varios años de casos críticos, médicos o legales; Interpretas conferencias en simultáneo
frances | Francés | conversation | Políglota | Te presentas y pides lo que necesitas; Lees textos sencillos y sigues una charla lenta; Conversas quince minutos con un nativo; Trabajas o estudias en francés; Bromeas, discutes y matizas como un nativo
debate | Debate | discussion | Polemista | Defiendes tu idea sin enojarte; Expones bien la postura contraria; Cambias de opinión cuando te ganan; Compites o moderas debates; Representas a otros en público
humor | Humor | clown | Cómico | Haces reír a tus amigos; Improvisas en una conversación; Haces reír a desconocidos; Actúas en un escenario; Llenas teatros
italiano | Italiano | coliseum | Políglota | Te presentas y pides lo que necesitas; Lees textos sencillos y sigues una charla lenta; Conversas quince minutos con un nativo; Trabajas o estudias en italiano; Bromeas, discutes y matizas como un nativo
portugues | Portugués | brazil-flag | Políglota | Te presentas y pides lo que necesitas; Lees textos sencillos y sigues una charla lenta; Conversas quince minutos con un nativo; Trabajas o estudias en portugués; Bromeas, discutes y matizas como un nativo
actuacion | Actuación | drama-masks | Actor | Lees un personaje en voz alta con intención; Memorizas y actúas una escena; Actúas en una obra completa; Te pagan por actuar; Protagonizas
aleman | Alemán | castle | Políglota | Te presentas y pides lo que necesitas; Lees textos sencillos y sigues una charla lenta; Conversas quince minutos con un nativo; Trabajas o estudias en alemán; Bromeas, discutes y matizas como un nativo
mandarin | Mandarín | pagoda | Políglota | Te presentas con los tonos correctos; Reconoces 500 caracteres; Conversas quince minutos con un nativo; Trabajas o estudias en mandarín; Bromeas, discutes y matizas como un nativo
japones | Japonés | shinto-shrine | Políglota | Lees hiragana y katakana; Reconoces 500 kanji; Conversas quince minutos con un nativo; Trabajas o estudias en japonés; Bromeas, discutes y matizas como un nativo
senas | Lengua de señas | hand | Intérprete de señas | Deletreas tu nombre y saludas; Mantienes una conversación sencilla; Conversas con una persona sorda sin apoyo; Interpretas como trabajo; Enseñas la lengua`,

  hombros: `
finanzas | Finanzas personales | piggy-bank | Administrador | Sabes en qué se va tu dinero cada mes; Cumples un presupuesto tres meses; Tienes un fondo para seis meses y ninguna deuda cara; Tu patrimonio crece varios años seguidos; Vives de lo que tienes
emprender | Emprender | rocket | Emprendedor | Vendes algo tuyo a un desconocido; Registras un negocio con un producto; El negocio cubre sus gastos; Pagas sueldos, también el tuyo; Lo vendes o funciona sin ti
liderazgo | Liderazgo | rally-the-troops | Capitán | Organizas a un grupo para algo concreto; Respondes por el trabajo de otros; Tu equipo cumple cuando no estás; Diriges a más de diez personas; Formas a otros líderes
negociar | Negociar | shaking-hands | Negociador | Pides un descuento y lo consigues; Negocias tu sueldo; Cierras un acuerdo en el que ambos ganan; Negocias contratos grandes; Resuelves conflictos entre empresas o países
vender | Vender | shop | Vendedor | Le vendes algo a un conocido; Le vendes algo a un desconocido; Cumples una meta de ventas varios meses; Cierras ventas grandes; Diriges un equipo de ventas
ensenar | Enseñar | teacher | Maestro | Explicas algo y la otra persona lo repite bien; Preparas a alguien para un examen y aprueba; Das un curso completo; Enseñas como trabajo; Tus alumnos superan lo que sabes
proyectos | Dirigir proyectos | checklist | Director de proyecto | Terminas a tiempo un proyecto tuyo; Coordinas a varias personas con fechas; Entregas un proyecto de meses para un cliente; Llevas varios a la vez con presupuesto; Diriges programas grandes
inversion | Inversión | profit | Inversor | Entiendes el interés compuesto y el riesgo; Inviertes cada mes en un fondo; Mantienes la cartera durante una caída; Tus inversiones superan tu sueldo; Administras dinero de otros
hogar | Llevar una casa | house-keys | Anfitrión | Lavas, limpias y ordenas sin que te lo pidan; Vives por tu cuenta un año; Mantienes una casa con más personas; Compras o construyes la tuya; Tu casa es el punto de reunión de los tuyos
crianza | Crianza | baby-bottle | Padre o madre | Cuidas a un niño una tarde; Cuidas a un niño varios días; Acompañas a un niño durante años; Crías a un hijo; Tu hijo adulto te busca porque quiere`,

  pulmones: `
correr | Correr | run | Corredor | Corres 20 minutos sin parar; Corres 5 km; Corres 10 km en menos de una hora; Terminas un maratón; Compites por el podio
meditacion | Meditación | lotus | Contemplativo | Te sientas diez minutos sin el teléfono; Lo haces a diario durante un mes; La usas para calmarte en un momento difícil; Completas un retiro de varios días; Guías a otros
canto | Canto | microphone | Cantante | Cantas afinado una canción fácil; Respiras y proyectas sin lastimarte; Cantas una canción completa ante otros; Cantas en vivo con una banda; Vives de cantar
natacion | Natación | pool-dive | Nadador | Flotas y cruzas una piscina; Nadas 400 metros sin parar; Dominas los cuatro estilos; Nadas dos kilómetros en aguas abiertas; Compites
yoga | Yoga | lotus-flower | Yogui | Completas una clase; Practicas cada semana durante tres meses; Sostienes posturas de equilibrio invertidas; Das clases; Formas a otros profesores
viento | Instrumento de viento | saxophone | Saxofonista | Sacas una nota limpia; Tocas una melodía completa; Tocas en un conjunto; Improvisas en vivo; Eres solista
buceo | Buceo | scuba-tanks | Buzo | Haces snorkel con soltura; Obtienes la certificación básica; Haces 30 inmersiones; Eres guía o buceas en cuevas; Exploras donde nadie ha bajado
apnea | Apnea | snorkel | Apneísta | Aguantas un minuto; Aguantas dos minutos y bajas 5 metros; Bajas 15 metros con técnica; Bajas 30 metros; Compites`,

  corazon: `
gente | Don de gentes | glass-celebration | Anfitrión | Inicias una conversación con alguien nuevo; Mantienes a gusto a un grupo que no conoces; Los extraños te cuentan cosas personales; Te tratan como anfitrión en fiestas ajenas; Creas una comunidad que sigue viva sin ti
diario | Diario | quill-ink | Cronista | Escribes una semana seguida; Escribes durante un año; Lo relees y cambias algo de tu vida por ello; Llevas varios años y ves tus patrones; Publicas unas memorias
amistad | Amistad | meeple-group | Amigo | Tienes a quién llamar un mal día; Conservas un amigo más de cinco años; Superas con un amigo una pelea seria; Estuviste cuando a alguien se le cayó la vida; Tus amigos son familia, décadas después
escuchar | Escuchar | human-ear | Confidente | Dejas terminar sin interrumpir; Preguntas en lugar de aconsejar; Te buscan cuando algo duele; Acompañas crisis con formación; Es tu oficio
pareja | Amor en pareja | lovers | Compañero | Dices lo que sientes sin que te lo pregunten; Mantienes una relación más de un año; Discuten sin herirse y lo resuelven; Construyen un proyecto de vida juntos; Siguen eligiéndose décadas después
autocontrol | Autocontrol | candle-flame | Estoico | Notas el impulso antes de seguirlo; Cumples un mes algo que te cuesta; Dejas un hábito durante un año; Mantienes la calma cuando todos la pierden; Otros aprenden de tu templanza
limites | Poner límites | stop-sign | Guardián | Dices que no una vez sin justificarte; Dices que no a alguien que quieres; Cortas una relación que te hacía daño; Te respetan sin que alces la voz; Enseñas a otros a hacerlo
escritura | Escritura | scroll-quill | Escritor | Terminas un texto y lo dejas leer; Reescribes hasta que queda claro; Publicas y te leen desconocidos; Te pagan por escribir; Publicas un libro que perdura
cuidar | Cuidar enfermos | hand-bandage | Cuidador | Acompañas a alguien enfermo un día; Te haces cargo de sus medicinas y citas; Cuidas a alguien durante meses; Es tu oficio; Diriges un centro o formas a otros
animales | Criar animales | sitting-dog | Criador | Cuidas a una mascota un año; La educas con premios; Rescatas y rehabilitas a otra; Trabajas con animales; Eres referencia en una especie
voluntariado | Voluntariado | hearts | Voluntario | Ayudas un día en una causa; Ayudas cada mes durante un año; Organizas una actividad que ayuda a muchos; Diriges un proyecto social; Tu proyecto cambia una comunidad
poesia | Poesía | feather | Poeta | Te aprendes un poema que te gusta; Escribes uno y lo compartes; Dominas una forma, soneto o haiku; Publicas un poemario; Otros se aprenden tus versos`,

  estomago: `
cocina | Cocina | cooking-pot | Cocinero | Preparas un plato sin mirar la receta; Cocinas casi toda tu comida; Sirves un menú completo a invitados; Cobras por cocinar; Diriges una cocina
nutricion | Nutrición | fruit-bowl | Nutricionista | Lees una etiqueta y la entiendes; Calculas tus calorías y proteínas; Cumples un plan varios meses y se nota; Planificas la dieta de otros con formación; Trabajas con atletas o pacientes
cocteleria | Coctelería | martini | Bartender | Preparas bien un clásico; Preparas diez clásicos de memoria; Inventas uno que los demás vuelven a pedir; Trabajas detrás de una barra; Tu carta se copia en otros bares
parrilla | Parrilla | barbecue | Parrillero | Enciendes el carbón sin ayuda; Sirves la carne en su punto; Ahúmas una pieza durante horas; Cocinas para cincuenta personas; Compites o tienes tu asador
cafe | Café | coffee-cup | Barista | Preparas café de filtro con medidas; Distingues tostados y orígenes; Sacas un buen espresso y dibujas en la leche; Trabajas como barista; Tuestas tu propio café
panaderia | Panadería | bread | Panadero | Horneas un pan que sube; Haces pan cada semana; Mantienes una masa madre; Vendes tu pan; Tienes una panadería
reposteria | Repostería | cake-slice | Repostero | Horneas un pastel sin mezcla de caja; Haces cremas y masas distintas; Decoras un pastel de celebración; Vendes por encargo; Eres pastelero profesional
cata | Cata de vinos | wine-glass | Sumiller | Distingues tres uvas; Describes un vino con orden; Eliges el vino para un menú; Tienes certificación de sumiller; Tu nota mueve el precio
fermentacion | Fermentación | mason-jar | Fermentador | Haces encurtidos o yogur; Haces kombucha o chucrut; Haces cerveza o hidromiel bebible; Vendes lo que fermentas; Creas un producto propio
huerto | Huerto | plant-watering | Hortelano | Mantienes viva una hierba de cocina; Cosechas algo que sembraste; Comes cada semana de tu huerto; Vendes la cosecha; Vives de la tierra`,

  brazos: `
pesas | Pesas | weight-lifting-up | Atleta | Haces los ejercicios básicos con buena técnica; Entrenas seis meses sin abandonar; Levantas tu propio peso en press de banca; Levantas 1.25 veces tu peso en press de banca; Compites en fuerza o culturismo
boxeo | Boxeo | boxing-glove | Boxeador | Mantienes la guardia y lanzas los golpes básicos; Encadenas combinaciones moviendo los pies; Haces sparring con control; Peleas en un torneo amateur; Peleas como profesional
calistenia | Calistenia | biceps | Gimnasta | Haces cinco dominadas limpias; Haces quince dominadas y veinte fondos; Haces un muscle-up; Sostienes una plancha completa; Compites
jiujitsu | Jiu-jitsu | grapple | Luchador | Caes y te levantas sin hacerte daño; Escapas de las posiciones básicas; Obtienes el cinturón azul; Obtienes el cinturón morado o compites; Obtienes el cinturón negro
escalada | Escalada | mountain-climbing | Escalador | Subes una vía fácil con cuerda; Aseguras a otro; Escalas en roca de primero; Escalas séptimo grado; Abres vías
tenis | Tenis | tennis-racket | Tenista | Mantienes diez golpes seguidos; Sacas y juegas un set; Ganas partidos en un club; Compites en torneos; Juegas como profesional
beisbol | Béisbol | baseball-bat | Beisbolista | Atrapas y lanzas con soltura; Bateas a un lanzador real; Juegas una temporada en un equipo; Juegas en una liga regional; Juegas como profesional
esgrima | Esgrima | crossed-swords | Espadachín | Dominas la guardia y el fondo; Completas un asalto; Compites en tu club; Compites a nivel nacional; Compites a nivel internacional
arco | Tiro con arco | bow-arrow | Arquero | Disparas con seguridad; Agrupas las flechas a 18 metros; Compites en tu club; Compites a nivel nacional; Compites a nivel internacional
remo | Remo | paddles | Remero | Remas media hora con técnica; Remas 2 km a buen ritmo; Remas en equipo; Compites en regatas; Compites a nivel internacional`,

  oficios: `
reparacion | Reparar PC | auto-repair | Técnico | Cambias memoria o disco por tu cuenta; Diagnosticas y dejas lista la PC de otra persona; Das soporte técnico profesional; Reparas placas con soldadura; Otros técnicos te mandan los casos imposibles
electronica | Electrónica | circuitry | Electrónico | Armas un circuito en protoboard y funciona; Programas un microcontrolador con sensores; Diseñas y sueldas tu propia placa; Tu diseño se fabrica en serie; Creas un chip o una patente
carpinteria | Carpintería | hand-saw | Carpintero | Cortas y unes dos piezas a escuadra; Haces un mueble sencillo; Haces ensambles sin tornillos; Vendes tus muebles; Eres maestro de taller
electricidad | Electricidad | electrical-socket | Electricista | Cambias un enchufe con seguridad; Instalas un circuito nuevo; Cableas una casa; Trabajas con licencia; Diriges instalaciones industriales
mecanica | Mecánica | monkey-wrench | Mecánico | Cambias una llanta y el aceite; Cambias frenos y filtros; Diagnosticas una falla de motor; Trabajas en un taller; Reconstruyes motores
impresion3d | Impresión 3D | cubes | Fabricante | Imprimes un modelo descargado; Diseñas una pieza que encaja; Calibras y reparas tu impresora; Vendes piezas propias; Fabricas un producto
fontaneria | Fontanería | pipes | Fontanero | Destapas un lavamanos; Cambias una llave o un inodoro; Instalas la tubería de un baño; Trabajas con licencia; Diriges obras
soldadura | Soldadura | torch | Soldador | Haces un cordón recto; Unes piezas que aguantan peso; Construyes un portón o una mesa; Trabajas certificado; Sueldas tuberías a presión o bajo el agua
costura | Costura | sewing-machine | Sastre | Coses un botón y un dobladillo; Ajustas tu ropa a tu talla; Haces una prenda completa; Coses por encargo; Haces trajes a medida
alfareria | Alfarería | painted-pottery | Alfarero | Modelas y horneas una pieza; Centras el barro en el torno; Haces un juego de piezas iguales; Vendes tu cerámica; Tu obra se colecciona`,

  destreza: `
videojuegos | Videojuegos | gamepad | Jugador | Terminas un juego difícil; Pasas de 200 horas en uno competitivo; Dominas juegos de géneros distintos; Llegas al rango más alto de un competitivo; Ganas un torneo con premio
mecanografia | Mecanografía | keyboard | Mecanógrafo | Escribes sin mirar el teclado; Escribes 60 palabras por minuto; Escribes 90 palabras por minuto; Escribes 120 palabras por minuto; Compites
magia | Magia con cartas | card-ace-spades | Mago | Haces un truco que sorprende; Dominas tres técnicas sin que se vean; Presentas una rutina completa; Actúas ante público que paga; Inventas trucos que otros usan
cubo | Cubo de Rubik | companion-cube | Cubero | Lo resuelves con ayuda; Lo resuelves de memoria; Bajas de un minuto; Bajas de veinte segundos; Compites a nivel mundial
billar | Billar | pool-triangle | Billarista | Metes una bola que apuntaste; Controlas dónde queda la blanca; Limpias la mesa en un turno; Ganas torneos locales; Juegas como profesional
malabares | Malabares | juggler | Malabarista | Mantienes tres pelotas un minuto; Haces trucos con tres; Mantienes cinco pelotas; Actúas en público; Trabajas en un circo
modelismo | Modelismo | chess-rook | Miniaturista | Armas un modelo de caja; Lo pintas con luces y sombras; Construyes un diorama; Vendes o ganas concursos; Diseñas tus propios modelos
cerrajeria | Cerrajería | lock-picking | Cerrajero | Entiendes cómo funciona una cerradura; Abres la tuya con ganzúas; Cambias e instalas cerraduras; Trabajas como cerrajero; Abres cajas fuertes`,

  pelvis: `
seduccion | Seducción | cupidon-arrow | Galán | Invitas a salir a alguien que te gusta; Coqueteas y notas si le interesa o no; Tus primeras citas llevan a una segunda; Encajas un rechazo con gracia y sin insistir; Otros te piden consejo antes de una cita
consentimiento | Consentimiento | conversation | Caballero | Explicas qué es un sí claro; Preguntas antes de avanzar; Paras a la primera duda, sin reproches; Dices que no a mitad del camino y lo mantienes; Enseñas a otros a pedirlo y a respetarlo
hablarsexo | Hablar de sexo | talk | Confidente | Dices qué te gusta y qué no; Preguntas lo mismo a tu pareja; Hablas de un problema íntimo sin culpar a nadie; Superan juntos una etapa difícil; Orientas a otros con formación
placer | Placer compartido | lotus-flower | Amante | Sabes lo que te gusta; Prestas atención a lo que le gusta a la otra persona; Su placer te importa tanto como el tuyo; Con los años sigue mejorando; Te dedicas a enseñarlo, con formación en sexología
saludsexual | Salud sexual | healing-shield | Educador | Sabes usar bien un preservativo; Conoces los métodos de prevención y para qué sirve cada uno; Haces los chequeos que te tocan por edad; Enseñas a otros con información fiable; Trabajas en salud sexual
fertilidad | Ciclo y fertilidad | moon-orbit | Consejero | Explicas las fases del ciclo; Comparas los métodos anticonceptivos; Eliges uno con tu médico y lo usas bien; Acompañas a alguien que busca o espera un hijo; Trabajas en planificación familiar
suelopelvico | Suelo pélvico | pelvis-bone | Fisioterapeuta | Localizas esos músculos y los contraes; Los ejercitas cada semana durante tres meses; Los usas bien al levantar peso; Te recuperas con ellos de una lesión o un parto; Trabajas en rehabilitación pélvica
parto | Acompañar un parto | stork-delivery | Partero | Conoces las etapas de un embarazo; Sabes cuándo hay que salir al hospital; Acompañas a alguien en su parto; Te formas como doula o en enfermería; Atiendes partos`,

  piernas: `
salsa | Salsa | maracas | Bailarín | Llevas el paso básico al ritmo; Bailas una canción completa con alguien que no conoces; Encadenas figuras sin pensarlas; Bailas en un espectáculo o das clases; Compites a nivel internacional
conducir | Conducir | car-wheel | Conductor | Sacas la licencia; Conduces en ciudad y haces un viaje por carretera; Conduces un año seguido sin incidentes; Dominas manual, noche, lluvia y montaña; Conduces en competición
futbol | Fútbol | soccer-ball | Futbolista | Controlas y pasas el balón; Juegas un partido completo; Juegas en un equipo con entrenador; Juegas en una liga regional; Juegas como profesional
ciclismo | Ciclismo | dutch-bike | Ciclista | Montas en bicicleta en la calle; Haces 30 km en un día; Haces 100 km en un día; Viajas varios días en bicicleta; Compites
tango | Tango | rose | Milonguero | Caminas abrazado al compás; Bailas una tanda completa; Improvisas con cualquier pareja; Das clases o actúas; Compites en el mundial
baloncesto | Baloncesto | basketball-ball | Baloncestista | Botas y tiras con técnica; Juegas un partido completo; Juegas en un equipo con entrenador; Juegas en una liga regional; Juegas como profesional
moto | Motocicleta | scooter | Motociclista | Arrancas, frenas y giras seguro; Sacas la licencia; Haces un viaje largo; Dominas lluvia, tierra y montaña; Compites
urbano | Baile urbano | converse-shoe | B-boy | Sigues una coreografía corta; Dominas los pasos base de un estilo; Improvisas en una ronda; Bailas en un grupo; Ganas batallas
surf | Surf | wave-surfer | Surfista | Te pones de pie en la espuma; Tomas una ola verde; Giras y sigues la pared; Surfeas olas de dos metros; Compites
patinaje | Patinaje | skateboard | Patinador | Avanzas y frenas sin caerte; Giras y vas hacia atrás; Haces un salto limpio; Dominas rampas; Compites`,

  pies: `
viajar | Viajar solo | light-backpack | Viajero | Pasas un fin de semana solo en otra ciudad; Sales de tu país; Pasas un mes fuera por tu cuenta; Vives un año en otro país; Conoces cincuenta países
senderismo | Senderismo | hiking | Explorador | Terminas una ruta de medio día; Subes un volcán; Haces una travesía de varios días con tu equipo; Guías a un grupo; Abres rutas nuevas
acampar | Acampar | camping-tent | Campista | Pasas una noche en tienda; Montas todo y cocinas afuera; Acampas varios días sin servicios; Acampas con frío o lluvia fuerte; Lideras expediciones
orientacion | Orientación | compass | Rastreador | Llegas a un sitio sin GPS; Usas mapa y brújula; Sigues una ruta sin camino; Navegas de noche o con niebla; Compites o rescatas
montana | Montañismo | mountaintop | Montañista | Subes una cumbre fácil; Usas crampones y piolet; Subes una cumbre de más de 4000 metros; Subes una de más de 6000 metros; Subes un ochomil
supervivencia | Supervivencia | flint-spark | Superviviente | Enciendes fuego sin encendedor; Consigues agua segura y refugio; Pasas dos días con lo mínimo; Pasas una semana con lo que encuentras; Enseñas a equipos de rescate
pesca | Pesca | fishing-pole | Pescador | Pescas algo y lo limpias; Eliges anzuelo y carnada según el pez; Llevas comida a casa a menudo; Pescas en alta mar; Vives de la pesca
navegar | Navegar a vela | sailboat | Marinero | Ayudas en una maniobra; Llevas el timón y ajustas velas; Obtienes el título de patrón; Cruzas mar abierto; Das la vuelta al mundo`,
};

// Skills that feed each other: "a b reason". The reason says what carries over from one to the other.
const LINKS = `
programacion datos guardar información
programacion ia construir agentes
programacion sistemas del código al plano
programacion seguridad código sin huecos
programacion matematicas lógica
programacion electronica darle órdenes al metal
programacion mecanografia velocidad al teclado
programacion diseno interfaces
programacion ingles la documentación
programacion videojuegos saber cómo están hechos
datos estadistica encontrar el patrón
datos ia de qué aprende un modelo
datos finanzas hojas de cálculo
datos economia medir un país
ia psicologia cómo piensa una mente
sistemas nube dónde vive el sistema
sistemas proyectos planear antes de construir
nube redes todo es una red
nube seguridad quién entra
redes seguridad cerrar puertas
redes reparacion diagnóstico
redes electricidad cableado
seguridad cerrajeria pensar como intruso
matematicas estadistica probabilidad
matematicas fisica el idioma de la física
matematicas ajedrez cálculo de jugadas
matematicas teoria proporciones del sonido
matematicas cubo algoritmos
estadistica economia leer cifras
estadistica psicologia experimentos
estadistica inversion medir el riesgo
fisica astronomia gravedad
fisica electricidad corriente y carga
fisica mecanica fuerzas
fisica billar ángulos
quimica cocina reacciones con calor
quimica fermentacion microbios trabajando
quimica medicina fármacos
quimica biologia moléculas de la vida
biologia medicina el cuerpo por dentro
biologia paleontologia evolución
biologia botanica vida vegetal
biologia animales comportamiento
biologia nutricion metabolismo
astronomia orientacion guiarse por estrellas
astronomia navegar guiarse por estrellas
paleontologia geografia leer las rocas
paleontologia dibujo reconstruir lo extinto
botanica huerto saber qué necesita
botanica supervivencia plantas comestibles
medicina cuidar qué hacer y qué no
medicina interpretacion vocabulario clínico
medicina nutricion comer para sanar
historia geografia el lugar explica el hecho
historia arte cada época en imágenes
historia filosofia de dónde vienen las ideas
historia economia por qué caen los imperios
geografia viajar entender dónde estás
geografia orientacion leer mapas
filosofia debate argumentos
filosofia escritura pensar por escrito
filosofia meditacion observar la mente
filosofia psicologia qué es una persona
psicologia escuchar entender al otro
psicologia vender por qué compra la gente
psicologia autocontrol conocer tus impulsos
psicologia crianza etapas del niño
economia inversion ciclos
economia finanzas interés e inflación
derecho debate defender una posición
derecho negociar contratos
derecho emprender papeles del negocio
ajedrez boxeo leer al rival
ajedrez videojuegos estrategia
memoria ajedrez patrones
memoria actuacion aprender textos
memoria mandarin caracteres
memoria cubo secuencias
memoria magia recordar la baraja
dibujo pintura forma antes que color
dibujo animacion pose y movimiento
dibujo caligrafia control del trazo
dibujo modelado volumen
dibujo interiores perspectiva
dibujo diseno pensar en papel
pintura arte técnica de los maestros
pintura modelismo pincel fino
pintura fotografia luz
fotografia cine encuadre
fotografia video exposición y color
fotografia viajar mirar de nuevo
cine video montaje
cine escritura guion
cine actuacion dirigir actores
cine narrar estructura
video animacion ritmo
video produccion sonido
modelado impresion3d del archivo a la pieza
modelado animacion dar vida
modelado alfareria forma
diseno estilo proporción y color
diseno caligrafia letra
diseno vender que entre por los ojos
estilo costura cómo cae la tela
estilo gente la primera impresión
interiores carpinteria muebles
interiores hogar vivir a gusto
caligrafia japones trazos en orden
escucha teoria poner nombre a lo que oyes
escucha dj repertorio
escucha violin afinación
escucha mandarin tonos
escucha produccion oído crítico
teoria piano todo a la vista
teoria composicion armonía
teoria viento lectura
teoria guitarra acordes
piano mecanografia dedos independientes
piano composicion probar ideas
guitarra bajo cuerdas y trastes
guitarra canto acompañarte
bajo bateria la base rítmica
bateria salsa compás
bateria malabares manos independientes
composicion poesia letras
composicion produccion terminar la canción
produccion dj mezclar
violin viento tocar en conjunto
ingles interpretacion tu segundo idioma
ingles aleman raíz común
ingles viajar entenderte en cualquier lugar
ingles frances vocabulario compartido
frances italiano lenguas hermanas
frances cocina técnica clásica
italiano portugues lenguas hermanas
italiano canto ópera
mandarin japones caracteres
senas actuacion hablar con el cuerpo
senas ensenar incluir a todos
interpretacion escuchar no perder el hilo
interpretacion memoria retener la frase
oratoria debate pensar de pie
oratoria ensenar explicar claro
oratoria liderazgo mover a un grupo
oratoria canto proyectar la voz
narrar humor el remate
narrar escritura estructura
narrar crianza cuentos
humor gente caer bien
humor actuacion tiempo cómico
debate negociar defender lo tuyo
finanzas inversion el excedente trabaja
finanzas hogar presupuesto
finanzas emprender flujo de caja
emprender vender sin ventas no hay negocio
emprender liderazgo el primer equipo
emprender proyectos entregar
vender gente confianza
vender negociar cerrar
liderazgo proyectos coordinar
liderazgo escuchar saber qué necesitan
liderazgo futbol jugar en equipo
crianza ensenar paciencia
crianza autocontrol no gritar
hogar cocina alimentar la casa
hogar fontaneria arreglar lo tuyo
hogar electricidad arreglar lo tuyo
correr futbol fondo
correr boxeo fondo
correr senderismo piernas y aire
correr ciclismo fondo
correr nutricion combustible
natacion buceo seguridad en el agua
natacion surf volver a la orilla
natacion apnea aire
natacion navegar perderle miedo al mar
buceo apnea presión
apnea meditacion bajar el pulso
yoga meditacion respiración
yoga calistenia control del cuerpo
canto viento columna de aire
meditacion autocontrol la pausa
meditacion arco respirar antes de soltar
gente amistad del saludo al vínculo
gente salsa sacar a bailar
gente cocteleria ser anfitrión
gente magia romper el hielo
gente viajar conocer locales
escuchar amistad estar presente
escuchar pareja entenderse
amistad voluntariado causas compartidas
pareja limites decir lo que no
pareja tango guiar y dejarse guiar
pareja crianza equipo
cuidar animales constancia
cuidar voluntariado servir
diario escritura escribir a diario
diario autocontrol verte desde fuera
diario psicologia ver tus patrones
escritura poesia medir cada palabra
autocontrol boxeo no pelear enojado
autocontrol pesas constancia
limites negociar saber decir no
cocina parrilla fuego
cocina panaderia horno
cocina nutricion comer lo que planeas
cocina huerto de la tierra al plato
panaderia reposteria masas
panaderia fermentacion levadura
reposteria quimica medidas exactas
fermentacion cata paladar
cocteleria cata paladar
cocteleria cafe extracción y mezcla
cafe cata aromas
parrilla acampar fuego
nutricion pesas proteína
pesas calistenia fuerza
pesas remo espalda
pesas jiujitsu fuerza de agarre
boxeo jiujitsu combate
boxeo salsa juego de pies
boxeo esgrima distancia
calistenia escalada dominadas
calistenia urbano acrobacia
escalada montana cuerda y altura
escalada cerrajeria sensibilidad en los dedos
remo navegar leer el agua
arco billar puntería
tenis beisbol golpear a tiempo
tenis esgrima reflejos
beisbol futbol equipo
reparacion electronica componentes
electronica electricidad corriente
electronica impresion3d construir prototipos
carpinteria soldadura estructuras
carpinteria modelismo cortar a medida
mecanica conducir entender el carro
mecanica moto entender el motor
mecanica soldadura metal
mecanica cerrajeria mecanismos
fontaneria soldadura unir tubos
costura modelismo pulso
alfareria reposteria manos en la masa
videojuegos mecanografia reflejos
videojuegos animacion mundos
magia malabares manos rápidas
magia actuacion presencia
cubo malabares coordinación
salsa tango bailar en pareja
salsa urbano ritmo
tango bajo sentir el compás
futbol baloncesto visión de juego
ciclismo moto equilibrio
patinaje surf equilibrio
patinaje urbano la calle
conducir moto leer el tráfico
conducir viajar carretera
senderismo montana altura
senderismo acampar mochila
senderismo orientacion no perderse
acampar supervivencia vivir afuera
orientacion supervivencia volver
pesca supervivencia comer
pesca navegar mar
viajar frances hablar con la gente
gente seduccion iniciar la charla
humor seduccion hacer reír
estilo seduccion gustarte primero a ti
salsa seduccion acercarse bailando
seduccion consentimiento leer las señales
limites consentimiento un no es un no
consentimiento hablarsexo preguntar sin miedo
consentimiento placer confianza
hablarsexo placer decir lo que gusta
hablarsexo pareja hablar sin culpas
escuchar hablarsexo sin juzgar
pareja placer cercanía
pareja fertilidad decidir juntos
saludsexual hablarsexo preguntas claras
saludsexual medicina prevención
saludsexual fertilidad anticoncepción
fertilidad biologia hormonas
fertilidad parto del ciclo al nacimiento
parto crianza la llegada
parto cuidar acompañar
parto medicina emergencias
parto suelopelvico recuperarse
suelopelvico yoga respirar y sostener
suelopelvico pesas cargar sin lesión
viajar acampar dormir donde sea`;

const SKILLS = Object.entries(CATALOGUE).flatMap(([region, block]) => block.trim().split("\n").map((line) => {
  const [id, name, icon, role, tests] = line.split("|").map((t) => t.trim());
  return { id, region, name, icon, role, tests: tests.split(";").map((t) => t.trim()) };
}));
const CONNECTIONS = LINKS.trim().split("\n").map((line) => {
  const [a, b, ...why] = line.split(" ");
  return { a, b, why: why.join(" ") };
});
if (typeof module !== "undefined") module.exports = { SKILLS, CONNECTIONS, REGIONS };

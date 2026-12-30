// Español. Las mismas claves que en.js, que es donde se explica el formato.
LANG.es = {
  name: "Español",
  levels: ["Sin tocar", "Iniciado", "Aprendiz", "Practicante", "Avanzado", "Experto"],
  regions: {
    cerebro: ["Cerebro", "Lo que entiendes"], ojos: ["Ojos", "Lo que ves y haces ver"], oidos: ["Oídos", "Lo que haces sonar"], boca: ["Boca", "Lo que dices"],
    hombros: ["Hombros", "Lo que cargas"], pulmones: ["Pulmones", "Lo que aguantas"], corazon: ["Corazón", "Lo que sientes"], estomago: ["Estómago", "Lo que comes y das de comer"],
    brazos: ["Brazos", "Tu fuerza"], oficios: ["Palma", "Tus oficios"], destreza: ["Dedos", "Tu destreza"], pelvis: ["Pelvis", "Tu intimidad"], piernas: ["Piernas", "Cómo te mueves"], pies: ["Pies", "Hasta dónde llegas"],
  },
  figures: {
    hombre: ["Hombre", "Grabado: Epitome de Andrés Vesalio, Wellcome Collection, CC BY 4.0"],
    mujer: ["Mujer", "Grabado: Gérard de Lairesse para Govert Bidloo, 1690, dominio público"],
  },
  views: { todo: ["Todo"], se: ["Lo que sé"], alcance: ["A mi alcance", "Aún no las sabes, pero se conectan con dos o más que sí."], falta: ["Por aprender"], oxidadas: ["Oxidadas"], dudas: ["Por confirmar"], mias: ["Añadidas por mí"] },
  topics: {
    idiomas: "¿Hablas otro idioma además del tuyo?", cocina: "¿Cocinas?", gente: "¿Se te da bien la gente?", fuerza: "¿Entrenas fuerza o algún deporte de combate?",
    computo: "¿Haces cosas con una computadora que otros no saben hacer?", instrumento: "¿Cantas o tocas algún instrumento?", sociedad: "¿Te gusta entender por qué la gente y los países son como son?",
    aire: "¿Te gusta viajar o dormir lejos de la ciudad?", negocio: "¿Has vendido algo o montado un negocio?", dinero: "¿Llevas las cuentas de tu dinero?", cargo: "¿Otras personas han dependido de tu trabajo?",
    imagen: "¿Dibujas, pintas o diseñas?", camara: "¿Ves cine con atención, o haces fotos y videos?", publico: "¿Te atreves a hablar frente a un grupo?", manos: "¿Arreglas las cosas en lugar de llamar a alguien?",
    cuidado: "¿Cuidas de una casa, de un enfermo o de un animal?", hijos: "¿Tienes hijos, o cuidas a algún niño?", juegos: "¿Hay algún juego que te tomes en serio?", aguante: "¿Corres, nadas o pedaleas?",
    equipo: "¿Practicas algún deporte de pelota o de puntería?", baile: "¿Bailas?", volante: "¿Sabes manejar?", escribir: "¿Escribes, aunque nadie lo lea?", caracter: "¿Has trabajado en tu carácter a propósito?",
    ser: "¿Has trabajado en {el hombre/la mujer} que quieres ser?", musica: "¿La música es para ti algo más que un fondo?", ciencia: "¿Lees por gusto sobre la naturaleza o el universo?", numeros: "¿Te llevas bien con los números?",
    gusto: "¿La gente se fija en cómo te vistes o en cómo tienes tu casa?", bebida: "¿Preparas o catas bebidas?", taller: "¿Fabricas objetos?", riesgo: "¿Has probado algún deporte de tabla, de altura o bajo el agua?",
    ayuda: "¿Sabrías ayudar a un desconocido en una emergencia, o ayudas en alguna causa?", intimidad: "¿Quieres incluir tu intimidad?",
  },

  // ---- piezas de gramática
  low: (name) => (/^.[A-ZÁÉÍÓÚ]/.test(name) ? name : name[0].toLowerCase() + name.slice(1)), // «PC» se queda, «Piano» -> «piano»
  list: (names, last = "y") => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} ${last === "y" && /^h?i(?!e)/i.test(names.at(-1)) ? "e" : last === "o" && /^h?o/i.test(names.at(-1)) ? "u" : last} ${names.at(-1)}`),
  or: "o",
  role: (role, figure) => (figure !== "mujer" ? role : ({ "Bailarín": "Bailarina", "Capitán": "Capitana", "Guardián": "Guardiana", "Anfitrión": "Anfitriona", "Espadachín": "Espadachina", "Actor": "Actriz", "B-boy": "B-girl", "Galán": "Seductora", "Sastre": "Modista", "Director de proyecto": "Directora de proyecto", "Ingeniero de redes": "Ingeniera de redes", "Escultor digital": "Escultora digital" })[role] ?? role.replace(/([dt]or|sor)$/, "$1a").replace(/o$/, "a")),
  roles: (first, second) => first + (second ? (/^h?i/.test(second) ? " e " : " y ") + second : ""),

  // ---- la página
  ui: {
    map: "Mapa de habilidades alrededor de un cuerpo humano", owner: "Lo que sabe", yourName: "tu nombre", show: "Qué ver", filters: "Filtros", ask: "Hazme preguntas", options: "Opciones",
    language: "Idioma", background: "Fondo", paper: "Papel viejo", dark: "Oscuro", figure: "Figura", cover: "Oscurecer zona íntima", pelvis: "Incluir Pelvis en la imagen",
    load: "Abrir datos", save: "Guardar datos", image: "Guardar imagen", code: "Código y descarga", back: "Ver el cuerpo entero", questions: "Preguntas", close: "Cerrar",
    title: { "": (n) => `Lo que sabe ${n}`, falta: (n) => `Lo que ${n} puede aprender`, alcance: (n) => `Lo que ${n} tiene cerca`, oxidadas: (n) => `Lo que ${n} dejó oxidar`, dudas: (n) => `Lo que ${n} debe confirmar` }, anyone: "Lo que puede saber un ser humano",
    seen: (n, all) => `${n} de ${all}`, seenLong: (n, all) => `Se ven ${n} de ${all} habilidades. Quitar los filtros`,
    skills: (n, all) => `${n} de ${all} habilidades`, links: (n, all) => `${n} de ${all} conexiones`, linked: (n) => `${n} conexiones`,
    icons: "Iconos: game-icons.net, CC BY 3.0", yours: "Haz tu mapa en", file: "mapa", badFile: "Ese archivo no es un mapa de Homo Discens. Elige el .json que guardaste con «Guardar datos».",
    rusty: "Oxidada", unsure: "Por confirmar.", rustyLevel: (level) => `${level}, oxidada`, ofFive: (n) => `${n} de 5`, mark: "Marca lo que ya hiciste", again: "Ya la practico otra vez", dropped: "Hace tiempo que no la practico", still: "Todavía la practico",
    linkedTo: "Se conecta con", linkWith: "Conectar con otra habilidad", remove: "Quitar del mapa", byYou: "lo conectaste tú",
    ownTests: ["Lo hiciste una vez, de principio a fin", "Lo haces sin ayuda", "Lo haces a menudo y se nota", "Te buscan o te pagan por hacerlo", "Otros aprenden de ti"],
    notes: [["Todos nacemos iguales,", "lo que aprendes", "se dibuja en ti."], ["Ninguna habilidad", "crece sola."]],
  },
  plane: {
    open: "Plano abierto", where: "Dónde mirar", branches: "Ramas", mini: "Mapa pequeño del plano", sign: (field) => `Rama: ${field}`, all: "Las treinta ramas", intro: "Cada una sale del cuerpo, da sus habilidades y termina en una ascensión.",
    soon: "Por escribir", count: (n, all) => `${n} de ${all} habilidades`, masters: (n) => `${n} en Master`, about: (ascension, n, all) => `${ascension}. ${n} de ${all}`,
    master: "Master", rare: "Una hazaña que tiene más o menos una de cada cien personas del oficio. Basta una de las dos.", when: "¿Cuándo y dónde?", wait: (n) => `La hazaña ya cuenta. Las estrellas llegan con las cinco pruebas: te ${n === 1 ? "falta 1" : `faltan ${n}`}.`,
    leads: "Adónde lleva", steps: (ascension, n, all) => `${ascension}: ${n} de ${all} condiciones`, ascension: (field) => `Ascensión de ${field}`, lit: (title) => `Encendida. Título: ${title}`, off: (n, all) => `${n} de ${all} condiciones`,
    rule: (n) => `Se enciende cuando las ${n} se cumplen a la vez. Una habilidad oxidada no cuenta hasta que la vuelvas a practicar.`, has: (name, n, need) => `${name}: ${n} de ${need}`, reached: (n, all) => `${n} de ${all}`,
    whole: "Ver toda la rama", saveBranch: "Guardar imagen de la rama", blank: "Esta rama todavía se está escribiendo: sus lugares están en blanco, a la espera de sus habilidades.", grows: "Crece desde", goesOn: (field) => `Sigue en una rama: ${field}`, inside: "En las ramas",
    rises: (ascension) => `${ascension}: ascensión encendida`, falls: (ascension) => `${ascension}: ascensión apagada`, mastered: (name) => `${name}: Master`, follow: (field) => `Seguir con ${field}`,
  },
  sieve: {
    branches: "Ramas", search: "Buscar una habilidad", closeIt: "Cerrar los filtros", see: "Ver", from: "Desde el nivel", parts: "Partes del cuerpo", links: "Conexiones", all: "Todas", mine: "Entre lo que sé", none: "Ninguna",
    found: (n) => (n === 1 ? "1 habilidad" : `${n} habilidades`), empty: "Ninguna cumple todo eso. Quita algún filtro.", clear: "Quitar los filtros",
  },
  quiz: {
    closeIt: "Cerrar las preguntas", previous: "Volver a la anterior", finish: "Terminar aquí", next: "Seguir", none: "Ninguna de estas",
    hello: "¿Qué sabes hacer?", have: (n) => `Tu mapa ya tiene ${n} ${n === 1 ? "habilidad" : "habilidades"}. Con unas veinte preguntas busco las que faltan.`, intro: "Respondes unas veinte preguntas y tu mapa se va llenando. Al final añades lo que falte con tus palabras.",
    stays: "Tus respuestas se quedan en este navegador.", start: "Empezar", byHand: "Prefiero llenarlo a mano",
    number: (n, found) => `Pregunta ${n}. ${found}`, found: (n) => (n ? `Llevas ${n} ${n === 1 ? "habilidad" : "habilidades"}.` : ""),
    intimate: "Trata de citas, consentimiento, salud y pareja. No sale en la imagen que guardas, a menos que lo actives en Opciones.",
    already: (have, more) => `En tu mapa ya tienes ${have}.${more ? ` ¿Algo más, como ${more}?` : ""}`, like: (some) => `Por ejemplo, ${some}.`,
    yes: "Sí", yesMore: "Sí, hay más", before: "Antes sí, ya no", no: "No", noMore: "No, eso es todo", skip: "Prefiero saltarla",
    what: "¿Qué, exactamente?", whatBefore: "¿Qué hacías?", openEach: "Abre cada una y marca todo lo que ya hiciste.",
    guessing: "Déjame adivinar", guess: (name) => `También sabes algo de ${name}.`, because: (about) => `Lo digo por ${about}.`, right: "Acertaste", wrong: "Fallaste",
    howFar: "¿Hasta dónde llegaste?", hardest: "Marca todo lo que ya hiciste.", hardestEach: "Marca todo lo que ya hiciste en cada una.",
    else: "¿Qué más sabes hacer?", write: "Escríbelo con tus palabras, separado por comas. Si no está en el mapa, le hago un lugar.", example: "tocar el ukelele, hablar ruso, hacer origami", others: "Otras habilidades", nothing: "No falta nada",
    understood: "Esto entendí", fix: "Corrige el nombre o la parte del cuerpo si hace falta.", same: (name) => `Es «${name}»`, newIn: (region) => `Nueva en ${region}`, called: "Nombre", where: (name) => `Dónde va ${name}`, drop: (name) => `Quitar ${name}`, add: "Añadir al mapa",
    begins: "Tu mapa empieza aquí", hits: (n, all) => ` Adiviné ${n} de ${all}.`, highest: "Lo más alto de tu mapa", nearest: "Lo que más se conecta con lo que ya sabes",
    see: "Ver mi mapa", keep: (n) => `Seguir preguntando (${n === 1 ? "queda 1" : `quedan ${n}`})`, another: "Añadir otra",
  },

  // ---- leer lo que alguien escribe
  also: `
programacion: programar, codear, desarrollo web, desarrollo de software, hacer paginas web, hacer apps, python, javascript, java
datos: sql, bases de datos, analisis de datos | ia: inteligencia artificial, prompts, chatgpt | nube: servidores, linux, aws, azure
seguridad: hacking, hackear, seguridad informatica | reparacion: reparar computadoras, armar computadoras, arreglar computadoras | mecanografia: escribir rapido, teclear
senas: lenguaje de senas, senas | interpretacion: traducir, traduccion | oratoria: hablar en publico, exponer | narrar: cuentacuentos, contar cuentos
humor: contar chistes, comedia, stand up | actuacion: actuar, teatro | canto: cantar, karaoke | viento: saxofon, saxo, flauta, trompeta, clarinete, trombon
bateria: percusion | bajo: bajo electrico | dj: mezclar musica, pinchar | produccion: producir musica, grabar musica | composicion: componer, componer canciones
cocina: cocinar | parrilla: asar carne, asados, barbacoa, bbq | reposteria: pasteles, postres, hacer pasteles | panaderia: hacer pan, pan | cocteleria: cocteles, tragos, preparar tragos
cafe: barista | cata: vino, vinos | huerto: jardineria, sembrar, cultivar, plantas | fermentacion: hacer cerveza, cerveza artesanal
pesas: gimnasio, gym, levantar pesas, ir al gimnasio, crossfit | boxeo: boxear, box | jiujitsu: jiu jitsu, judo, lucha | arco: arqueria | beisbol: baseball | futbol: soccer
baloncesto: basquet, basket, basquetbol | correr: trotar, running, atletismo | natacion: nadar | ciclismo: andar en bicicleta, bicicleta, bici | yoga: pilates | meditacion: meditar, mindfulness
salsa: bailar salsa, bachata, merengue, bailar bachata | tango: bailar tango | urbano: hip hop, breakdance, bailar reggaeton | conducir: manejar, manejar carro, conducir carro | moto: manejar moto, motos
patinaje: patinar, skate, skateboard | surf: surfear | senderismo: caminar en la montana, trekking, hacer senderismo | montana: alpinismo | pesca: pescar | viajar: viajar, viajes
navegar: navegar, velero | dibujo: dibujar, ilustracion | pintura: pintar | diseno: diseno grafico, photoshop, figma, disenar | video: editar videos, edicion de videos, hacer videos | fotografia: fotos, tomar fotos
modelado: blender, modelar en 3d | caligrafia: lettering | estilo: moda, vestirme bien, combinar ropa | interiores: decoracion, decorar | arte: museos | cine: peliculas, ver peliculas
costura: coser | carpinteria: madera, muebles, hacer muebles | electricidad: instalaciones electricas | electronica: arduino, circuitos | mecanica: arreglar carros, mecanica automotriz | fontaneria: plomeria
soldadura: soldar | alfareria: ceramica, barro | cerrajeria: abrir cerraduras | impresion3d: impresora 3d, imprimir en 3d
finanzas: ahorrar, presupuesto, ahorro | inversion: invertir, bolsa, acciones | vender: ventas | emprender: negocios, mi negocio | liderazgo: liderar, dirigir equipos | negociar: negociacion
ensenar: dar clases, docencia, tutorias | proyectos: gestion de proyectos, scrum | hogar: limpiar, ordenar la casa, lavar | crianza: cuidar a ninos, criar hijos, ninera | cuidar: enfermeria, cuidar ancianos
animales: perros, adiestrar perros, mascotas, gatos | escritura: escribir, escribir cuentos | poesia: escribir poemas, poemas | diario: escribir un diario, journaling | voluntariado: ayudar a otros
escuchar: dar consejos | gente: hacer amigos, socializar, hablar con la gente | autocontrol: disciplina, paciencia | medicina: primeros auxilios, rcp | psicologia: terapia
matematicas: mates, algebra, calculo | derecho: contratos, tramites, papeleo, tramites legales | biologia: evolucion | paleontologia: dinosaurios | astronomia: estrellas, telescopio | videojuegos: jugar videojuegos, gaming, juegos de video
magia: trucos de magia, cartas | cubo: rubik, cubo rubik | modelismo: maquetas, figuras, warhammer | seduccion: ligar, coquetear, conquistar | placer: sexo | buenpadre: paternidad, ser papa | buenamadre: maternidad, ser mama`,
  hints: [
    ["oidos", /\b(toco|tocar|arpa|ukelele|acordeon|marimba|cello|musica\w*|cancion\w*|sonido|podcast\w*)\b/], ["boca", /\b(hablo|hablar|idioma|ruso|coreano|arabe|latin|griego|holandes|hebreo|locucion|voz|imitar|vender)\b/],
    ["estomago", /\b(cocin\w*|comida|sushi|pasta|pizza|tacos|queso|chocolate|salsas|bebida\w*|te)\b/], ["piernas", /\b(bail\w*|danza|ballet|patin\w*|volei\w*|saltar|manejo|camion|tractor|caballo|equitacion|esqui\w*)\b/],
    ["brazos", /\b(karate|taekwondo|muay|mma|lucha|golf|padel|ping|lanz\w*|entren\w*|fuerza|rugby|softbol)\b/], ["pulmones", /\b(respir\w*|resistencia|silb\w*|triatlon|maraton)\b/],
    ["ojos", /\b(dise\w*|foto\w*|video\w*|maquilla\w*|peina\w*|tatua\w*|observ\w*|aves|mapas|estampado|graffiti|grabado)\b/], ["destreza", /\b(juego|jugar|domino|poker|origami|tejer|tejo|crochet|bordar|bordado|unas|nudos|cartas|dardos)\b/],
    ["oficios", /\b(arregl\w*|repar\w*|constru\w*|instal\w*|fabric\w*|hacer|hago|herr\w*|albanil\w*|pintar casas|cuero|vidrio|jabon\w*|velas|podar)\b/], ["pies", /\b(viaj\w*|explor\w*|caza|cazar|cueva\w*|campo|ruta\w*)\b/],
    ["corazon", /\b(cuid\w*|acompan\w*|amor|perdon\w*|rezar|oracion|empatia|ninos|abuel\w*)\b/], ["hombros", /\b(dirig\w*|administr\w*|organi\w*|negoci\w*|contab\w*|impuestos|trabajo)\b/], ["pelvis", /\b(sexo|sexual\w*|intim\w*|erotic\w*)\b/],
  ],
  opening: /^(yo|tambien|ademas|y|se|puedo|me gusta|me gustan|me encanta|se me da bien|se me dan bien|soy bueno en|soy buena en|soy bueno con|soy buena con|hago|hacer|toco|tocar|hablo|hablar|practico|juego|jugar|estudio|entreno|un poco de|algo de|a|al|el|la|los|las|un|una|de|en)\s+/,
  small: ["de", "del", "la", "el", "los", "las", "y", "en", "a", "con"],
  joints: ["y", "e"],

  // ---- las habilidades: id | nombre | papel | cinco pruebas
  skills: `
memoria | Memoria | Mnemonista | Recuerdas los nombres de un grupo nuevo; Usas un palacio mental para una lista de 20; Memorizas una baraja completa; Compites en memoria; Bates un récord
historia | Historia | Historiador | Ordenas en el tiempo diez hechos clave; Explicas las causas de una guerra o revolución; Contrastas fuentes que se contradicen; Investigas en archivos; Escribes la obra de referencia de un tema
geografia | Geografía | Geógrafo | Ubicas 50 países; Ubicas casi todos y sus capitales; Explicas un país por su relieve, clima y vecinos; Haces mapas o análisis territorial; Enseñas o investigas geografía
psicologia | Psicología | Psicólogo | Explicas tres sesgos y los reconoces en ti; Lees a sus autores principales; Interpretas un test o un estudio con sus límites; Ejerces con formación clínica o investigas; Tu trabajo cambia cómo se trata algo
matematicas | Matemáticas | Matemático | Resuelves porcentajes y proporciones sin calculadora; Manejas álgebra y funciones con soltura; Aplicas cálculo a un problema tuyo; Escribes demostraciones correctas; Publicas un resultado nuevo
economia | Economía | Economista | Explicas inflación, interés y oferta; Lees una noticia económica con criterio; Comparas modelos de país con datos; Analizas mercados o políticas como trabajo; Tus ideas influyen en una política
filosofia | Filosofía | Filósofo | Explicas la idea central de tres filósofos; Lees una obra original completa; Defiendes una postura y su mejor objeción; Publicas ensayos que otros discuten; Creas una idea que lleva tu nombre
biologia | Biología | Biólogo | Explicas qué son la célula y el ADN; Explicas la selección natural con un ejemplo; Usas un microscopio y sabes qué miras; Trabajas en un laboratorio o en campo; Describes algo que nadie conocía
ajedrez | Ajedrez | Ajedrecista | Juegas una partida completa sin errores de reglas; Ganas con mates y tácticas básicas; Llegas a 1500 de Elo; Llegas a 2000 o ganas un torneo local; Obtienes un título internacional
derecho | Contratos y trámites | {Escribano/Escribana} | Lees un contrato y entiendes a qué te obliga; Haces por tu cuenta un trámite legal; Redactas un contrato que se usa; Ganas por escrito un reclamo o un recurso, sin abogado; Te pagan por llevar los contratos y trámites de otros
medicina | Medicina | Médico | Haces RCP y primeros auxilios; Explicas cómo funcionan los sistemas del cuerpo; Apruebas las ciencias básicas de la carrera; Ejerces como {médico/médica}; Eres especialista y enseñas a otros médicos
botanica | Botánica | Botánico | Reconoces diez plantas de tu zona; Mantienes varias especies vivas durante un año; Identificas una planta desconocida con una clave; Haces un herbario o injertos que prenden; Describes una especie
astronomia | Astronomía | Astrónomo | Reconoces cinco constelaciones; Localizas planetas con telescopio; Fotografías el cielo profundo; Aportas observaciones a proyectos científicos; Descubres un objeto
estadistica | Estadística | Estadístico | Distingues media, mediana y correlación; Detectas un gráfico engañoso; Analizas datos propios con una prueba adecuada; Diseñas experimentos o modelos que guían decisiones; Desarrollas métodos nuevos
fisica | Física | Físico | Explicas las leyes de Newton con ejemplos; Resuelves problemas de energía y electricidad; Entiendes la relatividad y la cuántica con sus fórmulas; Trabajas o investigas en física; Publicas un descubrimiento
quimica | Química | Químico | Lees la tabla periódica; Balanceas una reacción y prevés qué sale; Haces síntesis sencillas con seguridad; Trabajas en un laboratorio; Creas un compuesto o proceso nuevo
ia | Agentes de IA | Artífice | Usas un modelo a diario y sabes cuándo se equivoca; Automatizas una tarea tuya con un agente; Publicas un agente que funciona fuera de tu PC; Lo mides con pruebas y otras personas dependen de él; Creas técnicas que otros adoptan
programacion | Programación | Ingeniero | Escribes un script que te resuelve algo real; Haces una aplicación pequeña completa, con sus datos; Mantienes una aplicación que usan otras personas; Diseñas y operas sistemas en producción para una empresa; Otros ingenieros aprenden de tu trabajo, con más de diez años de oficio
datos | Datos y SQL | Analista | Consultas una tabla con filtros y sumas; Diseñas una base de datos sin duplicados; Construyes reportes que una empresa usa a diario; Mueves y limpias datos de varios sistemas sin perder nada; Diseñas la plataforma de datos de una organización grande
paleontologia | Paleontología | Naturalista | Ordenas las eras y sabes qué vivía en cada una; Explicas las cinco grandes extinciones; Lees artículos del tema y comparas hipótesis; Trabajas en una excavación o una colección; Describes una especie
redes | Redes | Ingeniero de redes | Explicas qué es una IP y arreglas tu Wi-Fi; Diseñas una red local y calculas sus subredes; Montas esa red con equipos reales, VLAN y firewall; Administras la red de varias sedes; Diseñas redes de operador o centros de datos
seguridad | Ciberseguridad | Centinela | Usas gestor de contraseñas y doble factor en todo; Auditas una web y encuentras fallos comunes; Corriges vulnerabilidades reales en producción; Haces una prueba de intrusión autorizada, con informe; Descubres fallos nuevos y los publicas con su CVE
nube | Nube | Administrador | Levantas un servidor y entras por SSH; Publicas una aplicación con dominio y HTTPS; Administras accesos, respaldos y parches de una empresa; Diseñas infraestructura automatizada que aguanta fallos; Respondes por plataformas con millones de usuarios
sistemas | Diseño de sistemas | Arquitecto | Dibujas las partes de una aplicación y cómo se hablan; Explicas por qué eliges una base de datos o una cola; Diseñas un sistema que otros construyen; Tu diseño aguanta fallos y mucho tráfico; Defines la arquitectura de una empresa grande

cine | Cine | Cinéfilo | Eliges películas por quien las dirige; Reconoces el plano, el montaje y la fotografía; Has visto más de 200 y defiendes tus notas con argumentos; Publicas crítica o diriges un corto; Vives de hacer o estudiar cine
estilo | Vestir bien | Dandi | Conoces tus medidas y compras tu talla; Combinas corte y color según tu cuerpo; Tienes un estilo propio que los demás reconocen; Encargas ropa a medida y asesoras a otros; Diseñas ropa que otros visten
fotografia | Fotografía | Fotógrafo | Encuadras con intención; Manejas apertura, velocidad e ISO; Haces una serie con una idea; Te pagan por tus fotos; Expones o publicas tu obra
dibujo | Dibujo | Dibujante | Dibujas un objeto y se reconoce; Manejas proporción y perspectiva; Dibujas personas de memoria en varias poses; Vendes ilustraciones o publicas una obra; Tu trazo se reconoce sin firma
interiores | Interiores | Interiorista | Ordenas tu cuarto con una idea; Eliges luz, color y muebles que combinan; Renuevas una habitación completa; Diseñas espacios para clientes; Publican tus proyectos
video | Edición de video | Montador | Cortas y unes clips con sentido; Editas con música, títulos y ritmo; Publicas un video que otros ven completo; Editas para clientes; Montas una película
pintura | Pintura | Pintor | Mezclas el color que buscas; Terminas un cuadro del natural; Dominas una técnica, óleo o acuarela; Vendes cuadros; Expones en solitario
arte | Historia del arte | Curador | Reconoces diez obras y su época; Distingues movimientos por su estilo; Explicas una obra por su contexto; Trabajas en un museo o publicas; Organizas una exposición
caligrafia | Caligrafía | Calígrafo | Escribes con letra clara y pareja; Dominas un alfabeto con pluma; Compones una lámina completa; Haces encargos; Creas tu propia tipografía
diseno | Diseño visual | Diseñador | Eliges letra y color con una intención; Construyes una interfaz completa a partir de un diseño; Creas con tus manos una identidad coherente; Clientes te pagan por diseñar; Tu estilo influye en otros
modelado | Modelado 3D | Escultor digital | Modelas un objeto sencillo; Le pones materiales y luz creíbles; Modelas un personaje completo; Vendes o usas modelos en un producto; Tu trabajo sale en cine o juegos
animacion | Animación | Animador | Haces rebotar una pelota con peso; Animas un ciclo de caminar; Terminas un corto de un minuto; Animas como trabajo; Diriges animación

escucha | Escucha musical | Melómano | Escuchas discos enteros, de principio a fin; Distingues géneros y épocas; Has comparado más de 100 discos y explicas tu orden; Reconoces de oído la estructura y la producción; Haces crítica o curaduría que otros siguen
guitarra | Guitarra | Guitarrista | Cambias entre tres acordes sin parar; Acompañas una canción completa; Tocas un solo que te gusta, a su velocidad; Tocas en vivo con una banda; Otros guitarristas estudian lo que tocas
piano | Piano | Pianista | Tocas una melodía sencilla con una mano; Tocas una pieza fácil con las dos manos; Tocas varias piezas completas delante de otros; Interpretas repertorio clásico o improvisas; Das conciertos
bateria | Batería | Baterista | Mantienes un ritmo básico con manos y pies; Tocas una canción completa a tempo; Cambias de estilo y haces rellenos; Tocas en vivo con una banda; Te contratan para grabar con otros
bajo | Bajo | Bajista | Sigues la raíz de cada acorde; Tocas una canción completa a tempo; Creas tus propias líneas; Tocas en vivo con una banda; Te contratan para grabar con otros
dj | Mezclar en vivo | DJ | Unes dos canciones sin que se note; Mezclas una hora seguida; Lees a la gente y llenas la pista; Te contratan en fiestas; Tocas en festivales
teoria | Teoría musical | Teórico | Lees notas en un pentagrama; Construyes escalas y acordes; Analizas la armonía de una canción; Arreglas para varios instrumentos; Enseñas en un conservatorio
violin | Violín | Violinista | Sacas un sonido limpio; Tocas una melodía afinada; Tocas en un conjunto; Tocas en una orquesta; Eres solista
composicion | Composición | Compositor | Inventas una melodía y la grabas; Terminas una canción; Publicas varias canciones; Compones por encargo; Otros interpretan tu obra
produccion | Producción musical | Productor | Grabas una idea en tu PC; Mezclas una canción que suena bien en cualquier sitio; Publicas un disco o EP; Produces a otros artistas; Tus producciones marcan un sonido

espanol | Español | Políglota | Te presentas y pides lo que necesitas; Mantienes una conversación sencilla; Trabajas o estudias en español; Negocias y escribes con precisión profesional; Bromeas, discutes y matizas como {un nativo/una nativa}
ingles | Inglés | Políglota | Te presentas y pides lo que necesitas; Mantienes una conversación sencilla; Trabajas o estudias en inglés; Negocias y escribes con precisión profesional; Bromeas, discutes y matizas como {un nativo/una nativa}
narrar | Contar historias | Narrador | Cuentas una anécdota y te escuchan hasta el final; Mantienes el suspenso y rematas bien; La gente te pide que la cuentes otra vez; Publicas o actúas historias; Vives de contarlas
humor | Humor | Cómico | Haces reír a tus amigos; Improvisas en una conversación; Haces reír a desconocidos; Actúas en un escenario; Llenas teatros
oratoria | Oratoria | Orador | Expones ante un grupo con tus notas; Expones sin leer; Defiendes un tema técnico ante un jurado y respondes; Te invitan a dar charlas; Llenas una sala por tu nombre
debate | Debate | Polemista | Defiendes tu idea sin enojarte; Expones bien la postura contraria; Cambias de opinión cuando te ganan; Compites o moderas debates; Representas a otros en público
frances | Francés | Políglota | Te presentas y pides lo que necesitas; Lees textos sencillos y sigues una charla lenta; Conversas quince minutos con un nativo; Trabajas o estudias en francés; Bromeas, discutes y matizas como {un nativo/una nativa}
portugues | Portugués | Políglota | Te presentas y pides lo que necesitas; Lees textos sencillos y sigues una charla lenta; Conversas quince minutos con un nativo; Trabajas o estudias en portugués; Bromeas, discutes y matizas como {un nativo/una nativa}
italiano | Italiano | Políglota | Te presentas y pides lo que necesitas; Lees textos sencillos y sigues una charla lenta; Conversas quince minutos con un nativo; Trabajas o estudias en italiano; Bromeas, discutes y matizas como {un nativo/una nativa}
aleman | Alemán | Políglota | Te presentas y pides lo que necesitas; Lees textos sencillos y sigues una charla lenta; Conversas quince minutos con un nativo; Trabajas o estudias en alemán; Bromeas, discutes y matizas como {un nativo/una nativa}
actuacion | Actuación | Actor | Lees un personaje en voz alta con intención; Memorizas y actúas una escena; Actúas en una obra completa; Te pagan por actuar; Protagonizas
mandarin | Mandarín | Políglota | Te presentas con los tonos correctos; Reconoces 500 caracteres; Conversas quince minutos con un nativo; Trabajas o estudias en mandarín; Bromeas, discutes y matizas como {un nativo/una nativa}
japones | Japonés | Políglota | Lees hiragana y katakana; Reconoces 500 kanji; Conversas quince minutos con un nativo; Trabajas o estudias en japonés; Bromeas, discutes y matizas como {un nativo/una nativa}
senas | Lengua de señas | Intérprete de señas | Deletreas tu nombre y saludas; Mantienes una conversación sencilla; Conversas con una persona sorda sin apoyo; Interpretas como trabajo; Enseñas la lengua
interpretacion | Interpretación | Intérprete | Traduces en vivo para un familiar; Interpretas una llamada completa sin perder el hilo; Trabajas como intérprete profesional; Varios años de casos críticos, médicos o legales; Interpretas conferencias en simultáneo

hogar | Llevar una casa | Anfitrión | Lavas, limpias y ordenas sin que te lo pidan; Vives por tu cuenta un año; Mantienes una casa con más personas; Compras o construyes la tuya; Tu casa es el punto de reunión de los tuyos
finanzas | Finanzas personales | Administrador | Sabes en qué se va tu dinero cada mes; Cumples un presupuesto tres meses; Tienes un fondo para seis meses y ninguna deuda cara; Tu patrimonio crece varios años seguidos; Vives de lo que tienes
crianza | Cuidar niños | Niñero | Cuidas a un niño una tarde; Cuidas a un niño varios días; Acompañas a un niño durante años; Varias familias te confían a sus hijos; Te dedicas a la infancia y formas a otros
buenpadre | Buen padre | Padre | Te haces cargo tú solo de tu hijo un día entero; Estás en lo que a él le importa: su partido, su acto, su miedo de la noche; Le pides perdón cuando te equivocas con él; Te cuenta sus problemas sin que le preguntes; Ya es adulto y te busca porque quiere
buenamadre | Buena madre | Madre | Entiendes lo que pide tu hijo antes de que sepa decirlo; Pides ayuda antes de agotarte; Le pides perdón cuando te equivocas con él; Te cuenta sus problemas sin que le preguntes; Ya es adulto y te busca porque quiere
ensenar | Enseñar | Maestro | Explicas algo y la otra persona lo repite bien; Preparas a alguien para un examen y aprueba; Das un curso completo; Enseñas como trabajo; Tus alumnos superan lo que sabes
vender | Vender | Vendedor | Le vendes algo a un conocido; Le vendes algo a un desconocido; Cumples una meta de ventas varios meses; Cierras ventas grandes; Diriges un equipo de ventas
negociar | Negociar | Negociador | Pides un descuento y lo consigues; Negocias tu sueldo; Cierras un acuerdo en el que ambos ganan; Negocias contratos grandes; Resuelves conflictos entre empresas o países
liderazgo | Liderazgo | Capitán | Organizas a un grupo para algo concreto; Respondes por el trabajo de otros; Tu equipo cumple cuando no estás; Diriges a más de diez personas; Formas a otros líderes
inversion | Inversión | Inversor | Entiendes el interés compuesto y el riesgo; Inviertes cada mes en un fondo; Mantienes la cartera durante una caída; Tus inversiones superan tu sueldo; Administras dinero de otros
proyectos | Dirigir proyectos | Director de proyecto | Terminas a tiempo un proyecto tuyo; Coordinas a varias personas con fechas; Entregas un proyecto de meses para un cliente; Llevas varios a la vez con presupuesto; Diriges programas grandes
emprender | Emprender | Emprendedor | Vendes algo tuyo a un desconocido; Registras un negocio con un producto; El negocio cubre sus gastos; Pagas sueldos, también el tuyo; Lo vendes o funciona sin ti

correr | Correr | Corredor | Corres 20 minutos sin parar; Corres 5 km; Corres 10 km en menos de {60/70} minutos; Terminas un maratón; Compites por el podio
natacion | Natación | Nadador | Flotas y cruzas una piscina; Nadas 400 metros sin parar; Dominas los cuatro estilos; Nadas dos kilómetros en aguas abiertas; Compites
canto | Canto | Cantante | Cantas afinado una canción fácil; Respiras y proyectas sin lastimarte; Cantas una canción completa ante otros; Cantas en vivo con una banda; Vives de cantar
yoga | Yoga | Yogui | Completas una clase; Practicas cada semana durante tres meses; Sostienes posturas de equilibrio invertidas; Das clases; Formas a otros profesores
meditacion | Meditación | Contemplativo | Te sientas diez minutos sin el teléfono; Lo haces a diario durante un mes; La usas para calmarte en un momento difícil; Completas un retiro de varios días; Guías a otros
viento | Instrumento de viento | Saxofonista | Sacas una nota limpia; Tocas una melodía completa; Tocas en un conjunto; Improvisas en vivo; Eres solista
buceo | Buceo | Buzo | Haces snorkel con soltura; Obtienes la certificación básica; Haces 30 inmersiones; Eres guía o buceas en cuevas; Exploras donde nadie ha bajado
apnea | Apnea | Apneísta | Aguantas un minuto; Aguantas dos minutos y bajas 5 metros; Bajas 15 metros con técnica; Bajas 30 metros; Compites

amistad | Amistad | Amigo | Tienes a quién llamar un mal día; Conservas un amigo más de cinco años; Superas con un amigo una pelea seria; Estuviste cuando a alguien se le cayó la vida; Tus amigos son familia, décadas después
pareja | Amor en pareja | Compañero | Dices lo que sientes sin que te lo pregunten; Mantienes una relación más de un año; Discuten sin herirse y lo resuelven; Construyen un proyecto de vida juntos; Siguen eligiéndose décadas después
escuchar | Escuchar | Confidente | Dejas terminar sin interrumpir; Preguntas en lugar de aconsejar; Te buscan cuando algo duele; Acompañas crisis con formación; Es tu oficio
gente | Don de gentes | Anfitrión | Inicias una conversación con alguien nuevo; Mantienes a gusto a un grupo que no conoces; Los extraños te cuentan cosas personales; Te tratan como {anfitrión/anfitriona} en fiestas ajenas; Creas una comunidad que sigue viva sin ti
limites | Poner límites | Guardián | Dices que no una vez sin justificarte; Dices que no a alguien que quieres; Cortas una relación que te hacía daño; Te respetan sin que alces la voz; Enseñas a otros a hacerlo
autocontrol | Autocontrol | Estoico | Notas el impulso antes de seguirlo; Cumples un mes algo que te cuesta; Dejas un hábito durante un año; Mantienes la calma cuando todos la pierden; Otros aprenden de tu templanza
masculinidad | Masculinidad | Hombre de palabra | Dices con tus palabras qué hombre quieres ser; Cumples tu palabra aunque ya no te convenga; Das la cara por alguien cuando hacerlo te cuesta algo; Sostienes a los tuyos en una crisis y sabes pedir ayuda; Un hombre más joven te toma de ejemplo
feminidad | Feminidad | Mujer de temple | Dices con tus palabras qué mujer quieres ser; Muestras lo que sientes sin pedir perdón por ello; Cuidas a los tuyos sin dejarte para el final; Te mantienes firme y cálida en una crisis; Una mujer más joven te toma de ejemplo
caballerosidad | Caballerosidad | Caballero | Cedes tu lugar a quien lo necesita más; Llegas a la hora, y si no puedes, avisas antes; Tratas igual al mesero que al jefe; Ayudas sin esperar nada a cambio, ni las gracias; Otros aprenden modales de ti
sororidad | Sororidad | Aliada | Celebras el logro de otra mujer sin compararte; Cortas un rumor sobre otra en vez de repetirlo; Acompañas a otra en su peor momento; Le abres a otra una puerta: un puesto, un cliente, un contacto; Creas un grupo de mujeres que sigue vivo sin ti
animales | Criar animales | Criador | Cuidas a una mascota un año; La educas con premios; Rescatas y rehabilitas a otra; Trabajas con animales; Eres referencia en una especie
cuidar | Cuidar enfermos | Cuidador | Acompañas a alguien enfermo un día; Te haces cargo de sus medicinas y citas; Cuidas a alguien durante meses; Es tu oficio; Diriges un centro o formas a otros
diario | Diario | Cronista | Escribes una semana seguida; Escribes durante un año; Lo relees y cambias algo de tu vida por ello; Llevas varios años y ves tus patrones; Publicas unas memorias
voluntariado | Voluntariado | Voluntario | Ayudas un día en una causa; Ayudas cada mes durante un año; Organizas una actividad que ayuda a muchos; Diriges un proyecto social; Tu proyecto cambia una comunidad
escritura | Escritura | Escritor | Terminas un texto y lo dejas leer; Reescribes hasta que queda claro; Publicas y te leen desconocidos; Te pagan por escribir; Publicas un libro que perdura
poesia | Poesía | Poeta | Te aprendes un poema que te gusta; Escribes uno y lo compartes; Dominas una forma, soneto o haiku; Publicas un poemario; Otros se aprenden tus versos

cocina | Cocina | Cocinero | Preparas un plato sin mirar la receta; Cocinas casi toda tu comida; Sirves un menú completo a invitados; Cobras por cocinar; Diriges una cocina
parrilla | Parrilla | Parrillero | Enciendes el carbón sin ayuda; Sirves la carne en su punto; Ahúmas una pieza durante horas; Cocinas para cincuenta personas; Compites o tienes tu asador
cafe | Café | Barista | Preparas café de filtro con medidas; Distingues tostados y orígenes; Sacas un buen espresso y dibujas en la leche; Trabajas como barista; Tuestas tu propio café
nutricion | Nutrición | Nutricionista | Lees una etiqueta y la entiendes; Calculas tus calorías y proteínas; Cumples un plan varios meses y se nota; Planificas la dieta de otros con formación; Trabajas con atletas o pacientes
reposteria | Repostería | Repostero | Horneas un pastel sin mezcla de caja; Haces cremas y masas distintas; Decoras un pastel de celebración; Vendes por encargo; Eres {pastelero/pastelera} profesional
panaderia | Panadería | Panadero | Horneas un pan que sube; Haces pan cada semana; Mantienes una masa madre; Vendes tu pan; Tienes una panadería
huerto | Huerto | Hortelano | Mantienes viva una hierba de cocina; Cosechas algo que sembraste; Comes cada semana de tu huerto; Vendes la cosecha; Vives de la tierra
cocteleria | Coctelería | Bartender | Preparas bien un clásico; Preparas diez clásicos de memoria; Inventas uno que los demás vuelven a pedir; Trabajas detrás de una barra; Tu carta se copia en otros bares
fermentacion | Fermentación | Fermentador | Haces encurtidos o yogur; Haces kombucha o chucrut; Haces cerveza o hidromiel bebible; Vendes lo que fermentas; Creas un producto propio
cata | Cata de vinos | Sumiller | Distingues tres uvas; Describes un vino con orden; Eliges el vino para un menú; Tienes certificación de sumiller; Tu nota mueve el precio

pesas | Pesas | Atleta | Haces los ejercicios básicos con buena técnica; Entrenas seis meses sin abandonar; Levantas {tu propio peso/la mitad de tu peso} en press de banca; Levantas {1.25 veces/tres cuartos de} tu peso en press de banca; Compites en fuerza o culturismo
calistenia | Calistenia | Gimnasta | Haces {cinco dominadas limpias/una dominada limpia}; Haces {quince dominadas y veinte fondos/siete dominadas y nueve fondos}; Haces un muscle-up; Sostienes una plancha completa; Compites
tenis | Tenis | Tenista | Mantienes diez golpes seguidos; Sacas y juegas un set; Ganas partidos en un club; Compites en torneos; Juegas como profesional
beisbol | Béisbol | Beisbolista | Atrapas y lanzas con soltura; Bateas a un lanzador real; Juegas una temporada en un equipo; Juegas en una liga regional; Juegas como profesional
boxeo | Boxeo | Boxeador | Mantienes la guardia y lanzas los golpes básicos; Encadenas combinaciones moviendo los pies; Haces sparring con control; Peleas en un torneo amateur; Peleas como profesional
escalada | Escalada | Escalador | Subes una vía fácil con cuerda; Aseguras a otro; Escalas en roca de primero; Escalas séptimo grado; Abres vías
jiujitsu | Jiu-jitsu | Luchador | Caes y te levantas sin hacerte daño; Escapas de las posiciones básicas; Obtienes el cinturón azul; Obtienes el cinturón morado o compites; Obtienes el cinturón negro
remo | Remo | Remero | Remas media hora con técnica; Remas 2 km a buen ritmo; Remas en equipo; Compites en regatas; Compites a nivel internacional
arco | Tiro con arco | Arquero | Disparas con seguridad; Agrupas las flechas a 18 metros; Compites en tu club; Compites a nivel nacional; Compites a nivel internacional
esgrima | Esgrima | Espadachín | Dominas la guardia y el fondo; Completas un asalto; Compites en tu club; Compites a nivel nacional; Compites a nivel internacional

costura | Costura | Sastre | Coses un botón y un dobladillo; Ajustas tu ropa a tu talla; Haces una prenda completa; Coses por encargo; Haces trajes a medida
fontaneria | Fontanería | Fontanero | Destapas un lavamanos; Cambias una llave o un inodoro; Instalas la tubería de un baño; Trabajas con licencia; Diriges obras
electricidad | Electricidad | Electricista | Cambias un enchufe con seguridad; Instalas un circuito nuevo; Cableas una casa; Trabajas con licencia; Diriges instalaciones industriales
mecanica | Mecánica | Mecánico | Cambias una llanta y el aceite; Cambias frenos y filtros; Diagnosticas una falla de motor; Trabajas en un taller; Reconstruyes motores
carpinteria | Carpintería | Carpintero | Cortas y unes dos piezas a escuadra; Haces un mueble sencillo; Haces ensambles sin tornillos; Vendes tus muebles; Eres {maestro/maestra} de taller
reparacion | Reparar PC | Técnico | Cambias memoria o disco por tu cuenta; Diagnosticas y dejas lista la PC de otra persona; Das soporte técnico profesional; Reparas placas con soldadura; Otros técnicos te mandan los casos imposibles
alfareria | Alfarería | Alfarero | Modelas y horneas una pieza; Centras el barro en el torno; Haces un juego de piezas iguales; Vendes tu cerámica; Tu obra se colecciona
soldadura | Soldadura | Soldador | Haces un cordón recto; Unes piezas que aguantan peso; Construyes un portón o una mesa; Trabajas con certificación; Sueldas tuberías a presión o bajo el agua
impresion3d | Impresión 3D | Fabricante | Imprimes un modelo descargado; Diseñas una pieza que encaja; Calibras y reparas tu impresora; Vendes piezas propias; Fabricas un producto
electronica | Electrónica | Electrónico | Armas un circuito en protoboard y funciona; Programas un microcontrolador con sensores; Diseñas y sueldas tu propia placa; Tu diseño se fabrica en serie; Creas un chip o una patente

videojuegos | Videojuegos | Jugador | Terminas un juego difícil; Pasas de 200 horas en uno competitivo; Dominas juegos de géneros distintos; Llegas al rango más alto de un competitivo; Ganas un torneo con premio
mecanografia | Mecanografía | Mecanógrafo | Escribes sin mirar el teclado; Escribes 60 palabras por minuto; Escribes 90 palabras por minuto; Escribes 120 palabras por minuto; Compites
billar | Billar | Billarista | Metes una bola que apuntaste; Controlas dónde queda la blanca; Limpias la mesa en un turno; Ganas torneos locales; Juegas como profesional
cubo | Cubo de Rubik | Cubero | Lo resuelves con ayuda; Lo resuelves de memoria; Bajas de un minuto; Bajas de veinte segundos; Compites a nivel mundial
magia | Magia con cartas | Mago | Haces un truco que sorprende; Dominas tres técnicas sin que se vean; Presentas una rutina completa; Actúas ante público que paga; Inventas trucos que otros usan
malabares | Malabares | Malabarista | Mantienes tres pelotas un minuto; Haces trucos con tres; Mantienes cinco pelotas; Actúas en público; Trabajas en un circo
modelismo | Modelismo | Miniaturista | Armas un modelo de caja; Lo pintas con luces y sombras; Construyes un diorama; Vendes o ganas concursos; Diseñas tus propios modelos
cerrajeria | Cerrajería | Cerrajero | Entiendes cómo funciona una cerradura; Abres la tuya con ganzúas; Cambias e instalas cerraduras; Trabajas como {cerrajero/cerrajera}; Abres cajas fuertes

seduccion | Seducción | Galán | Invitas a salir a alguien que te gusta; Coqueteas y notas si le interesa o no; Tus primeras citas llevan a una segunda; Encajas un rechazo con gracia y sin insistir; Otros te piden consejo antes de una cita
consentimiento | Consentimiento | Cómplice | Explicas qué es un sí claro; Preguntas antes de avanzar; Paras a la primera duda, sin reproches; Dices que no a mitad del camino y lo mantienes; Enseñas a otros a pedirlo y a respetarlo
hablarsexo | Hablar de sexo | Confidente | Dices qué te gusta y qué no; Preguntas lo mismo a tu pareja; Hablas de un problema íntimo sin culpar a nadie; Superan juntos una etapa difícil; Orientas a otros con formación
saludsexual | Salud sexual | Educador | Sabes usar bien un preservativo; Conoces los métodos de prevención y para qué sirve cada uno; Haces los chequeos que te tocan por edad; Enseñas a otros con información fiable; Trabajas en salud sexual
placer | Placer compartido | Amante | Sabes lo que te gusta; Prestas atención a lo que le gusta a la otra persona; Su placer te importa tanto como el tuyo; Con los años sigue mejorando; Te dedicas a enseñarlo, con formación en sexología
fertilidad | Ciclo y fertilidad | Consejero | Explicas las fases del ciclo; Comparas los métodos anticonceptivos; Eliges uno con tu médico y lo usas bien; Acompañas a alguien que busca o espera un hijo; Trabajas en planificación familiar
suelopelvico | Suelo pélvico | Fisioterapeuta | Localizas esos músculos y los contraes; Los ejercitas cada semana durante tres meses; Los usas bien al levantar peso; Te recuperas con ellos de una lesión o un parto; Trabajas en rehabilitación pélvica
parto | Acompañar un parto | Partero | Conoces las etapas de un embarazo; Sabes cuándo hay que salir al hospital; Acompañas a alguien en su parto; Te formas como doula o en enfermería; Atiendes partos

conducir | Conducir | Conductor | Sacas la licencia; Conduces en ciudad y haces un viaje por carretera; Conduces un año seguido sin incidentes; Dominas manual, noche, lluvia y montaña; Conduces en competición
ciclismo | Ciclismo | Ciclista | Montas en bicicleta en la calle; Haces 30 km en un día; Haces 100 km en un día; Viajas varios días en bicicleta; Compites
futbol | Fútbol | Futbolista | Controlas y pasas el balón; Juegas un partido completo; Juegas en un equipo con entrenador; Juegas en una liga regional; Juegas como profesional
salsa | Salsa | Bailarín | Llevas el paso básico al ritmo; Bailas una canción completa con alguien que no conoces; Encadenas figuras sin pensarlas; Bailas en un espectáculo o das clases; Compites a nivel internacional
baloncesto | Baloncesto | Baloncestista | Botas y tiras con técnica; Juegas un partido completo; Juegas en un equipo con entrenador; Juegas en una liga regional; Juegas como profesional
moto | Motocicleta | Motociclista | Arrancas, frenas y giras seguro; Sacas la licencia; Haces un viaje largo; Dominas lluvia, tierra y montaña; Compites
patinaje | Patinaje | Patinador | Avanzas y frenas sin caerte; Giras y vas hacia atrás; Haces un salto limpio; Dominas rampas; Compites
urbano | Baile urbano | B-boy | Sigues una coreografía corta; Dominas los pasos base de un estilo; Improvisas en una ronda; Bailas en un grupo; Ganas batallas
tango | Tango | Milonguero | Caminas abrazado al compás; Bailas una tanda completa; Improvisas con cualquier pareja; Das clases o actúas; Compites en el mundial
surf | Surf | Surfista | Te pones de pie en la espuma; Tomas una ola verde; Giras y sigues la pared; Surfeas olas de dos metros; Compites

viajar | Viajar {solo/sola} | Viajero | Pasas un fin de semana {solo/sola} en otra ciudad; Sales de tu país; Pasas un mes fuera por tu cuenta; Vives un año en otro país; Conoces cincuenta países
senderismo | Senderismo | Explorador | Terminas una ruta de medio día; Subes un volcán o una montaña a pie; Haces una travesía de varios días con tu equipo; Guías a un grupo; Abres rutas nuevas
acampar | Acampar | Campista | Pasas una noche en tienda; Montas todo y cocinas afuera; Acampas varios días sin servicios; Acampas con frío o lluvia fuerte; Lideras expediciones
orientacion | Orientación | Rastreador | Llegas a un sitio sin GPS; Usas mapa y brújula; Sigues una ruta sin camino; Navegas de noche o con niebla; Compites o rescatas
pesca | Pesca | Pescador | Pescas algo y lo limpias; Eliges anzuelo y carnada según el pez; Llevas comida a casa a menudo; Pescas en alta mar; Vives de la pesca
supervivencia | Supervivencia | Superviviente | Enciendes fuego sin encendedor; Consigues agua segura y refugio; Pasas dos días con lo mínimo; Pasas una semana con lo que encuentras; Enseñas a equipos de rescate
montana | Montañismo | Montañista | Subes una cumbre fácil; Usas crampones y piolet; Subes una cumbre de más de 4000 metros; Subes una de más de 6000 metros; Subes un ochomil
navegar | Navegar a vela | Marinero | Ayudas en una maniobra; Llevas el timón y ajustas velas; Obtienes el título de patrón; Cruzas mar abierto; Das la vuelta al mundo`,

  // ---- conexiones: «a b lo que pasa de una a otra»
  links: `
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
derecho debate defender un reclamo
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
ingles interpretacion un idioma a cada lado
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
viajar acampar dormir donde sea
espanol ingles miles de palabras del latín
espanol portugues lenguas hermanas
espanol italiano lenguas hermanas
espanol interpretacion un idioma a cada lado
masculinidad caballerosidad fuerza con modales
masculinidad buenpadre el ejemplo que ve
masculinidad autocontrol mandar sobre uno mismo
masculinidad amistad hablar en serio entre hombres
caballerosidad gente los modales abren puertas
caballerosidad pareja los detalles
caballerosidad seduccion respeto antes que labia
buenpadre crianza la práctica diaria
buenpadre parto estar desde el primer día
buenpadre ensenar paciencia
feminidad sororidad crecer juntas
feminidad buenamadre el ejemplo que ve
feminidad limites cuidarte a ti también
feminidad amistad hablar en serio entre mujeres
sororidad gente presentar a unas con otras
sororidad escuchar creerle a la otra
sororidad voluntariado ayudar en grupo
buenamadre crianza la práctica diaria
buenamadre parto el primer día
buenamadre ensenar paciencia`,
};

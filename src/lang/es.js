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
    computo: "¿Te las arreglas bien con la computadora?", instrumento: "¿Cantas o tocas algún instrumento?", sociedad: "¿Te gusta entender por qué la gente y los países son como son?",
    aire: "¿Te gusta viajar o dormir lejos de la ciudad?", negocio: "¿Has vendido algo o montado un negocio?", dinero: "¿Llevas las cuentas de tu dinero?", cargo: "¿Otras personas han dependido de tu trabajo?",
    imagen: "¿Dibujas, pintas o diseñas?", camara: "¿Ves cine con atención, o haces fotos y videos?", publico: "¿Te atreves a hablar frente a un grupo?", manos: "¿Arreglas las cosas en lugar de llamar a alguien?",
    cuidado: "¿Cuidas de una casa, de un enfermo o de un animal?", hijos: "¿Tienes hijos, o cuidas a algún niño?", juegos: "¿Hay algún juego que te tomes en serio?", aguante: "¿Corres, nadas o pedaleas?",
    equipo: "¿Practicas algún deporte de pelota o de puntería?", baile: "¿Bailas?", volante: "¿Sabes manejar?", escribir: "¿Escribes, aunque nadie lo lea?", caracter: "¿Has trabajado en tu carácter a propósito?",
    ser: "¿Has trabajado en {el hombre/la mujer} que quieres ser?", musica: "¿La música es para ti algo más que un fondo?", ciencia: "¿Lees por gusto sobre la naturaleza o el universo?", numeros: "¿Te llevas bien con los números?",
    gusto: "¿La gente se fija en cómo te vistes o en cómo tienes tu casa?", bebida: "¿Preparas o catas bebidas?", taller: "¿Fabricas objetos?", riesgo: "¿Has probado algún deporte de tabla, de altura o bajo el agua?",
    conversar: "¿Te sale decir lo que cuesta, como \"perdón\" o \"ayúdame\"?", sentir: "¿Sabes ponerle nombre a lo que sientes?", mover: "¿Caminas, estiras o cuidas cómo se mueve tu cuerpo?",
    infancia: "¿Has trepado árboles, saltado la cuerda o jugado en la calle?", lectura: "¿Lees, o te detienes a mirar las cosas con calma?", naturaleza: "¿Sabes leer el campo: sus plantas, sus nubes, sus estrellas?",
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
    guide: "Cómo leer el mapa", notes: [["Todos nacemos iguales,", "lo que aprendes", "se dibuja en ti."], ["Ninguna habilidad", "crece sola."]],
  },
  plane: {
    open: "Plano abierto", where: "Dónde mirar", branches: "Ramas", mini: "Mapa pequeño del plano", sign: (field) => `Rama: ${field}`, all: "Las treinta ramas", intro: "Cada una sale de una parte del cuerpo, da sus habilidades y termina en una ascensión.",
    soon: "Por escribir", onBody: "En el cuerpo", count: (n, all) => `${n} de ${all} habilidades`, masters: (n) => `${n} en Master`, about: (ascension, n, all) => `${ascension}. ${n} de ${all}`,
    master: "Master", rare: "Una hazaña que tiene más o menos una de cada cien personas del oficio. Basta una de las dos.", rareHere: "Cualquiera puede intentarlo y pocos lo logran. Basta una de las dos.", waits: "Espera en la hoja hasta que se escriba su rama. Sus hazañas llegarán con ella.", when: "¿Cuándo y dónde?", wait: (n) => `La hazaña ya cuenta. Las estrellas llegan con las cinco pruebas: te ${n === 1 ? "falta 1" : `faltan ${n}`}.`,
    famous: "Gente que lo hizo", arrived: "Quienes llegaron", theirStory: "Cada nombre abre su historia en Wikipedia.", articleIn: (code) => `Artículo en ${{ en: "inglés", it: "italiano", fr: "francés", de: "alemán", pt: "portugués", ca: "catalán" }[code] ?? code}`,
    leads: "Adónde lleva", steps: (ascension, n, all) => `${ascension}: ${n} de ${all} condiciones`, ascension: (field) => `Ascensión de ${field}`, lit: (title) => `Encendida. Título: ${title}`, off: (n, all) => `${n} de ${all} condiciones`,
    rule: (n) => `Se enciende cuando las ${n} se cumplen a la vez. Una habilidad oxidada no cuenta hasta que la vuelvas a practicar.`, has: (name, n, need) => `${name}: ${n} de ${need}`, reached: (n, all) => `${n} de ${all}`,
    whole: "Ver toda la rama", saveBranch: "Guardar imagen de la rama", blank: "Esta rama todavía se está escribiendo: sus lugares están en blanco, a la espera de sus habilidades.", begun: "Esta rama todavía se está escribiendo. Lo que ya tiene salió de la hoja; el resto de sus lugares está en blanco.", later: "Lo que pide esta ascensión se escribirá con el resto de la rama.", grows: "Crece desde", goesOn: (field) => `Sigue en una rama: ${field}`, inside: "En las ramas",
    rises: (ascension) => `${ascension}: ascensión encendida`, falls: (ascension) => `${ascension}: ascensión apagada`, mastered: (name) => `${name}: Master`, follow: (field) => `Seguir con ${field}`,
    key: "Cerca del cuerpo, lo que casi todos hacen; lejos, lo que pide años o un maestro.",
    ranks: ["Casi todos lo hemos hecho: crece pegada al cuerpo.", "Es común: crece cerca del cuerpo.", "Es una afición o una materia: crece a medio camino.", "Pide años o un maestro: crece lejos del cuerpo.", "Es una rareza: de lo más lejano del cuerpo."],
    guide: [
      ["El cuerpo", "Todo empieza en la parte del cuerpo que más pone: lo que entiendes sale del cerebro, lo que cargas sale de los hombros y lo que das de comer sale del estómago."],
      ["Cerca o lejos", "En cada parte, lo que casi todos hemos hecho crece pegado al cuerpo, y lo que pide años o un maestro queda más lejos. La distancia no dice cuánto vale algo, sino cuánta gente lo hace."],
      ["Dentro del marco", "En la hoja está lo que cualquier persona de la Tierra tiene a mano, trabaje en lo que trabaje y viva donde viva: caminar, contar una historia, pedir perdón, llevar sus cuentas. Empezar puede cualquiera, y llegar a Master sigue costando años."],
      ["Fuera del marco", "Lo que es de un lugar, de un gusto o de un oficio sigue fuera, en treinta ramas: cada idioma, cada deporte, cada ciencia. Cada rama sale de algo general de la hoja, como las Matemáticas de hacer cuentas. Se escriben una por una: las que faltan enseñan sus lugares en blanco, y cuando una se escribe se lleva de la hoja sus habilidades."],
      ["El cielo", "Cada rama termina en una ascensión: un grabado que solo se enciende para quien llega a la maestría."],
      ["Por qué así", "Los sabios del Renacimiento llamaban al ser humano un mundo pequeño, hecho a la medida del grande. En sus almanaques, el Hombre Zodiaco unía con líneas cada parte del cuerpo a un signo del cielo. Aquí la línea la une a lo que puede llegar a saber."],
    ],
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
    else: "¿Qué más sabes hacer?", write: "Escríbelo con tus palabras, separado por comas. Si no está en el mapa, le hago un lugar.", example: "tocar el ukelele, hablar frisón, hacer origami", others: "Otras habilidades", nothing: "No falta nada",
    understood: "Esto entendí", fix: "Corrige el nombre o la parte del cuerpo si hace falta.", same: (name) => `Es «${name}»`, newIn: (region) => `Nueva en ${region}`, called: "Nombre", where: (name) => `Dónde va ${name}`, drop: (name) => `Quitar ${name}`, add: "Añadir al mapa",
    begins: "Tu mapa empieza aquí", hits: (n, all) => ` Adiviné ${n} de ${all}.`, highest: "Lo más alto de tu mapa", nearest: "Lo que más se conecta con lo que ya sabes",
    see: "Ver mi mapa", keep: (n) => `Seguir preguntando (${n === 1 ? "queda 1" : `quedan ${n}`})`, another: "Añadir otra",
  },

  // ---- leer lo que alguien escribe
  also: `
digital: usar la computadora, computadora, computacion, informatica, internet, celular, word, correo electronico, ofimatica
oratoria: hablar en publico, exponer | narrar: cuentacuentos, contar cuentos
humor: contar chistes, comedia, stand up | actuacion: actuar, teatro | canto: cantar, karaoke | viento: saxofon, saxo, flauta, trompeta, clarinete, trombon
bateria: percusion | bajo: bajo electrico | composicion: componer, componer canciones
cocina: cocinar | parrilla: asar carne, asados, barbacoa, bbq | reposteria: pasteles, postres, hacer pasteles | panaderia: hacer pan, pan | cocteleria: cocteles, tragos, preparar tragos
cafe: barista | huerto: jardineria, sembrar, cultivar | fermentacion: hacer cerveza, cerveza artesanal
futbol: soccer
correr: trotar, running, atletismo | natacion: nadar | ciclismo: andar en bicicleta, bicicleta, bici | meditacion: meditar, mindfulness
salsa: bailar salsa, bachata, merengue, bailar bachata | tango: bailar tango | urbano: hip hop, breakdance, bailar reggaeton | conducir: manejar, manejar carro, conducir carro
montana: alpinismo | pesca: pescar | viajar: viajar, viajes
dibujo: dibujar, ilustracion | pintura: pintar | video: editar videos, edicion de videos, hacer videos | fotografia: fotos, tomar fotos
caligrafia: lettering | estilo: moda, vestirme bien, combinar ropa | interiores: decoracion, decorar | arte: museos | cine: peliculas, ver peliculas
costura: coser | carpinteria: madera, muebles, hacer muebles | electricidad: instalaciones electricas | mecanica: arreglar carros, mecanica automotriz | fontaneria: plomeria
alfareria: ceramica, barro | impresion3d: impresora 3d, imprimir en 3d
finanzas: ahorrar, presupuesto, ahorro | inversion: invertir, bolsa, acciones | vender: ventas | emprender: negocios, mi negocio | liderazgo: liderar, dirigir equipos | negociar: negociacion
ensenar: dar clases, docencia, tutorias | proyectos: gestion de proyectos | hogar: limpiar, ordenar la casa, lavar | crianza: crianza, cuidar a ninos, criar hijos, ninera | cuidar: enfermeria, cuidar ancianos
animales: perros, adiestrar perros, mascotas, gatos | escritura: escribir, escribir cuentos | poesia: escribir poemas, poemas | diario: escribir un diario, journaling | voluntariado: ayudar a otros
escuchar: dar consejos | gente: hacer amigos, socializar, hablar con la gente | autocontrol: disciplina, paciencia | auxilios: rcp, socorrismo, dar primeros auxilios
matematicas: mates, algebra, calculo | derecho: contratos, tramites, papeleo, tramites legales | biologia: evolucion | paleontologia: dinosaurios | astronomia: telescopio
magia: trucos de magia, cartas | cubo: rubik, cubo rubik | modelismo: maquetas, figuras, warhammer | seduccion: ligar, coquetear, conquistar | placer: sexo | buenpadre: paternidad, ser papa | buenamadre: maternidad, ser mama
gen-preguntar: curiosidad, preguntas abiertas | gen-lenguaje: comunicacion no verbal, gestos | gen-conversacion: charlar, platicar, hablar, don de gentes, habilidades sociales
gen-agradecer: gratitud, agradecimiento | gen-disculpa: disculparse, disculpas | gen-pedir: buscar ayuda, terapia | gen-vecinos: vecina, vecindario | gen-padres: cuidar a papa, cuidar a mama
gen-empatia: compasion, inteligencia emocional | gen-perdonar: perdon, soltar | gen-duelo: duelo, luto, velorio, perdida | gen-mesa: cenas, sobremesa
fil-asombro: hacer grandes preguntas, hacerme preguntas, curiosidad por todo | fil-cambiar: mente abierta, admitir que me equivoque, apertura mental
psi-habitos: crear habitos, dejar malos habitos, dejar un vicio, rutinas, habitos atomicos | psi-estres: estres, manejo del estres, manejar el estres, gestion del estres
psi-emociones: emociones, nombrar emociones, conciencia emocional, alexitimia, rueda de las emociones, gestion emocional | sal-emergencia: reconocer un infarto, senales de alarma
cue-tiempo: leer las nubes, pronostico del tiempo, meteorologia | cue-respirar: respiracion, ejercicios de respiracion | cue-descanso: recuperacion, dormir bien
cue-fuego: fogata, encender fuego, hoguera | cue-levantar: postura, cargar peso, ergonomia | cue-defensa: autodefensa, krav maga | cue-nudos: hacer nudos, cabuyeria, nudos
cue-equilibrio: propiocepcion, entrenar el equilibrio | cue-comba: comba, brincar la cuerda, cuerda | cue-movilidad: flexibilidad, estiramientos, estirar
cue-caminar: caminata, andar, salir a caminar | cue-caer: caidas, aprender a caer | rel-silencio: retiro de silencio, silencio, oracion contemplativa | len-propia: lengua materna, hablar bien
leer: leer libros, lectura, libros, novelas | cuentas: calculo mental, aritmetica, sumar, sacar cuentas | raices: genealogia, arbol genealogico, historia familiar
plantas: plantas, reconocer plantas, hierbas, flores | mirar: observar, observacion | estrellas: estrellas, ver las estrellas, constelaciones, la luna | ritmo: ritmo, palmas, compas
instrumento: instrumento, instrumentos, instrumento musical, tocar musica | otralengua: idiomas, lenguas, otro idioma, segunda lengua, otra lengua
conservar: conservas, encurtidos, mermeladas, hacer conservas | lanzar: lanzar, atrapar, tirar piedras, frisbee | trepar: trepar arboles, subirse a los arboles
arreglar: reparar cosas, reparaciones, arreglar | herramientas: herramientas, martillo, taladro, bricolaje | tejer: tejer, tejido, crochet, ganchillo, trenzas, hacer trenzas, cesteria
letra: buena letra, escritura a mano | jugar: juegos de mesa, domino, damas, parchis, juegos de cartas | bailar: baile, danza`,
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

  // ---- las habilidades: id | nombre | papel | cinco pruebas | una hazaña | otra hazaña
  skills: `
memoria | Memoria | Mnemonista | Recuerdas los nombres de un grupo nuevo; Usas un palacio mental para una lista de 20; Memorizas una baraja completa; Compites en memoria; Bates un récord | Tienes un récord nacional o mundial de memoria | Recitas de memoria una obra de miles de versos
historia | Historia | Historiador | Ordenas en el tiempo diez hechos clave; Explicas las causas de una guerra o revolución; Contrastas fuentes que se contradicen; Investigas en archivos; Escribes la obra de referencia de un tema
geografia | Geografía | Geógrafo | Ubicas 50 países; Ubicas casi todos y sus capitales; Explicas un país por su relieve, clima y vecinos; Haces mapas o análisis territorial; Enseñas o investigas geografía | Un mapa o un atlas tuyo se usa en un país entero | Trazas el primer mapa bueno de un lugar que no lo tenía
digital | Vida digital | Internauta | Reconoces un mensaje falso antes de hacer clic; Guardas copias de tus fotos y documentos, y ya recuperaste algo de ellas; Haces una hoja de cálculo que saca las cuentas por ti; Le resuelves los problemas de la computadora a tu familia o a tu oficina; Enseñas a otros a usarla, y dejan de llamarte | Enseñas a usar la computadora a miles de personas que nunca habían tocado una | Una guía tuya evita que miles caigan en una estafa
matematicas | Matemáticas | Matemático | Resuelves porcentajes y proporciones sin calculadora; Manejas álgebra y funciones con soltura; Aplicas cálculo a un problema tuyo; Escribes demostraciones correctas; Publicas un resultado nuevo
economia | Economía | Economista | Explicas inflación, interés y oferta; Lees una noticia económica con criterio; Comparas modelos de país con datos; Analizas mercados o políticas como trabajo; Tus ideas influyen en una política
biologia | Biología | Biólogo | Explicas qué son la célula y el ADN; Explicas la selección natural con un ejemplo; Usas un microscopio y sabes qué miras; Trabajas en un laboratorio o en campo; Describes algo que nadie conocía
ajedrez | Ajedrez | Ajedrecista | Juegas una partida completa sin errores de reglas; Ganas con mates y tácticas básicas; Llegas a 1500 de Elo; Llegas a 2000 o ganas un torneo local; Obtienes un título internacional
derecho | Contratos y trámites | {Escribano/Escribana} | Lees un contrato y entiendes a qué te obliga; Haces por tu cuenta un trámite legal; Redactas un contrato que se usa; Ganas por escrito un reclamo o un recurso, sin abogado; Te pagan por llevar los contratos y trámites de otros | Ganas {solo/sola} un caso que cambia una norma para todos | Con tus trámites, cientos de personas consiguen papeles, casa o pensión
auxilios | Primeros auxilios | Socorrista | Sabes a qué número llamar y qué decir; Curas una herida, una quemadura leve y un sangrado de nariz; Haces un curso y practicas la RCP con un maniquí; Atiendes a alguien en una emergencia real hasta que llega la ambulancia; Enseñas primeros auxilios, o sirves en una brigada de rescate | Una persona a la que reanimaste sigue viva | Formas a miles de personas en primeros auxilios
botanica | Botánica | Botánico | Reconoces diez plantas de tu zona; Mantienes varias especies vivas durante un año; Identificas una planta desconocida con una clave; Haces un herbario o injertos que prenden; Describes una especie
astronomia | Astronomía | Astrónomo | Reconoces cinco constelaciones; Localizas planetas con telescopio; Fotografías el cielo profundo; Aportas observaciones a proyectos científicos; Descubres un objeto
estadistica | Estadística | Estadístico | Distingues media, mediana y correlación; Detectas un gráfico engañoso; Analizas datos propios con una prueba adecuada; Diseñas experimentos o modelos que guían decisiones; Desarrollas métodos nuevos
fisica | Física | Físico | Explicas las leyes de Newton con ejemplos; Resuelves problemas de energía y electricidad; Entiendes la relatividad y la cuántica con sus fórmulas; Trabajas o investigas en física; Publicas un descubrimiento
quimica | Química | Químico | Lees la tabla periódica; Balanceas una reacción y prevés qué sale; Haces síntesis sencillas con seguridad; Trabajas en un laboratorio; Creas un compuesto o proceso nuevo
paleontologia | Paleontología | Naturalista | Ordenas las eras y sabes qué vivía en cada una; Explicas las cinco grandes extinciones; Lees artículos del tema y comparas hipótesis; Trabajas en una excavación o una colección; Describes una especie
cine | Cine | Cinéfilo | Eliges películas por quien las dirige; Reconoces el plano, el montaje y la fotografía; Has visto más de 200 y defiendes tus notas con argumentos; Publicas crítica o diriges un corto; Vives de hacer o estudiar cine
estilo | Vestir bien | Dandi | Conoces tus medidas y compras tu talla; Combinas corte y color según tu cuerpo; Tienes un estilo propio que los demás reconocen; Encargas ropa a medida y asesoras a otros; Diseñas ropa que otros visten | Tu manera de vestir se copia en varios países | Una prenda que pusiste de moda la llevan millones
fotografia | Fotografía | Fotógrafo | Encuadras con intención; Manejas apertura, velocidad e ISO; Haces una serie con una idea; Te pagan por tus fotos; Expones o publicas tu obra | Una foto tuya da la vuelta al mundo | Un museo compra tus fotos
dibujo | Dibujo | Dibujante | Dibujas un objeto y se reconoce; Manejas proporción y perspectiva; Dibujas personas de memoria en varias poses; Vendes ilustraciones o publicas una obra; Tu trazo se reconoce sin firma | Un personaje que dibujaste lo reconocen niños de varios países | Dibujas de memoria algo inmenso, y no falta nada
interiores | Interiores | Interiorista | Ordenas tu cuarto con una idea; Eliges luz, color y muebles que combinan; Renuevas una habitación completa; Diseñas espacios para clientes; Publican tus proyectos
video | Edición de video | Montador | Cortas y unes clips con sentido; Editas con música, títulos y ritmo; Publicas un video que otros ven completo; Editas para clientes; Montas una película
pintura | Pintura | Pintor | Mezclas el color que buscas; Terminas un cuadro del natural; Dominas una técnica, óleo o acuarela; Vendes cuadros; Expones en solitario
arte | Historia del arte | Curador | Reconoces diez obras y su época; Distingues movimientos por su estilo; Explicas una obra por su contexto; Trabajas en un museo o publicas; Organizas una exposición
caligrafia | Caligrafía | Calígrafo | Escribes con letra clara y pareja; Dominas un alfabeto con pluma; Compones una lámina completa; Haces encargos; Creas tu propia tipografía
escucha | Escucha musical | Melómano | Escuchas discos enteros, de principio a fin; Distingues géneros y épocas; Has comparado más de 100 discos y explicas tu orden; Reconoces de oído la estructura y la producción; Haces crítica o curaduría que otros siguen | Tu programa o tus críticas le descubren música a un país | Grabas músicas que estaban a punto de perderse
guitarra | Guitarra | Guitarrista | Cambias entre tres acordes sin parar; Acompañas una canción completa; Tocas un solo que te gusta, a su velocidad; Tocas en vivo con una banda; Otros guitarristas estudian lo que tocas
piano | Piano | Pianista | Tocas una melodía sencilla con una mano; Tocas una pieza fácil con las dos manos; Tocas varias piezas completas delante de otros; Interpretas repertorio clásico o improvisas; Das conciertos
bateria | Batería | Baterista | Mantienes un ritmo básico con manos y pies; Tocas una canción completa a tempo; Cambias de estilo y haces rellenos; Tocas en vivo con una banda; Te contratan para grabar con otros
bajo | Bajo | Bajista | Sigues la raíz de cada acorde; Tocas una canción completa a tempo; Creas tus propias líneas; Tocas en vivo con una banda; Te contratan para grabar con otros
teoria | Teoría musical | Teórico | Lees notas en un pentagrama; Construyes escalas y acordes; Analizas la armonía de una canción; Arreglas para varios instrumentos; Enseñas en un conservatorio
violin | Violín | Violinista | Sacas un sonido limpio; Tocas una melodía afinada; Tocas en un conjunto; Tocas en una orquesta; Eres solista
composicion | Composición | Compositor | Inventas una melodía y la grabas; Terminas una canción; Publicas varias canciones; Compones por encargo; Otros interpretan tu obra
narrar | Contar historias | Narrador | Cuentas una anécdota y te escuchan hasta el final; Mantienes el suspenso y rematas bien; La gente te pide que la cuentes otra vez; Publicas o actúas historias; Vives de contarlas | Un cuento tuyo se cuenta en muchos países | Tienes en vilo a una sala llena durante una hora, sin más que tu voz
humor | Humor | Cómico | Haces reír a tus amigos; Improvisas en una conversación; Haces reír a desconocidos; Actúas en un escenario; Llenas teatros | Un espectáculo tuyo de comedia lo ven millones | Un personaje cómico tuyo cambia cómo habla tu país
oratoria | Oratoria | Orador | Expones ante un grupo con tus notas; Expones sin leer; Defiendes un tema técnico ante un jurado y respondes; Te invitan a dar charlas; Llenas una sala por tu nombre | Un discurso tuyo se estudia en las escuelas | Hablas ante diez mil personas, y te siguen hasta el final
debate | Debate | Polemista | Defiendes tu idea sin enojarte; Expones bien la postura contraria; Cambias de opinión cuando te ganan; Compites o moderas debates; Representas a otros en público | Ganas un campeonato nacional o mundial de debate | Un debate tuyo en público le cambia la opinión a mucha gente
actuacion | Actuación | Actor | Lees un personaje en voz alta con intención; Memorizas y actúas una escena; Actúas en una obra completa; Te pagan por actuar; Protagonizas
hogar | Llevar una casa | Anfitrión | Lavas, limpias y ordenas sin que te lo pidan; Vives por tu cuenta un año; Mantienes una casa con más personas; Compras o construyes la tuya; Tu casa es el punto de reunión de los tuyos | Un método tuyo de llevar la casa entra en miles de hogares | Tu casa abierta acoge a cientos de personas que no tenían adónde ir
finanzas | Finanzas personales | Administrador | Sabes en qué se va tu dinero cada mes; Cumples un presupuesto tres meses; Tienes un fondo para seis meses y ninguna deuda cara; Tu patrimonio crece varios años seguidos; Vives de lo que tienes | Dejas de depender de un sueldo antes de los 45 | Enseñas a miles de familias a salir de deudas
crianza | Cuidar niños | Niñero | Cuidas a un niño una tarde; Cuidas a un niño varios días; Acompañas a un niño durante años; Varias familias te confían a sus hijos; Te dedicas a la infancia y formas a otros | Decenas de niños que cuidaste vuelven a visitarte de mayores | Cambias cómo se cuida a los niños en muchas casas
buenpadre | Buen padre | Padre | Te haces cargo tú solo de tu hijo un día entero; Estás en lo que a él le importa: su partido, su acto, su miedo de la noche; Le pides perdón cuando te equivocas con él; Te cuenta sus problemas sin que le preguntes; Ya es adulto y te busca porque quiere | Sacas adelante a tu hijo con todo en contra, y él lo cuenta con orgullo | Ayudas a miles de padres a estar más cerca de sus hijos
buenamadre | Buena madre | Madre | Entiendes lo que pide tu hijo antes de que sepa decirlo; Pides ayuda antes de agotarte; Le pides perdón cuando te equivocas con él; Te cuenta sus problemas sin que le preguntes; Ya es adulto y te busca porque quiere | Sacas adelante a tu hijo con todo en contra, y él lo cuenta con orgullo | Lo que haces por tu hijo cambia la vida de los hijos de otras
ensenar | Enseñar | Maestro | Explicas algo y la otra persona lo repite bien; Preparas a alguien para un examen y aprueba; Das un curso completo; Enseñas como trabajo; Tus alumnos superan lo que sabes | Tus alumnos llegan adonde nadie los esperaba | Un método tuyo se usa en escuelas de muchos países
vender | Vender | Vendedor | Le vendes algo a un conocido; Le vendes algo a un desconocido; Cumples una meta de ventas varios meses; Cierras ventas grandes; Diriges un equipo de ventas | Tienes un récord de ventas en tu oficio | Empiezas vendiendo {solo/sola}, y tu producto llega a miles de casas
negociar | Negociar | Negociador | Pides un descuento y lo consigues; Negocias tu sueldo; Cierras un acuerdo en el que ambos ganan; Negocias contratos grandes; Resuelves conflictos entre empresas o países | Logras un acuerdo entre dos partes que llevaban años sin hablarse | Un acuerdo que negociaste evita una guerra, una huelga o una quiebra
liderazgo | Liderazgo | Capitán | Organizas a un grupo para algo concreto; Respondes por el trabajo de otros; Tu equipo cumple cuando no estás; Diriges a más de diez personas; Formas a otros líderes | Sacas a tu gente a salvo de donde todos la daban por perdida | Diriges a miles de personas, y te recuerdan por cómo las trataste
inversion | Inversión | Inversor | Entiendes el interés compuesto y el riesgo; Inviertes cada mes en un fondo; Mantienes la cartera durante una caída; Tus inversiones superan tu sueldo; Administras dinero de otros
proyectos | Dirigir proyectos | Director de proyecto | Terminas a tiempo un proyecto tuyo; Coordinas a varias personas con fechas; Entregas un proyecto de meses para un cliente; Llevas varios a la vez con presupuesto; Diriges programas grandes
emprender | Emprender | Emprendedor | Vendes algo tuyo a un desconocido; Registras un negocio con un producto; El negocio cubre sus gastos; Pagas sueldos, también el tuyo; Lo vendes o funciona sin ti
correr | Correr | Corredor | Corres 20 minutos sin parar; Corres 5 km; Corres 10 km en menos de {60/70} minutos; Terminas un maratón; Compites por el podio | Corres cien maratones en tu vida | Ganas una carrera con miles de corredores
natacion | Natación | Nadador | Flotas y cruzas una piscina; Nadas 400 metros sin parar; Dominas los cuatro estilos; Nadas dos kilómetros en aguas abiertas; Compites | Cruzas a nado un canal, un estrecho o un gran lago | Tienes un récord nacional
canto | Canto | Cantante | Cantas afinado una canción fácil; Respiras y proyectas sin lastimarte; Cantas una canción completa ante otros; Cantas en vivo con una banda; Vives de cantar | Llenas un estadio o un gran teatro con tu voz | Un país entero canta una canción que hiciste tuya
meditacion | Meditación | Contemplativo | Te sientas diez minutos sin el teléfono; Lo haces a diario durante un mes; La usas para calmarte en un momento difícil; Completas un retiro de varios días; Guías a otros | Completas un retiro de meses o de años | Miles de personas aprenden a sentarse contigo
viento | Instrumento de viento | Saxofonista | Sacas una nota limpia; Tocas una melodía completa; Tocas en un conjunto; Improvisas en vivo; Eres solista
amistad | Amistad | Amigo | Tienes a quién llamar un mal día; Conservas un amigo más de cinco años; Superas con un amigo una pelea seria; Estuviste cuando a alguien se le cayó la vida; Tus amigos son familia, décadas después | Un amigo y tú hacen algo que ninguno habría hecho solo, y se recuerda | Te juegas tu fama o tu puesto por un amigo
pareja | Amor en pareja | Compañero | Dices lo que sientes sin que te lo pregunten; Mantienes una relación más de un año; Discuten sin herirse y lo resuelven; Construyen un proyecto de vida juntos; Siguen eligiéndose décadas después | Llevan cincuenta años juntos, y siguen buscándose para conversar | Juntos hacen una obra que ninguno habría hecho solo
escuchar | Escuchar | Confidente | Dejas terminar sin interrumpir; Preguntas en lugar de aconsejar; Te buscan cuando algo duele; Acompañas crisis con formación; Es tu oficio | Guardas las voces de cientos de personas que nadie había escuchado | Creas un lugar donde quien está mal siempre encuentra quien lo escuche
gente | Trato con la gente | Anfitrión | Inicias una conversación con alguien nuevo; Mantienes a gusto a un grupo que no conoces; Los extraños te cuentan cosas personales; Te tratan como {anfitrión/anfitriona} en fiestas ajenas; Creas una comunidad que sigue viva sin ti | Una comunidad que creaste reúne a miles, y funciona sin ti | En cada ciudad adonde llegas hay alguien que te abre su casa
limites | Poner límites | Guardián | Dices que no una vez sin justificarte; Dices que no a alguien que quieres; Cortas una relación que te hacía daño; Te respetan sin que alces la voz; Enseñas a otros a hacerlo | Le dices que no a alguien con mucho poder, aunque te cueste | Un no tuyo cambia una costumbre o una ley
autocontrol | Autocontrol | Estoico | Notas el impulso antes de seguirlo; Cumples un mes algo que te cuesta; Dejas un hábito durante un año; Mantienes la calma cuando todos la pierden; Otros aprenden de tu templanza | Guardas la calma en una crisis, y otros se salvan por eso | Aguantas años una provocación sin perder la dignidad
masculinidad | Masculinidad | Hombre de palabra | Dices con tus palabras qué hombre quieres ser; Cumples tu palabra aunque ya no te convenga; Das la cara por alguien cuando hacerlo te cuesta algo; Sostienes a los tuyos en una crisis y sabes pedir ayuda; Un hombre más joven te toma de ejemplo | Gracias a ti, cientos de hombres se atreven a decir lo que sienten | Te juegas tu puesto por defender a alguien más débil
feminidad | Feminidad | Mujer de temple | Dices con tus palabras qué mujer quieres ser; Muestras lo que sientes sin pedir perdón por ello; Cuidas a los tuyos sin dejarte para el final; Te mantienes firme y cálida en una crisis; Una mujer más joven te toma de ejemplo | Te niegas a ser como te piden, y con el tiempo te dan la razón | Tu manera de ser mujer le abre camino a miles
caballerosidad | Caballerosidad | Caballero | Cedes tu lugar a quien lo necesita más; Llegas a la hora, y si no puedes, avisas antes; Tratas igual al mesero que al jefe; Ayudas sin esperar nada a cambio, ni las gracias; Otros aprenden modales de ti | Cedes una ventaja justa, aunque te cueste la victoria | Un rival cuenta en público cómo lo trataste
sororidad | Sororidad | Aliada | Celebras el logro de otra mujer sin compararte; Cortas un rumor sobre otra en vez de repetirlo; Acompañas a otra en su peor momento; Le abres a otra una puerta: un puesto, un cliente, un contacto; Creas un grupo de mujeres que sigue vivo sin ti | Un grupo de mujeres que empezaste sigue vivo en varias ciudades | Abres una puerta que estaba cerrada para todas
animales | Criar animales | Criador | Cuidas a una mascota un año; La educas con premios; Rescatas y rehabilitas a otra; Trabajas con animales; Eres referencia en una especie | Salvas una raza o una especie que se perdía | Un animal que educaste hace algo que nadie creía posible
cuidar | Cuidar enfermos | Cuidador | Acompañas a alguien enfermo un día; Te haces cargo de sus medicinas y citas; Cuidas a alguien durante meses; Es tu oficio; Diriges un centro o formas a otros | Tu manera de cuidar se enseña en hospitales o centros | Cuidas durante años a alguien que depende de ti, y contarlo ayuda a otros
diario | Diario | Cronista | Escribes una semana seguida; Escribes durante un año; Lo relees y cambias algo de tu vida por ello; Llevas varios años y ves tus patrones; Publicas unas memorias | Tu diario se publica, y lo leen desconocidos | Escribes casi todos los días durante más de treinta años
voluntariado | Voluntariado | Voluntario | Ayudas un día en una causa; Ayudas cada mes durante un año; Organizas una actividad que ayuda a muchos; Diriges un proyecto social; Tu proyecto cambia una comunidad | Das más de diez mil horas de tu vida a una causa | Lo que empezaste {solo/sola} lo siguen otros en varios lugares
escritura | Escritura | Escritor | Terminas un texto y lo dejas leer; Reescribes hasta que queda claro; Publicas y te leen desconocidos; Te pagan por escribir; Publicas un libro que perdura | Un libro tuyo se traduce a más de veinte idiomas | Un libro tuyo se lee en las escuelas de tu país
poesia | Poesía | Poeta | Te aprendes un poema que te gusta; Escribes uno y lo compartes; Dominas una forma, soneto o haiku; Publicas un poemario; Otros se aprenden tus versos
cocina | Cocina | Cocinero | Preparas un plato sin mirar la receta; Cocinas casi toda tu comida; Sirves un menú completo a invitados; Cobras por cocinar; Diriges una cocina | Un plato o una receta tuya se cocina en casas de muchos países | Tu mesa se reserva con meses de espera
parrilla | Parrilla | Parrillero | Enciendes el carbón sin ayuda; Sirves la carne en su punto; Ahúmas una pieza durante horas; Cocinas para cincuenta personas; Compites o tienes tu asador | Ganas un campeonato nacional o mundial de parrilla | Hacen cola desde temprano para comer tu carne
cafe | Café | Barista | Preparas café de filtro con medidas; Distingues tostados y orígenes; Sacas un buen espresso y dibujas en la leche; Trabajas como barista; Tuestas tu propio café
nutricion | Nutrición | Nutricionista | Lees una etiqueta y la entiendes; Calculas tus calorías y proteínas; Cumples un plan varios meses y se nota; Planificas la dieta de otros con formación; Trabajas con atletas o pacientes | Lo que enseñas cambia el almuerzo de cientos de escuelas | Descubres qué le falta a una dieta, y evitas una enfermedad
reposteria | Repostería | Repostero | Horneas un pastel sin mezcla de caja; Haces cremas y masas distintas; Decoras un pastel de celebración; Vendes por encargo; Eres {pastelero/pastelera} profesional
panaderia | Panadería | Panadero | Horneas un pan que sube; Haces pan cada semana; Mantienes una masa madre; Vendes tu pan; Tienes una panadería | Un pan tuyo lleva tu nombre, y lo piden en otras ciudades | Haces cola de gente donde antes no había ni pan
huerto | Huerto | Hortelano | Mantienes viva una hierba de cocina; Cosechas algo que sembraste; Comes cada semana de tu huerto; Vendes la cosecha; Vives de la tierra | Das de comer a un barrio con una tierra donde no crecía nada | Tu manera de cultivar se copia en otros países
cocteleria | Coctelería | Bartender | Preparas bien un clásico; Preparas diez clásicos de memoria; Inventas uno que los demás vuelven a pedir; Trabajas detrás de una barra; Tu carta se copia en otros bares
fermentacion | Fermentación | Fermentador | Haces encurtidos o yogur; Haces kombucha o chucrut; Haces cerveza o hidromiel bebible; Vendes lo que fermentas; Creas un producto propio
calistenia | Calistenia | Gimnasta | Haces diez flexiones seguidas; Haces {cinco dominadas limpias/una dominada limpia}; Haces {quince dominadas y veinte fondos/siete dominadas y nueve fondos} seguidos; Haces un muscle-up; Aguantas una plancha completa | Tienes un récord de dominadas, flexiones o plancha | Miles de personas entrenan sin gimnasio gracias a ti
costura | Costura | Sastre | Coses un botón y un dobladillo; Ajustas tu ropa a tu talla; Haces una prenda completa; Coses por encargo; Haces trajes a medida | Una prenda cortada por ti está en un museo | Vistes a alguien en su gran día, y el mundo lo copia
fontaneria | Fontanería | Fontanero | Destapas un lavamanos; Cambias una llave o un inodoro; Instalas la tubería de un baño; Trabajas con licencia; Diriges obras
electricidad | Electricidad | Electricista | Cambias un enchufe con seguridad; Instalas un circuito nuevo; Cableas una casa; Trabajas con licencia; Diriges instalaciones industriales
mecanica | Mecánica | Mecánico | Cambias una llanta y el aceite; Cambias frenos y filtros; Diagnosticas una falla de motor; Trabajas en un taller; Reconstruyes motores
carpinteria | Carpintería | Carpintero | Cortas y unes dos piezas a escuadra; Haces un mueble sencillo; Haces ensambles sin tornillos; Vendes tus muebles; Eres {maestro/maestra} de taller
alfareria | Alfarería | Alfarero | Modelas y horneas una pieza; Centras el barro en el torno; Haces un juego de piezas iguales; Vendes tu cerámica; Tu obra se colecciona
impresion3d | Impresión 3D | Fabricante | Imprimes un modelo descargado; Diseñas una pieza que encaja; Calibras y reparas tu impresora; Vendes piezas propias; Fabricas un producto
cubo | Cubo de Rubik | Cubero | Lo resuelves con ayuda; Lo resuelves de memoria; Bajas de un minuto; Bajas de veinte segundos; Compites a nivel mundial
magia | Magia con cartas | Mago | Haces un truco que sorprende; Dominas tres técnicas sin que se vean; Presentas una rutina completa; Actúas ante público que paga; Inventas trucos que otros usan
malabares | Malabares | Malabarista | Mantienes tres pelotas un minuto; Haces trucos con tres; Mantienes cinco pelotas; Actúas en público; Trabajas en un circo
modelismo | Modelismo | Miniaturista | Armas un modelo de caja; Lo pintas con luces y sombras; Construyes un diorama; Vendes o ganas concursos; Diseñas tus propios modelos
seduccion | Seducción | Galán | Invitas a salir a alguien que te gusta; Coqueteas y notas si le interesa o no; Tus primeras citas llevan a una segunda; Encajas un rechazo con gracia y sin insistir; Otros te piden consejo antes de una cita | Enseñas a acercarse con respeto, y miles de tímidos se atreven | Una historia de amor tuya acaba en un libro o una película
consentimiento | Consentimiento | Cómplice | Explicas qué es un sí claro; Preguntas antes de avanzar; Paras a la primera duda, sin reproches; Dices que no a mitad del camino y lo mantienes; Enseñas a otros a pedirlo y a respetarlo | Una ley o una norma sobre el consentimiento cambia por tu trabajo | Tus clases sobre pedir permiso llegan a miles de jóvenes
hablarsexo | Hablar de sexo | Confidente | Dices qué te gusta y qué no; Preguntas lo mismo a tu pareja; Hablas de un problema íntimo sin culpar a nadie; Superan juntos una etapa difícil; Orientas a otros con formación | Un país habla de sexo con menos vergüenza por tu programa o tu consultorio | Un libro tuyo lo usan parejas y terapeutas
saludsexual | Salud sexual | Educador | Sabes usar bien un preservativo; Conoces los métodos de prevención y para qué sirve cada uno; Haces los chequeos que te tocan por edad; Enseñas a otros con información fiable; Trabajas en salud sexual | Una campaña tuya hace bajar los contagios en tu ciudad o tu país | Abres un centro donde se atiende a miles sin juzgar a nadie
placer | Placer compartido | Amante | Sabes lo que te gusta; Prestas atención a lo que le gusta a la otra persona; Su placer te importa tanto como el tuyo; Con los años sigue mejorando; Te dedicas a enseñarlo, con formación en sexología | Un estudio tuyo cambia lo que se sabía del placer | Tus libros o tus talleres ayudan a miles de parejas
fertilidad | Ciclo y fertilidad | Consejero | Explicas las fases del ciclo; Comparas los métodos anticonceptivos; Eliges uno con tu médico y lo usas bien; Acompañas a alguien que busca o espera un hijo; Trabajas en planificación familiar | Un método o un libro tuyo ayuda a miles a entender su ciclo | Descubres algo del ciclo que nadie había visto
suelopelvico | Suelo pélvico | Fisioterapeuta | Localizas esos músculos y los contraes; Los ejercitas cada semana durante tres meses; Los usas bien al levantar peso; Te recuperas con ellos de una lesión o un parto; Trabajas en rehabilitación pélvica | Un ejercicio o un aparato tuyo se usa en consultas de muchos países | Ayudas a miles a correr, reír o cargar sin miedo
conducir | Conducir | Conductor | Sacas la licencia; Conduces en ciudad y haces un viaje por carretera; Conduces un año seguido sin incidentes; Dominas manual, noche, lluvia y montaña; Conduces en competición | Conduces un millón de kilómetros sin un accidente | Ganas una carrera o un rally importante
ciclismo | Ciclismo | Ciclista | Montas en bicicleta en la calle; Haces 30 km en un día; Haces 100 km en un día; Viajas varios días en bicicleta; Compites | Das la vuelta al mundo en bicicleta | Ganas una carrera por etapas
futbol | Fútbol | Futbolista | Controlas y pasas el balón; Juegas un partido completo; Juegas en un equipo con entrenador; Juegas en una liga regional; Juegas como profesional | Juegas con la selección de tu país | Un gol tuyo da un título
salsa | Salsa | Bailarín | Llevas el paso básico al ritmo; Bailas una canción completa con alguien que no conoces; Encadenas figuras sin pensarlas; Bailas en un espectáculo o das clases; Compites a nivel internacional
urbano | Baile urbano | B-boy | Sigues una coreografía corta; Dominas los pasos base de un estilo; Improvisas en una ronda; Bailas en un grupo; Ganas batallas
tango | Tango | Milonguero | Caminas abrazado al compás; Bailas una tanda completa; Improvisas con cualquier pareja; Das clases o actúas; Compites en el mundial
viajar | Viajar {solo/sola} | Viajero | Pasas un fin de semana {solo/sola} en otra ciudad; Sales de tu país; Pasas un mes fuera por tu cuenta; Vives un año en otro país; Conoces cincuenta países | Das la vuelta al mundo por tu cuenta | Un libro o un diario tuyo de viaje anima a miles a salir
acampar | Acampar | Campista | Pasas una noche en tienda; Montas todo y cocinas afuera; Acampas varios días sin servicios; Acampas con frío o lluvia fuerte; Lideras expediciones | Vives un año entero al aire libre | Un libro o un equipo tuyo cambia cómo acampa la gente
orientacion | Orientación | Rastreador | Llegas a un sitio sin GPS; Usas mapa y brújula; Sigues una ruta sin camino; Navegas de noche o con niebla; Compites o rescatas | Cruzas un mar, un desierto o un hielo sin aparatos | Guías de vuelta a gente que se daba por perdida
pesca | Pesca | Pescador | Pescas algo y lo limpias; Eliges anzuelo y carnada según el pez; Llevas comida a casa a menudo; Pescas en alta mar; Vives de la pesca | Tienes un récord nacional con caña | Ayudas a que vuelvan los peces a un río o una costa
supervivencia | Supervivencia | Superviviente | Enciendes fuego sin encendedor; Consigues agua segura y refugio; Pasas dos días con lo mínimo; Pasas una semana con lo que encuentras; Enseñas a equipos de rescate | Sales con vida después de semanas {perdido/perdida} | Enseñas a sobrevivir a equipos de varios países
montana | Montañismo | Montañista | Subes una cumbre fácil; Usas crampones y piolet; Subes una cumbre de más de 4000 metros; Subes una de más de 6000 metros; Subes un ochomil
cuentas | Hacer cuentas | Calculista | Sumas la compra de cabeza, y casi aciertas; Calculas un descuento, una propina o un reparto sin calculadora; Pasas una receta, una mezcla o un plano a otro tamaño; Estimas algo enorme, como el agua que gasta tu ciudad, y explicas cómo; Multiplicas de cabeza números de tres cifras | Ganas un campeonato de cálculo mental o de ábaco | Miles de niños le pierden el miedo a los números contigo
raices | La historia de los tuyos | Memoria de la familia | Averiguas los nombres de tus abuelos y de dónde venían; Le pides a un mayor que te cuente su vida, y la guardas escrita o grabada; Pones en orden las fotos, las cartas o los papeles de tu casa; Encuentras en un archivo o un registro algo que nadie en tu familia sabía; Juntas la historia de tu familia, tu pueblo o tu barrio, y otros la consultan | Familias que una guerra o una frontera separó se reencuentran con tu trabajo | La historia de los tuyos se publica, y mucha gente se reconoce en ella
plantas | Las plantas de tu tierra | Quien conoce el monte | Nombras diez plantas que ves todos los días; Sabes cuáles de tu zona dan de comer, cuáles alivian y cuáles envenenan; Sigues una planta durante un año: cuándo brota, florece y da semilla; Reconoces más de cien por la hoja, la corteza o el olor; Te traen una planta para saber qué es, y casi siempre lo sabes | Encuentras una planta que la ciencia no conocía | Un libro o un jardín tuyo guarda lo que tu pueblo sabe de sus plantas
leer | Leer | {Lector/Lectora} | Lees un libro hasta el final porque quieres; Lees un rato casi todos los días durante tres meses; Lees veinte libros en un año, de géneros distintos; Terminas una obra enorme que casi todos abandonan; La gente elige qué leer por lo que le recomiendas | Lees un libro de cada país del mundo | Llevas libros a un lugar donde no los había, y allí se lee
mirar | Mirar con calma | {Observador/Observadora} | Miras una misma cosa cinco minutos, y ves algo que no habías visto; Describes de memoria un lugar o una cara, con detalles que otros confirman; Apuntas durante un mes algo que ves cada día; Notas antes que nadie un cambio pequeño: en una cara, un árbol o un motor; Otros aprenden contigo a ver lo que tenían delante | Descubres algo que estaba a la vista de todos | Miras una sola cosa durante años, y lo que cuentas cambia cómo la ven los demás
estrellas | El cielo de noche | Vigía de la noche | Sigues la luna tres noches, y dices cómo cambió; Reconoces cinco figuras del cielo, las de tu pueblo o las de los mapas; Distingues un planeta de una estrella, y dices cuál es; Sabes qué hora o qué mes es por las estrellas; Llevas a otros a un sitio oscuro, y les cuentas el cielo de memoria | Descubres un cometa o una estrella que estalla | Por ti, un lugar apaga sus luces de más, y vuelve a verse la Vía Láctea
ritmo | Llevar el ritmo | Quien marca el compás | Das palmas al compás de una canción entera; Mantienes un pulso parejo dos minutos, sin música; Marcas una cosa con los pies y otra con las manos; Sostienes el ritmo de un grupo que canta, baila o rema; Llevas dos ritmos cruzados, y otros se apoyan en ti | Un ritmo tuyo lo aprenden músicos de otros países | Pones a miles de personas a tocar o a palmear juntas
instrumento | Tocar un instrumento | {Músico/Música} | Sacas una melodía que alguien reconoce; Tocas una canción entera sin parar; Tocas con otros, y suenan como uno solo; Tocas ante desconocidos, y se quedan hasta el final; Otros te buscan para que toques con ellos, o vives de eso | Otros músicos estudian tu manera de tocar | Inventas o salvas un instrumento que hoy tocan otros
otralengua | Otras lenguas | {Viajero/Viajera} entre lenguas | Saludas y das las gracias en tres lenguas que no son la tuya; Te haces entender con alguien con quien no compartes ninguna; Pasas un día entero en una lengua que no es la de tu casa; Tienes una amistad que solo existe en la lengua del otro; Discutes, consuelas y haces reír en una lengua que aprendiste | La gente de un lugar te toma por alguien de allí, hasta que dices de dónde vienes | Conversas con soltura en diez lenguas de varias familias
conservar | Conservar comida | {Guardián/Guardiana} de la despensa | Guardas las sobras, y te las comes antes de que se echen a perder; Secas, salas o encurtes algo, y lo comes semanas después; Haces una conserva en frasco, bien sellada y sin riesgo; Llenas una despensa para toda una temporada; Enseñas un método de tu tierra, y sabes por qué funciona | Una conserva tuya lleva el nombre de tu pueblo por el mundo | Inventas o rescatas una manera de guardar comida que usan miles de familias
lanzar | Lanzar y atrapar | Buen brazo | Atrapas algo que te lanzan desde cinco metros; Le das a un blanco a diez pasos, tres veces de cinco; Lanzas lejos sin que te duela el hombro; Atrapas en plena carrera, y lanzas sin detenerte; Un equipo cuenta con tu brazo, o enseñas a otros a usarlo | Tienes un récord de distancia o de puntería, con lo que sea | Tu brazo te lleva a una liga de primera
trepar | Trepar | {Trepador/Trepadora} | Te subes a un árbol bajo, y bajas sin ayuda; Te cuelgas de una rama o una barra treinta segundos; Pasas un muro más alto que tú, sin escalera; Subes cuatro metros por una cuerda o un poste; Trepas por trabajo o por deporte, y sabes cuándo no se sube | Subes a la copa de uno de los árboles más altos del mundo | Lo que aprendes allá arriba cambia cómo se cuida un bosque, una torre o una ciudad
arreglar | Arreglar cosas | {Reparador/Reparadora} | Arreglas algo en vez de tirarlo; Desarmas un aparato, y al armarlo no sobra ninguna pieza; Encuentras la falla antes de cambiar piezas; Arreglas lo que te traen los vecinos; Le devuelves la vida a algo que todos daban por perdido | Creas un lugar donde la gente repara en vez de tirar, y otros lo copian | Con lo que hay a mano, haces funcionar algo de lo que depende un pueblo
herramientas | Usar herramientas | Buena mano | Clavas un clavo derecho, y aprietas un tornillo sin barrerlo; Mides dos veces, cortas una, y la pieza encaja; Usas un taladro y una sierra sin lastimarte; Afilas, limpias y guardas tus herramientas para que duren años; Haces o adaptas una herramienta para un trabajo que ninguna resolvía | Una herramienta que inventaste se vende en muchos países | Levantas con tus manos una casa, un barco o un puente
letra | Escribir a mano | Buena letra | Escribes media página, y otro la lee sin preguntarte; Escribes a mano una página al día durante un mes; Tomas notas mientras alguien habla, y luego las entiendes; Cambias de letra según para qué escribes; Te piden que escribas invitaciones, títulos o carteles | Tu letra se convierte en una tipografía que usan otros | Enseñas a escribir a mano a miles de personas
jugar | Juegos de mesa | {Jugador/Jugadora} | Aprendes un juego nuevo, y lo terminas sin enojarte; Explicas unas reglas en dos minutos, y todos entienden; Conoces diez juegos de varios países; Ganas más veces de las que tocan por suerte; Mantienes durante años una mesa que se junta a jugar | Un juego que inventaste se juega en muchos países | Ganas un campeonato nacional o mundial
tejer | Tejer y trenzar | {Tejedor/Tejedora} | Haces una trenza de tres, pareja; Tejes una bufanda, una pulsera o una cesta sencilla; Sigues un patrón, y arreglas un punto perdido sin deshacerlo todo; Tejes algo que alguien usa todos los días; Creas tus diseños, o mantienes vivos los de tu pueblo | Un tejido tuyo está en un museo | Tu taller da trabajo a muchas tejedoras, y el oficio no se pierde
bailar | Bailar | {Bailarín/Bailarina} | Bailas una canción entera sin mirar quién te ve; Sigues el ritmo de una música que no conocías; Aprendes los pasos de un baile de tu tierra; Sacas a bailar a desconocidos, y la pista se llena; Bailas ante un público, o enseñas a bailar | Un baile o un paso tuyo se baila en otros países | Bailas en escenarios de varios continentes
gen-preguntar | Hacer preguntas | {Curioso/Curiosa} | Haces una pregunta que no se responde con sí o no; Te quedas en silencio después de preguntar, y la otra persona sigue; Haces tres preguntas seguidas sobre lo que dijo el otro, y ninguna es sobre ti; Preguntas algo incómodo sin que nadie se ofenda; Una pregunta tuya hace que alguien cambie de rumbo | Un cuestionario o una forma de preguntar tuya se usa en todo un oficio | Una pregunta tuya abre un asunto que nadie se había atrevido a tocar
fil-asombro | Asombrarse | Quien pregunta por qué | Preguntas el porqué de algo que todos dan por hecho; Aguantas una pregunta sin respuesta sin inventarte una; Escribes diez preguntas que no se buscan en internet; Haces que otros se paren ante algo de todos los días; Una pregunta tuya ocupa a otros durante años | Una pregunta tuya de una línea hace discutir a filósofos de varios países | Un libro tuyo hace que millones vuelvan a preguntar como niños
psi-habitos | Hábitos | {Jardinero/Jardinera} de rutinas | Encuentras qué dispara una costumbre tuya; Pegas una costumbre nueva a otra que ya tienes; La haces tan pequeña que no puedes fallar; La mantienes seis meses, y vuelves después de un tropiezo; Dejas una que llevabas años queriendo dejar | Tu cuaderno de virtudes o de hábitos lo copian miles | Miles cambian sus rutinas con un método tuyo de pasos pequeños
fil-cambiar | Cambiar de idea | Quien se deja convencer | Cuentas la última vez que una razón te movió; Dices "me equivoqué" sin un "pero"; Distingues ceder por cansancio de ceder por razones; Abandonas algo que defendiste en público; Cambias de rumbo una obra entera por honestidad | Dejas de creer en tu obra famosa, y empiezas otra | Pierdes la fe que te daba de comer, y lo dices
sal-emergencia | Reconocer una emergencia | Ojo de guardia | Reconoces un infarto y un derrame por sus señales, y pides ayuda enseguida; Distingues un desmayo de un paro, y un susto de una alergia grave; Sabes qué señales no esperan a mañana en un bebé, una embarazada y un anciano; Decides a diario quién necesita ayuda ya, en tu trabajo o en un servicio voluntario; Entrenas a otros con casos que parecían poca cosa | Varias personas siguen vivas por lo que reconociste a tiempo | Una campaña tuya hace que la gente llegue antes al hospital
gen-lenguaje | Lenguaje corporal | {Lector/Lectora} de gestos | Notas cuándo alguien quiere irse, y lo dejas ir; Saludas, te sientas y miras de forma que el otro se relaja; Te das cuenta de lo que dice tu cuerpo cuando te enojas, y lo cambias; Sabes qué gestos significan otra cosa en otra cultura; Explicas por qué un gesto solo no prueba que alguien miente | Actores, negociadores o terapeutas entrenan contigo | Otros estudios citan el tuyo sobre los gestos
cue-tiempo | Leer el cielo | Vigía | Reconoces una nube de tormenta, y buscas refugio; Lees un parte, y dices qué pasará en tu valle; Sigues la presión y el viento durante un día, y aciertas; Decides si un grupo sale o se queda; Haces partes para la montaña, el mar o el vuelo | Una salida histórica se hace el día que tú dijiste | Una escala o un método tuyo lo usan todos los que salen al mar o al monte
rel-silencio | El silencio | Quien apaga todo | Pasas una hora sin hablar, sin leer y sin pantalla; Haces un día entero de silencio; Cuentas qué ruido aparece primero dentro de ti; Haces un retiro de varios días, en la tradición que sea; Cuidas un lugar donde otros pueden callar | Tu vida de silencio hace que miles busquen el suyo | Pasas años en una cueva, y cuentas lo que aprendiste allí
gen-conversacion | Conversación | {Conversador/Conversadora} | Charlas un rato con alguien sin mirar el teléfono; Pasas de hablar del clima a algo que a los dos les importa; Recuerdas lo que alguien te contó y semanas después le preguntas cómo le fue; Sostienes una conversación difícil sin cambiar de tema ni levantar la voz; La gente sale de hablar contigo viendo distinto algo suyo | Miles de personas siguen tus conversaciones, en un programa o en un escenario | Tus conversaciones se publican, y otros aprenden de ellas
gen-agradecer | Dar las gracias | {Agradecido/Agradecida} | Das las gracias diciendo exactamente por qué; Le escribes una carta a alguien que te marcó; Le agradeces en persona a un maestro, un médico o un vecino de hace años; Apuntas cada semana lo que agradeces, durante un año; En tu familia o tu trabajo se dan las gracias porque tú empezaste | Das las gracias a una persona distinta cada día durante un año | Consigues que se reconozca en público a gente a la que nadie había dado las gracias
gen-disculpa | Pedir perdón | Penitente | Pides perdón sin decir "pero"; Dices qué hiciste, a quién dañó y qué vas a cambiar; Reparas el daño, y no solo lo lamentas; Le pides perdón a alguien con menos poder que tú, como un hijo o un empleado; Lo que hiciste no se repite, y quien lo sufrió lo confirma años después | Pides perdón en nombre de una institución, y las víctimas lo aceptan | Una disculpa pública tuya hace que otros reparen lo suyo
gen-pedir | Pedir ayuda | {Compañero/Compañera} de cordada | Preguntas algo que todos creen que ya sabes; Pides un favor concreto, y dejas fácil que te digan que no; Le cuentas a alguien que la estás pasando mal; Buscas a un profesional cuando ya no puedes {solo/sola}; Pides ayuda para otros sin vergüenza, y la consigues | Cuentas en público cómo pediste ayuda, y mucha gente la busca por ti | Creas un lugar donde pedir ayuda es normal, y otros lo copian
len-propia | Tu propia lengua | {Dueño/Dueña} de su lengua | Buscas en el diccionario una palabra que llevas años usando; Explicas a un extranjero una regla que sigues sin pensar; Hablas distinto en un funeral, en una fiesta y en una oficina; Defiendes las palabras de tu tierra, y sabes dónde no se entienden; Te preguntan cómo se dice bien algo, y sabes contestar "depende" | Una generación escribe mejor por tus columnas, tus clases o tus libros | Una gramática o una guía tuya se usa en todos los países que hablan tu lengua
gen-vecinos | Vecinos | {Buen vecino/Buena vecina} | Te sabes los nombres de quienes viven al lado; Prestas algo, o cuidas una casa, una planta o un perro; Hablas de un ruido con quien lo hace antes de quejarte a nadie; Ayudas a un vecino mayor o enfermo sin que te lo pida; Si pasa algo en tu calle, llaman a tu puerta | Proteges a tus vecinos cuando hacerlo te pone en peligro | Una costumbre que empezaste en tu calle se repite en otras ciudades
gen-padres | Cuidar a tus padres | Bastón de sus padres | Acompañas a uno de tus padres al médico y entiendes lo que le dicen; Hablan de dinero, de la casa y de salud antes de que haya una urgencia; Te haces cargo de un trámite o un gasto suyo cada mes; Los cuidas cuando ya no pueden solos, y repartes la carga; Les cuidas la dignidad hasta el final, y también te cuidas tú | Lo que aprendiste se vuelve un libro, una guía o un grupo que sostiene a miles de cuidadores | Consigues un derecho nuevo para quienes cuidan a su familia
cue-respirar | Respirar bien | Buen fuelle | Respiras con el vientre y no con los hombros; Bajas el pulso en dos minutos solo con respirar; Llevas el ritmo del aire mientras corres, nadas o cargas; Usas la respiración para aguantar el dolor, los nervios o el frío; Enseñas a respirar, y sabes qué técnicas son peligrosas y dónde | Un método tuyo de respiración se usa en hospitales, escuelas o equipos | Grandes atletas o cantantes aprenden a respirar contigo
cue-descanso | Descanso y recuperación | {Dueño/Dueña} de su descanso | Duermes siete horas o más casi todas las noches de una semana; Dejas uno o dos días de descanso por semana, y los respetas; Notas cuándo el cansancio ya es demasiado, y bajas la carga; Sales de una temporada dura sin lesión ni hastío; Organizas la recuperación de otros atletas | Compites al máximo nivel pasados los 40 | Equipos enteros duermen y entrenan distinto por lo que mostraste
psi-estres | Llevar el estrés | {Domador/Domadora} de cargas | Reconoces tus primeras señales, antes de explotar; Separas lo que puedes cambiar de lo que no; Dices que no a algo, y descansas sin culpa; Atraviesas una temporada dura sin descuidar el sueño ni a los tuyos; Cambias de raíz lo que te cargaba | Muestras que el estrés depende de cómo juzgas lo que pasa | Explicas al mundo por qué a una cebra no le dan úlceras
psi-emociones | Nombrar lo que sientes | {Traductor/Traductora} de sí | Dices algo más exacto que "bien" o "mal"; Notas en qué parte del cuerpo se te pone una emoción; Distingues la rabia de la pena que hay debajo; Le cuentas a alguien lo que sientes en el momento, sin culparlo; Ayudas a un niño o a un amigo a ponerle nombre a lo suyo | Un mapa tuyo de las emociones cuelga en aulas y consultas | Miles de escuelas enseñan a nombrar emociones con tu método
gen-empatia | Empatía | {Empático/Empática} | Nombras lo que siente alguien, y te dice que sí, que es eso; Explicas las razones de alguien que te cae mal, y esa persona las firmaría; Notas que alguien está mal antes de que lo diga, y aciertas; Cambias una decisión porque entendiste a quién le dolía; Acompañas a diario el dolor de otros sin hundirte con ellos | Enseñas a médicos, policías o maestros a ponerse en el lugar del otro, y se mide que tratan mejor | Una obra tuya hace que miles entiendan a gente a la que no miraban
gen-perdonar | Perdonar | Quien suelta la carga | Dejas pasar un roce sin cobrarlo después; Explicas por qué perdonar no es lo mismo que volver a confiar; Perdonas a alguien que nunca te pidió perdón; Te perdonas algo que cargabas desde hace años; Hablas en paz de quien te hizo el mayor daño de tu vida | Perdonas un daño enorme, y contarlo ayuda a otros | Acompañas a víctimas y culpables que deciden hablarse
gen-duelo | Acompañar el duelo | {Compañero/Compañera} de duelo | Vas al velorio o al entierro, aunque no sepas qué decir; Dices el nombre de quien murió, y dejas que te hablen de esa persona; Acompañas la primera fecha importante después de la muerte, como un cumpleaños; Llevas un grupo de duelo, o te formas para eso; Reconoces cuándo un duelo necesita a un profesional, y lo acercas | Un libro o una obra tuya acompaña a miles en su duelo | Hospitales, escuelas o leyes tratan mejor a quien pierde a alguien por algo que hiciste
gen-mesa | Reunir a la mesa | Cabeza de mesa | Reúnes a cinco personas a comer sin teléfonos; Sientas a cada quien junto a la persona indicada; Das de comer a alguien con otra dieta o fe sin que se sienta raro; Mantienes durante años una comida que se repite cada semana o cada mes; En tu mesa nacen amistades, trabajos o reconciliaciones | En tu mesa se reúne la gente que cambia un arte o una ciencia | Una costumbre tuya de comer en compañía se extiende a otras ciudades
cue-fuego | Hacer fuego | {Guardián/Guardiana} de la llama | Enciendes un fuego con un solo fósforo; Lo apagas del todo, y dejas el sitio como estaba; Lo enciendes con leña mojada; Lo haces por fricción, con madera del monte; Enseñas, y sabes cuándo no se debe encender | Rescatas una técnica antigua que casi nadie conserva | Un saber tuyo sobre el fuego evita grandes incendios
cue-levantar | Postura y levantar carga | Espalda sana | Levantas una caja del suelo con las piernas y no con la espalda; Pasas el día en una silla o de pie, y te mueves antes de que duela; Mueves un mueble grande entre dos, sin golpes; Cargas peso durante años en tu trabajo sin lesionarte; Enseñas a un equipo a cargar, y hay menos bajas por la espalda | Llevas a la espalda, durante días, lo que otros mueven con máquinas | Una herramienta o una norma tuya evita miles de lesiones de espalda
cue-defensa | Defensa personal | Guardia alta | Notas el peligro antes, y te vas; Pones límites con la voz y la distancia; Te sueltas de un agarre y sales corriendo; Practicas contra alguien que se resiste de verdad; Enseñas a otros, y les dices también qué no funciona | Miles de personas aprenden a protegerse contigo | Alguien sigue con vida por lo que le enseñaste
cue-nudos | Nudos y cuerdas | Mano de marinero | Atas un as de guía y un ballestrinque; Sabes qué nudo resbala y cuál aguanta; Tensas una cuerda para una carpa o una carga; Haces anclajes que sostienen a una persona; Enseñas, o empalmas cuerdas | Inventas un nudo que otros usan | Un libro tuyo de nudos viaja en muchos barcos
cue-equilibrio | Equilibrio | Pie firme | Aguantas un minuto en un pie; Aguantas veinte segundos en un pie con los ojos cerrados; Caminas por un bordillo largo o un tronco sin bajarte; Te recuperas de un tropiezo sin pensarlo, también con peso encima; Enseñas equilibrio a quien ya se cayó una vez | Mantienes un equilibrio que el público no cree posible | Con un programa tuyo, los mayores de una ciudad se caen menos
cue-comba | Saltar la cuerda | Pies ligeros | Saltas cien veces seguidas; Cruzas los brazos y sigues; Haces un doble: dos vueltas en un salto; Saltas entre dos cuerdas a la vez, con otros; Compites o enseñas | Tienes un récord de velocidad | Llevas la cuerda a cientos de escuelas
cue-movilidad | Movilidad | Cuerpo suelto | Te agachas hasta abajo con los talones en el suelo; Tocas el suelo sin doblar las rodillas; Sabes qué articulación tienes rígida, y la trabajas cada semana durante tres meses; Recuperas un movimiento que habías perdido por una lesión o por los años; Enseñas a otros a ganar movilidad sin hacerse daño | Haces a los 70 años lo que muchos no pueden a los 30 | Una rutina tuya la hacen miles de personas cada mañana
cue-caminar | Caminar | Caminante | Caminas media hora sin mirar el teléfono; Caminas casi todos los días durante un mes; Haces 20 km a pie en un día, y al siguiente puedes andar; Caminas varios días seguidos, de pueblo en pueblo; Llevas a otros a caminar, y se les queda la costumbre | Cruzas un país a pie | Un camino que trazaste o salvaste lo caminan miles
cue-caer | Saber caer | {Gato/Gata} | Caes hacia atrás sin golpearte la cabeza ni poner las manos; Ruedas hacia delante por los dos lados; Caes sin daño cuando te empujan o tropiezas de verdad; Caes una y otra vez en un deporte, sin lesiones; Enseñas a caer a niños o a mayores | Una caída que habría matado a otro te deja caminando | Tu manera de enseñar a caer entra en escuelas o centros de mayores`,

  // ---- conexiones: «a b lo que pasa de una a otra»
  links: `
digital finanzas las cuentas en una hoja
digital derecho trámites en línea
matematicas estadistica probabilidad
matematicas fisica el idioma de la física
matematicas ajedrez cálculo de jugadas
matematicas teoria proporciones del sonido
matematicas cubo algoritmos
estadistica economia leer cifras
estadistica inversion medir el riesgo
fisica astronomia gravedad
fisica electricidad corriente y carga
fisica mecanica fuerzas
quimica cocina reacciones con calor
quimica fermentacion microbios trabajando
quimica biologia moléculas de la vida
biologia paleontologia evolución
biologia botanica vida vegetal
biologia animales comportamiento
biologia nutricion metabolismo
astronomia orientacion guiarse por estrellas
paleontologia geografia leer las rocas
paleontologia dibujo reconstruir lo extinto
botanica huerto saber qué necesita
botanica supervivencia plantas comestibles
historia geografia el lugar explica el hecho
historia arte cada época en imágenes
historia economia por qué caen los imperios
geografia viajar entender dónde estás
geografia orientacion leer mapas
economia inversion ciclos
economia finanzas interés e inflación
derecho debate defender un reclamo
derecho negociar contratos
derecho emprender papeles del negocio
memoria ajedrez patrones
memoria actuacion aprender textos
memoria cubo secuencias
memoria magia recordar la baraja
dibujo pintura forma antes que color
dibujo caligrafia control del trazo
dibujo interiores perspectiva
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
estilo costura cómo cae la tela
estilo gente la primera impresión
interiores carpinteria muebles
interiores hogar vivir a gusto
escucha teoria poner nombre a lo que oyes
escucha violin afinación
teoria piano todo a la vista
teoria composicion armonía
teoria viento lectura
teoria guitarra acordes
piano composicion probar ideas
guitarra bajo cuerdas y trastes
guitarra canto acompañarte
bajo bateria la base rítmica
bateria salsa compás
bateria malabares manos independientes
composicion poesia letras
violin viento tocar en conjunto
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
correr ciclismo fondo
correr nutricion combustible
canto viento columna de aire
meditacion autocontrol la pausa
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
auxilios cuidar hasta que llegue la ayuda
auxilios crianza un niño que se atraganta
auxilios conducir llegar primero a un choque
auxilios natacion sacar a alguien del agua
auxilios supervivencia lejos de un hospital
auxilios voluntariado brigadas de rescate
auxilios biologia por qué funciona la RCP
cuidar animales constancia
cuidar voluntariado servir
diario escritura escribir a diario
diario autocontrol verte desde fuera
escritura poesia medir cada palabra
limites negociar saber decir no
cocina parrilla fuego
cocina panaderia horno
cocina nutricion comer lo que planeas
cocina huerto de la tierra al plato
panaderia reposteria masas
panaderia fermentacion levadura
reposteria quimica medidas exactas
cocteleria cafe extracción y mezcla
parrilla acampar fuego
calistenia urbano acrobacia
carpinteria modelismo cortar a medida
mecanica conducir entender el carro
impresion3d modelismo piezas a medida
impresion3d matematicas coordenadas en tres ejes
alfareria historia lo que una vasija cuenta de su gente
fontaneria electricidad agua y corriente no se mezclan
cafe reposteria uno pide al otro
costura modelismo pulso
alfareria reposteria manos en la masa
magia malabares manos rápidas
magia actuacion presencia
cubo malabares coordinación
salsa tango bailar en pareja
salsa urbano ritmo
tango bajo sentir el compás
conducir viajar carretera
acampar supervivencia vivir afuera
orientacion supervivencia volver
pesca supervivencia comer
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
saludsexual fertilidad anticoncepción
fertilidad biologia hormonas
viajar acampar dormir donde sea
masculinidad caballerosidad fuerza con modales
masculinidad buenpadre el ejemplo que ve
masculinidad autocontrol mandar sobre uno mismo
masculinidad amistad hablar en serio entre hombres
caballerosidad gente los modales abren puertas
caballerosidad pareja los detalles
caballerosidad seduccion respeto antes que labia
buenpadre crianza la práctica diaria
buenpadre ensenar paciencia
feminidad sororidad crecer juntas
feminidad buenamadre el ejemplo que ve
feminidad limites cuidarte a ti también
feminidad amistad hablar en serio entre mujeres
sororidad gente presentar a unas con otras
sororidad escuchar creerle a la otra
sororidad voluntariado ayudar en grupo
buenamadre crianza la práctica diaria
buenamadre ensenar paciencia
cue-caminar viajar una ciudad se aprende a pie
cue-respirar meditacion la respiración como ancla
cue-respirar canto el mismo fuelle
cue-equilibrio ciclismo lo que nunca se olvida
cue-levantar hogar el día de la mudanza
cue-levantar cuidar levantar a alguien de la cama
cue-defensa limites no es una frase completa
cue-nudos acampar la lona que aguanta la noche
cue-fuego supervivencia la primera noche
cue-fuego acampar el círculo donde todos se sientan
cue-fuego parrilla brasas, no llamas
gen-conversacion gen-empatia oír lo que no se dice
gen-conversacion gen-preguntar la pregunta que la abre
gen-conversacion gen-lenguaje la mitad no lleva palabras
gen-conversacion gente por donde empieza todo
gen-conversacion narrar tener algo que contar
gen-empatia gen-lenguaje leer una cara
gen-empatia escuchar su práctica diaria
gen-agradecer diario una línea al día
gen-disculpa gen-perdonar las dos mitades
gen-padres cuidar medicinas y citas
rel-silencio meditacion sentarse quieto
len-propia oratoria elegir la palabra, en voz alta
fil-asombro gen-preguntar preguntar bien
psi-emociones gen-lenguaje la cara lo cuenta
psi-emociones poesia cuando ninguna palabra alcanza
psi-habitos autocontrol con menos fuerza de voluntad
psi-estres meditacion diez minutos de silencio
sal-emergencia auxilios verlo y después actuar
leer escritura quien lee, escribe
leer diario palabras para tus días
leer len-propia cada libro suma palabras
leer fil-asombro un libro abre una pregunta
leer historia vidas de otros tiempos
leer poesia leer en voz alta
leer otralengua el primer libro en otra
cuentas finanzas tus propias cuentas
cuentas matematicas donde empiezan los números
cuentas vender dar bien el cambio
cuentas jugar sumar los puntos
cuentas cocina partir una receta a la mitad
raices historia la grande empieza en casa
raices gen-padres preguntarles mientras se puede
raices escuchar dejar hablar a un mayor
raices narrar cuentos de la familia
raices fotografia el álbum de la casa
plantas huerto saber lo que siembras
plantas botanica del nombre a la ciencia
plantas supervivencia qué se puede comer
plantas mirar el borde de una hoja
plantas cocina hierbas para la olla
mirar dibujo dibujar es mirar
mirar fotografia ver la foto antes de hacerla
mirar arte quedarse ante un cuadro
mirar gen-lenguaje lo que cuenta una cara
mirar fil-asombro lo que siempre estuvo ahí
estrellas astronomia del ojo al telescopio
estrellas orientacion encontrar el norte
estrellas acampar noches sin techo
estrellas fil-asombro la pregunta más antigua
estrellas cue-tiempo mirar hacia arriba
ritmo bailar el cuerpo lleva el compás
ritmo bateria manos y pies por separado
ritmo cue-comba saltar a compás
ritmo instrumento antes que las notas
ritmo canto entrar a tiempo
instrumento guitarra seis cuerdas para empezar
instrumento piano todas las notas a la vista
instrumento escucha tocar lo que oyes
instrumento teoria leer lo que tocas
otralengua viajar preguntar el camino
otralengua len-propia ves la tuya desde fuera
otralengua gente amigos de otra parte
otralengua gen-conversacion conversar con pocas palabras
conservar cocina cocinar para después
conservar huerto la cosecha entera
conservar fermentacion sal, tiempo y paciencia
conservar hogar nada se tira
lanzar trepar juegos del patio
lanzar futbol una pelota entre amigos
lanzar pesca lanzar lejos
lanzar malabares siempre una en el aire
trepar cue-equilibrio tres puntos de apoyo
trepar calistenia subir tu propio cuerpo
trepar cue-caer tarde o temprano
arreglar herramientas la que pide cada trabajo
arreglar fontaneria el grifo que gotea
arreglar electricidad la lámpara que no enciende
arreglar costura un botón, un ruedo
arreglar hogar la casa siempre pide
arreglar ciclismo una llanta pinchada
herramientas carpinteria medir, serrar, unir
herramientas mecanica llaves de todos los tamaños
herramientas huerto la pala y las tijeras
tejer costura hilo y aguja
tejer cue-nudos hebra contra hebra
tejer estilo llevar lo que hiciste
letra diario una página a mano
letra caligrafia de clara a bella
letra escritura pensar al ritmo de la mano
letra dibujo las letras primero se dibujan
letra gen-agradecer una nota a mano
jugar ajedrez el que no se acaba
jugar amistad una excusa para sentarse juntos
jugar crianza aprender a perder
jugar autocontrol que no se te note
bailar salsa en pareja
bailar urbano con la calle
bailar tango con un abrazo
bailar gente empieza la fiesta
bailar cue-equilibrio girar sin caerse
bailar seduccion acercarse
cue-caminar correr el paso anterior
cue-caminar orientacion saber dónde estás
cue-caminar montana cuesta arriba, despacio
montana cue-nudos la vida en una cuerda
montana cue-tiempo la tormenta que viene
cue-respirar natacion el aire en su momento
cue-respirar suelopelvico trabajan juntos
cue-respirar cue-descanso más despacio cada vez
cue-levantar suelopelvico cargar sin lesión
cue-levantar calistenia la espalda recta
cue-levantar cue-movilidad doblar desde la cadera
cue-descanso autocontrol apagar la pantalla
cue-descanso psi-estres dormir lo pone en su sitio
cue-movilidad bailar caderas sueltas
cue-nudos pesca el anzuelo aguanta
cue-caer cue-equilibrio cuando falla
cue-tiempo pesca el día de salir
cue-tiempo huerto cuándo sembrar
gen-vecinos gente empiezan siendo desconocidos
gen-vecinos voluntariado ayudar a dos puertas
gen-vecinos gen-mesa un plato más
gen-mesa cocina cocinar para muchos
gen-mesa parrilla alrededor de las brasas
gen-empatia psi-emociones primero las tuyas
gen-empatia pareja también de su lado
gen-perdonar amistad amigos de muchos años
gen-perdonar pareja volver a empezar
gen-disculpa pareja quien habla primero
gen-duelo gen-empatia con estar basta
gen-duelo amistad quién viene y quién se queda
gen-pedir amistad a quién llamas de noche
gen-pedir limites pedir y negarse
gen-padres hogar dos casas a la vez
gen-preguntar escuchar y esperar la respuesta
fil-cambiar debate cuando el otro tiene razón
fil-cambiar gen-disculpa me equivoqué
psi-habitos correr los zapatos junto a la puerta
psi-habitos finanzas un poco cada mes
psi-habitos cue-descanso la misma hora cada noche
psi-estres cue-respirar soltar el aire despacio
psi-estres cue-caminar dar la vuelta a la manzana
psi-emociones diario ponerlo por escrito
psi-emociones limites el enojo enseña la raya
rel-silencio escuchar dejar lugar
rel-silencio cue-caminar sin audífonos
sal-emergencia cuidar la señal que no espera
sal-emergencia crianza fiebre en la noche
cue-defensa autocontrol lo mejor es irse
cue-comba correr pies ligeros
natacion supervivencia el agua no perdona
ciclismo viajar tan despacio que se ve
meditacion psi-emociones verlas pasar`,

  // ---- gente real que lo hizo
  people: `
memoria | Joshua Foer = en:Joshua Foer | Periodista que entrenó un año y ganó el campeonato de memoria de Estados Unidos
memoria | Solomón Shereshevski | Recordaba largas listas años después, y un psicólogo lo estudió durante décadas
geografia | Marie Tharp | Dibujó el mapa del fondo del mar que mostró la grieta que recorre el Atlántico
geografia | Eratóstenes | Midió el tamaño de la Tierra con la sombra de una vara
digital | María Amelia López | Su nieto le regaló un blog al cumplir 95 años, y la leyó más de un millón de personas
digital | Sugata Mitra | Puso una computadora en un muro de Delhi, y vio cómo los niños se enseñaban unos a otros
auxilios | Åsmund Lærdal = en:Laerdal | Fabricante de juguetes que hizo el muñeco con el que el mundo practica la reanimación
auxilios | Friedrich von Esmarch = en:Friedrich von Esmarch | Cirujano que dio clases de primeros auxilios a gente sin estudios de medicina
derecho | Fane Lozman = en:Fane Lozman | Llevó los pleitos con su ciudad hasta la Corte Suprema, y allí ganó dos veces
derecho | Elizabeth Freeman = en:Elizabeth Freeman | Esclavizada y sin saber leer, demandó por su libertad en 1781, y ganó
estilo | Beau Brummell | Cambió cómo se visten los hombres: chaqueta oscura, pantalón largo y corbata bien anudada
estilo | Iris Apfel | Llevaba gafas enormes y montones de bisutería, y firmó como modelo a los 97 años
fotografia | Dorothea Lange | Hizo Madre migrante, el rostro de la Gran Depresión
fotografia | Graciela Iturbide | Vivió entre las mujeres de Juchitán, y fotografió a una con una corona de iguanas
dibujo | Stephen Wiltshire | Sobrevuela una ciudad una vez, y la dibuja de memoria, edificio por edificio
dibujo | Tove Jansson | Dibujó a los Mumin, y los conocen niños de todo el mundo
escucha | John Peel | Puso en la BBC, durante casi cuarenta años, a grupos que nadie conocía todavía
escucha | Alan Lomax | Viajó con una grabadora, y salvó miles de canciones de gente común
narrar | Gcina Mhlophe | Cuenta sus historias en cuatro lenguas, y le devolvió a Sudáfrica el oficio de contar
narrar | Ray Hicks = en:Ray Hicks | Vivió toda la vida en la misma montaña, y allí contaba los viejos cuentos de Jack
humor | Cantinflas | Su manera de hablar sin decir nada se volvió un verbo del diccionario
humor | Joan Rivers | La primera mujer con un programa de medianoche propio en una gran cadena de Estados Unidos
oratoria | Demóstenes | Entrenó su voz débil con piedras en la boca, y fue el gran orador de Atenas
oratoria | Severn Cullis-Suzuki | A los doce años dejó sin palabras a los delegados de la Cumbre de la Tierra de Río, en 1992
debate | Bo Seo = en:Bo Seo | Llegó a Australia casi sin inglés, y fue dos veces campeón mundial de debate
debate | James Baldwin | Ganó por goleada a los estudiantes de Cambridge en su debate de 1965 sobre el racismo
hogar | Marie Kondo | Enseñó al mundo a quedarse solo con lo que da alegría
hogar | Isabella Beeton | A los 25 años publicó el libro con el que se llevaron las casas británicas durante décadas
finanzas | Ronald Read | Conserje que ahorró toda la vida, y dejó millones a la biblioteca y al hospital de su pueblo
finanzas | Oseola McCarty | Lavó ropa ajena hasta los 86 años, y dio sus ahorros para becas
crianza | Magda Gerber = en:Magda Gerber | Enseñó a mirar al bebé antes de intervenir, y a tratarlo con respeto
crianza | Barbara Henry = en:Barbara Henry | Dio clase a una sola niña durante un año, cuando los demás padres se llevaron a sus hijos
buenpadre | Chris Gardner | Durmió en estaciones con su hijo pequeño mientras se formaba, y nunca lo soltó
buenpadre | Augusto y Michaela Odone | Estudiaron medicina por su cuenta para frenar la enfermedad de su hijo Lorenzo
buenamadre | Julie Beckett = en:Julie Beckett | Luchó por sacar a su hija del hospital y cuidarla en casa, y detrás pudieron hacerlo cientos de miles
buenamadre | Ann Jarvis | Organizó clubes de madres contra las enfermedades infantiles, e inspiró el Día de la Madre
ensenar | Jaime Escalante | Sus alumnos de un barrio pobre de Los Ángeles aprobaron cálculo, y tuvieron que demostrarlo dos veces
ensenar | Savitribai Phule | Abrió una escuela para niñas en la India, y llevaba otro sari por el barro que le tiraban
vender | Joe Girard | Vendió más de trece mil carros, uno por uno, en quince años
vender | Brownie Wise | Sacó los Tupperware de las tiendas y los llevó a fiestas en casa
negociar | George J. Mitchell | Presidió las conversaciones de Irlanda del Norte hasta que se firmó la paz, en 1998
negociar | William Ury | Escribió con otro Obtenga el sí, y ha mediado desde Oriente Medio hasta Chechenia
liderazgo | Luis Urzúa = Rescate de la mina San José | Organizó la comida de 33 mineros atrapados durante 69 días, y salió el último
liderazgo | Wilma Mankiller | La primera mujer elegida jefa de la Nación Cheroqui: su gente construyó su propia tubería
voluntariado | Dashrath Manjhi | Abrió un camino en una colina a martillo y cincel, durante 22 años, para su pueblo
voluntariado | Jadav Payeng | Plantó árboles en un banco de arena durante décadas, y hoy es un bosque con elefantes
correr | Bobbi Gibb | Se escondió entre arbustos en la salida, y fue la primera mujer que corrió entero el maratón de Boston
correr | Haruki Murakami | Empezó a correr a los 33 años, corre maratones, y escribió un libro sobre eso
natacion | Gertrude Ederle | La primera mujer que cruzó a nado el canal de la Mancha, y más rápido que los hombres
natacion | Yusra Mardini | Empujó a nado una barca de refugiados que se hundía, y un año después fue a los Juegos
canto | Mercedes Sosa | Cantó por los que no tenían voz, se fue al exilio, y volvió a teatros llenos
canto | Ella Fitzgerald | Sin casa a los diecisiete, ganó una noche de aficionados en el Apollo, y cantó casi sesenta años
meditacion | Matthieu Ricard | Dejó el laboratorio por un monasterio, y dejó que la ciencia mirara su cerebro al meditar
meditacion | Andy Puddicombe | Exmonje que metió un maestro de meditación en el bolsillo de la gente, con una aplicación
amistad | Pee Wee Reese | Estuvo al lado de su compañero Jackie Robinson cuando lo insultaban estadios enteros
amistad | C. S. Lewis | Amigo íntimo de Tolkien: en los Inklings se leían el uno al otro lo que iban escribiendo
pareja | Paul Newman | Estuvo casado cincuenta años con Joanne Woodward, en un oficio donde casi nadie lo logra
pareja | Ray Eames | Diseñó sillas, casas y películas con su marido Charles durante casi cuarenta años
escuchar | Svetlana Aleksiévich | Escuchó a cientos de testigos para cada libro, y ganó el Nobel con sus voces
escuchar | Kevin Briggs | Patrullero que, conversando, hizo volver a más de doscientas personas del borde de un puente
gente | Paul Erdős | Vivió con una maleta, de casa en casa, y firmó artículos con más de quinientas personas
gente | Will Rogers | Bromeaba igual con granjeros que con presidentes, y decía que nadie le había caído mal
limites | Franca Viola | Se negó a casarse con su agresor, como esperaba Sicilia, y le cambió la mirada a un país
limites | Vasili Arjípov | Dijo que no a lanzar un torpedo nuclear en 1962, cuando los otros dos oficiales decían que sí
autocontrol | Jackie Robinson | Aguantó los insultos sin devolver el golpe, y abrió el béisbol a los jugadores negros
autocontrol | Gene Kranz | Mantuvo sereno a su equipo en Houston hasta que la tripulación del Apolo 13 volvió a casa
masculinidad | Terry Crews | Exjugador de fútbol americano que contó que lo habían agredido, para que otros hombres hablaran
masculinidad | Hugh Thompson Jr. | Puso su helicóptero entre los aldeanos de My Lai y los suyos, para detener la matanza
feminidad | Chimamanda Ngozi Adichie | Explicó en una charla por qué todos deberíamos ser feministas, y Suecia la regaló a sus jóvenes
feminidad | Frida Kahlo | Se pintó tal como era, con sus cejas, su dolor y su traje de tehuana
caballerosidad | John Landy = John Michael Landy | Se detuvo en plena carrera a levantar a un rival caído, y aun así ganó
caballerosidad | Luz Long | Fue el primero en felicitar a Jesse Owens en Berlín, del brazo, delante de Hitler
sororidad | Dorothy Height | Presidió durante 40 años el Consejo Nacional de Mujeres Negras de Estados Unidos
sororidad | Sampat Pal Devi | Juntó a las mujeres de su pueblo, con sari rosa y un palo, contra los maridos violentos
animales | Gerald Durrell | Fundó un zoológico no para enseñar animales, sino para salvar a los que desaparecían
animales | Monty Roberts | Miró cómo se hablan los caballos con el cuerpo, y mostró que se doman sin violencia
cuidar | John Bayley = en:John Bayley (writer) | Cuidó a su mujer, Iris Murdoch, cuando perdió la memoria, y escribió cómo fue
cuidar | Mary Seacole | Nadie la quiso de enfermera, y se pagó el viaje a Crimea para cuidar a los soldados
diario | Samuel Pepys | Anotó en taquigrafía casi diez años de su vida, con una peste y un gran incendio dentro
diario | Anaïs Nin | Empezó su diario a los once años, y lo llevó toda la vida
cocina | Julia Child | Aprendió a cocinar a los 36 años, y le enseñó la cocina francesa a un país por televisión
cocina | Petrona Carrizo de Gandulfo = Petrona C. de Gandulfo | Le enseñó a cocinar a la Argentina, con un gran libro y décadas de televisión
parrilla | Tootsie Tomanetz = en:Tootsie Tomanetz | Trabaja en una escuela entre semana, y los sábados hace de las mejores carnes de Texas
parrilla | Francis Mallmann | Dejó la alta cocina para cocinar a fuego abierto, como en la Patagonia
nutricion | Jamie Oliver | Entró en los comedores escolares, y logró que un gobierno gastara más en el almuerzo de los niños
nutricion | Christiaan Eijkman | Notó que las gallinas enfermaban con arroz pulido, y llegó a lo que hoy llamamos vitaminas
panaderia | Lionel Poilâne | Siguió con la hogaza de masa madre de su padre, y la mandó de París al mundo
panaderia | Nancy Silverton = en:Nancy Silverton | Hizo una masa madre con uvas y harina, y devolvió el buen pan a Los Ángeles
huerto | Ron Finley = en:Ron Finley | Sembró verduras junto a la acera en Los Ángeles, y logró que cambiaran la norma
huerto | Masanobu Fukuoka | Cultivó arroz sin arar ni usar químicos, y lo contó en La revolución de una brizna de paja
calistenia | Charles Atlas | Un muchacho flaco que se hizo fuerte, y le vendió al mundo un curso sin pesas
calistenia | Paddy Doyle = en:Paddy Doyle (athlete) | Hizo un millón y medio de flexiones en un año
costura | Cristóbal Balenciaga | Hijo de una costurera que sabía diseñar, cortar y coser un vestido entero él solo
costura | Ann Lowe | Hizo dos veces el vestido de novia de Jacqueline Kennedy, porque una inundación arruinó el primero
escritura | Gabriel García Márquez | Se encerró dieciocho meses a escribir Cien años de soledad, viviendo de fiado
escritura | Toni Morrison | Escribía con dos hijos y un trabajo de editora, y ganó el Nobel
seduccion | Ovidio | Escribió en verso cómo ganarse a alguien, y el emperador lo mandó al exilio
seduccion | Ninon de Lenclos | Eligió a sus amantes sin depender de ninguno, y todo París quería entrar en su salón
consentimiento | Chanel Contos | Reunió miles de historias de compañeras, y Australia llevó el consentimiento a sus escuelas
consentimiento | Gisèle Pelicot | Pidió que su juicio fuera público, para que la vergüenza cambiara de bando
hablarsexo | Ruth Westheimer | Empezó a los 52 años a responder en la radio lo que nadie se atrevía a preguntar
hablarsexo | Emily Nagoski = en:Emily Nagoski | Explicó con ciencia, en Tal como eres, que no hay una sola forma normal de desear
saludsexual | Mechai Viravaidya | Habló de preservativos por toda Tailandia sin vergüenza, hasta que la gente los llamó como él
saludsexual | Joycelyn Elders | Defendió una educación sexual clara como médica jefe de Estados Unidos, y le costó el puesto
placer | Shere Hite | Preguntó a miles de mujeres por su placer, y publicó lo que contestaron
placer | Helen O'Connell = Helen O’Connell (uróloga) | Cirujana que describió una anatomía que los manuales habían dejado a medias
fertilidad | Kyusaku Ogino = Kyūsaku Ogino | Averiguó cómo calcular los días fértiles a partir de los ciclos anteriores
fertilidad | Miriam Menkin | La primera persona que fecundó un óvulo humano fuera del cuerpo, en 1944
suelopelvico | Arnold Kegel | Médico cuyos ejercicios para el suelo pélvico llevan su nombre
suelopelvico | Jean Hay-Smith = en:Jean Hay-Smith | Fisioterapeuta que puso a prueba si los ejercicios del suelo pélvico funcionan de verdad
conducir | Bertha Benz | Se llevó el carro de su marido sin avisarle, e hizo el primer viaje largo en automóvil
conducir | Irv Gordon = en:Irv Gordon | Recorrió más de tres millones de millas con el mismo carro
ciclismo | Annie Londonderry | Casi no había montado en bicicleta cuando salió a dar la vuelta al mundo con una, en 1894
ciclismo | Heinz Stücke = en:Heinz Stücke | Salió de casa en bicicleta en 1962, y recorrió casi todos los países durante cincuenta años
futbol | Marta = Marta Vieira da Silva | Aprendió en la calle, jugando con los niños, y es la máxima goleadora de los Mundiales femeninos
futbol | Andrés Iniesta | Marcó en la prórroga el gol que le dio a España el Mundial de 2010
viajar | Ibn Battuta | Salió de Marruecos a los 21 años de peregrinación, y tardó casi treinta en volver del todo
viajar | Nellie Bly | Dio la vuelta al mundo en 72 días, sola y con un maletín
acampar | Thomas Hiram Holding = en:Thomas Hiram Holding | Sastre que acampaba con canoa y bicicleta, y escribió el primer manual del campista
acampar | Ray Jardine = en:Ray Jardine | Aligeró la mochila haciendo su propio equipo, y miles caminan con menos peso
orientacion | Mau Piailug = en:Mau Piailug | Llevó una canoa de Hawái a Tahití guiado solo por las estrellas y el oleaje
orientacion | Harriet Tubman | Sacó de la esclavitud a decenas de personas, de noche, siguiendo la Estrella Polar
pesca | Izaac Walton | Escribió en 1653 El perfecto pescador de caña, un libro sobre pescar y vivir sin prisa
pesca | Joan Wulff = en:Joan Wulff | Ganó a los hombres en lanzamiento con mosca en 1951, y lo enseñó toda la vida
supervivencia | Poon Lim | Sobrevivió 133 días solo en una balsa en el Atlántico Sur
supervivencia | Ada Blackjack | Aprendió a cazar en una isla del Ártico, y fue la única de su expedición que sobrevivió
cuentas | Shakuntala Devi | Multiplicó de cabeza dos números de trece cifras, en 28 segundos
cuentas | Thomas Fuller = Thomas Fuller (calculista mental) | Esclavizado en Virginia y sin saber escribir, calculaba de cabeza los segundos de una vida
raices | Henry Louis Gates Jr. = Henry Louis Gates | Ayuda a otros a encontrar a sus antepasados en la televisión, con archivos y ADN
raices | Edmund de Waal | Siguió a su familia a lo largo de dos siglos por medio de 264 figuritas japonesas
plantas | Ynés Mexía = Ynes Mexia | Empezó a los 55 años, y recogió unas 145.000 plantas de Alaska a la Tierra del Fuego
plantas | Robin Wall Kimmerer | Botánica potawatomi que une lo que la ciencia sabe de las plantas y lo que sabe su pueblo
leer | Luis Soriano = Biblioburro | Maestro que recorre pueblos de Colombia con dos burros cargados de libros
leer | Alberto Manguel | De adolescente le leía en voz alta a Borges, que estaba ciego, y escribió una historia de la lectura
mirar | Wilson Bentley | Granjero que fotografió más de cinco mil copos de nieve, y no halló dos iguales
mirar | Jean-Henri Fabre | Se pasó la vida de rodillas mirando insectos, y lo contó como una novela
estrellas | Robert Evans = en:Robert Evans (astronomer) | Pastor que encontró a simple vista, en el telescopio, 42 estrellas que estallaban: nadie halló más
estrellas | Carolina Herschel | Descubrió ocho cometas, y fue la primera mujer que cobró un sueldo por hacer ciencia
ritmo | Evelyn Glennie | Percusionista con sordera profunda que toca descalza, para sentir el sonido por el suelo
ritmo | Babatunde Olatunji | Vino a estudiar, y su disco Drums of Passion llevó el tambor africano a miles de casas
instrumento | Toumani Diabaté | Heredero de setenta generaciones de tocadores de kora, llevó sus 21 cuerdas por el mundo
instrumento | Adolphe Sax | De niño sobrevivió a un accidente tras otro, y de mayor inventó el saxofón
otralengua | Cleopatra | De toda su dinastía, la única que se sabe que aprendió egipcio, entre varias lenguas más
otralengua | José Rizal | Médico y novelista de Filipinas que se defendía en más de veinte lenguas
conservar | Nicolás Appert | Confitero que descubrió cómo guardar comida durante años en frascos sellados
conservar | Mohammed Bah Abba = en:Mohammed Bah Abba | Metió una olla de barro en otra con arena mojada, y las verduras duran semanas sin electricidad
lanzar | Satchel Paige | Lanzó durante décadas donde lo dejaban, y llegó a las grandes ligas a los 42 años
lanzar | Kurt Steiner = en:Kurt Steiner (stone skipper) | Hizo rebotar una piedra 88 veces sobre el agua, récord mundial
trepar | Nalini Nadkarni | Trepa a las copas de la selva, para saber cómo puede crecer tanta vida allá arriba
trepar | Steve Sillett = en:Stephen C. Sillett | Fue el primer científico que entró en las copas de las grandes secuoyas
arreglar | William Kamkwamba | A los catorce años, con chatarra y un libro, hizo el molino de viento que iluminó su casa
arreglar | Martine Postma = Café de reparación | Juntó en Ámsterdam a vecinos con herramientas, y hoy hay cafés de reparación por todo el mundo
herramientas | P. L. Robertson = en:P. L. Robertson | Se cortó la mano cuando resbaló un destornillador, e inventó el tornillo de cabeza cuadrada
herramientas | Ferdinand Cheval | Cartero que recogía piedras en su ruta, y construyó con ellas un palacio en 33 años
letra | Platt Rogers Spencer = en:Spencerian script | Sacó sus letras de las piedras lisas de un arroyo, y un país entero escribió como él
letra | Rosemary Sassoon = en:Rosemary Sassoon | Preguntó a los niños qué letras leían mejor, e hizo una tipografía con la respuesta
jugar | Lizzie Magie = Elizabeth Magie | Inventó un juego para criticar a los dueños de la tierra, y de ahí salió el Monopoly
jugar | Marion Tinsley | Perdió solo un puñado de partidas de damas en más de cuarenta años, y retó a una computadora
tejer | Nilda Callañaupa Álvarez | Fundó en Cusco un centro donde las tejedoras de los Andes enseñan a los jóvenes los diseños de antes
tejer | Elizabeth Zimmermann | Animó a tejer pensando y no copiando, y cambió cómo teje un país
bailar | Amalia Hernández | Llevó los bailes de los pueblos de México a los grandes teatros del mundo
bailar | Carmen Amaya | Bailó flamenco descalza de niña, y después con pantalón, con un zapateado nunca visto
gen-preguntar | Sócrates | Enseñaba preguntando, y no dejó nada escrito
gen-preguntar | Larry King | Hizo preguntas cortas y sencillas en decenas de miles de entrevistas
fil-asombro | Jostein Gaarder | Contó la historia de la filosofía como un misterio para una niña en El mundo de Sofía
fil-asombro | Bryan Magee | Llevó a grandes filósofos a la televisión británica, y los hizo hablar claro
psi-habitos | Benjamin Franklin | Llevaba la cuenta de trece virtudes en un librito, una por semana
psi-habitos | B. J. Fogg = en:B. J. Fogg | Enseña a cambiar con hábitos tan pequeños que no piden fuerza de voluntad
fil-cambiar | Antony Flew | Tras cincuenta años defendiendo el ateísmo, dijo que las pruebas lo habían hecho cambiar
fil-cambiar | Frank Jackson | Inventó a Mary, la científica del color, contra el materialismo, y luego cambió de bando
sal-emergencia | James B. Herrick = en:James B. Herrick | Describió en 1912 cómo reconocer un infarto en un paciente vivo
sal-emergencia | Henry Heimlich | Su maniobra contra el atragantamiento se enseña en todo el mundo
gen-lenguaje | Paul Ekman | Catalogó cada movimiento de la cara y lo que dice
gen-lenguaje | Marcel Marceau | Contó historias enteras sin una palabra durante sesenta años
cue-tiempo | Francis Beaufort | Creó la escala del viento que aún usan los marinos
cue-tiempo | Maureen Flavin Sweeney = en:Maureen Flavin Sweeney | Sus mediciones en la costa de Irlanda ayudaron a elegir la fecha del Día D
rel-silencio | Thomas Merton | Monje trapense cuyos libros llevaron a muchos a buscar el silencio
rel-silencio | Tenzin Palmo | Pasó doce años en una cueva del Himalaya, tres de ellos en retiro estricto
gen-conversacion | Samuel Johnson | Su amigo Boswell anotó sus conversaciones, y todavía se leen
gen-conversacion | Terry Gross = en:Terry Gross | Conversa en la radio con miles de invitados desde los años setenta
gen-agradecer | David Steindl-Rast = en:David Steindl-Rast | Monje que ha dedicado su vida a enseñar a agradecer
gen-agradecer | Sarah Josepha Hale | Escribió cartas durante años hasta que su país tuvo un día para dar las gracias
gen-disculpa | Willy Brandt | Se arrodilló en Varsovia ante el monumento al gueto
gen-disculpa | Kevin Rudd | Pidió perdón en el Parlamento a los niños aborígenes separados de sus familias
gen-pedir | Betty Ford | Contó a su país su adicción, y miles pidieron ayuda después de ella
gen-pedir | Amanda Palmer | Pagó un disco pidiéndoselo a su público, y escribió sobre cómo pedir
len-propia | Andrés Bello | Escribió una gramática del castellano para uso de los americanos
len-propia | Fernando Lázaro Carreter | Escribió durante años sobre el español de la prensa, y sus columnas fueron un éxito de ventas
gen-vecinos | Corrie ten Boom | Escondió a vecinos perseguidos por los nazis detrás de una pared de su cuarto
gen-vecinos | Atanase Périfan = fr:Atanase Périfan | Inventó la Fiesta de los Vecinos, que se celebra en muchos países
gen-padres | Rosalynn Carter | Fundó un instituto para quienes cuidan a su familia
gen-padres | Annie Ernaux | Escribió sobre los últimos años de su madre con alzhéimer
cue-respirar | F. Matthias Alexander = en:F. Matthias Alexander | Un actor que perdió la voz, y descubrió cómo la devuelven la postura y el aire
cue-respirar | Stig Severinsen = en:Stig Severinsen | Aguantó 22 minutos sin respirar, y enseña a respirar a otros
cue-descanso | Kelly Slater | Ganó en Pipeline pocos días antes de cumplir 50 años
cue-descanso | Dara Torres | Ganó tres platas olímpicas en la piscina a los 41 años
psi-estres | Richard Lazarus | Dijo que el estrés depende de cómo juzgamos lo que pasa y lo que podemos hacer
psi-estres | Robert Sapolsky | Estudió babuinos en Kenia durante décadas para saber qué hace el estrés en un cuerpo
psi-emociones | Robert Plutchik | Dibujó la rueda de las emociones, con sus colores y sus opuestos
psi-emociones | Marc Brackett = en:Marc Brackett | Llevó a miles de escuelas un método para nombrar emociones
gen-empatia | Carl Rogers | Puso la empatía en el centro de la terapia
gen-empatia | Mary Gordon = en:Mary Gordon (child advocate) | Lleva un bebé al aula para que los niños aprendan empatía
gen-perdonar | Eva Mozes Kor | Sobrevivió a Auschwitz de niña, y perdonó en público
gen-perdonar | Immaculée Ilibagiza | Se escondió tres meses del genocidio de Ruanda, y perdonó a quienes mataron a su familia
gen-duelo | Joan Didion | Contó el año que siguió a la muerte de su marido en un libro que acompaña a millones
gen-duelo | C. S. Lewis | Anotó día a día el duelo por su mujer, y al principio lo publicó con otro nombre
gen-mesa | Madame Geoffrin = Marie-Thérèse Rodet Geoffrin | La Ilustración cenaba en su casa: los lunes, artistas; los miércoles, escritores
gen-mesa | Gertrude Stein | Picasso, Matisse y Hemingway se conocieron en su sala
cue-fuego | Ray Mears | Enseñó en televisión cómo hacen fuego los pueblos que nunca lo olvidaron
cue-fuego | Ötzi | Llevaba brasas y hongo yesquero por los Alpes hace más de 5.000 años
cue-levantar | Lillian Moller Gilbreth | Estudió cómo nos movemos al trabajar, para que canse menos
cue-levantar | Wojciech Jastrzębowski | Le puso nombre a la ergonomía en 1857: una ciencia para trabajar sin desgastarse
cue-defensa | Edith Garrud | Enseñó jujutsu a las sufragistas para que pudieran protegerse
cue-defensa | Imi Lichtenfeld | Creó el krav maga con lo que funcionaba en las peleas de la calle
cue-nudos | Clifford Warren Ashley = en:Clifford Warren Ashley | Reunió casi cuatro mil nudos en un solo libro
cue-nudos | Karl Prusik = en:Karl Prusik | Inventó el nudo con el que los escaladores suben por una cuerda
cue-equilibrio | Bill Dan = en:Bill Dan | Pone piedras en equilibrio una sobre otra, sin nada más que paciencia
cue-equilibrio | Mary Tinetti = en:Mary Tinetti | Mostró que muchas caídas de los mayores se pueden prever y evitar
cue-comba | Zorawar Singh = en:Zorawar Singh (jump-rope athlete) | Batió récords saltando la cuerda con patines puestos
cue-comba | Ashrita Furman = en:Ashrita Furman | Tiene cientos de récords raros, varios con la cuerda de saltar
cue-movilidad | Johanna Quaas | Fue la gimnasta en activo de más edad, a los 86 años
cue-movilidad | Moshé Feldenkrais | Se lesionó la rodilla, y creó un método para volver a aprender a moverse
cue-caminar | Grandma Gatewood = en:Grandma Gatewood | Recorrió sola el sendero de los Apalaches a los 67 años, en zapatillas
cue-caminar | Peace Pilgrim = en:Peace Pilgrim | Caminó más de 40.000 km por Estados Unidos en favor de la paz
cue-caer | Vesna Vulović | Sobrevivió a la caída más alta sin paracaídas: 10.160 metros
cue-caer | Juliane Koepcke | Cayó 3.000 metros atada a su asiento, y salió caminando de la selva`,
};

// The interview: what it asks, how it decides the next question and how it reads free text.
// Nothing here touches the page, so it also runs in Node (see check.mjs). There is no AI and nothing leaves the browser.
//
// Each topic: id | how likely a person is to say yes (a guess, 0-1, only used to order the questions) | question | skills.
// Every skill belongs to exactly one topic.
const TOPICS = `
idiomas | .5 | ¿Hablas otro idioma además del español? | ingles frances italiano portugues aleman mandarin japones senas interpretacion
cocina | .55 | ¿Cocinas? | cocina parrilla nutricion panaderia reposteria
gente | .6 | ¿Se te da bien la gente? | gente amistad escuchar pareja
fuerza | .4 | ¿Entrenas fuerza o algún deporte de combate? | pesas calistenia boxeo jiujitsu esgrima
computo | .4 | ¿Haces cosas con una computadora que otros no saben hacer? | programacion datos ia sistemas nube redes seguridad reparacion mecanografia
instrumento | .35 | ¿Cantas o tocas algún instrumento? | canto guitarra piano bateria bajo violin viento
sociedad | .4 | ¿Te gusta entender por qué la gente y los países son como son? | psicologia filosofia historia economia geografia derecho
aire | .45 | ¿Te gusta viajar o dormir lejos de la ciudad? | viajar senderismo acampar orientacion supervivencia montana pesca
negocio | .35 | ¿Has vendido algo o montado un negocio? | vender negociar emprender
dinero | .5 | ¿Llevas las cuentas de tu dinero? | finanzas inversion
cargo | .4 | ¿Otras personas han dependido de tu trabajo? | liderazgo proyectos ensenar
imagen | .35 | ¿Dibujas, pintas o diseñas? | dibujo pintura diseno animacion modelado caligrafia
camara | .4 | ¿Ves cine con atención, o haces fotos y videos? | cine fotografia video
publico | .35 | ¿Te atreves a hablar frente a un grupo? | oratoria narrar debate humor actuacion
manos | .35 | ¿Arreglas las cosas en lugar de llamar a alguien? | electricidad fontaneria mecanica carpinteria soldadura cerrajeria
cuidado | .45 | ¿Cuidas de una casa, de una persona o de un animal? | hogar crianza cuidar animales huerto
juegos | .5 | ¿Hay algún juego que te tomes en serio? | videojuegos ajedrez cubo magia billar malabares memoria
aguante | .4 | ¿Corres, nadas o pedaleas? | correr natacion ciclismo remo yoga
equipo | .4 | ¿Practicas algún deporte de pelota o de puntería? | futbol baloncesto beisbol tenis arco
baile | .35 | ¿Bailas? | salsa tango urbano
volante | .55 | ¿Sabes manejar? | conducir moto navegar
escribir | .35 | ¿Escribes, aunque nadie lo lea? | diario escritura poesia
caracter | .45 | ¿Has trabajado en tu carácter a propósito? | autocontrol limites meditacion
musica | .35 | ¿La música es para ti algo más que un fondo? | escucha teoria composicion produccion dj
ciencia | .3 | ¿Lees por gusto sobre la naturaleza o el universo? | biologia astronomia paleontologia botanica quimica fisica
numeros | .25 | ¿Te llevas bien con los números? | matematicas estadistica
gusto | .35 | ¿La gente se fija en cómo te vistes o en cómo tienes tu casa? | estilo interiores arte
bebida | .3 | ¿Preparas o catas bebidas? | cafe cocteleria cata fermentacion
taller | .25 | ¿Fabricas objetos? | costura electronica impresion3d modelismo alfareria
riesgo | .2 | ¿Has probado algún deporte de tabla, de altura o bajo el agua? | surf patinaje escalada buceo apnea
ayuda | .25 | ¿Sabrías ayudar a un desconocido en una emergencia, o ayudas en alguna causa? | medicina voluntariado
intimidad | .5 | ¿Quieres incluir tu intimidad? | seduccion consentimiento hablarsexo placer saludsexual fertilidad suelopelvico parto
`.trim().split("\n").map((line) => {
  const [id, base, ask, skills] = line.split("|").map((t) => t.trim());
  return { id, base: Number(base), ask, skills: skills.split(" "), private: id === "intimidad" };
});

// ---------------------------------------------------------------- which question comes next
// Each topic has a probability of "yes". It starts at its base and moves with the answers: skills are connected, so
// knowing one makes its neighbours more likely and a "no" makes them less likely. The next question is the one worth
// most: likely to find something, and hard to predict. It stops when what is left is probably a "no". When most of
// the neighbours of a skill are known, it stops asking and guesses.
const LIMIT = 24, LEAST = 10, WORTH = 0.77; // most and fewest questions in the first round, and when one is worth asking
function oracle(skills, links, levelOf, quiz) {
  const topicOf = {}, near = {};
  for (const t of TOPICS) for (const id of t.skills) topicOf[id] = t;
  for (const s of skills) near[s.id] = [];
  for (const { a, b } of links) { near[a]?.push(b); near[b]?.push(a); }
  const asked = (t) => t.id in quiz.answers, told = (id) => id in quiz.guesses || (topicOf[id] && asked(topicOf[id]));
  const pull = (id) => near[id].reduce((sum, o) => sum + (levelOf(o) ? 0.3 + 0.1 * levelOf(o) : told(o) ? -0.12 : 0), 0);
  const chance = (t) => {
    if (t.skills.some((id) => levelOf(id))) return 0.3; // the map already has something here, so it can wait
    const push = t.skills.reduce((sum, id) => sum + near[id].filter((o) => topicOf[o] !== t).reduce((v, o) => v + (levelOf(o) ? 0.22 : told(o) ? -0.04 : 0), 0), 0);
    return 1 / (1 + Math.exp(-(Math.log(t.base / (1 - t.base)) + Math.max(-1.8, Math.min(1.8, push)))));
  };
  const doubt = (p) => -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
  const left = () => TOPICS.filter((t) => !asked(t) && !t.private).map((t) => ({ t, score: doubt(chance(t)) * 0.5 + chance(t) })).sort((x, y) => y.score - x.score);
  const secret = () => TOPICS.find((t) => t.private && !asked(t));

  function guess() {
    const sure = (id) => { const about = near[id].filter((o) => levelOf(o) || told(o)); return about.filter(levelOf).length / (about.length + 1); };
    const best = skills.filter((s) => !levelOf(s.id) && !told(s.id) && topicOf[s.id] && !topicOf[s.id].private && near[s.id].filter(levelOf).length > 1)
      .map((s) => ({ id: s.id, worth: sure(s.id) * pull(s.id) })).sort((x, y) => y.worth - x.worth)[0];
    return best && sure(best.id) > 0.55 && best.worth > 0.5 ? best.id : null;
  }
  function next(more) { // more: the person asked to go on after the first round
    const n = Object.keys(quiz.answers).length, hunch = n > 3 && n - (quiz.lastGuess ?? 0) > 2 ? guess() : null;
    if (hunch) return { type: "guess", id: hunch };
    const [best] = left(), over = !more && (n >= LIMIT || (n >= LEAST && (!best || best.score < WORTH)));
    if (best && !over) return { type: "topic", topic: best.t };
    return secret() ? { type: "topic", topic: secret() } : { type: "text" };
  }
  return { next, remaining: () => TOPICS.filter((t) => !asked(t)).length, order: (t) => [...t.skills].sort((a, b) => !!levelOf(b) - !!levelOf(a) || pull(b) - pull(a)) };
}

// ---------------------------------------------------------------- reading what someone types
const plain = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9+#]+/g, " ").trim();
// Other ways to say a skill of the catalogue.
const ALSO = `
programacion: programar, codear, desarrollo web, desarrollo de software, hacer paginas web, hacer apps, python, javascript, java
datos: sql, bases de datos, analisis de datos | ia: inteligencia artificial, prompts, chatgpt | nube: servidores, linux, aws, azure
seguridad: hacking, hackear, seguridad informatica | reparacion: reparar computadoras, armar computadoras, arreglar computadoras | mecanografia: escribir rapido, teclear
ingles: english | senas: lenguaje de senas, senas | interpretacion: traducir, traduccion | oratoria: hablar en publico, exponer | narrar: cuentacuentos, contar cuentos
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
ensenar: dar clases, docencia, tutorias | proyectos: gestion de proyectos, scrum | hogar: limpiar, ordenar la casa, lavar | crianza: cuidar ninos, criar hijos | cuidar: enfermeria, cuidar ancianos
animales: perros, adiestrar perros, mascotas, gatos | escritura: escribir, escribir cuentos | poesia: escribir poemas, poemas | diario: escribir un diario, journaling | voluntariado: ayudar a otros
escuchar: dar consejos | gente: hacer amigos, socializar, hablar con la gente | autocontrol: disciplina, paciencia | medicina: primeros auxilios, rcp | psicologia: terapia
matematicas: mates, algebra, calculo | derecho: leyes | biologia: evolucion | paleontologia: dinosaurios | astronomia: estrellas, telescopio | videojuegos: jugar videojuegos, gaming, juegos de video
magia: trucos de magia, cartas | cubo: rubik, cubo rubik | modelismo: maquetas, figuras, warhammer | seduccion: ligar, coquetear, conquistar | placer: sexo
`.replaceAll("\n", "|").split("|").map((t) => t.split(":")).filter((t) => t.length === 2).map(([id, names]) => [id.trim(), names.split(",").map(plain)]);
// Which part of the body a new skill belongs to, by the words in it. First match wins; the person can change it.
const HINTS = [
  ["oidos", /\b(toco|tocar|arpa|ukelele|acordeon|marimba|cello|musica\w*|cancion\w*|sonido|podcast\w*)\b/], ["boca", /\b(hablo|hablar|idioma|ruso|coreano|arabe|latin|griego|holandes|hebreo|locucion|voz|imitar|vender)\b/],
  ["estomago", /\b(cocin\w*|comida|sushi|pasta|pizza|tacos|queso|chocolate|salsas|bebida\w*|te)\b/], ["piernas", /\b(bail\w*|danza|ballet|patin\w*|volei\w*|saltar|manejo|camion|tractor|caballo|equitacion|esqui\w*)\b/],
  ["brazos", /\b(karate|taekwondo|muay|mma|lucha|golf|padel|ping|lanz\w*|entren\w*|fuerza|rugby|softbol)\b/], ["pulmones", /\b(respir\w*|resistencia|silb\w*|triatlon|maraton)\b/],
  ["ojos", /\b(dise\w*|foto\w*|video\w*|maquilla\w*|peina\w*|tatua\w*|observ\w*|aves|mapas|estampado|graffiti|grabado)\b/], ["destreza", /\b(juego|jugar|domino|poker|origami|tejer|tejo|crochet|bordar|bordado|unas|nudos|cartas|dardos)\b/],
  ["oficios", /\b(arregl\w*|repar\w*|constru\w*|instal\w*|fabric\w*|hacer|hago|herr\w*|albanil\w*|pintar casas|cuero|vidrio|jabon\w*|velas|podar)\b/], ["pies", /\b(viaj\w*|explor\w*|caza|cazar|cueva\w*|campo|ruta\w*)\b/],
  ["corazon", /\b(cuid\w*|acompan\w*|amor|perdon\w*|rezar|oracion|empatia|ninos|abuel\w*)\b/], ["hombros", /\b(dirig\w*|administr\w*|organi\w*|negoci\w*|contab\w*|impuestos|trabajo)\b/], ["pelvis", /\b(sexo|sexual\w*|intim\w*|erotic\w*)\b/],
];
const OPENING = /^(yo|tambien|ademas|y|se|puedo|me gusta|me gustan|me encanta|se me da bien|se me dan bien|soy bueno en|soy buena en|soy bueno con|soy buena con|hago|hacer|toco|tocar|hablo|hablar|practico|juego|jugar|estudio|entreno|un poco de|algo de|a|al|el|la|los|las|un|una|de|en)\s+/;
const SMALL = new Set(["de", "del", "la", "el", "los", "las", "y", "en", "a", "con"]);

function near1(a, b) { // the same word with a typing mistake or two
  if (a === b) return true;
  const most = a.length > 7 ? 2 : a.length > 4 ? 1 : 0; if (!most || Math.abs(a.length - b.length) > most) return false;
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const now = [i]; for (let j = 1; j <= b.length; j++) now[j] = Math.min(now[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] !== b[j - 1])); row = now; }
  return row[b.length] <= most;
}
function findSkill(phrase, skills) { // the skill of the map someone means, or null
  const forms = [plain(phrase)]; for (let t = forms[0]; OPENING.test(t);) forms.push((t = t.replace(OPENING, "")));
  const names = skills.flatMap((s) => [[s.id, plain(s.name)], ...ALSO.filter(([id]) => id === s.id).flatMap(([, more]) => more.map((n) => [s.id, n]))]);
  for (const same of [(a, b) => a === b, near1]) for (const t of forms) { const hit = names.find(([, n]) => same(t, n)); if (hit) return hit[0]; }
  return null;
}
function readSkills(text, skills) { // "toco ukelele, hablo ruso" -> [{ name, region, known }]
  const out = [];
  for (const piece of text.split(/[\n,;.•]+/).flatMap((t) => { const two = t.split(/\s+(?:y|e)\s+/); return two.length > 1 && two.some((x) => findSkill(x, skills)) ? two : [t]; })) {
    let words = piece.trim().replace(/\s+/g, " ").split(" ").filter(Boolean); if (!words.length) continue;
    const known = findSkill(piece, skills), flat = plain(piece), region = HINTS.find(([, r]) => r.test(flat))?.[0] ?? "cerebro";
    for (;;) { const lead = plain(words.join(" ")).match(OPENING); if (!lead) break; const n = lead[1].split(" ").length; if (n >= words.length) break; words = words.slice(n); }
    while (words.length > 1 && SMALL.has(plain(words.at(-1)))) words.pop();
    const name = (words[0]?.[0] ?? "").toUpperCase() + words.join(" ").slice(1, 28);
    if (plain(name).length > 1 && !out.some((o) => (known ? o.known === known : plain(o.name) === plain(name)))) out.push({ name, region, known });
  }
  return out.slice(0, 20);
}
if (typeof module !== "undefined") module.exports = { TOPICS, oracle, readSkills, findSkill };

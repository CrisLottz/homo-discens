// The interview: what it asks, how it decides the next question and how it reads free text.
// Nothing here touches the page, so it also runs in Node (see check.mjs). There is no AI and nothing leaves the browser.
//
// Each topic: id, how likely a person is to say yes (a guess, 0-1, only used to order the questions), skills.
// Every skill of the body belongs to exactly one topic. A topic can also ask about skills of a branch, such as Programming:
// they left the body when their branch was written, and people still know them. The questions themselves are in src/lang/.
const TOPICS = `
idiomas .5 otralengua espanol ingles frances italiano portugues aleman mandarin japones senas interpretacion
cocina .55 cocina parrilla nutricion panaderia reposteria conservar
gente .6 gente amistad escuchar pareja gen-vecinos gen-mesa
conversar .5 gen-conversacion gen-preguntar gen-lenguaje gen-agradecer gen-disculpa gen-pedir
sentir .45 psi-emociones gen-empatia gen-perdonar gen-duelo psi-estres psi-habitos
fuerza .4 pesas calistenia boxeo jiujitsu esgrima cue-defensa
mover .5 cue-caminar cue-movilidad cue-equilibrio cue-respirar cue-descanso cue-caer cue-levantar
computo .5 digital programacion datos ia sistemas nube redes seguridad reparacion mecanografia
instrumento .35 instrumento ritmo canto guitarra piano bateria bajo violin viento
sociedad .4 psicologia filosofia historia economia geografia derecho
aire .45 viajar senderismo acampar orientacion supervivencia montana pesca
negocio .35 vender negociar emprender
dinero .5 finanzas inversion
cargo .4 liderazgo proyectos ensenar
imagen .35 dibujo pintura diseno animacion modelado caligrafia
camara .4 cine fotografia video
publico .35 oratoria narrar debate humor actuacion
manos .4 arreglar herramientas electricidad fontaneria mecanica carpinteria soldadura cerrajeria
cuidado .45 hogar cuidar animales huerto gen-padres
hijos .4 crianza buenpadre buenamadre
infancia .5 jugar lanzar trepar cue-comba
juegos .5 videojuegos ajedrez cubo magia billar malabares memoria
aguante .4 correr natacion ciclismo remo yoga
equipo .4 futbol baloncesto beisbol tenis arco
baile .4 bailar salsa tango urbano
volante .55 conducir moto navegar
lectura .5 leer mirar raices fil-asombro fil-cambiar
escribir .4 letra diario escritura poesia len-propia
caracter .45 autocontrol limites meditacion rel-silencio
ser .35 masculinidad caballerosidad feminidad sororidad
musica .35 escucha teoria composicion produccion dj
naturaleza .4 plantas estrellas cue-tiempo cue-fuego cue-nudos
ciencia .3 biologia astronomia paleontologia botanica quimica fisica
numeros .4 cuentas matematicas estadistica
gusto .35 estilo interiores arte
bebida .3 cafe cocteleria cata fermentacion
taller .3 costura tejer electronica impresion3d modelismo alfareria
riesgo .2 surf patinaje escalada buceo apnea
ayuda .3 auxilios sal-emergencia voluntariado medicina
intimidad .5 seduccion consentimiento hablarsexo placer saludsexual fertilidad suelopelvico parto
`.trim().split("\n").map((line) => {
  const [id, base, ...skills] = line.split(" ");
  return { id, base: Number(base), skills, private: id === "intimidad" };
});

// ---------------------------------------------------------------- which question comes next
// Each topic has a probability of "yes". It starts at its base and moves with the answers: skills are connected, so
// knowing one makes its neighbours more likely and a "no" makes them less likely. The next question is the one worth
// most: likely to find something, and hard to predict. It stops when what is left is probably a "no". When most of
// the neighbours of a skill are known, it stops asking and guesses.
const interviewed = () => LEAVES.filter((s) => TOPICS.some((t) => t.skills.includes(s.id))); // the skills of the branches it asks about
function interview(skills, links, levelOf, quiz) { // the skills of the body and those, with every connection between them
  const all = [...skills, ...interviewed()], here = new Set(all.map((s) => s.id));
  return oracle(all, [...links, ...LEAF_LINKS.filter((c) => here.has(c.a) && here.has(c.b))], levelOf, quiz);
}
const LIMIT = 24, LEAST = 10, WORTH = 0.77; // most and fewest questions in the first round, and when one is worth asking
function oracle(skills, links, levelOf, quiz) {
  const here = new Set(skills.map((s) => s.id)), topics = TOPICS.map((t) => ({ ...t, skills: t.skills.filter((id) => here.has(id)) })); // without the skills of the other figure
  const topicOf = {}, near = {};
  for (const t of topics) for (const id of t.skills) topicOf[id] = t;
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
  const left = () => topics.filter((t) => !asked(t) && !t.private).map((t) => ({ t, score: doubt(chance(t)) * 0.5 + chance(t) })).sort((x, y) => y.score - x.score);
  const secret = () => topics.find((t) => t.private && !asked(t));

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
  return { next, remaining: () => topics.filter((t) => !asked(t)).length, topic: (id) => topics.find((t) => t.id === id), order: (t) => [...t.skills].sort((a, b) => !!levelOf(b) - !!levelOf(a) || pull(b) - pull(a)) };
}

// ---------------------------------------------------------------- reading what someone types
// People mix languages, so a skill is recognized by its name in any of them; how the rest is read depends on the one in use.
const plain = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9+#]+/g, " ").trim();
const mineFirst = () => [TONGUE, ...Object.keys(LANG).filter((c) => c !== TONGUE)].map((c) => LANG[c]);
const ALSO = {}; // other ways to say each skill, by language: ALSO.en.cocina = ["cook"]
const also = (code) => (ALSO[code] ??= Object.fromEntries(LANG[code].also.replaceAll("\n", "|").split("|").map((t) => t.split(":")).filter((t) => t.length === 2).map(([id, names]) => [id.trim(), names.split(",").map(plain)])));
let NAMES = null;
const names = () => (NAMES ??= Object.keys(LANG).flatMap((code) => ALL.flatMap(({ id }) => { const [name] = texts(code).skills[id]; return [...["hombre", "mujer"].map((f) => plain(forFigure(name, f))), ...(also(code)[id] ?? [])].map((n) => [id, n, code]); }).concat(LEAVES.flatMap(({ id, key: own, field }) => { const t = fieldTexts(field, code); return [...["hombre", "mujer"].map((f) => forFigure(t.skills[own].name, f)), ...(t.also[own] ?? [])].map((n) => [id, plain(n), code]); }))));

function near1(a, b) { // the same word with a typing mistake or two
  if (a === b) return true;
  const most = a.length > 7 ? 2 : a.length > 4 ? 1 : 0; if (!most || Math.abs(a.length - b.length) > most) return false;
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const now = [i]; for (let j = 1; j <= b.length; j++) now[j] = Math.min(now[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] !== b[j - 1])); row = now; }
  return row[b.length] <= most;
}
function findSkill(phrase, skills) { // the skill of the map someone means, or null
  const forms = new Set([plain(phrase)]), here = new Set(skills.map((s) => s.id)); // the phrase, and what is left without "I play", "I can"...
  for (const { opening } of mineFirst()) for (let t = plain(phrase); opening.test(t);) forms.add((t = t.replace(opening, "")));
  const own = skills.map((s) => [s.id, plain(s.name), TONGUE]), all = [...own, ...names().filter(([id]) => here.has(id))], mine = all.filter(([, , code]) => code === TONGUE);
  for (const [list, same] of [[mine, (a, b) => a === b], [all, (a, b) => a === b], [mine, near1]]) for (const t of forms) { const hit = list.find(([, n]) => same(t, n)); if (hit) return hit[0]; }
  return null;
}
function readSkills(text, skills) { // "I play the ukulele, I speak Frisian" -> [{ name, region, known }]
  const out = [], joint = new RegExp(`\\s+(?:${mineFirst().flatMap((l) => l.joints).join("|")})\\s+`, "i");
  for (const piece of text.split(/[\n,;.•]+/).flatMap((t) => { const two = t.split(joint); return two.length > 1 && two.some((x) => findSkill(x, skills)) ? two : [t]; })) {
    let words = piece.trim().replace(/\s+/g, " ").split(" ").filter(Boolean); if (!words.length) continue;
    const known = findSkill(piece, skills), flat = plain(piece), region = mineFirst().flatMap((l) => l.hints).find(([, r]) => r.test(flat))?.[0] ?? "cerebro";
    for (;;) { const lead = plain(words.join(" ")).match(T.opening); if (!lead) break; const n = lead[1].split(" ").length; if (n >= words.length) break; words = words.slice(n); }
    while (words.length > 1 && T.small.includes(plain(words.at(-1)))) words.pop();
    const name = (words[0]?.[0] ?? "").toUpperCase() + words.join(" ").slice(1, 28);
    if (plain(name).length > 1 && !out.some((o) => (known ? o.known === known : plain(o.name) === plain(name)))) out.push({ name, region, known });
  }
  return out.slice(0, 20);
}

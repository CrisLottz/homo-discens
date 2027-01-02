// Checks the catalogue, its languages, the map and the interview without opening a browser:
//   node check.mjs
// The last part plays the interview with invented people and says how much of what they know it finds.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { load } from "./load.mjs";

const d = load(), { ALL, ALL_LINKS, REGIONS, TOPICS, LANG, FIGURES, PLACE, HUBS, FIELDS, BRANCHES, written, LEAVES, LEAF_LINKS, PLANE, interview, readSkills, climb } = d, figures = Object.keys(FIGURES);
const ids = new Set(ALL.map((s) => s.id)), byId = Object.fromEntries(ALL.map((s) => [s.id, s])), wrong = [];
const expect = (ok, what) => { if (!ok) wrong.push(what); };

// ---- catalogue
expect(ids.size === ALL.length, "repeated skill id");
for (const s of ALL) { expect(PLACE[s.id], `${s.id}: no place on the map, run layout.mjs`); expect(s.rank >= 1 && s.rank <= 5, `${s.id}: how specialized is it, 1 to 5?`); }
for (const s of ALL.filter((x) => x.twin)) expect(byId[s.twin]?.only && byId[s.twin].only !== s.only && byId[s.twin].region === s.region, `${s.id}: its twin is not a skill of the other figure in the same part of the body`);
const [men, women] = figures.map((f) => d.of(f));
expect(men.skills.length === women.skills.length && men.links.length === women.links.length, "the two figures don't have as many skills and connections");
const pairs = ALL_LINKS.map((c) => [c.a, c.b].sort().join(" "));
for (const c of ALL_LINKS) expect(ids.has(c.a) && ids.has(c.b), `bad link: ${c.a} ${c.b}`);
expect(new Set(pairs).size === pairs.length, "repeated link");
for (const id of ids) expect(ALL_LINKS.some((c) => c.a === id || c.b === id), `${id}: connects with nothing on the sheet`);
const inTopics = TOPICS.flatMap((t) => t.skills);
for (const id of ids) expect(inTopics.filter((x) => x === id).length === 1, `${id}: must be in exactly one topic`);
for (const id of inTopics) expect(ids.has(id) || LEAVES.some((s) => s.id === id), `topic with unknown skill ${id}`);
for (const [name, f] of Object.entries(FIGURES)) for (const r of REGIONS) expect(f.anchors[r.id] && f.zones[r.id], `${name}: no ${r.id}`);

// ---- languages: the same keys, skills, links and topics in each one
// A feat is marked by whoever did it, so it has to happen while they are alive and today: not "centuries later", "you die for it" or "a monk like you" (#51).
const LATE = { en: /\b(?:centur(?:y|ies) (?:later|on)|(?:for|over) (?:a |\w+ )?(?:century|centuries|(?:a |\w+ )?(?:hundred|thousand) years)$|(?:hundred|thousand) years (?:later|ago)$|lasts? (?:for )?centuries|for generations$|forever|(?:and|you) die\b|after you (?:die|are gone)|(?:king|prince|monk|physician) like you)/i,
  es: /(?:siglos? después|(?:durante|dura|más de) (?:\S+ )?(?:siglos?|mil años|cien años)$|mil años después|para siempre|\bmueres\b|al morir|ya no estás|(?:rey|príncipe|monje|médico) como tú)/i };
// Real people: what they did in 10 to 110 letters and with no full stop, each with an article of their own, and as many in every language.
function cast(two, english, say) {
  expect(two.length >= 2 && new Set(two.map((p) => p.url)).size === two.length, say("needs two real people")); expect(two.length === english.length, say("has other people than in English"));
  for (const p of two) expect(p.name && p.did?.length > 9 && p.did.length <= 110 && !p.did.endsWith("."), say(`${p.name}: what they did, in 10 to 110 letters and with no full stop`));
}
const shape = (v) => (Array.isArray(v) ? `[${v.length}]` : v && typeof v === "object" && !(v instanceof RegExp) ? `{${Object.keys(v).sort().map((k) => k + shape(v[k])).join()}}` : typeof v);
for (const [code, lang] of Object.entries(LANG)) {
  const { skills, links, people } = d.texts(code), say = (what) => `${code}: ${what}`;
  for (const part of Object.keys(LANG.en)) if (!["hints", "small", "joints"].includes(part)) expect(shape(lang[part]) === shape(LANG.en[part]), say(`"${part}" doesn't have the keys of the English one`));
  expect(Object.keys(skills).length === ids.size, say("not as many skills as the catalogue"));
  for (const id of ids) { const [name, role, tests] = skills[id] ?? []; expect(name && role && tests?.length === 5 && tests.every(Boolean), say(`${id} needs a name, a role and five tests`)); }
  // A skill of the body has feats and people, like the ones of the branches. Only the ones on their way to a branch not yet written can wait for it.
  for (const id of ids) { const feats = skills[id]?.[3] ?? [], two = people[id] ?? [], waits = d.WAITING.includes(id);
    expect(waits ? !feats.length && !two.length : feats.length === 2 && feats.every(Boolean), say(`${id} needs two feats${waits ? " only when its branch is written" : ""}`)); if (waits) continue;
    cast(two, d.texts("en").people[id] ?? [], (what) => say(`${id}, ${what}`)); for (const feat of feats) expect(!LATE[code]?.test(feat), say(`nobody alive can mark this feat of ${id}: "${feat}"`));
    for (const f of figures) expect(d.forFigure(skills[id][0], f).length <= 34, say(`the name of ${id} is too long for the map`)); }
  expect(Object.keys(people).every((id) => ids.has(id)), say("people for a skill that isn't on the body"));
  for (const { a, b } of ALL_LINKS) expect(links[`${a} ${b}`], say(`no reason for ${a} ${b}`));
  expect(Object.keys(links).length === ALL_LINKS.length, say("a connection that is not in English"));
  for (const t of TOPICS) expect(lang.topics[t.id], say(`no question for ${t.id}`));
  for (const f of figures) for (const text of [...Object.values(skills).flat(2).filter(Boolean), ...Object.values(lang.topics)]) expect(!/[{}]/.test(d.forFigure(text, f)), say(`a brace is left in "${text}"`));
}
for (const file of [...readdirSync(new URL("src/", import.meta.url)), ...readdirSync(new URL("src/fields/", import.meta.url)).map((n) => "fields/" + n)].filter((n) => /^[^.]+\.js$/.test(n))) // no sentence outside src/lang/ and the texts of src/fields/
  expect(!/[áéíóúñ¿¡]/i.test(readFileSync(new URL("src/" + file, import.meta.url), "utf8")), `src/${file}: text that belongs in src/lang/`);

// ---- the open plane: thirty fields, each with its place and its engraving, and the branches already written
expect(FIELDS.length === 30 && new Set(FIELDS.map((f) => f.id)).size === 30, "there must be thirty fields");
for (const f of FIELDS) {
  expect(ids.has(f.root) && !byId[f.root].only, `${f.id}: grows from ${f.root}, which isn't a skill of both figures`);
  expect(PLANE?.fields[f.id], `${f.id}: no place on the plane, run plane-map.mjs`);
  expect(existsSync(new URL(`assets/ascensions/${f.id}.webp`, import.meta.url)), `${f.id}: no engraving in assets/ascensions/`);
  for (const code of Object.keys(LANG)) expect(LANG[code].fields?.[f.id]?.length === 4 && LANG[code].fields[f.id].every(Boolean), `${code}: ${f.id} needs a name, an ascension, an author and a reason`);
}
const leaves = new Set(LEAVES.map((s) => s.id)), icons = new Set(LEAVES.map((s) => s.icon));
expect(leaves.size === LEAVES.length && ![...leaves].some((id) => ids.has(id)), "repeated id in a branch");
expect(icons.size === LEAVES.length, "two skills of the branches share an icon");
const across = LEAF_LINKS.map((c) => [c.a, c.b].sort().join(" ")); for (const l of across.filter((l, i) => across.indexOf(l) !== i)) expect(false, `${l}: the same connection in two branches`);
for (const [id, branch] of Object.entries(BRANCHES)) {
  const own = LEAVES.filter((s) => s.field === id).map((s) => s.key), boughs = Object.keys(branch.boughs), real = (x) => (x.startsWith("*") ? ids.has(x.slice(1)) || LEAVES.some((s) => s.id === x.slice(1) && s.field !== id) : own.includes(x)), en = branch.en.links.trim().split("\n").map((l) => l.split(" ").slice(0, 2).join(" "));
  expect(FIELDS.some((f) => f.id === id), `${id}: not one of the fields`);
  if (written(id)) expect(Object.values(branch.kinds).flat().sort().join() === [...boughs].sort().join(), `${id}: each bough must be of one kind`);
  for (const [bough, guests] of Object.entries(branch.guests ?? {})) for (const s of guests) expect(boughs.includes(bough) && ids.has(s) && !byId[s].only && Object.values(branch.guests).flat().filter((x) => x === s).length === 1, `${id}: ${s} can't be a guest of "${bough}"`);
  for (const s of branch.kept ?? []) expect(own.includes(s), `${id}: ${s} keeps its old id and isn't in any bough`);
  for (const s of own) { expect(PLANE.fields[id].skills?.[LEAVES.find((x) => x.field === id && x.key === s).id], `${id}: ${s} has no place, run plane-map.mjs`); expect(en.some((l) => l.split(" ").includes(s)), `${id}: ${s} connects with nothing`); }
  expect(new Set(en.map((l) => l.replaceAll("*", "~").split(" ").sort().join(" "))).size === en.length, `${id}: repeated link`);
  for (const l of en) expect(l.split(" ").every(real) && !l.startsWith("*"), `${id}: bad link "${l}"`);
  for (const l of en) for (const x of l.split(" ")) expect(!byId[x.slice(1)]?.only || !x.startsWith("*"), `${id}: "${l}" reaches a skill that only one of the figures has`);
  for (const code of Object.keys(LANG)) {
    const say = (what) => `${id}, ${code}: ${what}`, mine = branch[code]; if (!mine) { expect(false, say("not translated")); continue; }
    const { skills, links, also, people } = d.fieldTexts(id, code), names = Object.values(skills).map((s) => s.name);
    expect(Object.keys(skills).sort().join() === [...own].sort().join(), say("not the same skills")); expect(new Set(names).size === names.length, say("two skills with the same name"));
    for (const s of own) { const t = skills[s] ?? {}; expect(t.name && t.role && t.tests?.length === 5 && t.tests.every(Boolean) && t.feats?.length === 2 && t.feats.every(Boolean), say(`${s} needs a name, a role, five tests and two feats`)); expect(d.forFigure(t.name ?? "", "hombre").length <= 34, say(`the name of ${s} is too long for the map`)); }
    expect(Object.keys(links).sort().join() === [...en].sort().join() && Object.values(links).every(Boolean), say("not the same connections"));
    expect(Object.keys(also).every((s) => own.includes(s)), say("other names for a skill that isn't there"));
    // Real people: two for each skill and, in a branch already written, two more for its ascension.
    const famous = [...own, ...(written(id) ? ["@"] : [])];
    expect(Object.keys(people).every((s) => famous.includes(s)), say("people for a skill that isn't there"));
    for (const s of famous) cast(people[s] ?? [], d.fieldTexts(id, "en").people[s] ?? [], (what) => say(`${s}, ${what}`));
    if (written(id)) expect(boughs.every((b) => mine.boughs[b]?.length === 2) && mine.title && mine.summit.length === branch.summit.length && mine.summit.every((s) => s.length === 2), say("boughs, title or conditions missing"));
    for (const s of own) for (const feat of skills[s]?.feats ?? []) expect(!LATE[code]?.test(feat), say(`nobody alive can mark this feat of ${s}: "${feat}"`));
    for (const f of figures) for (const text of [mine.title ?? "", ...Object.values(skills).flatMap((s) => [s.name, s.role, ...s.tests, ...s.feats])]) expect(!/[{}]/.test(d.forFigure(text, f)), say(`a brace is left in "${text}"`));
  }
  for (const rule of branch.summit ?? []) for (const [, x] of rule.matchAll(/([\w-]+):\d/g)) expect(ids.has(x) || leaves.has(x), `${id}: unknown skill ${x} in "${rule}"`);
}

// ---- the ascensions: who reaches each one and who doesn't. `5*` is Master, `5-` is rusty and `*skill` grows on the body or in another branch.
// The guests of a branch live on the body with its prefix, so here they are called like the rest: `descanso` is cue-descanso
function ascend(field, people) {
  const idOf = Object.fromEntries([...LEAVES.filter((s) => s.field === field).map((s) => [s.key, s.id]), ...Object.values(BRANCHES[field].guests ?? {}).flat().map((id) => [id.replace(BRANCHES[field].prefix, ""), id])]);
  for (const [who, reaches, text] of people) {
    const map = Object.fromEntries([...text.matchAll(/(\*?)([a-z-]+) (\d)(\*?)(-?)/g)].map(([, plate, key, n, feat, old]) => { expect(plate ? ids.has(key) || leaves.has(key) : idOf[key], `${field}, ${who}: unknown skill ${key}`); return [plate ? key : idOf[key], { level: Number(n), ...(feat && { feats: [1] }), rusty: !!old }]; }));
    const steps = climb(field, (id) => map[id]), lit = steps.every((s) => s.ok);
    expect(lit === reaches, `ascension of ${field}, ${who}: ${lit ? "reached" : "missing " + steps.map((s, i) => (s.ok ? "" : BRANCHES[field].en.summit[i][0])).filter(Boolean).join(", ")}`);
  }
}
const base = "derecho 5 argumentacion 5 etica 4 romano 4 redaccion 4 doctrina 3 *escritura 3 *debate 3", wide = "constitucional 3 familia 3 datos 3";
ascend("leyes", [
  ["a justice of a supreme court", true, `${base} ${wide} penal 5* humanos 5 judicatura 5* apelaciones 5`],
  ["a professor who also argues before courts", true, `${base} ${wide} ambiental 5* humanos 5 laboral 3 colectivas 5* juicio 4`],
  ["a senior in-house lawyer who writes and teaches", true, `${base} datos 5* societario 5 laboral 3 consumo 3 comercio 3 cumplimiento 5*`],
  ["the same justice after years without judging", false, `${base} ${wide} penal 5* humanos 5 judicatura 5*-`],
  ["a great trial lawyer who never taught", false, `${base.replace("doctrina 3", "doctrina 1")} ${wide} penal 5* economico 5 victimas 5 humanos 5 juicio 5*`],
  ["one who only knows criminal law", false, `${base} penal 5* economico 5 victimas 5 penitenciario 5 juicio 5*`],
  ["a Master of a matter without a craft", false, `${base} ${wide} penal 5* humanos 5 juicio 5 interrogar 5`],
  ["an expert in everything, Master of nothing", false, `${base} ${wide} penal 5 humanos 5 juicio 5 apelaciones 5 judicatura 5`],
  ["a feat without the five tests", false, `${base} ${wide} penal 4* humanos 5 juicio 5*`],
  ["one whose two best matters are neighbours", false, `${base} ${wide} penal 5* economico 5 humanos 4 juicio 5*`],
  ["one with subjects in four boughs", true, `${base} constitucional 3 familia 3 penal 5* humanos 5 judicatura 5* apelaciones 5`],
  ["one with subjects in only three", false, `${base} constitucional 3 penal 5* humanos 5 judicatura 5* apelaciones 5`],
  ["the best paralegal of the country", false, "derecho 2 asistencia 5* procuracion 5 investigacion 4 redaccion 4 *escritura 3 familia 3"],
  ["a new graduate", false, "derecho 3 argumentacion 3 etica 2 romano 2 constitucional 2 penal 2 obligaciones 2 redaccion 2 *debate 3 *escritura 3"],
  ["nobody", false, ""],
]);
const core = "programacion 5 depuracion 5 algoritmos 4 etica 4 documentacion 4 docencia 3 *escritura 3 *ensenar 3";
ascend("computacion", [
  ["a kernel maintainer who writes and teaches", true, `${core} operativos 5* embebidos 5* redes 5 protocolos 4 cientifica 3 servidores 3 libre 5* revision 5`],
  ["a researcher in machine learning", true, `${core} compiladores 4 aprendizaje 5* neuronas 5* cientifica 5 gpu 4 ciencia 4 web 3 investigacion 5*`],
  ["a security researcher who presents her findings", true, `${core} ensamblador 5 operativos 4 protocolos 5* embebidos 5 criptografia 3 web 3 intrusion 5* inversa 5*`],
  ["the author of a game engine", true, `${core} arquitectura 4 motorjuego 5* graficos 5 gpu 5 audio 3 escritorio 3 controladores 3 bibliotecas 5*`],
  ["one who modernizes the mainframe of a bank", true, `${core} concurrencia 4 central 5* banca 5 bases 5 redes 3 servidores 3 legado 5*`],
  ["the same researcher after years without programming", false, `${core.replace("programacion 5", "programacion 5-")} compiladores 4 aprendizaje 5* neuronas 5* cientifica 5 gpu 4 ciencia 4 web 3 investigacion 5*`],
  ["a senior developer of a good company", false, `${core} servidores 5 web 4 datos 4 bases 4 sistemas 5 pruebas 4 entrega 4 redes 3 oficina 3`],
  ["a brilliant programmer who never taught or wrote", false, `${core.replace("documentacion 4 docencia 3", "documentacion 2")} operativos 5* embebidos 5* redes 5 cientifica 3 servidores 3 libre 5*`],
  ["one who only knows the web", false, `${core} web 5* servidores 5 accesibilidad 5 moviles 4 experiencia 5*`],
  ["a great system administrator who doesn't program", false, "programacion 2 terminal 5 administracion 5* redes 5 virtualizacion 5 nube 5 respaldos 5* documentacion 4"],
  ["a Master of a subject without a craft", false, `${core} operativos 5 embebidos 5* redes 5 cientifica 3 servidores 3 libre 5 revision 5`],
  ["one who never looked underneath", false, `${core} operativos 3 embebidos 5* redes 5 cientifica 3 servidores 3 libre 5*`],
  ["one whose two best subjects are neighbours", false, `${core} operativos 5 web 5* servidores 5 redes 3 datos 3 juegos 3 libre 5*`],
  ["a new graduate", false, "programacion 3 algoritmos 3 etica 1 versiones 3 operativos 2 datos 3 web 3 redes 2"],
  ["nobody", false, ""],
]);

const open = "conversacion 5 empatia 5 confianza 4 consolar 4 *escuchar 4 *limites 3 *voluntariado 3";
ascend("demas", [
  ["a nurse of the dying who trains volunteers", true, `${open} final 5* padres 5 vecinos 3 ceremonia 3 voluntarios 5* duelo 4`],
  ["a peacemaker in a divided city", true, `${open} distinto 5* vecinos 5 duelo 3 mesa 3 dialogo 5* conflictos 5`],
  ["an innkeeper whose table is always set", true, `${open} hospitalidad 5* mesa 5 vecinos 3 amistades 3 hotel 5*`],
  ["a social worker who knows every street", true, `${open} sinhogar 5* recienllegados 5 barrio 3 amistades 3 social 5*`],
  ["the same nurse, years after she stopped going", false, `${open} final 5*- padres 5 vecinos 3 ceremonia 3 voluntarios 5*`],
  ["the best host in town, who leaves when it hurts", false, `${open} fiesta 5* hielo 5 vecinos 3 eventos 5* mesa 5`],
  ["a carer who can't say no", false, `${open.replace("*limites 3", "*limites 1")} final 5* padres 5 vecinos 3 ceremonia 3 mayores 5*`],
  ["a brilliant talker who doesn't listen", false, `${open.replace("*escuchar 4", "*escuchar 2")} fiesta 5* amistades 5 vecinos 3 hielo 3 presentar 5*`],
  ["one who gave a fortune and talks to nobody", false, "conversacion 1 donar 5* ong 5* fondos 5 *voluntariado 3"],
  ["a sociologist who knows people from her books", false, `${open} sociologia 5* encuestas 5* campo 5 amistades 3 vecinos 3`],
  ["one who shines twice at the same moment", false, `${open} final 5* duelo 5 padres 4 vecinos 3 ceremonia 3 voluntarios 5*`],
  ["a feat without the five tests", false, `${open} final 4* padres 5 vecinos 3 ceremonia 3 voluntarios 5*`],
  ["someone who has never apologized, forgiven or comforted", false, `${open.replace("consolar 4", "consolar 1")} distinto 5* vecinos 5 duelo 3 mesa 3 dialogo 5*`],
  ["a good friend and neighbor", false, "conversacion 4 empatia 3 confianza 4 amistades 5 vecinos 4 fiesta 3 *escuchar 4"],
  ["nobody", false, ""],
]);
const care = "signos 5 emergencia 5 anatomia 5 fisiologia 4 diagnostico 5 bioetica 4 *escuchar 4 *gen-noticias 3 *ensenar 3";
ascend("salud", [
  ["a surgeon of hearts who also teaches", true, `${care} cardiologia 5* pediatria 5 dolor 3 sepsis 3 cardiaca 5* anestesia 4`],
  ["a nurse who changed how her hospital looks after the old", true, `${care} geriatria 5* demencias 5 podologia 3 sepsis 3 enfermeria 5* heridas 5`],
  ["a dentist who treats a whole valley", true, `${care} odontologia 5* oncologia 5 diabetes 3 pediatria 3 publica 5* higiene 5`],
  ["a midwife who opened a school", true, `${care} parteria 5* sepsis 5 hipertension 3 dolor 3 promotor 5* rural 5`],
  ["a village doctor who learned from the healers", true, `${care} tropical 5* pediatria 5 diabetes 3 dolor 3 rural 5* tradicional 4`],
  ["the same surgeon after years without operating", false, `${care} cardiologia 5* pediatria 5 dolor 3 sepsis 3 cardiaca 5*-`],
  ["a great surgeon who can't give bad news", false, `${care.replace("*gen-noticias 3", "*gen-noticias 1")} cardiologia 5* pediatria 5 dolor 3 sepsis 3 cardiaca 5*`],
  ["a brilliant specialist of a single organ", false, `${care} cardiologia 5* hipertension 5 neumologia 5 cardiaca 5*`],
  ["one whose two best parts are neighbours", false, `${care} cardiologia 5* hipertension 5 pediatria 4 dolor 3 sepsis 3 cardiaca 5*`],
  ["a great paramedic who never studied the sciences", false, `${care.replace("anatomia 5 fisiologia 4", "anatomia 3 fisiologia 2")} traumatologia 5* cardiologia 5 pediatria 3 sepsis 3 ambulancia 5*`],
  ["a researcher who never took a pulse", false, "anatomia 5 fisiologia 5 farmacologia 5* descubrimiento 5* oncologia 5* infectologia 5"],
  ["a feat without the five tests", false, `${care} geriatria 4* demencias 5 podologia 3 sepsis 3 enfermeria 5*`],
  ["someone who sells miracles", false, "herbolaria 5 divulgacion 4 signos 1 *escuchar 4 *ensenar 4"],
  ["a mother who knows what to do at night", false, "signos 3 emergencia 3 botiquin 4 pediatria 2 paciente 5 *escuchar 4"],
  ["nobody", false, ""],
]);
const labour = "constancia 5 descanso 4 plan 5 lesiones 4 aguante 5 limpio 4 equipo 3 *ensenar 4 *auxilios 3";
ascend("cuerpo", [
  ["a decathlete who became a coach", true, `${labour} combinadas 5* banca 5 estilos 3 voleibol 3 entrenador 5*`],
  ["a wheelchair racer who opened a club", true, `${labour} sillaveloz 5* silla 5 estilos 3 petanca 3 club 5*`],
  ["a mountain guide", true, `${labour} ochomiles 5* rescate 5 nordico 3 trail 3 guia 5*`],
  ["the teacher of a village school", true, `${labour} sala 5* artistica 5 fondo 3 pingpong 3 educacion 5*`],
  ["one who lives from her sport", true, `${labour} judo 5* halterofilia 5 velocidad 3 ruta 3 atleta 5*`],
  ["a surfer who shapes boards for others", true, `${labour} olas 5* patines 5 snowboard 3 suelo 3 material 5*`],
  ["the same decathlete, years after he stopped", false, `${labour} combinadas 5*- banca 5 estilos 3 voleibol 3 entrenador 5*`],
  ["a champion who cheats", false, `${labour.replace("limpio 4", "limpio 1")} judo 5* halterofilia 5 velocidad 3 ruta 3 atleta 5*`],
  ["a champion who can't rest", false, `${labour.replace("descanso 4", "descanso 1")} judo 5* halterofilia 5 velocidad 3 ruta 3 atleta 5*`],
  ["a great talent of a single sport", false, `${labour} judo 5* lucha 5 karate 4 atleta 5*`],
  ["one whose two best sports are neighbours", false, `${labour} judo 5* lucha 5 velocidad 3 ruta 3 estilos 3 atleta 5*`],
  ["a champion who never taught anyone", false, `${labour.replace("*ensenar 4", "*ensenar 1")} combinadas 5* banca 5 estilos 3 voleibol 3 atleta 5*`],
  ["a feat without the five tests", false, `${labour} combinadas 4* banca 5 estilos 3 voleibol 3 entrenador 5*`],
  ["a commentator who never played", false, "narracion 5* prensa 5* pasado 5 tactica 5 *ensenar 4"],
  ["a grandmother who walks every morning", false, "caminar 5 constancia 5 equilibrio 4 descanso 4 limpio 4"],
  ["nobody", false, ""],
]);
const tongues = "bilingue 5 hablar 4 propia 4 *escritura 3 gramatica 4 *escuchar 4 *ensenar 3 *gen-culturas 3";
ascend("lenguas", [
  ["an interpreter of great conferences", true, `${tongues} *espanol 5 *ingles 5 ruso 3 simultanea 5* terminologia 4`],
  ["a translator of novels who gives classes", true, `${tongues} *frances 5 *japones 5 *ingles 3 literaria 5* ensenarlengua 4`],
  ["a deaf teacher who won a law for signs", true, `${tongues} *senas 5 internacional 3 *espanol 5 *ingles 3 escuela 5* politica 4`],
  ["one who woke up the language of her grandparents", true, `${tongues} miskito 5 *ingles 5 *espanol 3 revivir 5* escuela 4`],
  ["a village interpreter in a far country", true, `${tongues} kiche 5 *espanol 5 *ingles 3 migrantes 5* politica 4`],
  ["one who puts games into words", true, `${tongues.replace("gramatica", "sociolinguistica")} *japones 5 *ingles 5 *espanol 3 videojuegos 5* acentoactor 4`],
  ["the same interpreter, years after leaving the booth", false, `${tongues} *espanol 5 *ingles 5 ruso 3 simultanea 5*- terminologia 4`],
  ["one who collects languages and works with none", false, `${tongues} varios 5* *espanol 5 *ingles 5 *mandarin 5 ruso 5 arabe 5 hindi 4`],
  ["a great linguist with a single language", false, `${tongues.replace("bilingue 5", "bilingue 1")} fonologia 5* *ingles 5 forense 5* divulgar 5`],
  ["one who only knows sister languages", false, `${tongues} *espanol 5 *portugues 5 *italiano 5 catalan 5 literaria 5* ensenarlengua 4`],
  ["one with two languages and no third", false, `${tongues} *espanol 5 *ingles 5 simultanea 5* terminologia 4`],
  ["one whose two trades are neighbours", false, `${tongues} *espanol 5 *ingles 5 ruso 3 simultanea 5* diplomatica 5`],
  ["a translator who neglects her own language", false, `${tongues.replace("propia 4", "propia 2")} *frances 5 *japones 5 *ingles 3 literaria 5* ensenarlengua 4`],
  ["an interpreter who doesn't listen", false, `${tongues.replace("*escuchar 4", "*escuchar 2")} *espanol 5 *ingles 5 ruso 3 simultanea 5* terminologia 4`],
  ["a feat without the five tests", false, `${tongues} *espanol 5 *ingles 5 ruso 3 simultanea 4* terminologia 4`],
  ["a tourist with a phrase book", false, "empezar 3 *ingles 2 *frances 1 *italiano 1 *espanol 5"],
  ["nobody", false, ""],
]);
const inward = "*psicologia 4 etica 4 emociones 4 sesgos 4 estudio 4 pasado 3 *escuchar 4 *gen-empatia 4 *ensenar 3";
ascend("psicologia", [
  ["a therapist who treats trauma", true, `${inward} trauma 5* depresion 5 apego 3 autismo 3 traumaterapia 5*`],
  ["a researcher of memory who never had patients", true, `${inward} recuerdo 5* neuropsicologia 5 vejez 3 cultura 3 dislexia 3 experimento 5*`],
  ["the psychologist of a public school", true, `${inward} dislexia 5* adolescente 5 maltrato 3 ansiedad 3 orientador 5*`],
  ["one who works with her neighborhood", true, `${inward} liberacion 5* exilio 5 infantil 3 depresion 3 comunitaria 5*`],
  ["an analyst who reads dreams", true, `${inward} personalidad 5* depresion 5 apego 3 limite 3 jung 5*`],
  ["one who came back from psychosis and helps others back", true, `${inward} voces 5* depresion 5 trauma 3 cultura 3 grupo 5*`],
  ["the same therapist, years after closing the office", false, `${inward} trauma 5* depresion 5 apego 3 autismo 3 traumaterapia 5*-`],
  ["a great therapist who never looks at herself", false, `${inward.replace("emociones 4 sesgos 4", "emociones 2 sesgos 1")} trauma 5* depresion 5 apego 3 autismo 3 traumaterapia 5*`],
  ["one who never reads a study", false, `${inward.replace("estudio 4", "estudio 1")} trauma 5* depresion 5 apego 3 autismo 3 traumaterapia 5*`],
  ["one without ethics", false, `${inward.replace("etica 4", "etica 2")} trauma 5* depresion 5 apego 3 autismo 3 traumaterapia 5*`],
  ["one who knows the books and doesn't listen", false, `${inward.replace("*escuchar 4", "*escuchar 1")} recuerdo 5* neuropsicologia 5 vejez 3 cultura 3 dislexia 3 experimento 5*`],
  ["a great expert in a single thing", false, `${inward} trauma 5* traumaterapia 5*`],
  ["one whose two best fields are neighbours", false, `${inward} depresion 5* ansiedad 5 apego 3 autismo 3 trauma 3 tcc 5*`],
  ["one who knows it all and practices nothing", false, `${inward} trauma 5* depresion 5* apego 5 autismo 5 cultura 5 tcc 4`],
  ["a feat without the five tests", false, `${inward} trauma 4* depresion 5 apego 3 autismo 3 traumaterapia 5*`],
  ["one who knows himself well and stops there", false, "emociones 5 pensamientos 5 sesgos 5 habitos 5 terapia 5 bienestar 5 *escuchar 4"],
  ["nobody", false, ""],
]);

const lamp = "*filosofia 4 argumento 4 objecion 4 leer 4 dialogo 4 examen 4 *escritura 3 *ensenar 3";
ascend("filosofia", [
  ["a professor of ethics who sits on a hospital's committee", true, `${lamp} deber 5* mentecuerpo 5 justicia 3 aristotelismo 3 conocer 3 comite 5*`],
  ["a teacher of children with no degree", true, `${lamp} buenavida 5 virtud 5* platon 5 verdad 3 bello 3 existir 3 ninos 5*`],
  ["one who translates Buddhist texts", true, `${lamp} vacuidad 5* identidad 5 conocer 3 significado 3 escepticos 3 traducir 5*`],
  ["a woman who runs a café and lives like Diogenes", true, `${lamp.replace("examen 4", "sencillez 5")} cinicos 5* poder 5 mentira 3 andina 3 existencialismo 3 cafe 5*`],
  ["a logician who orders the data of hospitals", true, `${lamp} simbolica 5* mates 5 conocer 3 universales 3 analitica 3 ontologias 5*`],
  ["one who writes from the thought of her own people", true, `${lamp} originarios 5* tierra 5 reconocimiento 3 testimonio 3 taoismo 3 ensayo 5*`],
  ["the same professor, years after leaving it", false, `${lamp} deber 5* mentecuerpo 5 justicia 3 aristotelismo 3 conocer 3 comite 5*-`],
  ["a brilliant one who never looks for the objection", false, `${lamp.replace("objecion 4", "objecion 2")} deber 5* mentecuerpo 5 justicia 3 aristotelismo 3 conocer 3 comite 5*`],
  ["one who has opinions and has read nobody", false, `${lamp.replace("leer 4", "leer 1")} deber 5* mentecuerpo 5 justicia 3 aristotelismo 3 conocer 3 comite 5*`],
  ["one who teaches how to live and doesn't try it", false, `${lamp.replace("examen 4", "examen 2")} deber 5* mentecuerpo 5 justicia 3 aristotelismo 3 conocer 3 comite 5*`],
  ["one who only gives lectures", false, `${lamp.replace("dialogo 4", "dialogo 1")} deber 5* mentecuerpo 5 justicia 3 aristotelismo 3 conocer 3 comite 5*`],
  ["a great expert in a single thing", false, `${lamp} nietzsche 5* ensayo 5*`],
  ["one whose two best questions are on the same bough", false, `${lamp} deber 5* virtud 5 justicia 3 aristotelismo 3 conocer 3 existir 3 comite 5*`],
  ["one who reads it all and gives nothing back", false, `${lamp} deber 5* mentecuerpo 5* justicia 5 aristotelismo 5 conocer 5 comite 4`],
  ["a feat without the five tests", false, `${lamp} deber 4* mentecuerpo 5 justicia 3 aristotelismo 3 conocer 3 comite 5*`],
  ["one who thinks well and stops there", false, "*filosofia 4 argumento 5 falacias 5 objecion 5 dudar 5 leer 5 dialogo 5 examen 5"],
  ["nobody", false, ""],
]);
// Religion: believers, scholars and atheists can all reach it, and nobody does knowing only their own
const scales = "sagrado 4 vecino 4 leer 4 dudar 4 oracion 5 interreligioso 3 *escuchar 4 *historia 3", tradition = "catolica 5* genesis 5 coran 3 buda 3 historiareligiones 3";
ascend("religion", [
  ["a parish priest who sits with the sick", true, `${scales} ${tradition} hospitales 5*`],
  ["an atheist who studies why people believe", true, `${scales.replace("oracion 5", "silencio 5")} cognitiva 5* ateismo 5 evangelios 3 zazen 3 olimpo 3 profesor 5*`],
  ["an imam who works for peace", true, `${scales} coran 5* genesis 5 primeros 3 sijismo 3 laicidad 3 paces 5*`],
  ["a woman who keeps the altar of her orishas and carves them", true, `${scales.replace("oracion 5", "altar 5")} santeria 5* santos 5 mexica 3 origenes 3 antrorel 3 imagineria 5*`],
  ["one who paints icons and lives in a monastery", true, `${scales} ortodoxa 5* salmos 5 theravada 3 cofradias 3 sabat 3 iconos 5*`],
  ["a teacher who guards the tales of her people", true, `${scales.replace("oracion 5", "peregrinar 5")} dine 5* embaucador 5 shinto 3 ifa 3 gita 3 catequesis 5*`],
  ["the same priest, years after leaving it", false, `${scales} ${tradition} hospitales 5*-`],
  ["one who knows only their own faith", false, `${scales.replace("vecino 4", "vecino 1")} ${tradition} hospitales 5*`],
  ["one who never doubted", false, `${scales.replace("dudar 4", "dudar 1")} ${tradition} predicar 5*`],
  ["a scholar who never practised anything", false, `${scales.replace("oracion 5", "oracion 2")} ${tradition} profesor 5*`],
  ["one who preaches and doesn't listen", false, `${scales.replace("*escuchar 4", "*escuchar 2")} ${tradition} predicar 5*`],
  ["a great expert in a single thing", false, `${scales} astrologia 5* teologia 5*`],
  ["one whose two best skills are on the same bough", false, `${scales} catolica 5* santos 5 genesis 3 coran 3 buda 3 historiareligiones 3 hospitales 5*`],
  ["one who reads it all and gives nothing back", false, `${scales} ${tradition.replace("genesis 5", "genesis 5*")} hospitales 4`],
  ["a feat without the five tests", false, `${scales} ${tradition.replace("catolica 5*", "catolica 4*")} hospitales 5*`],
  ["one who stands at the threshold and stops there", false, "sagrado 5 fe 5 dudar 5 convertirse 5 salir 5 vecino 5 familia 5 vocacion 5 mistica 5"],
  ["nobody", false, ""],
]);

// ---- the open plane: no trunk crosses another one on its way to the sky (#49)
{
  const roads = FIELDS.map((f) => [f.id, d.curve(PLANE.fields[f.id].trunk).pts.filter((_, i, all) => i % Math.ceil(all.length / 60) === 0 || i === all.length - 1)]), turn = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
  const meet = (a, b, c, e) => turn(a, b, c) !== turn(a, b, e) && turn(c, e, a) !== turn(c, e, b), some = (road, yes) => road.some((p, i) => i > 0 && yes(road[i - 1], p));
  roads.forEach(([a, p], i) => roads.slice(i + 1).forEach(([b, q]) => expect(!some(p, (k, l) => some(q, (m, n) => meet(k, l, m, n))), `the trunks of ${a} and ${b} cross`)));
}

// ---- the open plane seen whole: the names of the thirty branches never touch, not even in a small window. The sizes are the ones of src/plane.js
for (const [w, h] of [[1500, 790], [1250, 790], [1000, 700]]) {
  const boxes = FIELDS.map((f) => PLANE.fields[f.id].box), wide = Math.max(...boxes.map((b) => b[0] + b[2])) - Math.min(...boxes.map((b) => b[0])) + 1200, high = Math.max(...boxes.map((b) => b[1] + b[3])) - Math.min(...boxes.map((b) => b[1])) + 1600;
  const k = Math.min(w / wide, (h - 70) / high), s = Math.max(Math.min(110, 16.5 / k) * 1.35, 16 / k);
  for (const code of Object.keys(LANG)) {
    const names = FIELDS.map((f) => { const { box: [x, y, a, b], above } = PLANE.fields[f.id], half = LANG[code].fields[f.id][0].length * s * 0.22, base = above ? y - 44 : y + b + 34 + s * 0.86; return { id: f.id, x0: x + a / 2 - half, x1: x + a / 2 + half, y0: base - s * 0.7, y1: base + s * 0.22 }; });
    names.forEach((p, i) => names.slice(i + 1).forEach((q) => expect(p.x1 <= q.x0 || q.x1 <= p.x0 || p.y1 <= q.y0 || q.y1 <= p.y0, `open plane, ${code}, ${w} x ${h}: ${p.id} touches ${q.id}`)));
  }
}

// ---- the map: common skills next to the body, specialized ones farther out, and no branch from special to common
for (const r of REGIONS) {
  const own = men.skills.filter((s) => s.region === r.id).map((s) => ({ s, far: Math.hypot(PLACE[s.id][0] - HUBS[r.id][0], PLACE[s.id][1] - HUBS[r.id][1]) }));
  for (const a of own) for (const b of own) if (b.s.rank - a.s.rank > 1) expect(a.far < b.far, `${r.id}: ${a.s.id} (${a.s.rank}) is farther from the body than ${b.s.id} (${b.s.rank})`);
  for (const { s } of own) { const from = PLACE[s.id][2]; if (from) expect(byId[from].rank <= s.rank && !byId[from].only, `${s.id} grows out of ${from}, which is more specialized or not on both figures`); }
}

// ---- free text
for (const [code, cases] of Object.entries({
  en: [["I play the ukulele, I speak Frisian", "+Ukulele@oidos +Frisian@boca"], ["drive, Sewing and cooking", "conducir costura cocina"], ["guitr, photograpy", "guitarra fotografia"], ["knitting\nI can dance bachata", "tejer +Dance bachata@piernas"], ["GUITAR; guitar", "guitarra"],
    ["play the guitar", "guitarra"], ["I like origami", "+Origami@destreza"], ["  ,, .", ""], ["japanese cooking", "+Japanese cooking@estomago"], ["play chess", "ajedrez"], ["I'm good at math", "matematicas"], ["cocinar", "cocina"], ["biking, hiking", "ciclismo senderismo"], ["salt and pepper", "+Salt and pepper@cerebro"],
    ["judaism; greek mythology, tarot", "rel-tora rel-olimpo rel-tarot"], ["bible study, atheism", "rel-leer rel-ateismo"], ["stoicism, kant", "fil-estoicos fil-critica"], ["free will; philosophy of mind", "fil-libertad fil-mentecuerpo"], ["ai ethics, formal logic", "fil-eticaia fil-simbolica"], ["philosophy, zen", "filosofia fil-zen"], ["salt, pepper", "+Salt@cerebro +Pepper@cerebro"], ["criminal law, divorce lawyer, notary", "ley-penal ley-familia ley-notaria"], ["contracts", "derecho"], ["law; privacy", "ley-derecho ley-datos"], ["python, sql", "programacion datos"], ["pentesting, kubernetes", "com-intrusion com-contenedores"], ["excel; cobol", "com-hojas com-central"], ["help desk, make games", "com-soporte com-juegos"], ["computers", "digital"], ["nurse, dentist; acupuncture", "sal-enfermeria sal-odontologia sal-china"], ["blood pressure, midwife", "sal-signos sal-parteria"], ["first aid, blender", "auxilios modelado"], ["welding, graphic design", "soldadura diseno"], ["judo, rock climbing; scuba diving", "cue-judo escalada buceo"], ["bench press, personal trainer", "cue-banca cue-personal"], ["phone repair", "com-tecnico"], ["I speak Russian; ancient Greek, Swahili", "len-ruso len-griegoantiguo len-suajili"], ["translate, court interpreter; French", "len-literaria len-tribunal frances"], ["sign language, ASL", "senas len-asl"], ["paralegal, court reporter", "ley-asistencia ley-estenografia"], ["psychologist; shyness, ADHD", "psicologia psi-timidez psi-tdah"], ["CBT, Jung; suicide prevention", "psi-tcc psi-jung psi-suicidio"], ["parenting, family therapy; couples counseling", "crianza gen-familia"]],
  es: [["toco ukelele, hablo frisón", "+Ukelele@oidos +Frisón@boca"], ["manejar, Coser y cocinar", "conducir costura cocina"], ["ajedres", "ajedrez"], ["corte y confección", "+Corte y confección@cerebro"],
    ["Sé tejer\nsé bailar bachata", "tejer salsa"], ["GUITARRA; guitarra", "guitarra"], ["toco la guitarra", "guitarra"], ["me gusta el origami", "+Origami@destreza"], ["  ,, .", ""], ["cocina japonesa", "+Cocina japonesa@estomago"], ["jugar ajedrez", "ajedrez"], ["cooking", "cocina"],
    ["cristianismo; mitología griega, astrología", "rel-reforma rel-olimpo rel-astrologia"], ["rezar, dia de muertos", "rel-oracion rel-muertos"], ["estoicismo, nietzsche", "fil-estoicos fil-nietzsche"], ["libre albedrio; filosofia de la mente", "fil-libertad fil-mentecuerpo"], ["filosofía, lógica formal", "filosofia fil-simbolica"], ["filosofia nahuatl, filosofia para niños", "fil-nahuatl fil-ninos"], ["derecho penal, abogada de familia", "ley-penal ley-familia"], ["contratos", "derecho"], ["derecho; notario", "ley-derecho ley-notaria"], ["criminal law", "ley-penal"], ["juez, fiscal", "ley-judicatura ley-fiscalia"], ["programar, bases de datos", "programacion datos"], ["hacking etico", "com-intrusion"], ["soporte tecnico; excel", "com-soporte com-hojas"], ["hacer videojuegos", "com-juegos"], ["enfermera, dentista; acupuntura", "sal-enfermeria sal-odontologia sal-china"], ["tomar la presion, partera", "sal-signos sal-parteria"], ["leer radiografias", "sal-radiologia"], ["usar la computadora", "digital"], ["inteligencia artificial, redes", "ia redes"], ["rcp; soldar", "auxilios soldadura"], ["judo, escalar en roca; triatlon", "cue-judo escalada cue-triatlon"], ["press de banca, entrenadora personal", "cue-banca cue-personal"], ["hablo ruso; latin, holandes", "len-ruso len-latin len-neerlandes"], ["traducir, interprete medico; ingles", "len-literaria len-clinica ingles"], ["subtitular; ortografia", "len-subtitulos len-ortografia"], ["psicologa; timidez, tdah", "psicologia psi-timidez psi-tdah"], ["tcc, jung; prevencion del suicidio", "psi-tcc psi-jung psi-suicidio"], ["duelo, neurociencia; procrastinar", "gen-duelo psi-neurociencia psi-postergar"], ["producir musica, vinos", "produccion cata"]],
})) {
  d.speak(code, "hombre");
  const pool = [...d.SKILLS, ...LEAVES]; for (const [text, want] of cases) { const got = readSkills(text, pool).map((x) => (x.known ? x.known : `+${x.name}@${x.region}`)).join(" "); expect(got === want, `${code}, text "${text}": ${got} instead of ${want}`); }
}
d.speak("en", "hombre");

// ---- the level counts the tests passed, in any order
for (const [name, saved, tests, level] of [
  ["a map from before", { level: 3 }, "1 2 3", 3], ["a skipped test", { level: 3, tests: [1, 2, 4] }, "1 2 4", 3], ["the list wins over the number", { level: 5, tests: [4] }, "4", 1],
  ["no gap", { level: 1, tests: [2, 1] }, "1 2", 2], ["damaged", { level: "x", tests: [0, 2, 2, 9, "3"] }, "2", 1], ["out of range", { level: 12 }, "1 2 3 4 5", 5], ["empty", undefined, "", 0],
]) {
  const got = d.passedTests(saved), out = d.scored(got);
  expect(got.join(" ") === tests && out.level === level, `tests, ${name}: ${got.join(" ")} at level ${out.level}`);
  expect(d.passedTests(out).join(" ") === tests && !!out.tests === got.some((n, i) => n !== i + 1), `tests, ${name}: saving it changes it`);
}
expect(d.toggled([1, 2], 4).join() === "1,2,4" && d.toggled([1, 2, 4], 1).join() === "2,4", "marking a test changes others");

// ---- the interview, played by people who answer the truth
const named = { ...byId, ...Object.fromEntries(LEAVES.map((s) => [s.id, s])) };
function play({ figure, knows }, more = false) {
  const { skills, links } = d.of(figure), levels = {}, quiz = { answers: {}, guesses: {} }, o = interview(skills, links, (id) => levels[id] ?? 0, quiz); const said = []; let hits = 0, tries = 0;
  for (let i = 0; i < 90; i++) {
    const step = o.next(more); if (step.type === "text") break;
    if (step.type === "guess") { const yes = !!knows[step.id]; tries++; said.push(named[step.id].name + (yes ? "" : " (no)")); hits += yes; quiz.guesses[step.id] = yes; quiz.lastGuess = Object.keys(quiz.answers).length; if (yes) levels[step.id] = knows[step.id]; continue; }
    const yes = step.topic.skills.some((id) => knows[id]); quiz.answers[step.topic.id] = yes ? "si" : "no";
    if (yes) for (const id of step.topic.skills) if (knows[id]) levels[id] = knows[id];
  }
  const all = Object.keys(knows).filter((k) => knows[k] && inTopics.includes(k)), found = all.filter((k) => levels[k]);
  return { questions: Object.keys(quiz.answers).length, guesses: `${hits}/${tries} ${said.join(", ")}`, found: `${found.length}/${all.length}`, missed: all.filter((k) => !levels[k]).map((k) => named[k].name).join(", ") };
}
const person = (figure, t, n = 2) => ({ figure, knows: Object.fromEntries(t.split(" ").filter(Boolean).map((id) => [id, n])) });
const people = {
  "musician": person("mujer", "guitarra piano canto teoria composicion produccion escucha cocina conducir amistad ingles oratoria sororidad"),
  "athlete": person("hombre", "futbol correr pesas natacion nutricion ciclismo conducir amistad senderismo acampar masculinidad"),
  "mother with a workshop": person("mujer", "costura cocina reposteria hogar crianza cuidar vender emprender finanzas animales huerto parto medicina escuchar buenamadre feminidad"),
  "father": person("hombre", "buenpadre crianza caballerosidad hogar parrilla mecanica futbol conducir proyectos"),
  "teenager": person("hombre", "videojuegos dibujo futbol amistad ingles", 1),
  "nothing yet": person("mujer", ""),
};
if (existsSync(new URL("profiles", import.meta.url))) for (const f of readdirSync(new URL("profiles", import.meta.url))) {
  const p = new Function(readFileSync(new URL("profiles/" + f, import.meta.url), "utf8") + "\nreturn PROFILE")(); people[f] = { figure: p.figure ?? "hombre", knows: Object.fromEntries(Object.entries(p.skills).map(([k, v]) => [k, v.level])) };
}
console.table(Object.fromEntries(Object.entries(people).map(([n, k]) => [n, play(k)])));
for (const [n, k] of Object.entries(people)) { const r = play(k, true); expect(r.missed === "", `${n}: asking everything still misses ${r.missed}`); }
console.log(wrong.length ? "WRONG:\n" + wrong.join("\n") : `ok: ${men.skills.length} skills and ${men.links.length} connections on each figure, ${TOPICS.length} topics, ${Object.keys(LANG).length} languages, ${FIELDS.filter((f) => written(f.id)).length} of ${FIELDS.length} branches written and ${Object.keys(BRANCHES).filter((id) => !written(id)).length} begun, with ${LEAVES.length} skills and ${LEAF_LINKS.length} connections`);
process.exitCode = wrong.length ? 1 : 0;

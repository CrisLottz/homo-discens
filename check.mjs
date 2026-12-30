// Checks the catalogue, its languages, the map and the interview without opening a browser:
//   node check.mjs
// The last part plays the interview with invented people and says how much of what they know it finds.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { load } from "./load.mjs";

const d = load(), { ALL, ALL_LINKS, REGIONS, TOPICS, LANG, FIGURES, PLACE, HUBS, oracle, readSkills } = d, figures = Object.keys(FIGURES);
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
const inTopics = TOPICS.flatMap((t) => t.skills);
for (const id of ids) expect(inTopics.filter((x) => x === id).length === 1, `${id}: must be in exactly one topic`);
for (const id of inTopics) expect(ids.has(id), `topic with unknown skill ${id}`);
for (const [name, f] of Object.entries(FIGURES)) for (const r of REGIONS) expect(f.anchors[r.id] && f.zones[r.id], `${name}: no ${r.id}`);

// ---- languages: the same keys, skills, links and topics in each one
const shape = (v) => (Array.isArray(v) ? `[${v.length}]` : v && typeof v === "object" && !(v instanceof RegExp) ? `{${Object.keys(v).sort().map((k) => k + shape(v[k])).join()}}` : typeof v);
for (const [code, lang] of Object.entries(LANG)) {
  const { skills, links } = d.texts(code), say = (what) => `${code}: ${what}`;
  for (const part of Object.keys(LANG.en)) if (!["hints", "small", "joints"].includes(part)) expect(shape(lang[part]) === shape(LANG.en[part]), say(`"${part}" doesn't have the keys of the English one`));
  expect(Object.keys(skills).length === ids.size, say("not as many skills as the catalogue"));
  for (const id of ids) { const [name, role, tests] = skills[id] ?? []; expect(name && role && tests?.length === 5 && tests.every(Boolean), say(`${id} needs a name, a role and five tests`)); }
  for (const { a, b } of ALL_LINKS) expect(links[`${a} ${b}`], say(`no reason for ${a} ${b}`));
  expect(Object.keys(links).length === ALL_LINKS.length, say("a connection that is not in English"));
  for (const t of TOPICS) expect(lang.topics[t.id], say(`no question for ${t.id}`));
  for (const f of figures) for (const text of [...Object.values(skills).flat(2), ...Object.values(lang.topics)]) expect(!/[{}]/.test(d.forFigure(text, f)), say(`a brace is left in "${text}"`));
}
for (const file of readdirSync(new URL("src/", import.meta.url)).filter((n) => n.endsWith(".js"))) // no sentence outside src/lang/
  expect(!/[áéíóúñ¿¡]/i.test(readFileSync(new URL("src/" + file, import.meta.url), "utf8")), `src/${file}: text that belongs in src/lang/`);

// ---- the map: common skills next to the body, specialized ones farther out, and no branch from special to common
for (const r of REGIONS) {
  const own = men.skills.filter((s) => s.region === r.id).map((s) => ({ s, far: Math.hypot(PLACE[s.id][0] - HUBS[r.id][0], PLACE[s.id][1] - HUBS[r.id][1]) }));
  for (const a of own) for (const b of own) if (b.s.rank - a.s.rank > 1) expect(a.far < b.far, `${r.id}: ${a.s.id} (${a.s.rank}) is farther from the body than ${b.s.id} (${b.s.rank})`);
  for (const { s } of own) { const from = PLACE[s.id][2]; if (from) expect(byId[from].rank <= s.rank && !byId[from].only, `${s.id} grows out of ${from}, which is more specialized or not on both figures`); }
}

// ---- free text
for (const [code, cases] of Object.entries({
  en: [["I play the ukulele, I speak Russian", "+Ukulele@oidos +Russian@boca"], ["drive, Sewing and cooking", "conducir costura cocina"], ["guitr, photograpy", "guitarra fotografia"], ["knitting\nI can dance bachata", "+Knitting@destreza +Dance bachata@piernas"], ["GUITAR; guitar", "guitarra"],
    ["play the guitar", "guitarra"], ["I like origami", "+Origami@destreza"], ["  ,, .", ""], ["japanese cooking", "+Japanese cooking@estomago"], ["play chess", "ajedrez"], ["I'm good at math", "matematicas"], ["cocinar", "cocina"], ["biking, hiking", "ciclismo senderismo"], ["salt and pepper", "+Salt and pepper@cerebro"]],
  es: [["toco ukelele, hablo ruso", "+Ukelele@oidos +Ruso@boca"], ["manejar, Coser y cocinar", "conducir costura cocina"], ["ajedres", "ajedrez"], ["corte y confección", "+Corte y confección@cerebro"],
    ["Sé tejer\nsé bailar bachata", "+Tejer@destreza salsa"], ["GUITARRA; guitarra", "guitarra"], ["toco la guitarra", "guitarra"], ["me gusta el origami", "+Origami@destreza"], ["  ,, .", ""], ["cocina japonesa", "+Cocina japonesa@estomago"], ["jugar ajedrez", "ajedrez"], ["cooking", "cocina"]],
})) {
  d.speak(code, "hombre");
  for (const [text, want] of cases) { const got = readSkills(text, d.SKILLS).map((x) => (x.known ? x.known : `+${x.name}@${x.region}`)).join(" "); expect(got === want, `${code}, text "${text}": ${got} instead of ${want}`); }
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
function play({ figure, knows }, more = false) {
  const { skills, links } = d.of(figure), levels = {}, quiz = { answers: {}, guesses: {} }, o = oracle(skills, links, (id) => levels[id] ?? 0, quiz); const said = []; let hits = 0, tries = 0;
  for (let i = 0; i < 90; i++) {
    const step = o.next(more); if (step.type === "text") break;
    if (step.type === "guess") { const yes = !!knows[step.id]; tries++; said.push(byId[step.id].name + (yes ? "" : " (no)")); hits += yes; quiz.guesses[step.id] = yes; quiz.lastGuess = Object.keys(quiz.answers).length; if (yes) levels[step.id] = knows[step.id]; continue; }
    const yes = step.topic.skills.some((id) => knows[id]); quiz.answers[step.topic.id] = yes ? "si" : "no";
    if (yes) for (const id of step.topic.skills) if (knows[id]) levels[id] = knows[id];
  }
  const all = Object.keys(knows).filter((k) => knows[k]), found = all.filter((k) => levels[k]);
  return { questions: Object.keys(quiz.answers).length, guesses: `${hits}/${tries} ${said.join(", ")}`, found: `${found.length}/${all.length}`, missed: all.filter((k) => !levels[k]).map((k) => byId[k].name).join(", ") };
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
console.log(wrong.length ? "WRONG:\n" + wrong.join("\n") : `ok: ${men.skills.length} skills and ${men.links.length} connections on each figure, ${TOPICS.length} topics, ${Object.keys(LANG).length} languages`);
process.exitCode = wrong.length ? 1 : 0;

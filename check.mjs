// Checks the catalogue and the interview without opening a browser:
//   node check.mjs
// The second part plays the interview with invented people and says how much of what they know it finds.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { load } from "./load.mjs";

const d = load(), { SKILLS, CONNECTIONS, REGIONS, TOPICS, oracle, readSkills } = d;
const ids = new Set(SKILLS.map((s) => s.id)), nameOf = Object.fromEntries(SKILLS.map((s) => [s.id, s.name])), wrong = [];
const expect = (ok, what) => { if (!ok) wrong.push(what); };

// ---- catalogue
expect(ids.size === SKILLS.length, "repeated skill id");
for (const s of SKILLS) { expect(s.tests.length === 5, `${s.id}: needs five tests`); expect(d.PLACE[s.id], `${s.id}: no place on the map, run layout.mjs`); }
const pairs = CONNECTIONS.map((c) => [c.a, c.b].sort().join(" "));
for (const c of CONNECTIONS) expect(ids.has(c.a) && ids.has(c.b) && c.why, `bad link: ${c.a} ${c.b}`);
expect(new Set(pairs).size === pairs.length, "repeated link");
const inTopics = TOPICS.flatMap((t) => t.skills);
for (const id of ids) expect(inTopics.filter((x) => x === id).length === 1, `${id}: must be in exactly one topic`);
for (const id of inTopics) expect(ids.has(id), `topic with unknown skill ${id}`);
for (const f of Object.values(d.FIGURES)) for (const r of REGIONS) expect(f.anchors[r.id] && f.zones[r.id], `${f.name}: no ${r.id}`);

// ---- free text
const read = (t) => readSkills(t, SKILLS).map((x) => (x.known ? x.known : `+${x.name}@${x.region}`)).join(" ");
for (const [text, want] of [
  ["toco ukelele, hablo ruso", "+Ukelele@oidos +Ruso@boca"], ["manejar, Coser y cocinar", "conducir costura cocina"], ["ajedres", "ajedrez"], ["corte y confección", "+Corte y confección@cerebro"],
  ["Sé tejer\nsé bailar bachata", "+Tejer@destreza salsa"], ["GUITARRA; guitarra", "guitarra"], ["toco la guitarra", "guitarra"], ["me gusta el origami", "+Origami@destreza"], ["  ,, .", ""], ["cocina japonesa", "+Cocina japonesa@estomago"], ["jugar ajedrez", "ajedrez"],
]) expect(read(text) === want, `text "${text}": ${read(text)} instead of ${want}`);

// ---- the interview, played by people who answer the truth
function play(knows, more = false) {
  const levels = {}, quiz = { answers: {}, guesses: {} }, o = oracle(SKILLS, CONNECTIONS, (id) => levels[id] ?? 0, quiz); const said = []; let hits = 0, tries = 0;
  for (let i = 0; i < 90; i++) {
    const step = o.next(more); if (step.type === "text") break;
    if (step.type === "guess") { const yes = !!knows[step.id]; tries++; said.push(nameOf[step.id] + (yes ? "" : " (no)")); hits += yes; quiz.guesses[step.id] = yes; quiz.lastGuess = Object.keys(quiz.answers).length; if (yes) levels[step.id] = knows[step.id]; continue; }
    const yes = step.topic.skills.some((id) => knows[id]); quiz.answers[step.topic.id] = yes ? "si" : "no";
    if (yes) for (const id of step.topic.skills) if (knows[id]) levels[id] = knows[id];
  }
  const all = Object.keys(knows).filter((k) => knows[k]), found = all.filter((k) => levels[k]);
  return { questions: Object.keys(quiz.answers).length, guesses: `${hits}/${tries} ${said.join(", ")}`, found: `${found.length}/${all.length}`, missed: all.filter((k) => !levels[k]).map((k) => nameOf[k]).join(", ") };
}
const list = (t, n = 2) => Object.fromEntries(t.split(" ").map((id) => [id, n]));
const people = {
  "músico": list("guitarra piano canto teoria composicion produccion escucha cocina conducir amistad ingles oratoria"),
  "deportista": list("futbol correr pesas natacion nutricion ciclismo conducir amistad senderismo acampar"),
  "madre con taller": list("costura cocina reposteria hogar crianza cuidar vender emprender finanzas animales huerto parto medicina escuchar"),
  "adolescente": list("videojuegos dibujo futbol amistad ingles", 1),
  "nada todavía": {},
};
if (existsSync(new URL("profiles", import.meta.url))) for (const f of readdirSync(new URL("profiles", import.meta.url))) {
  const p = new Function(readFileSync(new URL("profiles/" + f, import.meta.url), "utf8") + "\nreturn PROFILE")(); people[f] = Object.fromEntries(Object.entries(p.skills).map(([k, v]) => [k, v.level]));
}
console.table(Object.fromEntries(Object.entries(people).map(([n, k]) => [n, play(k)])));
for (const [n, k] of Object.entries(people)) { const r = play(k, true); expect(r.missed === "", `${n}: asking everything still misses ${r.missed}`); }
console.log(wrong.length ? "WRONG:\n" + wrong.join("\n") : `ok: ${SKILLS.length} skills, ${CONNECTIONS.length} links, ${TOPICS.length} topics`);
process.exitCode = wrong.length ? 1 : 0;

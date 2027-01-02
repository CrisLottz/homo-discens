// The open plane: thirty fields of knowledge that leave the body and end in an ascension, an engraving that lights up
// for whoever masters the field. This file holds which fields exist and where each one leaves the plate; plane-map.mjs
// gives them their place, src/fields/ holds the skills of each branch already written and src/plane.js paints it all.
//
//   id  x y where it leaves the plate  skill of the body it grows from
// Every trunk grows from something any person does, whatever their job or their country, and leaves the plate on the side
// of its part of the body: Mathematics from doing sums, Philosophy from wondering, Chemistry from making fire (#55).
// The id is also the name of its picture in assets/ascensions/. They go counterclockwise from the top left corner.
const FIELDS = `
leyes -40 -40 derecho
computacion -40 250 digital
musica -40 430 ritmo
negocios -40 600 vender
educacion -40 770 ensenar
economia -40 940 finanzas
politica -40 1110 liderazgo
fisica -40 1290 lanzar
ingenieria -40 1500 herramientas
oficios 560 1940 arreglar
tierra 1060 1940 orientacion
cuerpo 1480 1940 cue-caminar
danza 2600 1940 bailar
quimica 3880 1520 cue-fuego
campo 3880 1300 huerto
cocina 3880 1110 cocina
demas 3880 930 gente
religion 3880 750 meditacion
lenguas 3880 570 otralengua
escena 3880 380 narrar
diseno 3560 -40 dibujo
astronomia 3040 -40 estrellas
artes 2500 -40 mirar
letras 2190 -40 leer
psicologia 1880 -40 psi-habitos
filosofia 1570 -40 fil-asombro
matematicas 1260 -40 cuentas
historia 950 -40 raices
salud 640 -40 auxilios
biologia 330 -40 plantas
`.trim().split("\n").map((line) => { const [id, x, y, root] = line.split(" "); return { id, exit: [Number(x), Number(y)], root }; });
const BRANCHES = {}; // the branches that have skills: src/fields/<id>.js, and <id>.<language>.js with their texts
// A branch is written when it has a `summit`, the conditions of its ascension. Until then it may already hold trades that
// left the sheet: `kept` lists the skills that grew on the body and keep the id they had, so nobody loses what they saved
// (#10). They hang from the trunk, among the blank places, and need no boughs with a name, no kinds and no title.
const written = (id) => !!BRANCHES[id]?.summit;
// Some skills of a branch are for anyone on Earth, such as Walking or Saying sorry: they live on the body and still belong to
// a bough. `guests` lists them by bough. The ascension counts them like the ones of the branch, with their feats, and the
// panel shows them at the head of their bough. What belongs to one country or asks for gear goes the other way (#55).
const guestsOf = (field) => Object.entries(BRANCHES[field]?.guests ?? {}).flatMap(([bough, ids]) => ids.map((id) => ({ id, bough })));

// ---------------------------------------------------------------- the skills of the branches
// A branch skill works like one of the body: five tests, levels, connections. Both have two feats, and with the five
// tests passed either of them makes it a Master.
const LEAVES = [], LEAF_LINKS = [];
function growBranches() { // once, when every branch file has been read
  for (const f of FIELDS) {
    const b = BRANCHES[f.id]; if (!b) continue;
    const kindOf = Object.fromEntries(Object.entries(b.kinds ?? {}).flatMap(([kind, boughs]) => boughs.map((id) => [id, kind]))), full = (id) => (id.startsWith("*") ? id.slice(1) : b.kept?.includes(id) ? id : b.prefix + id);
    for (const [bough, block] of Object.entries(b.boughs)) for (const line of block.trim().split("\n")) { const [id, icon] = line.trim().split(" "); LEAVES.push({ id: full(id), key: id, icon, field: f.id, bough, kind: kindOf[bough] }); }
    for (const line of b.en.links.trim().split("\n")) { const [a, c] = line.split(" "); LEAF_LINKS.push({ a: full(a), b: full(c), key: `${a} ${c}`, field: f.id }); }
  }
}
const FIELD_TEXTS = {}; // each language, split once
// People of real life known for a feat in a skill, or under "@" for the reach of the whole branch. One line each:
//   skill | name | what they did        the article is called like the person
//   skill | name = article | what they did
// The article is in the Wikipedia of that language, or in another one if it starts with its code, as in "en:Tim Howes".
function readPeople(text, code) {
  const all = {};
  for (const line of (text ?? "").trim().split("\n").filter(Boolean)) {
    const [id, who, did] = line.split(" | "), [name, title = name] = who.split(" = "), [, tongue, article] = /^([a-z]{2}):(.+)$/.exec(title) ?? [null, code, title];
    (all[id] ??= []).push({ name, did, tongue, url: `https://${tongue}.wikipedia.org/wiki/${encodeURIComponent(article.replaceAll(" ", "_"))}` });
  }
  return all;
}
function fieldTexts(field, code) {
  return (FIELD_TEXTS[`${field} ${code}`] ??= {
    skills: Object.fromEntries(BRANCHES[field][code].skills.trim().split("\n").filter(Boolean).map((line) => { const [id, name, role, tests, a, b] = line.split("|").map((t) => t.trim()); return [id, { name, role, tests: tests.split(";").map((t) => t.trim()), feats: [a, b] }]; })),
    links: Object.fromEntries(BRANCHES[field][code].links.trim().split("\n").map((line) => { const [a, b, ...why] = line.split(" "); return [`${a} ${b}`, why.join(" ")]; })),
    people: readPeople(BRANCHES[field][code].people, code),
    also: Object.fromEntries(BRANCHES[field][code].also.replaceAll("\n", "|").split("|").map((t) => t.split(":")).filter((t) => t.length === 2).map(([id, names]) => [id.trim(), names.split(",").map((n) => n.trim())])),
  });
}
function speakFields(code, figure) { // writes the texts of a language into the fields and their skills
  const say = (text) => forFigure(text, figure);
  for (const f of FIELDS) { const [name, ascension, by, why] = LANG[code].fields[f.id]; Object.assign(f, { name, ascension, by, why }); }
  for (const s of LEAVES) { const t = fieldTexts(s.field, code), own = t.skills[s.key]; Object.assign(s, { name: say(own.name), role: say(own.role), tests: own.tests.map(say), feats: own.feats.map(say), also: t.also[s.key] ?? [], people: t.people[s.key] ?? [] }); }
  for (const c of LEAF_LINKS) c.why = fieldTexts(c.field, code).links[c.key];
}

// ---------------------------------------------------------------- Master and the ascensions
const STORY = 300; // how much fits in the note of a feat
const FEATS = [1, 2], doneFeats = (v) => FEATS.filter((n) => Array.isArray(v?.feats) && v.feats.includes(n));
const isMaster = (v) => passedTests(v).length === 5 && doneFeats(v).length > 0;
// Reads the conditions of a branch against someone's skills and says which ones hold. `of(id)` gives the saved skill.
// What each word means is explained next to the conditions, in the file of the branch.
function climb(field, of) {
  const branch = BRANCHES[field], kindOf = (bough) => Object.keys(branch.kinds).find((k) => branch.kinds[k].includes(bough)), own = [...guestsOf(field).map((s) => ({ ...s, kind: kindOf(s.bough) })), ...LEAVES.filter((s) => s.field === field)], fresh = (id) => { const v = of(id); return v && !v.rusty ? passedTests(v).length : 0; }, crowned = (s) => { const v = of(s.id); return !!v && !v.rusty && isMaster(v); };
  const masters = own.filter(crowned), ofKind = (kind) => own.filter((s) => s.kind === kind);
  return branch.summit.map((rule) => {
    const [what, ...rest] = rule.split(" ");
    if (what === "level") { const parts = rest.map((p) => { const [id, n] = p.split(":"); return { id, need: Number(n), has: fresh(id) }; }); return { ok: parts.every((p) => p.has >= p.need), parts }; }
    if (what === "any") { const best = own.filter((s) => s.bough === rest[0]).sort((a, b) => fresh(b.id) - fresh(a.id))[0]; return { ok: fresh(best.id) >= Number(rest[1]), best: fresh(best.id) ? best.id : null }; }
    if (what === "master") { const top = masters.find((s) => s.kind === rest[0]); return { ok: !!top, best: top?.id ?? null }; }
    if (what === "second") { // the Master of one bough and another skill of a different one
      const pairs = masters.filter((m) => m.kind === rest[0]).flatMap((m) => ofKind(rest[0]).filter((s) => s.bough !== m.bough && fresh(s.id) >= Number(rest[1]))); return { ok: pairs.length > 0, best: pairs[0]?.id ?? null };
    }
    if (what === "breadth") { const boughs = [...new Set(ofKind(rest[0]).filter((s) => fresh(s.id) >= Number(rest[1])).map((s) => s.bough))]; return { ok: boughs.length >= Number(rest[2]), count: boughs.length, of: Number(rest[2]), boughs }; }
    throw new Error(`${field}: unknown condition "${rule}"`);
  });
}

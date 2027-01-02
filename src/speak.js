// The language of the map. English unless the browser asks for another one of src/lang/, and the person can change
// it in Options. Everything visible comes from T, the texts of the language in use; nothing else holds a sentence.
const LANG = {};
let T = null, TONGUE = "en";
const TONGUE_KEY = "homo-discens:lang";

function tongue(home) { // ?lang=es in the address, what the person chose, the language of a built-in profile, the languages of the browser
  const here = (code) => (Object.hasOwn(LANG, code ?? "") ? code : null); let saved = null;
  try { saved = localStorage.getItem(TONGUE_KEY); } catch { /* private mode */ }
  return here(new URLSearchParams(location.search).get("lang")) ?? here(saved) ?? here(home) ?? (navigator.languages ?? [navigator.language]).map((l) => here(String(l).slice(0, 2).toLowerCase())).find(Boolean) ?? "en";
}

const forFigure = (text, figure) => text.replace(/\{([^{}/]*)\/([^{}]*)\}/g, (_, man, woman) => (figure === "mujer" ? woman : man));
const TEXTS = {}; // each language, split once: skills[id] = [name, role, tests, feats], links["a b"] = reason, people[id] = who did it
function texts(code) {
  return (TEXTS[code] ??= {
    skills: Object.fromEntries(LANG[code].skills.trim().split("\n").filter(Boolean).map((line) => { const [id, name, role, tests, ...feats] = line.split("|").map((t) => t.trim()); return [id, [name, role, tests.split(";").map((t) => t.trim()), feats]]; })),
    links: Object.fromEntries(LANG[code].links.trim().split("\n").map((line) => { const [a, b, ...why] = line.split(" "); return [`${a} ${b}`, why.join(" ")]; })),
    people: readPeople(LANG[code].people, code),
  });
}
function speak(code, figure) { // writes the texts of a language into the catalogue
  T = LANG[(TONGUE = code)];
  const { skills, links, people } = texts(code), say = (text) => forFigure(text, figure);
  for (const s of ALL) { const [name, role, tests, feats] = skills[s.id]; Object.assign(s, { name: say(name), role: say(role), tests: tests.map(say), feats: feats.map(say), people: people[s.id] ?? [] }); }
  for (const c of ALL_LINKS) c.why = links[`${c.a} ${c.b}`];
  speakFields(code, figure);
  for (const r of REGIONS) [r.name, r.motto] = T.regions[r.id];
  for (const f in FIGURES) [FIGURES[f].name, FIGURES[f].credit] = T.figures[f];
  LEVELS.splice(0, LEVELS.length, ...T.levels);
}

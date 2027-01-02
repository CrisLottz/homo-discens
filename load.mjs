// Runs the page's data files in Node, so the tools read the same catalogue, texts and figures as the browser.
import { existsSync, readFileSync, readdirSync } from "node:fs";
const list = (dir) => readdirSync(new URL(`src/${dir}/`, import.meta.url)).filter((n) => n.endsWith(".js")).sort();
export const languages = list("lang").map((n) => "lang/" + n); // en.js first
const inFields = list("fields"), spoken = (n) => n.split(".").length > 2; // <branch>.js, and <branch>.<language>.js after it
export const fields = ["fields.js", ...inFields.filter((n) => !spoken(n)).map((n) => "fields/" + n), ...inFields.filter(spoken).map((n) => "fields/" + n)];
const NAMES = "ALL ALL_LINKS SKILLS WAITING CONNECTIONS SEXED SEXED_LINKS REGIONS LANG WORLD FIGURES SPAN TAKEN TOPICS FIELDS BRANCHES written LEAVES LEAF_LINKS speak texts fieldTexts climb isMaster doneFeats forFigure footprint heading oracle interview readSkills findSkill also passedTests scored toggled random apart curve pointAt nearest twoRows";
export function load(code = "en", figure = "hombre") {
  const files = ["curves.js", "speak.js", ...languages, ...fields, "skills.js", "figures.js", "questions.js", "layout.js", "plane-map.js"].map((n) => new URL("src/" + n, import.meta.url));
  const src = files.filter((f) => existsSync(f)).map((f) => readFileSync(f, "utf8")).join("\n");
  const d = new Function(`const BODY_MAN = "", BODY_WOMAN = "";\n${src}\ngrowBranches();\nreturn { ${NAMES.split(" ").join(", ")}, PLACE: typeof PLACE === "undefined" ? {} : PLACE, HUBS: typeof HUBS === "undefined" ? {} : HUBS, PLANE: typeof PLANE === "undefined" ? null : PLANE };`)();
  d.speak(code, figure);
  // The skills and connections of one figure, as app.js puts them on the map.
  d.of = (who) => { const skills = d.ALL.filter((s) => !s.only || s.only === who), here = new Set(skills.map((s) => s.id)); return { skills, links: d.ALL_LINKS.filter((c) => here.has(c.a) && here.has(c.b)) }; };
  return d;
}

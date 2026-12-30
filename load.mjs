// Runs the page's data files in Node, so the tools read the same catalogue, texts and figures as the browser.
import { existsSync, readFileSync, readdirSync } from "node:fs";
export const languages = readdirSync(new URL("src/lang/", import.meta.url)).filter((n) => n.endsWith(".js")).sort().map((n) => "lang/" + n); // en.js first
export function load(code = "en", figure = "hombre") {
  const files = ["speak.js", ...languages, "skills.js", "figures.js", "questions.js", "layout.js"].map((n) => new URL("src/" + n, import.meta.url));
  const src = files.filter((f) => existsSync(f)).map((f) => readFileSync(f, "utf8")).join("\n");
  const d = new Function(`const BODY_MAN = "", BODY_WOMAN = "";\n${src}\nreturn { ALL, ALL_LINKS, SKILLS, CONNECTIONS, SEXED, SEXED_LINKS, REGIONS, LANG, WORLD, FIGURES, SPAN, TAKEN, TOPICS, speak, texts, forFigure, footprint, heading, oracle, readSkills, also, passedTests, scored, toggled, PLACE: typeof PLACE === "undefined" ? {} : PLACE, HUBS: typeof HUBS === "undefined" ? {} : HUBS };`)();
  d.speak(code, figure);
  // The skills and connections of one figure, as app.js puts them on the map.
  d.of = (who) => { const skills = d.ALL.filter((s) => !s.only || s.only === who), here = new Set(skills.map((s) => s.id)); return { skills, links: d.ALL_LINKS.filter((c) => here.has(c.a) && here.has(c.b)) }; };
  return d;
}

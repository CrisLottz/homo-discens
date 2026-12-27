// Runs the page's data files in Node, so the tools read the same catalogue and figures as the browser.
import { existsSync, readFileSync } from "node:fs";
export function load() {
  const files = ["skills.js", "figures.js", "questions.js", "layout.js"].map((n) => new URL("src/" + n, import.meta.url));
  const src = files.filter((f) => existsSync(f)).map((f) => readFileSync(f, "utf8")).join("\n");
  return new Function(`const BODY_MAN = "", BODY_WOMAN = "", module = undefined;\n${src}\nreturn { SKILLS, CONNECTIONS, REGIONS, WORLD, FIGURES, SPAN, TAKEN, footprint, heading, TOPICS, oracle, readSkills, PLACE: typeof PLACE === "undefined" ? {} : PLACE };`)();
}

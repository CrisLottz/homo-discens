// Writes src/icons.js with the icon each skill names in src/skills.js and src/fields/.
//   node icons.mjs <icons.json>     the file of the npm package @iconify-json/game-icons
import { readFileSync, writeFileSync } from "node:fs";
import { load } from "./load.mjs";

const { icons } = JSON.parse(readFileSync(process.argv[2], "utf8"));
const { ALL, LEAVES } = load(), SKILLS = [...ALL, ...LEAVES];
const missing = SKILLS.filter((s) => !icons[s.icon]);
if (missing.length) throw new Error("Unknown icons: " + missing.map((s) => `${s.id} (${s.icon})`).join(", "));
const path = (s) => { // the page draws each icon as one path
  const [, d] = icons[s.icon].body.match(/^<path fill="currentColor" d="([^"]*)"\/>$/) ?? [];
  if (!d) throw new Error(`The icon ${s.icon} (${s.id}) is not a single path: choose another one`);
  return d;
};
const body = SKILLS.map((s) => ` ${JSON.stringify(s.id)}: ${JSON.stringify(path(s))}`).join(",\n");
writeFileSync(new URL("src/icons.js", import.meta.url), `// Icons: game-icons.net, CC BY 3.0 (https://game-icons.net). 512x512 viewBox, one path each. Written by icons.mjs.\nconst ICONS = {\n${body}\n};\n`);
console.log(SKILLS.length + " icons");

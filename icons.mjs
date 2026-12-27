// Writes src/icons.js with the icon each skill names in src/skills.js.
//   node icons.mjs <icons.json>     the file of the npm package @iconify-json/game-icons
import { readFileSync, writeFileSync } from "node:fs";
import { load } from "./load.mjs";

const { icons } = JSON.parse(readFileSync(process.argv[2], "utf8"));
const { ALL: SKILLS } = load();
const missing = SKILLS.filter((s) => !icons[s.icon]);
if (missing.length) throw new Error("Unknown icons: " + missing.map((s) => `${s.id} (${s.icon})`).join(", "));
const body = SKILLS.map((s) => ` ${JSON.stringify(s.id)}: ${JSON.stringify(icons[s.icon].body.replaceAll('fill="currentColor"', ""))}`).join(",\n");
writeFileSync(new URL("src/icons.js", import.meta.url), `// Icons: game-icons.net, CC BY 3.0 (https://game-icons.net). 512x512 viewBox. Written by icons.mjs.\nconst ICONS = {\n${body}\n};\n`);
console.log(SKILLS.length + " icons");

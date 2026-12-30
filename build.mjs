// Packs everything into one HTML file that opens anywhere, with no server and no internet.
//   node build.mjs            -> dist/homo-discens.html (empty map), and dist/homo-discens-<profile>.html for each file of
//                                profiles/, a folder Git ignores
//                             -> dist/obsidian/human-skill-tree/, the same empty map as an Obsidian plugin
import { mkdirSync, readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, parse } from "node:path";
import { fileURLToPath } from "node:url";
import { fields, languages, load } from "./load.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const text = (...p) => readFileSync(join(root, ...p), "utf8");
const data = (mime, ...p) => `data:${mime};base64,${readFileSync(join(root, ...p)).toString("base64")}`;

const FONTS = [
  ["Cormorant", 600, "normal", "cormorant-600.woff2"],
  ["Cormorant", 500, "italic", "cormorant-500i.woff2"],
  ["Alegreya Sans", 400, "normal", "alegreyasans-400.woff2"],
  ["Alegreya Sans", 700, "normal", "alegreyasans-700.woff2"],
  ["IM Fell English", 400, "normal", "imfell-400.woff2"],
  ["IM Fell English", 400, "italic", "imfell-400i.woff2"],
  ["Alegreya", 400, "normal", "alegreya-500.woff2"],
  ["Alegreya", 400, "italic", "alegreya-500i.woff2"],
  ["Alegreya", 700, "normal", "alegreya-700.woff2"],
  ["Meddon", 400, "normal", "meddon-400.woff2"],
];
const faces = FONTS.map(([family, weight, style, file]) =>
  `@font-face{font-family:"${family}";font-weight:${weight};font-style:${style};src:url(${data("font/woff2", "assets", "fonts", file)}) format("woff2")}`).join("\n");

const NOTICE = `<!--
Homo Discens ${JSON.parse(text("package.json")).version} - https://github.com/CrisLottz/homo-discens - code: MIT License, (c) 2026 CrisLottz
Male figure: Vesalius, Epitome, Wellcome Collection, CC BY 4.0 (cut out and recoloured). Female figure: Bidloo and de Lairesse, 1690, public domain.
Engravings of the ascensions: public domain or CC0, 15th to 19th century; the author and the source of each one are in the page and in the README.
Icons: game-icons.net, CC BY 3.0. Fonts: Cormorant, Alegreya, Alegreya Sans, IM Fell English and Meddon, SIL Open Font License 1.1 (assets/fonts/OFL.txt).
-->`;

const ASCENSIONS = Object.fromEntries(load().FIELDS.map((f) => [f.id, data("image/webp", "assets", "ascensions", `${f.id}.webp`)]));

function page(profile) {
  const script = [
    `const BODY_MAN = "${data("image/webp", "assets", "body-man.webp")}", BODY_WOMAN = "${data("image/webp", "assets", "body-woman.webp")}", PAPER = "${data("image/webp", "assets", "paper.webp")}", ASCENSIONS = ${JSON.stringify(ASCENSIONS)};`,
    ...["curves.js", "speak.js", ...languages, ...fields, "figures.js", "sheet.js", "icons.js", "skills.js", "layout.js", "plane-map.js", "sky.js", "plane.js", "branches.js", "questions.js"].map((n) => text("src", n)), profile ?? "", ...["quiz.js", "filters.js", "app.js"].map((n) => text("src", n)),
  ].join("\n").replaceAll("</script", "<\\/script");
  // Replacement functions, so "$" inside the code is never read as a pattern.
  return text("src", "index.html")
    .replace("<html", () => `${NOTICE}\n<html`)
    .replace("<!--STYLE-->", () => `<style>\n${faces}\n${text("src", "style.css")}</style>`)
    .replace("<!--SCRIPT-->", () => `<script>\n${script}\n</script>`);
}

mkdirSync(join(root, "dist"), { recursive: true });
const out = (name, html) => { writeFileSync(join(root, "dist", name), html); console.log(name, Math.round(html.length / 1024) + " KB"); };
out("homo-discens.html", page());

// The Obsidian plugin carries the page inside its code, because Obsidian installs only main.js, manifest.json and styles.css.
const SLOT = 'const PAGE = "";', shell = text("obsidian", "main.js");
if (!shell.includes(SLOT)) throw new Error(`obsidian/main.js has no ${SLOT}`);
mkdirSync(join(root, "dist", "obsidian", "human-skill-tree"), { recursive: true });
out("obsidian/human-skill-tree/main.js", shell.replace(SLOT, () => `const PAGE = ${JSON.stringify(page())};`));
out("obsidian/human-skill-tree/styles.css", text("obsidian", "styles.css"));
out("obsidian/human-skill-tree/manifest.json", text("manifest.json")); // Obsidian wants it in the root of the repository
if (existsSync(join(root, "profiles")))
  for (const file of readdirSync(join(root, "profiles")).filter((n) => n.endsWith(".js")))
    out(`homo-discens-${parse(file).name}.html`, page(text("profiles", file)));

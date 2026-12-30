// Fails if the built Obsidian plugin doesn't carry the same page as the website, could use the network or breaks
// Obsidian's rules for its manifest. Run it after build.mjs.
//   node scripts/check-plugin.mjs
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const built = read("dist/obsidian/human-skill-tree/main.js"), manifest = JSON.parse(read("dist/obsidian/human-skill-tree/manifest.json")), wrong = [];

// The plugin runs with an empty stand-in for Obsidian: enough to see that it loads and which page it carries.
class Empty {}
const module = { exports: {} };
const obsidian = { ItemView: Empty, Plugin: Empty, PluginSettingTab: Empty, Setting: Empty, Notice: Empty, moment: { locale: () => "en" }, normalizePath: (path) => path };
const page = vm.runInNewContext(`(function (module, require) { ${built}\nreturn PAGE; })`)(module, () => obsidian);
if (typeof module.exports !== "function") wrong.push("it doesn't export a plugin");
if (page !== read("dist/homo-discens.html")) wrong.push("its page is not dist/homo-discens.html");

const shell = read("obsidian/main.js");
if (/\bfetch\s*\(|requestUrl|XMLHttpRequest|WebSocket|sendBeacon|\beval\s*\(|https?:\/\//.test(shell)) wrong.push("its own code could reach a server");
if (!shell.includes("default-src 'none'") || /allow-same-origin/.test(shell)) wrong.push("the page is not isolated");
if (!shell.includes("SITES.test(url.hostname)") || /\bopenExternal\b|require\("(?!obsidian")/.test(shell)) wrong.push("a link of the page could open any address");
if (manifest.version !== JSON.parse(read("package.json")).version) wrong.push("its version is not the one of package.json");
if (!/^[a-z-]+$/.test(manifest.id) || manifest.id.includes("obsidian")) wrong.push("its id breaks Obsidian's rules");
if (manifest.description.length > 250 || !manifest.description.endsWith(".")) wrong.push("its description breaks Obsidian's rules");

if (wrong.length) { console.log("WRONG: " + wrong.join("; ")); process.exit(1); }
console.log(`ok: Obsidian plugin ${manifest.version}, the same page as the website, no network`);

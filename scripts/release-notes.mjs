// Checks a version before it is released and writes its notes and title, for the release workflow.
//   node scripts/release-notes.mjs <version> <out_dir>
// It fails, so nothing is published, when the version is not x.y.z, package.json says another one,
// or CHANGELOG.md has no section for it or an empty one.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [version, out] = process.argv.slice(2);
const fail = (message) => { console.error(message); process.exit(1); };
if (!version || !out) fail("usage: node scripts/release-notes.mjs <version> <out_dir>");
const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");

if (!/^\d+\.\d+\.\d+$/.test(version)) fail(`${version} is not x.y.z.`);
const own = JSON.parse(read("package.json")).version;
if (own !== version) fail(`package.json says ${own}, not ${version}.`);

const lines = read("CHANGELOG.md").split(/\r?\n/);
const start = lines.findIndex((line) => line === `## ${version}` || line.startsWith(`## ${version} `));
if (start < 0) fail(`CHANGELOG.md has no section for ${version}.`);
const rest = lines.slice(start + 1), end = rest.findIndex((line) => line.startsWith("## "));
const notes = (end < 0 ? rest : rest.slice(0, end)).join("\n").trim();
if (!notes) fail(`The section for ${version} is empty.`);

const name = lines[start].split("·")[1]?.trim();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "notes.md"), notes + "\n");
writeFileSync(join(out, "title.txt"), `Homo Discens ${version}${name ? ` · ${name}` : ""}\n`);
console.log(`ok: notes for ${version}`);

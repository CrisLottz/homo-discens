// Asks Wikipedia whether the articles of the people on the body and in the branches still exist, are about one person or event and have
// not moved. It needs internet and goes slowly on purpose, so it is run by hand and is not part of the build:
//   node scripts/check-people.mjs [branch, or body]
import { load } from "../load.mjs";

const d = load(), only = process.argv[2], wait = (ms) => new Promise((done) => setTimeout(done, ms)), wrong = [], places = {};
const note = (where, code, all) => { for (const [skill, people] of Object.entries(all)) for (const p of people) { const { hostname, pathname } = new URL(p.url), title = decodeURIComponent(pathname.slice(6)).replaceAll("_", " "); ((places[hostname] ??= {})[title] ??= []).push(`${where}, ${code}, ${skill}: ${p.name}`); } };
for (const code of Object.keys(d.LANG)) {
  if (!only || only === "body") note("body", code, d.texts(code).people);
  for (const [id, branch] of Object.entries(d.BRANCHES)) if ((!only || id === only) && branch[code]) note(id, code, d.fieldTexts(id, code).people);
}

let n = 0;
for (const [host, titles] of Object.entries(places)) {
  const all = Object.keys(titles);
  for (let i = 0; i < all.length; i += 50) {
    const ask = new URLSearchParams({ action: "query", format: "json", formatversion: "2", redirects: "1", prop: "pageprops", ppprop: "disambiguation", titles: all.slice(i, i + 50).join("|") });
    let said; for (let turn = 1; !said && turn < 6; turn++) { const r = await fetch(`https://${host}/w/api.php`, { method: "POST", body: ask, headers: { "User-Agent": "homo-discens-check/1.0 (https://github.com/CrisLottz/homo-discens)" } }); if (r.ok) said = (await r.json()).query; else await wait(5000 * turn); }
    if (!said) throw new Error(`${host} doesn't answer`);
    const moved = Object.fromEntries((said.redirects ?? []).map((r) => [r.from, r.to])), was = Object.fromEntries((said.normalized ?? []).map((r) => [r.to, r.from]));
    for (const [from, to] of Object.entries(moved)) wrong.push(`${titles[was[from] ?? from]}: the article is now "${to}"`);
    for (const page of said.pages) { const who = titles[was[page.title] ?? page.title] ?? page.title; if (page.missing) wrong.push(`${who}: no article "${page.title}" in ${host}`); if (page.pageprops?.disambiguation !== undefined) wrong.push(`${who}: "${page.title}" in ${host} is a list of several`); n++; }
    await wait(1500);
  }
}
console.log(wrong.length ? "WRONG:\n" + wrong.join("\n") : `ok: ${n} articles`);
process.exit(wrong.length ? 1 : 0);

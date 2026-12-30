// The filter card: what to see, from which level, in which parts, with which connections, and a search by name.
// app.js keeps the filter and applies it to the map; this file only draws the controls.
const VIEWS = ["todo", "se", "alcance", "falta", "oxidadas", "dudas", "mias"]; // everything, known, within reach, to learn, rusty, to confirm, own
const NO_FILTER = () => ({ view: "todo", level: 1, parts: [], text: "", links: "todas" });
function makeFilters({ h, box, filter, change, matches, levelText, reach, rusted, known, select, whole, hasOwn, everything, look }) {
  const choice = (text, on, act, title = "") => { const b = h("button", { textContent: text, onclick: act, title }); b.setAttribute("aria-pressed", on); return b; };
  const group = (name, kind, ...kids) => { const g = h("div", { className: kind }, ...kids); g.setAttribute("role", "group"); g.setAttribute("aria-label", name); return g; };
  const set = (what) => { Object.assign(filter(), what); change(); draw(); };
  const search = h("input", { className: "field", type: "search", autocomplete: "off", oninput: () => { filter().text = search.value; change(); draw(); } });
  const controls = h("div"), results = h("div");
  const x = h("button", { className: "close", textContent: "×", onclick: close }), title = h("h2");
  box.append(x, title, search, controls, results);
  function write() { // what does not depend on the filter
    title.textContent = T.ui.filters; x.setAttribute("aria-label", T.sieve.closeIt); search.placeholder = T.sieve.search; search.setAttribute("aria-label", T.sieve.search);
    if (box.classList.contains("open")) draw();
  }

  function draw() {
    const f = filter(), found = matches(), help = T.views[f.view][1], kept = document.activeElement?.closest("[data-key]")?.dataset.key;
    const key = (b, k) => { b.dataset.key = k; return b; };
    if (search.value !== f.text) search.value = f.text;
    controls.replaceChildren(...[
      h("h3", { textContent: T.sieve.see }), group(T.sieve.see, "chips", ...VIEWS.filter((v) => v !== "mias" || hasOwn()).map((v) => key(choice(T.views[v][0], f.view === v, () => set({ view: v })), "v" + v))),
      help && h("p", { className: "dim", textContent: help }),
      ["se", "oxidadas"].includes(f.view) && h("h3", { textContent: T.sieve.from }), ["se", "oxidadas"].includes(f.view) && group(T.sieve.from, "chips", ...LEVELS.slice(1).map((n, i) => key(choice(n, f.level === i + 1, () => set({ level: i + 1 })), "l" + i))),
      h("h3", { textContent: T.sieve.parts }), group(T.sieve.parts, "chips", ...REGIONS.map((r) => key(choice(r.name, f.parts.includes(r.id), () => set({ parts: f.parts.includes(r.id) ? f.parts.filter((p) => p !== r.id) : [...f.parts, r.id] })), "p" + r.id))),
      h("h3", { textContent: T.sieve.branches }), group(T.sieve.branches, "chips", ...FIELDS.filter((x) => BRANCHES[x.id]).map((x) => key(choice(x.name, f.parts.includes(x.id), () => { const on = !f.parts.includes(x.id); set({ parts: on ? [...f.parts, x.id] : f.parts.filter((p) => p !== x.id) }); if (on) look(x.id); }), "b" + x.id))),
      h("h3", { textContent: T.sieve.links }), group(T.sieve.links, "chips", ...[["todas", T.sieve.all], ["mias", T.sieve.mine], ["ninguna", T.sieve.none]].map(([id, n]) => key(choice(n, f.links === id, () => set({ links: id })), "c" + id))),
    ].filter(Boolean));
    if (kept) controls.querySelector(`[data-key="${kept}"]`)?.focus();
    const row = (s) => h("li", {}, h("button", { className: "pick" + (known(s.id) ? " on" : "") + (rusted(s.id) ? " rusty" : ""), onclick: () => select(s.id) }, h("i"), h("b", { textContent: s.name }), h("span", { textContent: f.view === "alcance" ? T.ui.linked(reach(s.id)) : known(s.id) ? levelText(s.id) : "" })));
    results.replaceChildren(...[
      h("h3", { textContent: T.sieve.found(found.length) }), !found.length && h("p", { className: "dim", textContent: T.sieve.empty }),
      h("button", { className: "link", textContent: T.sieve.clear, onclick: () => { Object.assign(filter(), NO_FILTER()); change(); draw(); search.focus(); } }),
      found.length < everything().length && h("ul", { className: "picks" }, ...found.map(row)),
    ].filter(Boolean));
  }
  function open() { whole(); box.classList.add("open"); draw(); whole(); if (!matchMedia("(hover: none)").matches) search.focus({ preventScroll: true }); }
  function close(stay) { if (box.classList.contains("open")) { box.classList.remove("open"); if (stay !== true) whole(); } } // stay: the camera is going somewhere else
  write();
  return { open, close, write, draw: () => box.classList.contains("open") && draw(), isOpen: () => box.classList.contains("open") };
}

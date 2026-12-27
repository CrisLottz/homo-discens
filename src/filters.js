// The filter card: what to see, from which level, in which parts, with which connections, and a search by name.
// app.js keeps the filter and applies it to the map; this file only draws the controls.
const VIEWS = [
  { id: "todo", name: "Todo" }, { id: "se", name: "Lo que sé" }, { id: "alcance", name: "A mi alcance", help: "Aún no las sabes, pero se conectan con dos o más que sí." },
  { id: "falta", name: "Por aprender" }, { id: "oxidadas", name: "Oxidadas" }, { id: "dudas", name: "Por confirmar" }, { id: "mias", name: "Añadidas por mí" },
];
const NO_FILTER = () => ({ view: "todo", level: 1, parts: [], text: "", links: "todas" });
function makeFilters({ h, box, filter, change, matches, levelText, reach, rusted, known, select, whole, hasOwn }) {
  const choice = (text, on, act, title = "") => { const b = h("button", { textContent: text, onclick: act, title }); b.setAttribute("aria-pressed", on); return b; };
  const group = (name, kind, ...kids) => { const g = h("div", { className: kind }, ...kids); g.setAttribute("role", "group"); g.setAttribute("aria-label", name); return g; };
  const set = (what) => { Object.assign(filter(), what); change(); draw(); };
  const search = h("input", { className: "field", type: "search", placeholder: "Buscar una habilidad", autocomplete: "off", oninput: () => { filter().text = search.value; change(); draw(); } });
  search.setAttribute("aria-label", "Buscar una habilidad");
  const controls = h("div"), results = h("div");
  const x = h("button", { className: "close", textContent: "×", onclick: close }); x.setAttribute("aria-label", "Cerrar los filtros");
  box.append(x, h("h2", { textContent: "Filtros" }), search, controls, results);

  function draw() {
    const f = filter(), found = matches(), view = VIEWS.find((v) => v.id === f.view), kept = document.activeElement?.closest("[data-key]")?.dataset.key;
    const key = (b, k) => { b.dataset.key = k; return b; };
    if (search.value !== f.text) search.value = f.text;
    controls.replaceChildren(...[
      h("h3", { textContent: "Ver" }), group("Ver", "chips", ...VIEWS.filter((v) => v.id !== "mias" || hasOwn()).map((v) => key(choice(v.name, f.view === v.id, () => set({ view: v.id })), "v" + v.id))),
      view.help && h("p", { className: "dim", textContent: view.help }),
      ["se", "oxidadas"].includes(f.view) && h("h3", { textContent: "Desde el nivel" }), ["se", "oxidadas"].includes(f.view) && group("Desde el nivel", "chips", ...LEVELS.slice(1).map((n, i) => key(choice(n, f.level === i + 1, () => set({ level: i + 1 })), "l" + i))),
      h("h3", { textContent: "Partes del cuerpo" }), group("Partes del cuerpo", "chips", ...REGIONS.map((r) => key(choice(r.name, f.parts.includes(r.id), () => set({ parts: f.parts.includes(r.id) ? f.parts.filter((p) => p !== r.id) : [...f.parts, r.id] })), "p" + r.id))),
      h("h3", { textContent: "Conexiones" }), group("Conexiones", "chips", ...[["todas", "Todas"], ["mias", "Entre lo que sé"], ["ninguna", "Ninguna"]].map(([id, n]) => key(choice(n, f.links === id, () => set({ links: id })), "c" + id))),
    ].filter(Boolean));
    if (kept) controls.querySelector(`[data-key="${kept}"]`)?.focus();
    const row = (s) => h("li", {}, h("button", { className: "pick" + (known(s.id) ? " on" : "") + (rusted(s.id) ? " rusty" : ""), onclick: () => select(s.id) }, h("i"), h("b", { textContent: s.name }), h("span", { textContent: f.view === "alcance" ? `${reach(s.id)} conexiones` : known(s.id) ? levelText(s.id) : "" })));
    results.replaceChildren(...[
      h("h3", { textContent: found.length === 1 ? "1 habilidad" : `${found.length} habilidades` }), !found.length && h("p", { className: "dim", textContent: "Ninguna cumple todo eso. Quita algún filtro." }),
      h("button", { className: "link", textContent: "Quitar los filtros", onclick: () => { Object.assign(filter(), NO_FILTER()); change(); draw(); search.focus(); } }),
      found.length < SKILLS.length && h("ul", { className: "picks" }, ...found.map(row)),
    ].filter(Boolean));
  }
  function open() { whole(); box.classList.add("open"); draw(); whole(); if (!matchMedia("(hover: none)").matches) search.focus({ preventScroll: true }); }
  function close() { if (box.classList.contains("open")) { box.classList.remove("open"); whole(); } }
  return { open, close, draw: () => box.classList.contains("open") && draw(), isOpen: () => box.classList.contains("open") };
}

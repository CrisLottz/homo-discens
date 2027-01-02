// What the side panel says about the branches: the list of the thirty fields, one branch with all its skills, one skill
// with its tests and its two feats, and an ascension with its conditions. app.js opens them and moves the camera.
function makeBranches(app) {
  const { h, get, known, rusted, master, levelText, skillOf, ties, ascent } = app;
  const STAR = "M12 2.6l2.9 6.2 6.7.8-5 4.6 1.4 6.7L12 17.5l-6 3.4 1.4-6.7-5-4.6 6.7-.8z";
  const stars = (n, name) => { const box = h("span", { className: name }); for (let i = 0; i < n; i++) { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"), p = document.createElementNS("http://www.w3.org/2000/svg", "path"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); p.setAttribute("d", STAR); s.append(p); box.append(s); } return box; };
  const fieldOf = (id) => FIELDS.find((f) => f.id === id), own = (id) => LEAVES.filter((s) => s.field === id), up = (t) => t[0].toUpperCase() + t.slice(1);
  const link = (text, onclick, name = "link") => h("button", { className: name, textContent: text, onclick });
  const row = (id, note) => h("li", {}, h("button", { className: "pick" + (known(id) ? " on" : "") + (rusted(id) ? " rusty" : ""), onclick: () => app.select(id) }, h("i"), h("b", { textContent: skillOf(id).name }), h("span", { textContent: note ?? (known(id) ? levelText(id) : "") })));
  const place = (s) => (written(s.field) ? BRANCHES[s.field][TONGUE].boughs[s.bough][0] : fieldOf(s.field).name); // its bough, or the whole branch while it is being written
  const famous = (list, title) => (list?.length ? [h("h3", { className: "gap", textContent: title }), h("ul", { className: "famous" }, ...list.map((p) => { const a = h("a", { href: p.url, target: "_blank", rel: "noopener noreferrer" }, h("b", { textContent: p.name }), h("span", { textContent: p.did }), p.tongue !== TONGUE && h("em", { textContent: T.plane.articleIn(p.tongue) })); return h("li", {}, a); })), h("p", { className: "dim by", textContent: T.plane.theirStory })] : []); // people of real life, each with their article
  const steps = (id) => ascent(id).steps, done = (id) => steps(id).filter((s) => s.ok).length;
  const count = (id) => { const all = own(id), n = all.filter((s) => known(s.id)).length, m = all.filter((s) => master(s.id)).length; return T.plane.count(n, all.length) + (m ? `. ${T.plane.masters(m)}` : ""); };

  // The five tests and the two feats, the same for a skill of a branch and for one of the body.
  const box = (key, text, on, name, mark, act) => { const b = h("button", { className: name, onclick: act }, mark, h("span", { textContent: text })); b.setAttribute("role", "checkbox"); b.setAttribute("aria-checked", on); b.dataset.key = key; return b; };
  const tests = (id) => { const passed = passedTests(get(id)), next = TESTS.find((n) => !passed.includes(n));
    return [h("h3", { textContent: T.ui.mark }), h("ol", {}, ...skillOf(id).tests.map((t, i) => h("li", {}, box("t" + i, t, passed.includes(i + 1), "test" + (i + 1 === next ? " next" : ""), h("i", { textContent: "✓" }), () => app.setTests(id, toggled(passed, i + 1), "t" + i)))))]; };
  const feats = (id, how) => { const s = skillOf(id), v = get(id), passed = passedTests(v), won = doneFeats(v), feat = s.feats.map((t, i) => box("f" + i, t, won.includes(i + 1), "test", stars(1, "one"), () => app.mark(id, { feats: FEATS.filter((x) => (x === i + 1) !== won.includes(x)) }, "f" + i)));
    const when = won.length > 0 && h("textarea", { className: "field", rows: 3, value: v.when ?? "", maxLength: STORY, placeholder: T.plane.when, oninput: (e) => app.when(id, e.target.value) }); if (when) when.setAttribute("aria-label", T.plane.when);
    return [h("div", { className: "feat" }, h("h3", { textContent: T.plane.master }), h("p", { className: "how", textContent: how }), feat[0], h("div", { className: "or", textContent: T.or }), feat[1], when, won.length > 0 && passed.length < 5 && h("p", { className: "wait", textContent: T.plane.wait(5 - passed.length) })), ...famous(s.people, T.plane.famous)]; };

  const pages = {
    menu() {
      const parts = REGIONS.map((r) => [r, FIELDS.filter((f) => skillOf(f.root).region === r.id)]).filter(([, list]) => list.length); // by the part of the body they come out of
      return [h("h2", { textContent: T.plane.all }), h("p", { className: "dim", textContent: T.plane.intro }), link(T.ui.guide, () => app.visit("guide")),
        ...parts.flatMap(([r, list]) => [h("h3", { className: "gap", textContent: r.name }), h("ul", { className: "picks tight" }, ...list.map((f) => { const here = written(f.id), look = (on) => () => app.shine(on ? f.id : null); return h("li", {}, h("button", { className: "pick" + (own(f.id).some((s) => known(s.id)) ? " on" : ""), onclick: () => app.visit("field", f.id), onpointerenter: look(true), onpointerleave: look(false), onfocus: look(true), onblur: look(false) }, h("i"), h("b", { textContent: f.name }), h("span", { className: here ? "" : "soon", textContent: here ? T.plane.reached(own(f.id).filter((s) => known(s.id)).length, own(f.id).length) : T.plane.soon }))); }))])];
    },
    guide() { return [app.part(T.plane.branches, "menu"), h("h2", { textContent: T.ui.guide }), ...T.plane.guide.flatMap(([name, text]) => [h("h3", { className: "gap", textContent: name }), h("p", { textContent: text })])]; },
    field(id) {
      const f = fieldOf(id), root = skillOf(f.root), part = app.regionName(root.region), from = [h("h3", { className: "gap", textContent: T.plane.grows }), h("ul", { className: "picks" }, row(f.root, part))];
      if (!written(id)) return [app.part(T.plane.branches, "menu"), h("h2", { textContent: f.name }), h("p", { className: "level off", textContent: T.plane.soon }), h("p", { textContent: own(id).length ? T.plane.begun : T.plane.blank }), own(id).length > 0 && h("ul", { className: "picks" }, ...own(id).map((s) => row(s.id))), ...from, h("h3", { className: "gap", textContent: `${T.plane.leads}: ${f.ascension}` }), ...engraving(f, false)];
      const lit = ascent(id).lit;
      return [app.part(T.plane.branches, "menu"), h("h2", { textContent: f.name }), h("p", { className: "dim", textContent: `${T.plane.grows}: ${part}, ${T.low(root.name)}` }), h("p", { className: "level", textContent: count(id) }),
        h("button", { className: "btn climb" + (lit ? " lit" : ""), onclick: () => app.visit("climb", id) }, stars(1, "stars"), h("span", { textContent: T.plane.steps(f.ascension, done(id), steps(id).length) })),
        ...Object.entries(BRANCHES[id].boughs).flatMap(([b]) => { const [name, motto] = BRANCHES[id][TONGUE].boughs[b], all = [...guestsOf(id), ...own(id)].filter((s) => s.bough === b); return [h("h3", { className: "gap", textContent: name }), h("p", { className: "dim motto", textContent: motto }), h("ul", { className: "picks tight" }, ...all.map((s) => row(s.id, skillOf(s.id).field || known(s.id) ? undefined : T.plane.onBody)))]; }),
        ...from, link(T.plane.saveBranch, () => app.image(id), "btn")];
    },
    climb(id) {
      const f = fieldOf(id), lit = ascent(id).lit, texts = BRANCHES[id][TONGUE].summit;
      const need = steps(id).map((s, i) => { const [name, text] = texts[i], b = BRANCHES[id][TONGUE].boughs;
        const now = s.parts ? s.parts.map((p) => T.plane.has(skillOf(p.id).name, Math.min(p.has, p.need), p.need)).join(". ") : s.boughs ? T.plane.reached(Math.min(s.count, s.of), s.of) + (s.count ? `: ${T.list(s.boughs.map((x) => b[x][0]))}` : "") : s.best ? skillOf(s.best).name : "";
        const li = h("li", { className: s.ok ? "yes" : "" }, h("i", { textContent: "✓" }), h("b", { textContent: name }), h("span", { textContent: text }), now && h("em", { textContent: now })); return li; });
      return [app.part(f.name, "field", id), h("h2", { textContent: f.ascension }), h("p", { className: "level" + (lit ? "" : " off"), textContent: lit ? T.plane.lit(forFigure(BRANCHES[id][TONGUE].title, app.figure())) : T.plane.off(done(id), need.length) }),
        ...engraving(f, lit), h("p", { textContent: T.plane.rule(need.length) }), h("ul", { className: "need" }, ...need), ...famous(fieldTexts(id, TONGUE).people["@"], T.plane.arrived)];
    },
    leaf(id) {
      const s = skillOf(id), f = fieldOf(s.field), whole = written(s.field), v = get(id), rusty = rusted(id), top = master(id);
      const links = [...ties[id]].sort((a, b) => get(b[0]).level - get(a[0]).level).map(([o, { why }]) => { const t = skillOf(o); return h("li", {}, h("button", { className: rusted(o) ? "rusty" : known(o) ? "on" : "", onclick: () => app.select(o) }, h("i"), h("b", { textContent: t.name }), h("span", { textContent: `${up(why)}. ${t.field ? place(t) : app.regionName(t.region)}` }))); });
      return [app.part(whole ? `${f.name}. ${place(s)}` : f.name, "field", s.field), h("h2", { textContent: s.name }),
        h("p", { className: "level" + (rusty ? " rusty" : v.level ? "" : " off") }, h("span", { textContent: levelText(id) + (v.level && !top ? `. ${T.ui.ofFive(v.level)}` : "") }), top && stars(3, "stars")),
        v.why && app.reason(v), ...tests(id), ...feats(id, T.plane.rare),
        v.level > 0 && link(rusty ? T.ui.again : T.ui.dropped, () => app.mark(id, { rusty: !rusty }), "btn"),
        h("h3", { className: "gap", textContent: T.plane.leads }), whole ? link(T.plane.steps(f.ascension, done(s.field), steps(s.field).length), () => app.visit("climb", s.field), "btn") : link(f.ascension, () => app.visit("field", s.field), "btn"), !whole && h("p", { className: "dim", textContent: T.plane.later }),
        h("h3", { className: "gap", textContent: T.ui.linkedTo }), h("ul", { className: "kin-list" }, ...links)];
    },
  };
  const engraving = (f, lit) => { const img = h("img", { src: ASCENSIONS[f.id], alt: f.ascension, className: "engraving" + (lit ? " lit" : ""), width: 480, height: 667 }); return [img, h("p", { className: "dim by", textContent: f.by }), h("p", { textContent: f.why })]; };

  function draw(box, { kind, id }, key) {
    const x = h("button", { className: "close", textContent: "×", onclick: app.close }); x.setAttribute("aria-label", T.ui.close);
    box.classList.toggle("rusty-on", kind === "leaf" && rusted(id)); box.replaceChildren(...[x, ...pages[kind](id)].filter(Boolean)); if (key) box.querySelector(`[data-key="${key}"]`)?.focus({ preventScroll: true });
  }
  const inPlate = (id) => { const list = ties[id] ?? [], goes = FIELDS.filter((f) => f.root === id); // what the panel of a skill of the body adds
    return [...goes.map((f) => link(T.plane.goesOn(f.name), () => app.visit("field", f.id), "btn")), list.length > 0 && h("h3", { className: "gap", textContent: T.plane.inside }), list.length > 0 && h("ul", { className: "kin-list" }, ...list.map(([o, { why }]) => h("li", {}, h("button", { className: rusted(o) ? "rusty" : known(o) ? "on" : "", onclick: () => app.select(o) }, h("i"), h("b", { textContent: skillOf(o).name }), h("span", { textContent: `${up(why)}. ${fieldOf(skillOf(o).field).name}` })))))]; };
  return { draw, inPlate, stars, tests, feats, count, about: (id) => { const f = fieldOf(id); return written(id) ? T.plane.about(f.ascension, own(id).filter((s) => known(s.id)).length, own(id).length) : f.ascension; } };
}

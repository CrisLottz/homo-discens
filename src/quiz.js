// The interview on screen: a card at the side of the map, which fills in while the person answers.
// The questions and the engine that chooses them are in questions.js; `app` is what app.js lends to it.
function makeQuiz(app) {
  const { h, box, skillOf, regionOf, levelOf } = app, state = () => app.state(), quiz = () => state().quiz;
  const brain = () => interview(SKILLS, CONNECTIONS, levelOf, quiz()), linked = () => [...CONNECTIONS, ...LEAF_LINKS];
  const count = () => app.everything().filter((s) => levelOf(s.id)).length;
  let step = null, past = [], more = false, open = null, typed = "";

  const copy = () => JSON.stringify({ own: state().own, skills: state().skills, quiz: quiz() });
  function go(to) { past.push({ step, was: copy() }); step = to; open = null; draw(true); }
  function back() { const p = past.pop(); if (!p) return; Object.assign(state(), JSON.parse(p.was)); step = p.step; open = null; app.rebuild(); draw(true); }
  const ahead = () => go(brain().next(more));
  const button = (text, onclick, kind = "") => h("button", { className: "btn " + kind, textContent: text, onclick });
  const link = (text, onclick) => h("button", { className: "link", textContent: text, onclick });

  function start() { past = []; more = false; step = { type: "hello" }; box.classList.add("open"); app.whole(); draw(true); }
  function close(stay) { if (!box.classList.contains("open")) return; box.classList.remove("open"); if (stay !== true) app.whole(); } // stay: the camera is going somewhere else

  // The skills of a question, each with its five proofs. The level is how many are marked.
  function rows(ids, rusty) {
    const list = h("ul", { className: "picks" });
    const fill = () => list.replaceChildren(...ids.map((id) => {
      const s = skillOf(id), level = levelOf(id), done = app.testsOf(id), here = open === id;
      const head = h("button", { className: "pick" + (level ? " on" : "") + (app.rusted(id) ? " rusty" : ""), onclick: () => { open = here ? null : id; app.show(s.region ?? null); fill(); list.querySelector(`[data-pick="${id}"]`).focus(); } }, h("i"), h("b", { textContent: s.name }), h("span", { textContent: level ? app.levelText(id) : "" }));
      head.dataset.pick = id; head.setAttribute("aria-expanded", here);
      if (!here) return h("li", {}, head);
      const tests = s.tests.map((t, i) => {
        const b = h("button", { className: "test", onclick: () => { app.set(id, toggled(done, i + 1), level ? app.rusted(id) : rusty); fill(); list.querySelectorAll(".test")[i]?.focus(); foot(); } }, h("i", { textContent: "✓" }), h("span", { textContent: t }));
        b.setAttribute("role", "checkbox"); b.setAttribute("aria-checked", done.includes(i + 1)); return h("li", {}, b);
      });
      const idle = level > 0 && link(app.rusted(id) ? T.ui.still : T.ui.dropped, () => { app.set(id, done, !app.rusted(id)); fill(); });
      return h("li", {}, head, h("ol", {}, ...tests), idle);
    }));
    fill(); return list;
  }
  let foot = () => {};
  const forward = (ids, then) => { // the button says what will happen
    const b = button("", then, "main"), was = Object.fromEntries(ids.map((id) => [id, levelOf(id)]));
    foot = () => (b.textContent = ids.some((id) => levelOf(id)) || ids.some((id) => was[id]) ? T.quiz.next : T.quiz.none); foot(); return b;
  };

  const screens = {
    hello() {
      const n = count(), name = h("input", { className: "field", value: state().name, maxLength: 24, autocomplete: "off", placeholder: T.ui.yourName, oninput: (e) => app.rename(e.target.value) });
      name.setAttribute("aria-label", T.ui.yourName);
      const pair = h("div", { className: "pair" }, ...["hombre", "mujer"].map((f) => { const b = h("button", { textContent: FIGURES[f].name, onclick: () => { app.figure(f); draw(); } }); b.setAttribute("aria-pressed", state().figure === f); return b; }));
      const words = h("div", { className: "pair" }, ...Object.keys(LANG).map((code) => { const b = h("button", { textContent: LANG[code].name, lang: code, onclick: () => app.tongue(code) }); b.setAttribute("aria-pressed", code === TONGUE); return b; })); words.setAttribute("role", "group"); words.setAttribute("aria-label", T.ui.language);
      return [h("h2", { textContent: T.quiz.hello }),
        h("p", { textContent: n ? T.quiz.have(n) : T.quiz.intro }),
        h("p", { className: "dim", textContent: T.quiz.stays }), words, name, pair,
        h("div", { className: "answers" }, button(T.quiz.start, ahead, "main")), link(T.quiz.byHand, close)];
    },
    topic() {
      const t = brain().topic(step.topic.id), n = Object.keys(quiz().answers).length, say = (a) => { quiz().answers[t.id] = a; app.save(); };
      const have = t.skills.filter((id) => levelOf(id)).map((id) => T.low(skillOf(id).name)), some = brain().order(t).filter((id) => !levelOf(id)).slice(0, 3).map((id) => T.low(skillOf(id).name));
      app.show(app.mainRegion(t.skills));
      const yes = (a) => () => { const before = copy(); say(a); past.push({ step, was: before }); step = { type: "which", topic: t, rusty: a === "antes" }; open = null; draw(true); };
      const no = () => { const before = copy(); say("no"); past.push({ step, was: before }); step = brain().next(more); draw(true); };
      return [h("p", { className: "part", textContent: T.quiz.number(n + 1, found()) }), h("h2", { textContent: forFigure(T.topics[t.id], state().figure) }),
        h("p", { className: "dim", textContent: t.private ? T.quiz.intimate : have.length ? T.quiz.already(T.list(have), some.length ? T.list(some, T.or) : "") : T.quiz.like(T.list(some, T.or)) }),
        h("div", { className: "answers" }, button(have.length ? T.quiz.yesMore : T.quiz.yes, yes("si"), "main"), !t.private && !have.length && button(T.quiz.before, yes("antes")), button(t.private ? T.quiz.skip : have.length ? T.quiz.noMore : T.quiz.no, no))];
    },
    which() {
      const ids = (step.order ??= brain().order(brain().topic(step.topic.id)));
      return [h("h2", { textContent: step.rusty ? T.quiz.whatBefore : T.quiz.what }), h("p", { className: "dim", textContent: T.quiz.openEach }), rows(ids, step.rusty), h("div", { className: "answers stay" }, forward(ids, ahead))];
    },
    guess() {
      const s = skillOf(step.id), about = linked().filter((c) => (c.a === s.id && levelOf(c.b)) || (c.b === s.id && levelOf(c.a))).map((c) => T.low(skillOf(c.a === s.id ? c.b : c.a).name)).slice(0, 3);
      const told = (yes) => () => { const before = copy(); quiz().guesses[s.id] = yes; quiz().lastGuess = Object.keys(quiz().answers).length; app.save(); past.push({ step, was: before }); step = yes ? { type: "right", id: s.id } : brain().next(more); open = s.id; draw(true); };
      app.show(s.region ?? null);
      return [h("p", { className: "part", textContent: T.quiz.guessing }), h("h2", { textContent: T.quiz.guess(T.low(s.name)) }), h("p", { className: "dim", textContent: T.quiz.because(T.list(about)) }),
        h("div", { className: "answers" }, button(T.quiz.right, told(true), "main"), button(T.quiz.wrong, told(false)))];
    },
    right() { open ??= step.id; return [h("h2", { textContent: T.quiz.howFar }), h("p", { className: "dim", textContent: T.quiz.hardest }), rows([step.id], false), h("div", { className: "answers stay" }, forward([step.id], ahead))]; },
    text() {
      app.show(null);
      const area = h("textarea", { className: "field", rows: 5, value: typed, placeholder: T.quiz.example, oninput: (e) => { typed = e.target.value; ok.textContent = typed.trim() ? T.quiz.next : T.quiz.nothing; } });
      area.setAttribute("aria-label", T.quiz.others);
      const ok = button(typed.trim() ? T.quiz.next : T.quiz.nothing, () => { const list = readSkills(typed, app.everything()); go(list.length ? { type: "sort", list } : { type: "end" }); }, "main");
      return [h("h2", { textContent: T.quiz.else }), h("p", { className: "dim", textContent: T.quiz.write }), area, h("div", { className: "answers" }, ok)];
    },
    sort() {
      const list = h("ul", { className: "sort" }), fill = () => { list.replaceChildren(...step.list.map((item, i) => {
        const choose = h("select", { onchange: (e) => { item.keep = e.target.value === "="; if (!item.keep) item.region = e.target.value; } });
        if (item.known) choose.append(h("option", { value: "=", textContent: T.quiz.same(skillOf(item.known).name), selected: item.keep !== false }));
        for (const r of REGIONS) choose.append(h("option", { value: r.id, textContent: T.quiz.newIn(r.name), selected: (!item.known || item.keep === false) && r.id === item.region }));
        const name = h("input", { className: "field", value: item.name, maxLength: 28, oninput: (e) => { item.name = e.target.value; } }), out = h("button", { className: "out", textContent: "×", onclick: () => { step.list.splice(i, 1); if (step.list.length) fill(); else back(); } });
        name.setAttribute("aria-label", T.quiz.called); choose.setAttribute("aria-label", T.quiz.where(item.name)); out.setAttribute("aria-label", T.quiz.drop(item.name));
        return h("li", {}, name, out, choose);
      })); }; fill();
      const add = () => { const before = copy(), list = step.list.filter((x) => x.name.trim()), ids = [...new Set(list.map((x) => (x.known && x.keep !== false ? x.known : app.addOwn(x.name, x.region))))]; app.rebuild(); typed = ""; past.push({ step, was: before }); step = ids.length ? { type: "levels", ids } : { type: "end" }; open = ids[0]; draw(true); };
      return [h("h2", { textContent: T.quiz.understood }), h("p", { className: "dim", textContent: T.quiz.fix }), list, h("div", { className: "answers stay" }, button(T.quiz.add, add, "main"))];
    },
    levels() { return [h("h2", { textContent: T.quiz.howFar }), h("p", { className: "dim", textContent: T.quiz.hardestEach }), rows(step.ids, false), h("div", { className: "answers stay" }, button(T.quiz.next, () => go({ type: "end" }), "main"))]; },
    end() {
      app.show(null);
      const n = count(), hits = Object.values(quiz().guesses), left = brain().remaining(), class_ = app.title();
      const best = app.everything().filter((s) => levelOf(s.id)).sort((a, b) => levelOf(b.id) - levelOf(a.id)).slice(0, 5);
      const reach = SKILLS.filter((s) => !levelOf(s.id) && s.region !== "pelvis").map((s) => ({ s, n: CONNECTIONS.filter((c) => (c.a === s.id && levelOf(c.b)) || (c.b === s.id && levelOf(c.a))).length })).filter((x) => x.n > 1).sort((a, b) => b.n - a.n).slice(0, 3);
      const jump = (s, text) => h("li", {}, h("button", { className: "pick on" + (app.rusted(s.id) ? " rusty" : ""), onclick: () => app.select(s.id) }, h("i"), h("b", { textContent: s.name }), h("span", { textContent: text })));
      return [h("h2", { textContent: class_ || T.quiz.begins }), h("p", { textContent: `${found()}${hits.length ? T.quiz.hits(hits.filter(Boolean).length, hits.length) : ""}` }),
        best.length > 0 && h("h3", { textContent: T.quiz.highest }), best.length > 0 && h("ul", { className: "picks" }, ...best.map((s) => jump(s, app.levelText(s.id)))),
        reach.length > 0 && h("h3", { textContent: T.quiz.nearest }), reach.length > 0 && h("ul", { className: "picks next" }, ...reach.map(({ s, n }) => jump(s, T.ui.linked(n)))),
        h("div", { className: "answers" }, button(T.quiz.see, close, "main"), ...FIELDS.filter((f) => BRANCHES[f.id] && (levelOf(f.root) || LEAVES.some((s) => s.field === f.id && levelOf(s.id)))).map((f) => button(T.plane.follow(f.name), () => app.visit("field", f.id))), button(T.ui.image, app.image), left > 0 && button(T.quiz.keep(left), () => { more = true; ahead(); }), button(T.quiz.another, () => go({ type: "text" })))];
    },
  };
  const found = () => { return T.quiz.found(count()); };

  function draw(fresh) {
    const x = h("button", { className: "close", textContent: "×", onclick: close }); x.setAttribute("aria-label", T.quiz.closeIt);
    foot = () => {};
    box.replaceChildren(...[x, ...screens[step.type](), past.length > 0 && step.type !== "hello" && link(T.quiz.previous, back), !["hello", "text", "sort", "levels", "end"].includes(step.type) && link(T.quiz.finish, () => go({ type: "text" }))].filter(Boolean));
    if (!fresh) return;
    box.scrollTop = 0; const title = box.querySelector("h2"); title.tabIndex = -1; title.focus({ preventScroll: true });
  }
  return { start, close, write: () => box.classList.contains("open") && draw(), isOpen: () => box.classList.contains("open") };
}

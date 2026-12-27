// The interview on screen: a card at the side of the map, which fills in while the person answers.
// The questions and the engine that chooses them are in questions.js; `app` is what app.js lends to it.
function makeQuiz(app) {
  const { h, box, byId, regionOf, levelOf } = app, state = () => app.state(), quiz = () => state().quiz;
  const brain = () => oracle(SKILLS, CONNECTIONS, levelOf, quiz());
  const count = () => SKILLS.filter((s) => levelOf(s.id)).length;
  const low = (name) => (/^.[A-ZÁÉÍÓÚ]/.test(name) ? name : name[0].toLowerCase() + name.slice(1)); // "IA" stays, "Piano" -> "piano"
  const several = (names, last = "y") => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} ${last === "y" && /^h?i(?!e)/i.test(names.at(-1)) ? "e" : last} ${names.at(-1)}`);
  let step = null, past = [], more = false, open = null, typed = "";

  const copy = () => JSON.stringify({ own: state().own, skills: state().skills, quiz: quiz() });
  function go(to) { past.push({ step, was: copy() }); step = to; open = null; draw(true); }
  function back() { const p = past.pop(); if (!p) return; Object.assign(state(), JSON.parse(p.was)); step = p.step; open = null; app.rebuild(); draw(true); }
  const ahead = () => go(brain().next(more));
  const button = (text, onclick, kind = "") => h("button", { className: "btn " + kind, textContent: text, onclick });
  const link = (text, onclick) => h("button", { className: "link", textContent: text, onclick });

  function start() { past = []; more = false; step = { type: "hello" }; box.classList.add("open"); app.whole(); draw(true); }
  function close() { if (!box.classList.contains("open")) return; box.classList.remove("open"); app.whole(); }

  // The skills of a question, each with its five proofs. Choosing the highest one you have done sets the level.
  function rows(ids, rusty) {
    const list = h("ul", { className: "picks" });
    const fill = () => list.replaceChildren(...ids.map((id) => {
      const s = byId[id], level = levelOf(id), here = open === id;
      const head = h("button", { className: "pick" + (level ? " on" : "") + (app.rusted(id) ? " rusty" : ""), onclick: () => { open = here ? null : id; app.show(s.region); fill(); list.querySelector(`[data-pick="${id}"]`).focus(); } }, h("i"), h("b", { textContent: s.name }), h("span", { textContent: level ? app.levelText(id) : "" }));
      head.dataset.pick = id; head.setAttribute("aria-expanded", here);
      if (!here) return h("li", {}, head);
      const tests = s.tests.map((t, i) => {
        const b = h("button", { className: "test", onclick: () => { const now = i + 1 === level ? i : i + 1; app.set(id, now, now > 0 && (level ? app.rusted(id) : rusty)); fill(); list.querySelectorAll(".test")[i]?.focus(); foot(); } }, h("i", { textContent: "✓" }), h("span", { textContent: t }));
        b.setAttribute("role", "checkbox"); b.setAttribute("aria-checked", i < level); return h("li", {}, b);
      });
      const idle = level > 0 && link(app.rusted(id) ? "Todavía la practico" : "Hace tiempo que no la practico", () => { app.set(id, level, !app.rusted(id)); fill(); });
      return h("li", {}, head, h("ol", {}, ...tests), idle);
    }));
    fill(); return list;
  }
  let foot = () => {};
  const forward = (ids, then) => { // the button says what will happen
    const b = button("", then, "main"), was = Object.fromEntries(ids.map((id) => [id, levelOf(id)]));
    foot = () => (b.textContent = ids.some((id) => levelOf(id)) || ids.some((id) => was[id]) ? "Seguir" : "Ninguna de estas"); foot(); return b;
  };

  const screens = {
    hello() {
      const n = count(), name = h("input", { className: "field", value: state().name, maxLength: 24, autocomplete: "off", placeholder: "Tu nombre", oninput: (e) => app.rename(e.target.value) });
      name.setAttribute("aria-label", "Tu nombre");
      const pair = h("div", { className: "pair" }, ...["hombre", "mujer"].map((f) => { const b = h("button", { textContent: FIGURES[f].name, onclick: () => { app.figure(f); draw(); } }); b.setAttribute("aria-pressed", state().figure === f); return b; }));
      return [h("h2", { textContent: "¿Qué sabes hacer?" }),
        h("p", { textContent: n ? `Tu mapa ya tiene ${n} habilidades. Con unas veinte preguntas busco las que faltan.` : "Respondes unas veinte preguntas y tu mapa se va llenando. Al final añades lo que falte con tus palabras." }),
        h("p", { className: "dim", textContent: "Tus respuestas se quedan en este navegador." }), name, pair,
        h("div", { className: "answers" }, button("Empezar", ahead, "main")), link("Prefiero llenarlo a mano", close)];
    },
    topic() {
      const t = step.topic, n = Object.keys(quiz().answers).length, say = (a) => { quiz().answers[t.id] = a; app.save(); };
      const have = t.skills.filter((id) => levelOf(id)).map((id) => low(byId[id].name)), some = brain().order(t).filter((id) => !levelOf(id)).slice(0, 3).map((id) => low(byId[id].name));
      app.show(app.mainRegion(t.skills));
      const yes = (a) => () => { const before = copy(); say(a); past.push({ step, was: before }); step = { type: "which", topic: t, rusty: a === "antes" }; open = null; draw(true); };
      const no = () => { const before = copy(); say("no"); past.push({ step, was: before }); step = brain().next(more); draw(true); };
      return [h("p", { className: "part", textContent: `Pregunta ${n + 1}. ${found()}` }), h("h2", { textContent: t.ask }),
        h("p", { className: "dim", textContent: t.private ? "Trata de citas, consentimiento, salud y pareja. No sale en la imagen que guardas, a menos que lo actives en Opciones." : have.length ? `En tu mapa ya tienes ${several(have)}.${some.length ? ` ¿Algo más, como ${several(some, "o")}?` : ""}` : `Por ejemplo, ${several(some, "o")}.` }),
        h("div", { className: "answers" }, button(have.length ? "Sí, hay más" : "Sí", yes("si"), "main"), !t.private && !have.length && button("Antes sí, ya no", yes("antes")), button(t.private ? "Prefiero saltarla" : have.length ? "No, eso es todo" : "No", no))];
    },
    which() {
      const ids = (step.order ??= brain().order(step.topic));
      return [h("h2", { textContent: step.rusty ? "¿Qué hacías?" : "¿Qué, exactamente?" }), h("p", { className: "dim", textContent: "Abre cada una y marca lo más difícil que ya hiciste." }), rows(ids, step.rusty), h("div", { className: "answers stay" }, forward(ids, ahead))];
    },
    guess() {
      const s = byId[step.id], about = CONNECTIONS.filter((c) => (c.a === s.id && levelOf(c.b)) || (c.b === s.id && levelOf(c.a))).map((c) => low(byId[c.a === s.id ? c.b : c.a].name)).slice(0, 3);
      const told = (yes) => () => { const before = copy(); quiz().guesses[s.id] = yes; quiz().lastGuess = Object.keys(quiz().answers).length; app.save(); past.push({ step, was: before }); step = yes ? { type: "right", id: s.id } : brain().next(more); open = s.id; draw(true); };
      app.show(s.region);
      return [h("p", { className: "part", textContent: "Déjame adivinar" }), h("h2", { textContent: `También sabes algo de ${low(s.name)}.` }), h("p", { className: "dim", textContent: `Lo digo por ${several(about)}.` }),
        h("div", { className: "answers" }, button("Acertaste", told(true), "main"), button("Fallaste", told(false)))];
    },
    right() { open ??= step.id; return [h("h2", { textContent: "¿Hasta dónde llegaste?" }), h("p", { className: "dim", textContent: "Marca lo más difícil que ya hiciste." }), rows([step.id], false), h("div", { className: "answers stay" }, forward([step.id], ahead))]; },
    text() {
      app.show(null);
      const area = h("textarea", { className: "field", rows: 5, value: typed, placeholder: "tocar el ukelele, hablar ruso, hacer origami", oninput: (e) => { typed = e.target.value; ok.textContent = typed.trim() ? "Seguir" : "No falta nada"; } });
      area.setAttribute("aria-label", "Otras habilidades");
      const ok = button(typed.trim() ? "Seguir" : "No falta nada", () => { const list = readSkills(typed, SKILLS); go(list.length ? { type: "sort", list } : { type: "end" }); }, "main");
      return [h("h2", { textContent: "¿Qué más sabes hacer?" }), h("p", { className: "dim", textContent: "Escríbelo con tus palabras, separado por comas. Si no está en el mapa, le hago un lugar." }), area, h("div", { className: "answers" }, ok)];
    },
    sort() {
      const list = h("ul", { className: "sort" }), fill = () => { list.replaceChildren(...step.list.map((item, i) => {
        const choose = h("select", { onchange: (e) => { item.keep = e.target.value === "="; if (!item.keep) item.region = e.target.value; } });
        if (item.known) choose.append(h("option", { value: "=", textContent: `Es «${byId[item.known].name}»`, selected: item.keep !== false }));
        for (const r of REGIONS) choose.append(h("option", { value: r.id, textContent: `Nueva en ${r.name}`, selected: (!item.known || item.keep === false) && r.id === item.region }));
        const name = h("input", { className: "field", value: item.name, maxLength: 28, oninput: (e) => { item.name = e.target.value; } }), out = h("button", { className: "out", textContent: "×", onclick: () => { step.list.splice(i, 1); if (step.list.length) fill(); else back(); } });
        name.setAttribute("aria-label", "Nombre"); choose.setAttribute("aria-label", `Dónde va ${item.name}`); out.setAttribute("aria-label", `Quitar ${item.name}`);
        return h("li", {}, name, out, choose);
      })); }; fill();
      const add = () => { const before = copy(), list = step.list.filter((x) => x.name.trim()), ids = [...new Set(list.map((x) => (x.known && x.keep !== false ? x.known : app.addOwn(x.name, x.region))))]; app.rebuild(); typed = ""; past.push({ step, was: before }); step = ids.length ? { type: "levels", ids } : { type: "end" }; open = ids[0]; draw(true); };
      return [h("h2", { textContent: "Esto entendí" }), h("p", { className: "dim", textContent: "Corrige el nombre o la parte del cuerpo si hace falta." }), list, h("div", { className: "answers stay" }, button("Añadir al mapa", add, "main"))];
    },
    levels() { return [h("h2", { textContent: "¿Hasta dónde llegaste?" }), h("p", { className: "dim", textContent: "Marca lo más difícil que ya hiciste en cada una." }), rows(step.ids, false), h("div", { className: "answers stay" }, button("Seguir", () => go({ type: "end" }), "main"))]; },
    end() {
      app.show(null);
      const n = count(), hits = Object.values(quiz().guesses), left = brain().remaining(), class_ = app.title();
      const best = SKILLS.filter((s) => levelOf(s.id)).sort((a, b) => levelOf(b.id) - levelOf(a.id)).slice(0, 5);
      const reach = SKILLS.filter((s) => !levelOf(s.id) && s.region !== "pelvis").map((s) => ({ s, n: CONNECTIONS.filter((c) => (c.a === s.id && levelOf(c.b)) || (c.b === s.id && levelOf(c.a))).length })).filter((x) => x.n > 1).sort((a, b) => b.n - a.n).slice(0, 3);
      const jump = (s, text) => h("li", {}, h("button", { className: "pick on" + (app.rusted(s.id) ? " rusty" : ""), onclick: () => app.select(s.id) }, h("i"), h("b", { textContent: s.name }), h("span", { textContent: text })));
      return [h("h2", { textContent: class_ || "Tu mapa empieza aquí" }), h("p", { textContent: `${found()}${hits.length ? ` Adiviné ${hits.filter(Boolean).length} de ${hits.length}.` : ""}` }),
        best.length > 0 && h("h3", { textContent: "Lo más alto de tu mapa" }), best.length > 0 && h("ul", { className: "picks" }, ...best.map((s) => jump(s, app.levelText(s.id)))),
        reach.length > 0 && h("h3", { textContent: "Lo que más se conecta con lo que ya sabes" }), reach.length > 0 && h("ul", { className: "picks next" }, ...reach.map(({ s, n }) => jump(s, `${n} conexiones`))),
        h("div", { className: "answers" }, button("Ver mi mapa", close, "main"), button("Guardar imagen", app.image), left > 0 && button(`Seguir preguntando (${left === 1 ? "queda 1" : `quedan ${left}`})`, () => { more = true; ahead(); }), button("Añadir otra", () => go({ type: "text" })))];
    },
  };
  const found = () => { const n = count(); return n ? `Llevas ${n} ${n === 1 ? "habilidad" : "habilidades"}.` : ""; };

  function draw(fresh) {
    const x = h("button", { className: "close", textContent: "×", onclick: close }); x.setAttribute("aria-label", "Cerrar las preguntas");
    foot = () => {};
    box.replaceChildren(...[x, ...screens[step.type](), past.length > 0 && step.type !== "hello" && link("Volver a la anterior", back), !["hello", "text", "sort", "levels", "end"].includes(step.type) && link("Terminar aquí", () => go({ type: "text" }))].filter(Boolean));
    if (!fresh) return;
    box.scrollTop = 0; const title = box.querySelector("h2"); title.tabIndex = -1; title.focus({ preventScroll: true });
  }
  return { start, close, isOpen: () => box.classList.contains("open") };
}

// Учебное меню (Telegram Mini App). Содержимое — в content.js.
(function () {
  const tg = window.Telegram && window.Telegram.WebApp;
  const app = document.getElementById("app");
  const params = new URLSearchParams(location.search);
  const stream = params.get("stream") || "";
  const user = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || {};

  if (tg) {
    tg.ready();
    tg.expand();
    try { tg.setHeaderColor("secondary_bg_color"); } catch (e) {}
  }

  // ---------- хранилище: Telegram CloudStorage (общий для всех устройств) или localStorage ----------
  const cloud = tg && tg.CloudStorage && tg.isVersionAtLeast && tg.isVersionAtLeast("6.9") ? tg.CloudStorage : null;
  const store = {
    get(key) {
      return new Promise((res) => {
        if (cloud) cloud.getItem(key, (err, v) => res(err ? localStorage.getItem(key) : v || localStorage.getItem(key)));
        else res(localStorage.getItem(key));
      });
    },
    set(key, val) {
      try { localStorage.setItem(key, val); } catch (e) {}
      if (cloud) cloud.setItem(key, val, () => {});
    },
  };
  let state = { mistakes: [], best: {} };
  async function loadState() {
    try {
      const m = await store.get("mistakes");
      const b = await store.get("best");
      state.mistakes = m ? JSON.parse(m) : [];
      state.best = b ? JSON.parse(b) : {};
    } catch (e) {}
  }
  function saveState() {
    store.set("mistakes", JSON.stringify(state.mistakes));
    store.set("best", JSON.stringify(state.best));
  }

  // ---------- навигация ----------
  const stack = [];
  function go(fn, ...args) { stack.push([fn, args]); render(); }
  function back() { if (stack.length > 1) { stack.pop(); render(); } }
  function home() { stack.length = 1; render(); }
  function render() {
    const [fn, args] = stack[stack.length - 1];
    app.innerHTML = "";
    const el = document.createElement("div");
    el.className = "fade";
    app.appendChild(el);
    fn(el, ...args);
    window.scrollTo(0, 0);
    if (tg && tg.BackButton) stack.length > 1 ? tg.BackButton.show() : tg.BackButton.hide();
    if (tg && tg.MainButton) tg.MainButton.hide();
  }
  if (tg && tg.BackButton) tg.BackButton.onClick(back);

  const haptic = (t) => { try { tg && tg.HapticFeedback && (t === "ok" || t === "err" ? tg.HapticFeedback.notificationOccurred(t === "ok" ? "success" : "error") : tg.HapticFeedback.impactOccurred("light")); } catch (e) {} };
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const plural = (n, f) => f[(n % 10 === 1 && n % 100 !== 11) ? 0 : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? 1 : 2];
  const findQ = (key) => { const [tid, qi] = key.split(":"); const t = CONTENT.tests.find((x) => x.id === tid); return t && t.questions[+qi] ? { test: t, q: t.questions[+qi], key } : null; };

  function menuItem(parent, icon, title, desc, onClick, right) {
    const b = h("button", "item");
    b.innerHTML = `<div class="ico">${icon}</div><div><div class="t">${esc(title)}</div>${desc ? `<div class="d">${esc(desc)}</div>` : ""}</div>` + (right || `<div class="r">›</div>`);
    b.onclick = () => { haptic(); onClick(); };
    parent.appendChild(b);
  }

  // ---------- главный экран ----------
  function Home(el) {
    const name = user.first_name ? esc(user.first_name) : "студент";
    const doneTests = Object.keys(state.best).length;
    const hero = h("div", "hero");
    hero.innerHTML = `<div class="brand">EasyENT · Английский язык</div><h1>Привет, ${name}! 👋</h1><p>Что будем повторять сегодня?</p>
      <div class="stats">${stream ? `<span class="chip">Поток ${esc(stream)}</span>` : ""}<span class="chip">Тестов пройдено: ${doneTests}/${CONTENT.tests.length}</span><span class="chip">Ошибок: ${state.mistakes.length}</span></div>`;
    el.appendChild(hero);
    const m = h("div", "menu");
    const nTerms = CONTENT.terms.reduce((s, d) => s + d.cards.length, 0);
    menuItem(m, "📘", "Карточки с важной терминологией", `${nTerms} ${plural(nTerms, ["карточка", "карточки", "карточек"])}`, () => go(DeckList, "terms"));
    const nVoc = CONTENT.vocab.reduce((s, d) => s + d.cards.length, 0);
    menuItem(m, "🗂️", "Карточки для пополнения словарного запаса", `Фразовые глаголы, идиомы, лексика · ${nVoc} ${plural(nVoc, ["карточка", "карточки", "карточек"])}`, () => go(DeckList, "vocab"));
    menuItem(m, "📝", "Пробные тесты", `${CONTENT.tests.length} ${plural(CONTENT.tests.length, ["тест", "теста", "тестов"])}`, () => go(TestList));
    const mc = state.mistakes.length;
    menuItem(m, "🔁", "Работа над ошибками", mc ? "Повтори вопросы, где ошибся" : "Здесь появятся вопросы, где ты ошибёшься", () => go(Mistakes),
      mc ? `<span class="badge">${mc}</span>` : undefined);
    el.appendChild(m);
  }

  // ---------- списки колод ----------
  function DeckList(el, kind) {
    const decks = CONTENT[kind];
    el.appendChild(h("div", "h2", kind === "terms" ? "Терминология" : "Словарный запас"));
    el.appendChild(h("p", "sub", "Нажми на карточку, чтобы перевернуть её"));
    const m = h("div", "menu");
    decks.forEach((d, i) => menuItem(m, d.icon || "🃏", `${i + 1}) ${d.title}`, `${d.cards.length} ${plural(d.cards.length, ["карточка", "карточки", "карточек"])}`, () => go(Cards, d)));
    el.appendChild(m);
  }

  // ---------- карточки ----------
  function Cards(el, deck, order) {
    let cards = order || deck.cards.slice();
    let i = 0;
    el.appendChild(h("div", "h2", esc(deck.title)));
    const counter = h("div", "counter");
    const bar = h("div", "bar", "<i></i>");
    const scene = h("div", "scene");
    const card = h("div", "card");
    scene.appendChild(card);
    const row = h("div", "row");
    const prev = h("button", "btn small", "←");
    const flipB = h("button", "btn", "Перевернуть");
    const next = h("button", "btn small primary", "→");
    row.append(prev, flipB, next);
    const row2 = h("div", "row");
    const shuf = h("button", "btn", "🔀 Перемешать");
    row2.append(shuf);
    el.append(counter, bar, scene, row, row2);

    function show() {
      const c = cards[i];
      card.classList.remove("flip");
      card.innerHTML = `<div class="face front"><div class="big">${esc(c.front)}</div><div class="tap">нажми, чтобы перевернуть</div></div>
        <div class="face back"><div class="mid">${esc(c.back)}</div>${c.ex ? `<div class="ex">${esc(c.ex)}</div>` : ""}</div>`;
      counter.textContent = `${i + 1} из ${cards.length}`;
      bar.firstChild.style.width = `${((i + 1) / cards.length) * 100}%`;
      prev.disabled = i === 0;
      next.textContent = i === cards.length - 1 ? "✓" : "→";
    }
    const flip = () => { haptic(); card.classList.toggle("flip"); };
    card.onclick = flip; flipB.onclick = flip;
    prev.onclick = () => { if (i > 0) { i--; haptic(); show(); } };
    next.onclick = () => { haptic(); if (i < cards.length - 1) { i++; show(); } else { back(); } };
    shuf.onclick = () => { haptic(); cards = shuffle(cards); i = 0; show(); };
    // свайпы
    let x0 = null;
    scene.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    scene.addEventListener("touchend", (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) (dx < 0 ? next : prev).onclick();
    });
    show();
  }

  // ---------- тесты ----------
  function TestList(el) {
    el.appendChild(h("div", "h2", "Пробные тесты"));
    el.appendChild(h("p", "sub", "Ответы проверяются сразу, ошибки попадают в «Работу над ошибками»"));
    const m = h("div", "menu");
    CONTENT.tests.forEach((t, i) => {
      const best = state.best[t.id];
      const right = best != null ? `<span class="badge ${best === t.questions.length ? "ok" : ""}">${best}/${t.questions.length}</span>` : undefined;
      menuItem(m, "📝", `${i + 1}) ${t.title}`, `${t.subtitle ? t.subtitle + " · " : ""}${t.questions.length} ${plural(t.questions.length, ["вопрос", "вопроса", "вопросов"])}`,
        () => go(Quiz, { title: t.title, items: t.questions.map((q, qi) => ({ test: t, q, key: `${t.id}:${qi}` })), testId: t.id }), right);
    });
    el.appendChild(m);
  }

  function passageBox(test, pid) {
    const p = test.passages && test.passages[pid];
    if (!p) return null;
    const d = h("details", "passage");
    d.innerHTML = `<summary>📖 Текст: ${esc(p[0])}</summary>` + p[1].split("\n").map((x) => `<p>${esc(x)}</p>`).join("");
    return d;
  }
  function answerText(q) {
    if (q.type === "multi") return q.answer.map((i) => q.options[i]).join(" · ");
    if (q.type === "match") return q.premises.map((p, i) => `${i + 1}) ${p} → ${q.answer[i].map((j) => q.options[j]).join(" / ")}`).join("; ");
    return q.options[q.answer];
  }

  function Quiz(el, run) {
    const items = run.items;
    let i = 0, score = 0;
    const wrongKeys = [];
    function showQ() {
      el.innerHTML = "";
      const it = items[i];
      const q = it.q, type = q.type || "single";
      el.appendChild(h("div", "h2", esc(run.title)));
      const bar = h("div", "bar", "<i></i>");
      bar.firstChild.style.width = `${(i / items.length) * 100}%`;
      el.appendChild(bar);
      const qc = h("div", "qcard");
      const hint = type === "multi" ? " · несколько ответов" : type === "match" ? " · соотнеси" : "";
      qc.appendChild(h("div", "qnum", `Вопрос ${q.n || i + 1}${run.mistakes ? " · " + esc(it.test.title) : " из " + items.length}${hint}`));
      if (q.passage) { const pb = passageBox(it.test, q.passage); if (pb) qc.appendChild(pb); }
      qc.appendChild(h("div", "qtext", esc(q.q)));
      if (q.ctx && q.ctx.length) qc.appendChild(h("div", "qctx", q.ctx.map(esc).join("<br>")));
      if (q.image) { const im = h("img", "qimg"); im.src = q.image; im.alt = "Иллюстрация к вопросу"; qc.appendChild(im); }
      el.appendChild(qc);
      const finish1 = (ok) => {
        if (ok) { score++; haptic("ok"); removeMistake(it.key); } else { haptic("err"); addMistake(it.key); wrongKeys.push(it.key); }
        const ex = h("div", "explain " + (ok ? "good" : "bad"), `${ok ? "✅ Верно!" : "❌ Неверно. Правильно: <b>" + esc(answerText(q)) + "</b>."} ${q.explain ? esc(q.explain) : ""}`);
        qc.appendChild(ex);
        const row = h("div", "row");
        const nb = h("button", "btn primary", i < items.length - 1 ? "Дальше →" : "Результат");
        nb.onclick = () => { haptic(); i++; i < items.length ? showQ() : finish(); };
        row.appendChild(nb);
        el.appendChild(row);
        nb.scrollIntoView({ behavior: "smooth", block: "nearest" });
      };
      const L = "ABCDEF";
      if (type === "single") {
        const opts = h("div", "opts");
        const btns = shuffle(q.options.map((o, oi) => oi)).map((oi, n) => {
          const b = h("button", "opt", `<b>${L[n]}</b><span>${esc(q.options[oi])}</span>`);
          b.onclick = () => {
            btns.forEach(([, x]) => (x.disabled = true));
            btns.forEach(([k, x]) => { if (k === q.answer) x.classList.add("right"); });
            const ok = oi === q.answer; if (!ok) b.classList.add("wrong");
            finish1(ok);
          };
          opts.appendChild(b); return [oi, b];
        });
        qc.insertBefore(opts, null);
      } else if (type === "multi") {
        const chosen = new Set();
        const opts = h("div", "opts");
        const btns = shuffle(q.options.map((o, oi) => oi)).map((oi, n) => {
          const b = h("button", "opt check", `<b>${L[n]}</b><span>${esc(q.options[oi])}</span>`);
          b.onclick = () => { haptic(); chosen.has(oi) ? chosen.delete(oi) : chosen.add(oi); b.classList.toggle("sel"); cb.disabled = chosen.size === 0; };
          opts.appendChild(b); return [oi, b];
        });
        qc.appendChild(opts);
        const cb = h("button", "btn primary", "Проверить");
        cb.disabled = true; cb.style.marginTop = "12px"; cb.style.width = "100%";
        cb.onclick = () => {
          cb.remove();
          btns.forEach(([k, x]) => { x.disabled = true; const good = q.answer.includes(k); if (good) x.classList.add("right"); else if (chosen.has(k)) x.classList.add("wrong"); });
          const ok = chosen.size === q.answer.length && q.answer.every((k) => chosen.has(k));
          finish1(ok);
        };
        qc.appendChild(cb);
      } else if (type === "match") {
        const list = h("div", "mopts", q.options.map((o, n) => `<p><b>${L[n]}</b> ${esc(o)}</p>`).join(""));
        qc.appendChild(list);
        const picks = [null, null];
        const rows = q.premises.map((p, pi) => {
          const r = h("div", "mrow");
          r.appendChild(h("div", "mprem", `<b>${pi + 1})</b> ${esc(p)}`));
          const bs = h("div", "mbtns");
          const btns = q.options.map((o, n) => {
            const b = h("button", "mbtn", L[n]);
            b.onclick = () => { haptic(); picks[pi] = n; btns.forEach((x) => x.classList.remove("sel")); b.classList.add("sel"); cb.disabled = picks.includes(null); };
            bs.appendChild(b); return b;
          });
          r.appendChild(bs); qc.appendChild(r);
          return btns;
        });
        const cb = h("button", "btn primary", "Проверить");
        cb.disabled = true; cb.style.marginTop = "12px"; cb.style.width = "100%";
        cb.onclick = () => {
          cb.remove();
          let ok = true;
          rows.forEach((btns, pi) => {
            btns.forEach((b, n) => { b.disabled = true; if (q.answer[pi].includes(n)) b.classList.add("right"); });
            if (!q.answer[pi].includes(picks[pi])) { ok = false; btns[picks[pi]].classList.add("wrong"); }
          });
          finish1(ok);
        };
        qc.appendChild(cb);
      }
    }
    function finish() {
      if (run.testId) { const prev = state.best[run.testId]; if (prev == null || score > prev) state.best[run.testId] = score; }
      saveState();
      el.innerHTML = "";
      const pct = Math.round((score / items.length) * 100);
      const msg = pct === 100 ? "Идеально! 🏆" : pct >= 80 ? "Отличный результат! 💪" : pct >= 50 ? "Хорошо, но есть что повторить 📚" : "Стоит повторить тему и попробовать снова 🙂";
      const r = h("div", "result");
      r.innerHTML = `<div class="qnum">${esc(run.title)}</div><div class="score">${score}/${items.length}</div><div class="h2" style="margin:0">${msg}</div><p>${pct}% правильных ответов</p>`;
      el.appendChild(r);
      const row = h("div", "row");
      if (wrongKeys.length) {
        const w = h("button", "btn primary", `🔁 Ошибки (${wrongKeys.length})`);
        w.onclick = () => { stack.pop(); go(Mistakes); };
        row.appendChild(w);
      }
      const again = h("button", "btn", "Ещё раз");
      again.onclick = () => { stack.pop(); go(Quiz, run.mistakes ? mistakesRun() : run); };
      const hm = h("button", "btn", "Меню");
      hm.onclick = home;
      row.append(again, hm);
      el.appendChild(row);
    }
    if (!items.length) { el.appendChild(h("div", "empty", `<div class="e">🎉</div>Ошибок нет — всё исправлено!`)); return; }
    showQ();
  }

  function addMistake(k) { if (!state.mistakes.includes(k)) state.mistakes.push(k); saveState(); }
  function removeMistake(k) { const n = state.mistakes.indexOf(k); if (n >= 0) { state.mistakes.splice(n, 1); saveState(); } }
  function mistakesRun() { return { title: "Работа над ошибками", items: shuffle(state.mistakes.map(findQ).filter(Boolean)), mistakes: true }; }

  // ---------- работа над ошибками ----------
  function Mistakes(el) {
    state.mistakes = state.mistakes.filter((k) => findQ(k));
    el.appendChild(h("div", "h2", "Работа над ошибками"));
    if (!state.mistakes.length) {
      el.appendChild(h("div", "empty", `<div class="e">✨</div>Ошибок пока нет.<br>Пройди пробный тест — вопросы, где ошибёшься, появятся здесь.`));
      const row = h("div", "row");
      const b = h("button", "btn primary", "📝 К пробным тестам");
      b.onclick = () => { stack.pop(); go(TestList); };
      row.appendChild(b); el.appendChild(row);
      return;
    }
    el.appendChild(h("p", "sub", `${state.mistakes.length} ${plural(state.mistakes.length, ["вопрос", "вопроса", "вопросов"])}. Ответь правильно — и вопрос исчезнет из списка.`));
    const row = h("div", "row");
    const b = h("button", "btn primary", "🔁 Пройти ошибки заново");
    b.onclick = () => go(Quiz, mistakesRun());
    row.appendChild(b);
    el.appendChild(row);
    const list = h("div", "mlist");
    state.mistakes.map(findQ).forEach((x) => {
      const d = h("div", "mitem");
      d.innerHTML = `<div class="src">${esc(x.test.title)}</div>${esc(x.q.q)}<div class="ans">✓ ${esc(answerText(x.q))}</div>${x.q.explain ? `<div class="src" style="margin-top:4px">${esc(x.q.explain)}</div>` : ""}`;
      list.appendChild(d);
    });
    el.appendChild(list);
  }

  loadState().then(() => { stack.push([Home, []]); render(); });
})();

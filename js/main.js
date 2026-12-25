{
  // Set to false before publishing: hides the pink "To confirm" notes and the preview bar.
  const PREVIEW = false;

  const S = window.SITE, P = window.PROJECTS.slice().sort((a, b) => a.order - b.order);
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm) document.documentElement.classList.add("calm");
  const fine = matchMedia("(pointer: fine)").matches;

  // Escape text, then highlight [placeholders] so they're easy to spot.
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const t = (s) => esc(s).replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>');
  const isPh = (url) => !url || url.includes("[");
  const href = (url) => (isPh(url) ? "#contact" : esc(url));
  const note = (s) => (s ? `<span class="confirm">To confirm: ${t(s)}</span>` : "");
  const chips = (arr) => `<ul class="chips">${arr.map((x) => `<li>${t(x)}</li>`).join("")}</ul>`;
  const img = (i, cls = "") => `<img${cls ? ` class="${cls}"` : ""} src="${esc(i.src)}" alt="${esc(i.alt)}" width="${i.w}" height="${i.h}" loading="lazy" decoding="async">`;
  const titleHtml = (p) => `${t(p.title)}${p.titleAr ? ` <span lang="ar">${esc(p.titleAr)}</span>` : ""}`;

  if (PREVIEW) { document.body.classList.add("is-preview"); $("preview-bar").hidden = false; }

  /* ---------- Home ---------- */
  $("hero-summary").innerHTML = t(S.summary);
  $("about-text").innerHTML = S.about.map((p) => `<p>${t(p)}</p>`).join("");
  $("skills").innerHTML = window.SKILLS.map((g) => `<div><h3>${t(g.group)}</h3>${chips(g.items)}</div>`).join("");
  document.querySelectorAll(".about-card .chips li").forEach((li, k) => li.style.setProperty("--c", k));
  if (S.photo && S.photo.src) $("portrait-frame").innerHTML = `<img src="${esc(S.photo.src)}" alt="" width="400" height="400" decoding="async">`;

  const featured = P.filter((p) => p.featured);
  $("featured").innerHTML = featured.map((p, i) => {
    const shots = p.cover ? img(p.cover, "wide") : p.images.slice(0, 2).map((x) => img(x)).join("");
    return `
    <article class="card reveal${i === 0 ? " first" : ""}" data-tags="${esc((p.tags || []).join(" "))}" aria-labelledby="t-${p.id}" style="--d:${(i % 2) * 0.08}s">
      <div class="shots${shots ? "" : " empty"}">${shots || "Screenshots coming soon"}</div>
      <div class="body">
        ${i === 0 ? '<span class="top-pill">Latest client project</span>' : ""}
        <h3 id="t-${p.id}">${titleHtml(p)}</h3>
        <div class="meta">${t(p.kind)} · ${t(p.year)}</div>
        <p>${t(p.tagline)}</p>
        ${p.role ? `<div class="role-line">My role: ${t(p.role)}</div>` : ""}
        ${note(p.approval)}
        ${chips(p.stack.slice(0, i === 0 ? 7 : 5))}
        <a class="more" href="#case-${p.id}">Read the case study <span class="sr">about ${esc(p.title)}</span><span class="arr" aria-hidden="true">→</span></a>
      </div>
    </article>`;
  }).join("");

  $("more").innerHTML = P.filter((p) => !p.featured).map((p, i) => `
    <article class="mini reveal" data-tags="${esc((p.tags || []).join(" "))}" style="--d:${(i % 4) * 0.06}s">
      <h4>${t(p.title)}</h4>
      <p>${t(p.tagline)}</p>
      ${chips(p.stack)}
      ${p.links.map((l) => `<a href="${href(l.url)}">${t(l.label)}<span class="sr"> for ${esc(p.title)}</span> →</a>`).join("")}
    </article>`).join("");

  const item = (x) => `<li><h3>${t(x.title)}</h3><div class="meta">${t(x.org)} · ${t(x.dates)}</div>${x.points ? `<ul>${x.points.map((p) => `<li>${t(p)}</li>`).join("")}</ul>` : ""}${note(x.confirm)}</li>`;
  $("exp").innerHTML = window.EXPERIENCE.map(item).join("");
  $("edu").innerHTML = window.EDUCATION.map(item).join("");
  document.querySelectorAll(".items > li").forEach((li, k) => li.style.setProperty("--k", k));

  /* ---------- Achievements ---------- */
  $("counters").innerHTML = window.COUNTERS.map((c) => `<div><b data-to="${c.value}" data-suffix="${esc(c.suffix || "")}">${c.value}${esc(c.suffix || "")}</b><span>${t(c.label)}</span></div>`).join("");
  $("comps").innerHTML = window.COMPETITIONS.map((c, k) => `
    <li class="comp tilt" style="--k:${k}">
      <span class="medal ${esc(c.medal || "blue")}" aria-hidden="true">${esc(c.rank)}</span>
      <div>
        <span class="kind">${t(c.kind)}</span>
        <h3>${t(c.title)}</h3>
        <p class="meta">${/^\d/.test(c.rank) ? `<span class="sr">${esc(c.rank)} place. </span>` : ""}${t(c.where)} · ${t(c.year)}</p>
        ${c.team ? `<p class="team">${t(c.team)}</p>` : ""}
        ${c.case ? `<a class="go" href="#case-${esc(c.case)}">See the project <span aria-hidden="true">→</span></a>` : ""}
      </div>
    </li>`).join("");
  $("certs").innerHTML = window.TRAINING.map((c, k) => `
    <li class="cert" style="--k:${k}">
      <span class="seal" aria-hidden="true">${esc(c.short || c.org[0])}</span>
      <div><h3>${t(c.title)}</h3><p class="meta">${t(c.org)}</p></div>
      <time>${t(c.dates)}</time>
    </li>`).join("");
  $("contact-links").innerHTML = S.links.map((l, i) => `<li><a class="btn ${i ? "ghost" : "primary"}" href="${href(l.url)}">${t(l.label)}${l.text ? `: ${t(l.text)}` : ""}</a></li>`).join("");
  $("year").textContent = new Date().getFullYear();

  /* ---------- Project filters ---------- */
  const FILTERS = [["all", "All"], ["mobile", "Mobile"], ["web", "Web"], ["team", "Team projects"], ["ai", "AI"]];
  $("filters").innerHTML = FILTERS.map(([k, l]) => `<button type="button" data-f="${k}" aria-pressed="${k === "all"}">${l}</button>`).join("");
  function applyFilter(k) {
    let n = 0;
    document.querySelectorAll("#featured .card, #more .mini").forEach((el) => {
      const show = k === "all" || el.dataset.tags.split(" ").includes(k);
      el.hidden = !show;
      if (show) { n++; el.classList.add("in"); }
    });
    document.querySelectorAll("#filters button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.f === k)));
    $("count").textContent = k === "all" ? "" : `${n} project${n === 1 ? "" : "s"}`;
  }
  $("filters").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) applyFilter(b.dataset.f); });

  /* ---------- Small interactions ---------- */
  // Rotating word in the hero
  const words = ["Flutter", "Firebase", "Supabase", "Next.js", "React Native"];
  let wi = 0;
  if (!calm) setInterval(() => { wi = (wi + 1) % words.length; $("rotator").innerHTML = `<span>${words[wi]}</span>`; }, 2200);

  // Reveal on scroll
  const io = "IntersectionObserver" in window && !calm ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;
  const watch = (root) => root.querySelectorAll(".reveal:not(.in)").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
  watch(document);

  // Spotlight that follows the pointer on project cards
  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest && e.target.closest(".card");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`);
    c.style.setProperty("--my", `${e.clientY - r.top}px`);
  });

  // Gentle parallax in the hero
  const stage = $("stage");
  if (!calm && matchMedia("(pointer: fine)").matches) {
    stage.closest(".hero").addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      stage.querySelectorAll(".layer").forEach((l) => { const d = +l.dataset.depth; l.style.transform = `translate(${-x * d}px, ${-y * d}px)`; });
    });
  }

  // Header shadow and back-to-top button
  const onScroll = () => { const y = scrollY > 20; $("header").classList.toggle("scrolled", y); $("totop").classList.toggle("show", scrollY > 700); };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $("totop").addEventListener("click", () => scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }));

  // Count numbers up when they appear
  function countUp(el) {
    const end = parseInt(el.textContent, 10);
    if (calm || !Number.isFinite(end) || end < 10 || String(end) !== el.textContent.trim()) return;
    const t0 = performance.now(), dur = 1100;
    const step = (now) => { const k = Math.min(1, (now - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* ---------- Added motion ---------- */
  // Scroll progress bar
  const prog = $("progress");
  const onProg = () => { const h = document.documentElement.scrollHeight - innerHeight; prog.style.setProperty("--p", h > 0 ? (scrollY / h).toFixed(4) : 0); };
  addEventListener("scroll", onProg, { passive: true }); addEventListener("resize", onProg); onProg();

  // Count a number up from 0 (keeps any suffix such as +)
  function tick(el, end, suffix = "", dur = 1200) {
    if (calm) { el.textContent = end + suffix; return; }
    const t0 = performance.now();
    const step = (now) => { const k = Math.min(1, (now - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suffix; if (k < 1) requestAnimationFrame(step); };
    el.textContent = "0" + suffix; requestAnimationFrame(step);
  }
  const once = (el, fn, threshold = 0.35) => {
    if (!("IntersectionObserver" in window)) return fn();
    const o = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fn(); o.disconnect(); } }), { threshold });
    o.observe(el);
  };
  once($("counters"), () => $("counters").querySelectorAll("b").forEach((b, k) => setTimeout(() => tick(b, +b.dataset.to, b.dataset.suffix), k * 120)));

  // The phone in "About" assembles itself, types the name and counts its numbers
  const build = $("build"), nameEl = $("type-name"), fullName = nameEl.textContent;
  let buildTimers = [];
  function runBuild() {
    buildTimers.forEach(clearTimeout); buildTimers = [];
    build.classList.remove("go", "done");
    if (calm) { build.classList.add("go", "done"); return; }
    nameEl.textContent = ""; nameEl.classList.add("caret");
    void build.offsetWidth;
    requestAnimationFrame(() => build.classList.add("go"));
    [...fullName].forEach((ch, k) => buildTimers.push(setTimeout(() => { nameEl.textContent += ch; }, 950 + k * 55)));
    buildTimers.push(setTimeout(() => nameEl.classList.remove("caret"), 950 + fullName.length * 55 + 600));
    build.querySelectorAll("[data-n]").forEach((b, k) => { b.textContent = "0"; buildTimers.push(setTimeout(() => tick(b, +b.dataset.n, "", 900), 1600 + k * 120)); });
    buildTimers.push(setTimeout(() => build.classList.add("done"), 2700));
  }
  once(build, runBuild, 0.3);
  $("replay").addEventListener("click", runBuild);

  // Competitions / Certificates tabs with a sliding indicator
  const tabs = [...document.querySelectorAll("#ach-tabs [role=tab]")], ind = document.querySelector(".seg-ind");
  const moveInd = (b) => { ind.style.setProperty("--l", b.offsetLeft + "px"); ind.style.setProperty("--w", b.offsetWidth + "px"); };
  function selectTab(b, focus) {
    tabs.forEach((x) => { const on = x === b; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; const panel = $(x.getAttribute("aria-controls")); panel.hidden = !on; panel.classList.remove("show"); });
    moveInd(b); if (focus) b.focus();
    const panel = $(b.getAttribute("aria-controls"));
    requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add("show")));
  }
  tabs.forEach((b) => b.addEventListener("click", () => selectTab(b)));
  $("ach-tabs").addEventListener("keydown", (e) => { if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return; const i = tabs.indexOf(document.activeElement); selectTab(tabs[(i + 1) % tabs.length], true); });
  moveInd(tabs[0]); addEventListener("resize", () => moveInd(tabs.find((b) => b.getAttribute("aria-selected") === "true")));
  once($("panel-comp"), () => $("panel-comp").classList.add("show"), 0.15);

  // 3D tilt on cards, magnetic buttons (mouse only)
  if (!calm && fine) {
    document.addEventListener("pointermove", (e) => {
      const c = e.target.closest && e.target.closest(".tilt, .card");
      if (!c) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      const max = c.classList.contains("first") ? 3 : 7;
      c.classList.add("tilting");
      c.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(-6px)`;
      c.style.setProperty("--mx", `${e.clientX - r.left}px`); c.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
    document.addEventListener("pointerout", (e) => {
      const c = e.target.closest && e.target.closest(".tilt, .card");
      if (c && !c.contains(e.relatedTarget)) { c.classList.remove("tilting"); c.style.transform = ""; }
    });
    document.addEventListener("pointermove", (e) => {
      const b = e.target.closest && e.target.closest(".btn");
      document.querySelectorAll(".btn.mag").forEach((x) => { if (x !== b) { x.classList.remove("mag"); x.style.transform = ""; } });
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.classList.add("mag");
      b.style.transform = `translate(${((e.clientX - r.left) / r.width - 0.5) * 10}px, ${((e.clientY - r.top) / r.height - 0.5) * 8}px)`;
    });
  }

  /* ---------- Case study ---------- */
  const section = (title, html, cls = "") => (html ? `<section class="reveal ${cls}"><h2>${title}</h2>${html}</section>` : "");
  const flow = (arr) => `<ul class="flow">${arr.map((x) => `<li>${t(x)}</li>`).join("")}</ul>`;
  /* ---------- App tour: a phone that walks through one track of screens at a time ---------- */
  const tourHtml = (tour) => `
    <div class="tour-tabs" role="tablist" aria-label="Choose whose side of the app to see">${tour.tracks.map((tr, k) => `<button type="button" role="tab" id="tt-${tr.id}" aria-selected="${!k}" aria-controls="tour" data-track="${k}">${t(tr.label)}<small>${tr.steps.length}</small></button>`).join("")}</div>
    <div class="tour" id="tour" role="tabpanel">
      <div class="tour-stage">
        <div class="phone" id="phone"><div class="bbar" aria-hidden="true"><i></i><i></i><i></i><span id="baddr"></span></div><div class="screen" id="screen"></div><span class="notch" aria-hidden="true"></span></div>
        <div class="tour-ctrl">
          <button type="button" data-step="-1" aria-label="Previous screen">←</button>
          <span id="tour-count" aria-live="polite"></span>
          <button type="button" data-step="1" aria-label="Next screen">→</button>
        </div>
      </div>
      <ol class="steps" id="steps"></ol>
    </div>
    ${tour.caption ? `<p class="meta">${t(tour.caption)}</p>` : ""}`;

  const filmHtml = (f) => `
    <div class="film">
      <video controls playsinline preload="none" poster="${esc(f.poster)}" width="${f.w}" height="${f.h}" aria-label="${esc(f.label)}"><source src="${esc(f.src)}" type="video/mp4"></video>
      <div><p>${t(f.text)}</p>${f.warning ? `<p class="meta">${t(f.warning)}</p>` : ""}</div>
    </div>`;

  function initTour(tour) {
    const root = $("tour"), screen = $("screen"), list = $("steps"), count = $("tour-count");
    let tr = 0, at = 0, stopped = calm, seen = false, hold = false;
    const steps = () => tour.tracks[tr].steps;
    const play = () => { root.classList.toggle("auto", !stopped); root.classList.toggle("playing", seen && !hold); };
    function loadTrack(k) {
      tr = k; at = 0;
      document.querySelectorAll(".tour-tabs [role=tab]").forEach((b) => b.setAttribute("aria-selected", String(+b.dataset.track === k)));
      root.setAttribute("aria-labelledby", "tt-" + tour.tracks[k].id);
      const T = tour.tracks[k], tall = Math.max(...T.steps.map((s) => s.h / s.w));
      root.dataset.device = T.device || "phone";
      root.classList.toggle("fit-top", T.fit === "top");
      screen.style.background = T.bg || "";
      $("phone").style.aspectRatio = T.device === "browser" ? `1 / ${tall.toFixed(3)}` : "";
      $("baddr").textContent = T.address || "";
      screen.innerHTML = steps().map((s, i) => img(s, i ? "" : "on")).join("");
      list.innerHTML = steps().map((s, i) => `<li${i ? "" : ' class="on"'}><button type="button" data-i="${i}"${i ? "" : ' aria-current="step"'}><span class="n">${i + 1}</span><span class="tx"><b>${t(s.title)}</b><span class="d">${t(s.text)}</span></span><span class="bar" aria-hidden="true"><i></i></span></button></li>`).join("");
      show(0, 0, false);
    }
    function show(i, dir, user) {
      const n = steps().length;
      i = (i + n) % n;
      const imgs = screen.children;
      [...imgs].forEach((el, k) => {
        el.classList.remove("on", "from-l", "from-r");
        el.style.removeProperty("--pan");
        el.toggleAttribute("aria-hidden", k !== i);
        if (k === i) { if (dir && !calm) { el.classList.add(dir > 0 ? "from-r" : "from-l"); void el.offsetWidth; el.classList.remove("from-r", "from-l"); } el.classList.add("on"); el.loading = "eager"; pan(el); }
      });
      if (imgs[(i + 1) % n]) imgs[(i + 1) % n].loading = "eager";
      [...list.children].forEach((li, k) => { li.classList.toggle("on", k === i); li.firstChild.toggleAttribute("aria-current", k === i); if (k === i) li.firstChild.setAttribute("aria-current", "step"); });
      at = i;
      count.textContent = `${i + 1} / ${n}`;
      count.setAttribute("aria-live", user ? "polite" : "off");
    }
    // A screenshot taller than the screen scrolls slowly to its end, like a visitor reading it
    function pan(el) {
      if (calm || !root.classList.contains("fit-top")) return;
      const run = () => { const over = el.offsetHeight - screen.clientHeight; if (over > 4 && el.classList.contains("on")) el.style.setProperty("--pan", `-${over}px`); };
      el.complete ? setTimeout(run, 60) : el.addEventListener("load", run, { once: true });
    }
    const go = (i, dir) => { stopped = true; play(); show(i, dir, true); };
    document.querySelectorAll(".tour-tabs [role=tab]").forEach((b) => b.addEventListener("click", () => { stopped = true; play(); loadTrack(+b.dataset.track); }));
    document.querySelector(".tour-tabs").addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const k = (tr + 1) % tour.tracks.length; stopped = true; play(); loadTrack(k); $("tt-" + tour.tracks[k].id).focus();
    });
    list.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) go(+b.dataset.i, +b.dataset.i > at ? 1 : -1); });
    root.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => go(at + +b.dataset.step, +b.dataset.step)));
    list.addEventListener("animationend", (e) => { if (e.target.closest("li.on") && !stopped) show(at + 1, 1, false); });
    root.addEventListener("keydown", (e) => { if (e.target.closest(".steps, .phone, .tour-ctrl") && (e.key === "ArrowDown" || e.key === "ArrowUp")) { e.preventDefault(); go(at + (e.key === "ArrowDown" ? 1 : -1), e.key === "ArrowDown" ? 1 : -1); list.children[at].firstChild.focus(); } });
    let x0 = null;
    $("phone").addEventListener("pointerdown", (e) => { x0 = e.clientX; });
    $("phone").addEventListener("pointerup", (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) go(at + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); });
    root.addEventListener("pointerenter", () => { hold = true; play(); });
    root.addEventListener("pointerleave", () => { hold = false; play(); });
    root.addEventListener("focusin", () => { hold = true; play(); });
    root.addEventListener("focusout", () => { hold = false; play(); });
    if ("IntersectionObserver" in window) new IntersectionObserver((es) => es.forEach((e) => { seen = e.isIntersecting; play(); }), { threshold: 0.5 }).observe(root);
    loadTrack(0);
    play();
  }

  function renderCase(p) {
    const i = featured.indexOf(p), prev = featured[i - 1], next = featured[i + 1];
    const gallery = p.images.length
      ? `<div class="gnav"><button type="button" data-g="-1" aria-label="Previous screenshot">←</button><button type="button" data-g="1" aria-label="Next screenshot">→</button></div>
         <div class="gallery" id="gallery" tabindex="0" aria-label="Screenshots, scroll sideways">${p.images.map((x) => `<figure${x.wide ? ' class="wide"' : ""}>${img(x)}<figcaption>${esc(x.alt)}</figcaption></figure>`).join("")}</div>
         ${p.imageCaption ? `<p class="meta">${t(p.imageCaption)}</p>` : ""}`
      : "";
    $("case").innerHTML = `
      <header class="case-head case-enter">
        <span class="blob a" aria-hidden="true"></span><span class="blob b" aria-hidden="true"></span>
        <div class="wrap">
          <a class="back" href="#projects">← All projects</a>
          <h1 id="case-title" tabindex="-1">${titleHtml(p)}</h1>
          <p>${t(p.tagline)}</p>
          ${note(p.approval)} ${note(p.confirm)}
          <dl class="facts">
            <div><dt>Type</dt><dd>${t(p.kind)}</dd></div>
            <div><dt>My role</dt><dd>${t(p.role)}</dd></div>
            <div><dt>Year</dt><dd>${t(p.year)}</dd></div>
          </dl>
          ${p.links.length ? `<div class="links">${p.links.map((l, k) => `<a class="btn ${k ? "ghost" : "primary"}" href="${href(l.url)}">${t(l.label)}</a>`).join("")}</div>` : ""}
        </div>
      </header>
      <div class="case-body"><div class="wrap">
        ${p.results && p.results.length ? `<section class="reveal"><div class="stats">${p.results.map((r) => `<div class="stat"><b data-count>${t(r.value)}</b><span>${t(r.label)}</span>${r.confirm ? `<br>${note("check this result")}` : ""}</div>`).join("")}</div></section>` : ""}
        <div class="split">
          ${section("The problem", p.problem.map((x) => `<p>${t(x)}</p>`).join(""))}
          ${section("The solution", flow(p.solution))}
        </div>
        ${section("My contribution", `<div class="contrib">${p.contribution.map((c, k) => `<details${k < 2 ? " open" : ""}><summary>${t(c.heading)}<small>${c.items.length}</small></summary><ul>${c.items.map((x) => `<li>${t(x)}</li>`).join("")}</ul></details>`).join("")}</div>`)}
        ${section("Technologies", chips(p.stack))}
        ${p.film ? section("Watch the film", filmHtml(p.film)) : ""}
        ${p.tour ? section("App tour", tourHtml(p.tour), "tour-sec") : section("Screenshots", gallery + note(p.imageNote))}
        ${p.notes && p.notes.length ? section("Good to know", `<div class="notes"><ul>${p.notes.map((x) => `<li>${t(x)}</li>`).join("")}</ul></div>`) : ""}
        <nav class="prevnext reveal" aria-label="More case studies">
          ${prev ? `<a href="#case-${prev.id}"><small>← Previous</small>${t(prev.title)}</a>` : ""}
          ${next ? `<a class="nx" href="#case-${next.id}"><small>Next →</small>${t(next.title)}</a>` : `<a class="nx" href="#projects"><small>Back to</small>All projects</a>`}
        </nav>
      </div></div>`;
    watch($("case"));
    if (p.tour) initTour(p.tour);
    const g = $("gallery");
    $("case").querySelectorAll("[data-g]").forEach((b) => b.addEventListener("click", () => g.scrollBy({ left: +b.dataset.g * g.clientWidth * 0.8, behavior: calm ? "auto" : "smooth" })));
    if (g) g.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); g.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * 260 }); } });
    const statIO = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { countUp(e.target); statIO.unobserve(e.target); } })) : null;
    $("case").querySelectorAll("[data-count]").forEach((el) => (statIO ? statIO.observe(el) : 0));
  }

  /* ---------- Routing: #case-<id> opens a case study; any other hash scrolls the home page ---------- */
  const baseTitle = document.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  const baseDesc = metaDesc.content;
  let wasCase = false;
  function route() {
    const h = location.hash.slice(1);
    const p = h.startsWith("case-") && P.find((x) => x.featured && x.id === h.slice(5));
    $("home").hidden = !!p;
    $("case").hidden = !p;
    if (p) {
      renderCase(p);
      document.title = `${p.title} case study · Maysam Baradiya`;
      metaDesc.content = p.tagline;
      scrollTo(0, 0);
      $("case-title").focus({ preventScroll: true });
      wasCase = true;
    } else {
      document.title = baseTitle;
      metaDesc.content = baseDesc;
      if (wasCase) {
        wasCase = false;
        const el = h && document.getElementById(h);
        el ? el.scrollIntoView() : scrollTo(0, 0);
      }
    }
    document.querySelectorAll("nav a").forEach((a) => a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + h)));
  }
  addEventListener("hashchange", route);
  route();
}

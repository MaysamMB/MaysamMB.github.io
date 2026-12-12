{
  // Set to false before publishing: hides the pink "To confirm" notes and the preview bar.
  const PREVIEW = false;

  const S = window.SITE, P = window.PROJECTS.slice().sort((a, b) => a.order - b.order);
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  const featured = P.filter((p) => p.featured);
  $("featured").innerHTML = featured.map((p, i) => {
    const shots = p.cover ? img(p.cover, "wide") : p.images.slice(0, 2).map((x) => img(x)).join("");
    return `
    <article class="card reveal${i === 0 ? " first" : ""}" data-tags="${esc((p.tags || []).join(" "))}" aria-labelledby="t-${p.id}" style="--d:${(i % 2) * 0.08}s">
      <div class="shots${shots ? "" : " empty"}">${shots || "Screenshots coming soon"}</div>
      <div class="body">
        ${i === 0 ? '<span class="top-pill">Latest project</span>' : ""}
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
  $("training").innerHTML = window.TRAINING.map(item).join("");
  $("wins").innerHTML = window.ACHIEVEMENTS.map((a, i) => `<li class="reveal" style="--d:${(i % 3) * 0.07}s"><b>${t(a.title)}</b><span>${t(a.detail)}</span><br>${note(a.confirm)}</li>`).join("");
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

  /* ---------- Case study ---------- */
  const section = (title, html, cls = "") => (html ? `<section class="reveal ${cls}"><h2>${title}</h2>${html}</section>` : "");
  const flow = (arr) => `<ul class="flow">${arr.map((x) => `<li>${t(x)}</li>`).join("")}</ul>`;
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
        ${section("Screenshots", gallery + note(p.imageNote))}
        ${p.notes && p.notes.length ? section("Good to know", `<div class="notes"><ul>${p.notes.map((x) => `<li>${t(x)}</li>`).join("")}</ul></div>`) : ""}
        <nav class="prevnext reveal" aria-label="More case studies">
          ${prev ? `<a href="#case-${prev.id}"><small>← Previous</small>${t(prev.title)}</a>` : ""}
          ${next ? `<a class="nx" href="#case-${next.id}"><small>Next →</small>${t(next.title)}</a>` : `<a class="nx" href="#projects"><small>Back to</small>All projects</a>`}
        </nav>
      </div></div>`;
    watch($("case"));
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

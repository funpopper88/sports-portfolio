// Shared helpers + home page rendering.

function esc(s = "") {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function thumbHTML(p) {
  if (p.thumb) return `<img src="${esc(p.thumb)}" alt="" loading="lazy">`;
  return `<div class="thumb-fallback thumb-${esc(p.type)}"><span>${esc(TYPE_LABELS[p.type] || p.type)}</span></div>`;
}

function cardHTML(p) {
  return `
    <a class="card" href="project.html?id=${encodeURIComponent(p.id)}">
      <div class="card-thumb">${thumbHTML(p)}</div>
      <div class="card-body">
        <div class="meta"><span class="chip chip-${esc(p.type)}">${esc(TYPE_LABELS[p.type] || p.type)}</span><span>${esc(p.area)}</span></div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
      </div>
    </a>`;
}

function renderTopStories() {
  const el = document.getElementById("top-stories");
  if (!el) return;
  const featured = PROJECTS.filter((p) => p.featured);
  if (!featured.length) return;
  const [lead, ...rest] = featured;
  el.innerHTML = `
    <a class="lead" href="project.html?id=${encodeURIComponent(lead.id)}">
      <div class="lead-thumb">${thumbHTML(lead)}</div>
      <div class="lead-body">
        <span class="chip chip-${esc(lead.type)}">${esc(TYPE_LABELS[lead.type])}</span>
        <h2>${esc(lead.title)}</h2>
        <p>${esc(lead.summary)}</p>
      </div>
    </a>
    <aside class="headlines">
      <h4>Top Headlines</h4>
      <ol>
        ${rest
          .slice(0, 5)
          .map(
            (p) => `<li><a href="project.html?id=${encodeURIComponent(p.id)}">
                <span class="hl-type">${esc(TYPE_LABELS[p.type])}</span>${esc(p.title)}</a></li>`
          )
          .join("")}
      </ol>
    </aside>`;
}

function renderWork(filter = "all") {
  const grid = document.getElementById("work-grid");
  if (!grid) return;
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);
  grid.innerHTML = list.length ? list.map(cardHTML).join("") : `<p class="empty">Nothing here yet.</p>`;
}

function renderFilters() {
  const bar = document.getElementById("filters");
  if (!bar) return;
  const types = ["all", ...Object.keys(TYPE_LABELS).filter((t) => PROJECTS.some((p) => p.type === t))];
  bar.innerHTML = types
    .map(
      (t, i) =>
        `<button class="filter${i === 0 ? " active" : ""}" data-filter="${t}">${t === "all" ? "All" : TYPE_LABELS[t]}
          <span>${t === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.type === t).length}</span></button>`
    )
    .join("");
  bar.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    bar.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
    renderWork(btn.dataset.filter);
  });
}

function renderScoreboard() {
  const el = document.getElementById("scoreboard");
  if (!el) return;
  const stats = Object.entries(TYPE_LABELS).map(([t, label]) => [label, PROJECTS.filter((p) => p.type === t).length]);
  el.innerHTML = [["Projects", PROJECTS.length], ...stats]
    .map(([l, v]) => `<div><strong>${v}</strong><span>${l}</span></div>`)
    .join("");
}

function setupNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  toggle?.addEventListener("click", () => nav.classList.toggle("open"));
  nav?.addEventListener("click", (e) => e.target.tagName === "A" && nav.classList.remove("open"));
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  setupNav();
  renderTopStories();
  renderScoreboard();
  renderFilters();
  renderWork();
});

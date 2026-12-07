// Shared helpers + home page rendering.

const TYPE_WORD = { reporting: "Reporting", essay: "Essay", analysis: "Analysis", social: "Social", graphic: "Graphic", video: "Video", photo: "Photo" };
const CITRUS = ["tangerine", "lime", "pink", "sky"];

function esc(s = "") {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Random-looking but stable color per project (same project = same color every visit).
function colorFor(key = "") {
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return CITRUS[h % CITRUS.length];
}

// One color per category (the color names live in css/styles.css).
const TYPE_COLORS = {
  reporting: "tangerine",
  essay: "pink",
  analysis: "sky",
  social: "lime",
  graphic: "ink",
  video: "tangerine",
  photo: "sky",
};

function projectColors() {
  const map = {};
  PROJECTS.forEach((p) => (map[p.id] = TYPE_COLORS[p.type] || colorFor(p.id)));
  return map;
}

function sortedProjects() {
  // featured first, then by category order (writing leads), then file order
  const order = Object.keys(TYPE_LABELS);
  return [...PROJECTS].sort(
    (a, b) => (b.featured === true) - (a.featured === true) || order.indexOf(a.type) - order.indexOf(b.type)
  );
}

const isWriting = (p) => WRITING_TYPES.includes(p.type);

// Rough reading time for writing pieces.
function readMinutes(p) {
  const words = (p.media || []).filter((m) => m.kind === "text").reduce((n, m) => n + m.body.split(/\s+/).length, 0);
  return Math.max(1, Math.round(words / 230));
}

// One magazine-style row: panel (image or color) + headline, pull quote, dek.
function spreadHTML(p, i, mini = false) {
  const writing = isWriting(p);
  const panel = p.thumb
    ? `<img src="${esc(p.thumb)}" alt="" loading="lazy"${p.focus ? ` style="object-position:${esc(p.focus)}"` : ""}>${p.credit ? `<span class="credit">Photo: ${esc(p.credit)}</span>` : ""}`
    : `<span class="panel-num">${String(i + 1).padStart(2, "0")}</span><span class="panel-word">${esc(TYPE_WORD[p.type] || p.type)}</span>`;
  const quote =
    !mini && p.pull?.text
      ? `<blockquote>“${esc(p.pull.text)}”${p.pull.by ? `<cite>${esc(p.pull.by)}</cite>` : ""}</blockquote>`
      : "";
  const meta = [p.date, writing ? `${readMinutes(p)} min read` : p.area].filter(Boolean).map(esc).join(" · ");
  return `
    <a class="spread c-${projectColors()[p.id]}${!mini && i % 2 ? " flip" : ""}${mini ? " mini" : ""} reveal"
       style="--d:${(i % 4) * 0.05}s" href="project.html?id=${encodeURIComponent(p.id)}">
      <div class="spread-panel">${panel}</div>
      <div class="spread-text">
        <div class="spread-meta"><span class="cat">${esc(TYPE_LABELS[p.type] || p.type)}</span><span>${meta}</span></div>
        <h3>${esc(p.title)}</h3>
        ${quote}
        <p class="dek">${esc(p.summary)}</p>
        <span class="go">${writing ? "Read" : "View"} <b>→</b></span>
      </div>
    </a>`;
}

function renderWork(filter = "all") {
  const root = document.getElementById("work-list");
  if (!root) return;
  const list = sortedProjects().filter((p) => filter === "all" || p.type === filter);
  const writing = list.filter(isWriting);
  const other = list.filter((p) => !isWriting(p));
  root.innerHTML =
    (writing.length ? `<div class="spreads">${writing.map((p, i) => spreadHTML(p, i)).join("")}</div>` : "") +
    (other.length
      ? `<div class="more-work">${filter === "all" ? `<h2 class="group-title">Social, PR &amp; Graphics</h2>` : ""}
           <div class="minis">${other.map((p, i) => spreadHTML(p, i, true)).join("")}</div></div>`
      : "") || `<p class="empty">Nothing here yet.</p>`;
  observeReveals(root);
}

function renderFilters() {
  const bar = document.getElementById("filters");
  if (!bar) return;
  const types = ["all", ...Object.keys(TYPE_LABELS).filter((t) => PROJECTS.some((p) => p.type === t))];
  bar.innerHTML = types
    .map((t, i) => {
      const n = t === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.type === t).length;
      return `<button class="filter${i === 0 ? " active" : ""}${t === "all" ? "" : ` c-${TYPE_COLORS[t]}`}" data-filter="${t}">${t === "all" ? "All" : TYPE_LABELS[t]}<sup>${n}</sup></button>`;
    })
    .join("");
  bar.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    bar.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
    renderWork(btn.dataset.filter);
  });
}

// Fade/slide things in as they scroll into view.
const revealer =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              revealer.unobserve(e.target);
            }
          }),
        { threshold: 0.12 }
      )
    : null;

function observeReveals(root = document) {
  root.querySelectorAll(".reveal:not(.in)").forEach((el) => (revealer ? revealer.observe(el) : el.classList.add("in")));
}

function setupChrome() {
  const nav = document.querySelector(".pill-nav");
  const onScroll = () => nav?.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
  // give skill tags a random citrus color
  document.querySelectorAll(".tags li").forEach((li) => li.classList.add(`c-${colorFor(li.textContent)}`));
}

document.addEventListener("DOMContentLoaded", () => {
  setupChrome();
  renderFilters();
  renderWork();
  observeReveals();
});

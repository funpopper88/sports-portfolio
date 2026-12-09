// Shared helpers + home page rendering.

const TYPE_WORD = { reporting: "Reporting", essay: "Essay", analysis: "Analysis", pr: "PR", social: "Social", graphic: "Graphic", video: "Video", photo: "Photo" };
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
  pr: "lemon",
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

// The class tab: every piece whose class is Athletic Media Relations.
const AMR = "Athletic Media Relations";
const isAMR = (p) => p.class === AMR;

// Clubs/organizations a piece was made for, with a one-line description.
const CLUBS = { "Sko Buff Sports": "CU Boulder's student-run sports media club" };
const matchesFilter = (p, filter) => filter === "all" || (filter === "amr" ? isAMR(p) : p.type === filter);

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
        <div class="spread-meta"><span class="cat">${esc(TYPE_LABELS[p.type] || p.type)}</span>${isAMR(p) ? `<span class="cat cat-amr">${AMR}</span>` : ""}${p.club ? `<span class="cat cat-club">${esc(p.club)}</span>` : ""}<span>${meta}</span></div>
        <h3>${esc(p.title)}</h3>
        ${quote}
        <p class="dek">${esc(p.summary)}</p>
        <span class="go">${writing ? "Read" : "View"} <b>→</b></span>
      </div>
    </a>`;
}

// The "All" view starts with just the featured pieces; a button at the bottom reveals the rest.
let showAll = false;

function renderWork(filter = "all") {
  const root = document.getElementById("work-list");
  if (!root) return;
  let list = sortedProjects().filter((p) => matchesFilter(p, filter));
  const trimmed = filter === "all" && !showAll && list.some((p) => p.featured);
  const hidden = trimmed ? list.filter((p) => !p.featured).length : 0;
  if (trimmed) list = list.filter((p) => p.featured);
  const writing = list.filter(isWriting);
  const other = list.filter((p) => !isWriting(p));
  root.innerHTML =
    ((writing.length ? `<div class="spreads">${writing.map((p, i) => spreadHTML(p, i)).join("")}</div>` : "") +
    (other.length
      ? `<div class="more-work">${filter === "all" ? `<h2 class="group-title">Social &amp; Graphics</h2>` : ""}
           <div class="minis">${other.map((p, i) => spreadHTML(p, i, true)).join("")}</div></div>`
      : "") || `<p class="empty">Nothing here yet.</p>`) +
    (hidden
      ? `<div class="see-all reveal">
           <p class="see-all-kicker">That's the highlight reel.</p>
           <button class="btn" type="button" id="see-all">See all ${PROJECTS.length} pieces ↓</button>
           <p class="see-all-hint">Or browse by category at the top.</p>
         </div>`
      : "");
  root.querySelector("#see-all")?.addEventListener("click", () => {
    showAll = true;
    renderWork("all");
    // land on the first newly shown piece
    root.querySelectorAll(".spread")[list.length]?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  observeReveals(root);
}

function renderFilters() {
  const bar = document.getElementById("filters");
  if (!bar) return;
  const types = ["all", ...(PROJECTS.some(isAMR) ? ["amr"] : []), ...Object.keys(TYPE_LABELS).filter((t) => PROJECTS.some((p) => p.type === t))];
  bar.innerHTML = types
    .map((t, i) => {
      const n = PROJECTS.filter((p) => matchesFilter(p, t)).length;
      const label = t === "all" ? "All" : t === "amr" ? AMR : TYPE_LABELS[t];
      const color = t === "all" ? "" : t === "amr" ? " filter-amr" : ` c-${TYPE_COLORS[t]}`;
      return `<button class="filter${i === 0 ? " active" : ""}${color}" data-filter="${t}">${label}<sup>${n}</sup></button>`;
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

// Welcome popup (note to Curtis): shows the first time someone opens the home page.
// To see it again while testing, add ?welcome to the URL (e.g. localhost:8000/?welcome).
// Delete the #welcome block in index.html to turn it off.
function setupWelcome() {
  const box = document.getElementById("welcome");
  if (!box) return;
  const KEY = "jh-welcome-seen";
  let seen = false;
  try { seen = localStorage.getItem(KEY) === "1"; } catch (e) {}
  const forced = new URLSearchParams(location.search).has("welcome");
  if (seen && !forced) return;
  try { localStorage.setItem(KEY, "1"); } catch (e) {}
  // drop ?welcome from the address so Back/refresh doesn't bring it back
  if (forced) history.replaceState(null, "", location.pathname + location.hash);

  const close = () => {
    box.classList.remove("open");
    setTimeout(() => (box.hidden = true), 300);
    document.removeEventListener("keydown", onKey);
  };
  const onKey = (e) => { if (e.key === "Escape") close(); };

  box.querySelector("[data-close]").addEventListener("click", close);
  document.addEventListener("keydown", onKey);

  setTimeout(() => {
    box.hidden = false;
    requestAnimationFrame(() => box.classList.add("open"));
    box.querySelector(".welcome-x")?.focus({ preventScroll: true });
  }, 600);
}

// Skills / Software toggle in the About section.
function setupSkillToggle() {
  const toggle = document.querySelector(".skill-toggle");
  if (!toggle) return;
  toggle.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    toggle.querySelectorAll("button").forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", b === btn);
    });
    document.querySelectorAll(".skill-list").forEach((ul) => (ul.hidden = ul.dataset.list !== btn.dataset.skills));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupChrome();
  setupSkillToggle();
  setupWelcome();
  renderFilters();
  renderWork();
  observeReveals();
});

// Renders a single project page from ?id=...

function mediaHTML(m) {
  const cap = m.caption ? `<figcaption>${esc(m.caption)}</figcaption>` : "";
  switch (m.kind) {
    case "image":
      return `<figure><img src="${esc(m.src)}" alt="${esc(m.caption || "")}" loading="lazy">${cap}</figure>`;
    case "youtube":
      if (!m.id) return `<div class="media-empty">YouTube video goes here: add its ID in js/projects.js</div>`;
      return `<figure><div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(m.id)}"
        title="${esc(m.caption || "Video")}" allowfullscreen loading="lazy"></iframe></div>${cap}</figure>`;
    case "video":
      return `<figure><video src="${esc(m.src)}" controls playsinline preload="metadata"></video>${cap}</figure>`;
    case "pdf":
      return `<figure><div class="embed pdf"><iframe src="${esc(m.src)}" title="${esc(m.caption || "Document")}"></iframe></div>
        ${cap}<a class="btn btn-ghost" href="${esc(m.src)}" target="_blank" rel="noopener">Open PDF ↗</a></figure>`;
    case "link":
      return `<a class="btn" href="${esc(m.href)}" target="_blank" rel="noopener">${esc(m.label || "View")} ↗</a>`;
    case "text":
      return `<div class="prose">${String(m.body || "")
        .split(/\n\s*\n/)
        .map((para) => `<p>${esc(para)}</p>`)
        .join("")}</div>`;
    default:
      return "";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const id = new URLSearchParams(location.search).get("id");
  const idx = PROJECTS.findIndex((p) => p.id === id);
  const root = document.getElementById("project");
  if (idx === -1) {
    root.innerHTML = `<div class="container"><h1>Project not found</h1><a class="btn" href="index.html#work">Back to all work</a></div>`;
    return;
  }
  const p = PROJECTS[idx];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  document.title = `${p.title} | Sports Portfolio`;

  root.innerHTML = `
    <header class="project-hero">
      <div class="container">
        <a class="back" href="index.html#work">← All work</a>
        <div class="meta"><span class="chip chip-${esc(p.type)}">${esc(TYPE_LABELS[p.type])}</span><span>${esc(p.area)}</span></div>
        <h1>${esc(p.title)}</h1>
        <p class="lede">${esc(p.summary)}</p>
        <dl class="facts">
          ${p.role ? `<div><dt>Role</dt><dd>${esc(p.role)}</dd></div>` : ""}
          ${p.class ? `<div><dt>Course</dt><dd>${esc(p.class)}</dd></div>` : ""}
          ${p.date ? `<div><dt>Date</dt><dd>${esc(p.date)}</dd></div>` : ""}
          ${p.tools?.length ? `<div><dt>Tools</dt><dd>${p.tools.map(esc).join(", ")}</dd></div>` : ""}
        </dl>
      </div>
    </header>
    ${
      p.results?.length
        ? `<div class="results"><div class="container">${p.results
            .map((r) => `<div><strong>${esc(r.value)}</strong><span>${esc(r.label)}</span></div>`)
            .join("")}</div></div>`
        : ""
    }
    <section class="container project-media">
      ${p.media?.length ? p.media.map(mediaHTML).join("") : `<div class="media-empty">Add this project's work in js/projects.js</div>`}
    </section>
    <section class="container next">
      <span>Up next</span>
      <a href="project.html?id=${encodeURIComponent(next.id)}">${esc(next.title)} →</a>
    </section>`;
});

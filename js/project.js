// Renders a single project page from ?id=...

function mediaHTML(m) {
  const cap = m.caption ? `<figcaption>${esc(m.caption)}</figcaption>` : "";
  switch (m.kind) {
    case "image":
      return `<figure class="reveal"><img src="${esc(m.src)}" alt="${esc(m.caption || "")}" loading="lazy">${cap}</figure>`;
    case "youtube":
      if (!m.id) return `<div class="media-empty reveal">YouTube video goes here: add its ID in js/projects.js</div>`;
      return `<figure class="reveal"><div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(m.id)}"
        title="${esc(m.caption || "Video")}" allowfullscreen loading="lazy"></iframe></div>${cap}</figure>`;
    case "video":
      return `<figure class="reveal"><video src="${esc(m.src)}" controls playsinline preload="metadata"></video>${cap}</figure>`;
    case "pdf":
      return `<figure class="reveal"><div class="embed pdf"><iframe src="${esc(m.src)}" title="${esc(m.caption || "Document")}"></iframe></div>
        ${cap}<a class="btn btn-ghost" href="${esc(m.src)}" target="_blank" rel="noopener">Open PDF ↗</a></figure>`;
    case "link":
      return `<div class="reveal"><a class="btn" href="${esc(m.href)}" target="_blank" rel="noopener">${esc(m.label || "View")} ↗</a></div>`;
    case "list": {
      const tag = m.ordered ? "ol" : "ul";
      return `<${tag} class="media-list reveal">${(m.items || []).map((it) => `<li>${esc(it)}</li>`).join("")}</${tag}>`;
    }
    case "sources":
      return `<details class="sources reveal"><summary>Works cited (${(m.items || []).length})</summary>
        <ul>${(m.items || []).map((it) => `<li>${esc(it)}</li>`).join("")}</ul></details>`;
    case "heading":
      return `<h2 class="media-heading reveal">${esc(m.text)}</h2>`;
    case "gallery":
      return `<div class="gallery reveal">${(m.items || [])
        .map((it) => `<figure><img src="${esc(it.src)}" alt="${esc(it.caption || "")}" loading="lazy">
          ${it.caption ? `<figcaption>${esc(it.caption)}</figcaption>` : ""}</figure>`)
        .join("")}</div>${cap}`;
    case "posts":
      return `<div class="posts">${(m.items || [])
        .map((it, i) => `
          <div class="post-row reveal" style="--d:${(i % 3) * 0.05}s">
            <div class="post c-${CITRUS[i % CITRUS.length]}">
              <div class="post-head"><span class="avatar">${esc((m.name || "?")[0])}</span>
                <div><strong>${esc(m.name || "")}</strong><span>${esc(m.handle || "")}</span></div>
                ${it.label ? `<em>${esc(it.label)}</em>` : ""}</div>
              <p>${esc(it.text)}</p>
            </div>
            ${it.note ? `<p class="post-note">${esc(it.note)}</p>` : ""}
          </div>`)
        .join("")}</div>${cap}`;
    case "text":
      return `<div class="prose reveal">${String(m.body || "")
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
    root.innerHTML = `<section class="project-hero c-pink"><div class="container"><h1>Project not found</h1>
      <a class="btn" href="index.html">Back to the work</a></div></section>`;
    return;
  }
  const p = PROJECTS[idx];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const word = TYPE_WORD[p.type] || p.type;
  document.title = `${p.title} | Sports Portfolio`;

  root.innerHTML = `
    <section class="project-hero c-${projectColors()[p.id]}">
      <span class="ghost-word" aria-hidden="true">${esc(word)}</span>
      <div class="container">
        <a class="back" href="index.html#work">← All work</a>
        <div><span class="tag">${esc(word)}</span><span class="tag">${esc(p.area)}</span></div>
        <h1 class="pop">${esc(p.title)}</h1>
        <p class="lede">${esc(p.summary)}</p>
        ${p.club ? `<p class="club-note">Made for ${esc(p.club)}${CLUBS[p.club] ? `, ${esc(CLUBS[p.club])}` : ""}</p>` : ""}
        <dl class="p-facts">
          ${p.role ? `<div><dt>Role</dt><dd>${esc(p.role)}</dd></div>` : ""}
          ${p.class ? `<div><dt>Course</dt><dd>${esc(p.class)}</dd></div>` : ""}
          ${p.date ? `<div><dt>Date</dt><dd>${esc(p.date)}</dd></div>` : ""}
          ${isWriting(p) ? `<div><dt>Read</dt><dd>${readMinutes(p)} min</dd></div>` : ""}
          ${p.tools?.length ? `<div><dt>Tools</dt><dd>${p.tools.map(esc).join(", ")}</dd></div>` : ""}
        </dl>
        ${p.thumb && p.credit ? `<p class="hero-credit">Cover photo: ${esc(p.credit)}</p>` : ""}
      </div>
    </section>
    <div class="container">
      ${
        p.results?.length
          ? `<div class="results">${p.results
              .map((r, i) => `<div class="reveal c-${CITRUS[i % CITRUS.length]}" style="--d:${i * 0.08}s">
                  <strong>${esc(r.value)}</strong><span>${esc(r.label)}</span></div>`)
              .join("")}</div>`
          : ""
      }
      <section class="project-media${isWriting(p) ? " is-writing" : ""}">
        ${p.media?.length ? p.media.map(mediaHTML).join("") : `<div class="media-empty">Add this project's work in js/projects.js</div>`}
      </section>
      <a class="next" href="project.html?id=${encodeURIComponent(next.id)}">
        <span>Up next</span><strong>${esc(next.title)} →</strong>
      </a>
    </div>`;
  observeReveals(root);
});

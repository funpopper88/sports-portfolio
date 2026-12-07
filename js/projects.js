/*
  ============================================================
  YOUR PROJECTS — edit this file to add, remove or change work.
  ============================================================

  Each project is one { ... } block. Copy one, paste it, and change the values.

  id        unique, lowercase, dashes only (used in the page link: project.html?id=...)
  type      one of: "article" | "video" | "photo" | "graphic" | "social"
  area      what side of sports it shows: "PR" | "Social Media" | "Sports Management" | "Business" | "Athlete"
  featured  true = shows in the "Top Stories" block on the home page (first one is the big one)
  thumb     image path for the card, e.g. "assets/projects/my-image.jpg" (leave "" for a colored placeholder)
  results   optional numbers to brag about: [{ label: "Views", value: "12K" }]
  media     the actual work. Supported items:
              { kind: "image",   src: "assets/projects/photo.jpg", caption: "..." }
              { kind: "youtube", id: "dQw4w9WgXcQ", caption: "..." }        // the part after v= in a YouTube URL
              { kind: "video",   src: "assets/projects/clip.mp4", caption: "..." }
              { kind: "link",    href: "https://...", label: "Read the full article" }
              { kind: "pdf",     src: "assets/projects/paper.pdf", caption: "..." }
              { kind: "text",    body: "Paste article text here. Blank lines start new paragraphs." }
*/

const PROJECTS = [
  {
    id: "sample-press-release",
    title: "Game-Week Press Release & Media Advisory",
    type: "article",
    area: "PR",
    class: "Sports PR",
    date: "Fall 2026",
    role: "Writer, media relations",
    featured: true,
    thumb: "",
    summary:
      "PLACEHOLDER: A press release and media advisory announcing a rivalry game, written in AP style for local outlets.",
    tools: ["AP Style", "Google Docs"],
    results: [
      { label: "Outlets pitched", value: "8" },
      { label: "Pickups", value: "3" },
    ],
    media: [
      {
        kind: "text",
        body:
          "Replace this with your press release text, or delete this block and use a PDF or link instead.\n\nEach blank line starts a new paragraph.",
      },
    ],
  },
  {
    id: "sample-highlight-reel",
    title: "Season Highlight Reel",
    type: "video",
    area: "Athlete",
    class: "Sports Media Production",
    date: "Spring 2026",
    role: "Shooter & editor",
    featured: true,
    thumb: "",
    summary: "PLACEHOLDER: A 90-second highlight package cut for social and the team's video board.",
    tools: ["Premiere Pro", "After Effects"],
    results: [{ label: "Views", value: "4.2K" }],
    media: [{ kind: "youtube", id: "", caption: "Add your YouTube video ID above." }],
  },
  {
    id: "sample-gameday-photos",
    title: "Gameday Photo Gallery",
    type: "photo",
    area: "Social Media",
    class: "Sports Photography",
    date: "Fall 2026",
    role: "Photographer",
    featured: true,
    thumb: "",
    summary: "PLACEHOLDER: Sideline and crowd photography from a home game.",
    tools: ["Lightroom"],
    results: [],
    media: [],
  },
  {
    id: "sample-graphics-package",
    title: "Gameday Graphics Package",
    type: "graphic",
    area: "Social Media",
    class: "Sports Design",
    date: "Fall 2026",
    role: "Designer",
    featured: false,
    thumb: "",
    summary: "PLACEHOLDER: Matchup, starting lineup, and final-score templates built for a team account.",
    tools: ["Photoshop", "Canva"],
    results: [],
    media: [],
  },
  {
    id: "sample-social-campaign",
    title: "Ticket Sales Social Campaign",
    type: "social",
    area: "Business",
    class: "Sports Marketing",
    date: "Spring 2026",
    role: "Campaign lead",
    featured: false,
    thumb: "",
    summary: "PLACEHOLDER: A two-week Instagram and TikTok campaign to drive student ticket sales.",
    tools: ["Instagram", "TikTok", "Canva"],
    results: [
      { label: "Impressions", value: "25K" },
      { label: "Engagement", value: "6.1%" },
    ],
    media: [],
  },
  {
    id: "sample-facility-plan",
    title: "Facility Operations & Event Plan",
    type: "article",
    area: "Sports Management",
    class: "Sport Facility Management",
    date: "Fall 2026",
    role: "Project lead",
    featured: false,
    thumb: "",
    summary: "PLACEHOLDER: An event operations plan covering staffing, security, and budget for a tournament.",
    tools: ["Excel", "Google Slides"],
    results: [],
    media: [],
  },
];

const TYPE_LABELS = {
  article: "Articles",
  video: "Video",
  photo: "Photo",
  graphic: "Graphics",
  social: "Social",
};

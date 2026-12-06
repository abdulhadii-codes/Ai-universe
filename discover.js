(() => {
"use strict";
const tools = [
  {name:"ChatGPT",type:"Chat & productivity",desc:"General assistant for questions, writing, study, files and more.",tags:["chat","writing","documents","productivity"],budget:"freemium",limits:"some",account:"account",platforms:["web","mobile","desktop"],url:"https://chatgpt.com/"},
  {name:"Google Gemini",type:"Chat & multimodal",desc:"Google's assistant for research, writing, learning and multimodal tasks.",tags:["chat","research","writing","documents","productivity"],budget:"freemium",limits:"some",account:"account",platforms:["web","mobile"],url:"https://gemini.google.com/"},
  {name:"Claude",type:"Chat & writing",desc:"Assistant often used for writing, reasoning, coding and document work.",tags:["chat","writing","coding","documents"],budget:"freemium",limits:"some",account:"account",platforms:["web","mobile","desktop"],url:"https://claude.ai/"},
  {name:"DeepSeek",type:"Chat & coding",desc:"AI assistant with chat and coding capabilities. Check current regional availability.",tags:["chat","coding","writing"],budget:"freemium",limits:"some",account:"account",platforms:["web","mobile"],url:"https://chat.deepseek.com/"},
  {name:"Perplexity",type:"Research & web search",desc:"AI-powered answer engine designed around web research and sources.",tags:["chat","research","writing"],budget:"freemium",limits:"some",account:"account",platforms:["web","mobile"],url:"https://www.perplexity.ai/"},
  {name:"Microsoft Copilot",type:"Chat & productivity",desc:"Assistant for everyday questions, web-connected help and productivity.",tags:["chat","research","writing","productivity"],budget:"freemium",limits:"some",account:"any",platforms:["web","mobile"],url:"https://copilot.microsoft.com/"},
  {name:"Hugging Face",type:"Open models & demos",desc:"Explore community AI models and interactive demos for many tasks.",tags:["chat","coding","image","research"],budget:"free",limits:"some",account:"any",platforms:["web"],url:"https://huggingface.co/spaces"},
  {name:"Canva",type:"Design & presentations",desc:"Design platform with AI-assisted layouts, writing and creative tools.",tags:["image","productivity","writing"],budget:"freemium",limits:"some",account:"account",platforms:["web","mobile","desktop"],url:"https://www.canva.com/"},
  {name:"Ideogram",type:"Image generation",desc:"Image generation tool known for design-oriented images and text rendering.",tags:["image"],budget:"freemium",limits:"some",account:"account",platforms:["web"],url:"https://ideogram.ai/"},
  {name:"Leonardo AI",type:"Image generation",desc:"Creative image generation and visual asset tools with a free allowance that may change.",tags:["image"],budget:"freemium",limits:"some",account:"account",platforms:["web"],url:"https://leonardo.ai/"},
  {name:"Adobe Firefly",type:"Image & creative tools",desc:"Adobe's generative creative tools for images and design workflows.",tags:["image","productivity"],budget:"freemium",limits:"some",account:"account",platforms:["web"],url:"https://firefly.adobe.com/"},
  {name:"Suno",type:"Music generation",desc:"Create music from text ideas; check current free-plan terms and usage rights.",tags:["video"],budget:"freemium",limits:"some",account:"account",platforms:["web"],url:"https://suno.com/"},
  {name:"NotebookLM",type:"Research & documents",desc:"Work with sources you provide and create grounded notes and summaries.",tags:["research","documents","writing"],budget:"free",limits:"some",account:"account",platforms:["web","mobile"],url:"https://notebooklm.google.com/"},
  {name:"Codeium / Windsurf",type:"Coding assistant",desc:"AI-assisted coding tools for development workflows. Check current free access.",tags:["coding"],budget:"freemium",limits:"some",account:"account",platforms:["web","desktop"],url:"https://windsurf.com/"},
  {name:"Gamma",type:"Presentations",desc:"Create presentations and visual documents with AI-assisted workflows.",tags:["productivity","writing"],budget:"freemium",limits:"some",account:"account",platforms:["web"],url:"https://gamma.app/"}
];

if (document.getElementById("finder-form")) {
const form = document.getElementById("finder-form");
const list = document.getElementById("results-list");
const count = document.getElementById("result-count");
const title = document.getElementById("results-title");

function matchesTool(tool, filters) {
  if (filters.purpose !== "all" && !tool.tags.includes(filters.purpose)) return false;
  if (filters.budget === "free" && tool.budget !== "free") return false;
  if (filters.budget === "freemium" && !["free","freemium"].includes(tool.budget)) return false;
  if (filters.limits === "generous" && tool.limits !== "generous" && tool.budget !== "free") return false;
  if (filters.account === "noaccount" && tool.account !== "noaccount" && tool.account !== "any") return false;
  if (filters.account === "account" && tool.account === "noaccount") return false;
  if (filters.platform !== "any" && !tool.platforms.includes(filters.platform)) return false;
  return true;
}

function renderTools(items, heading = "Matching tools") {
  title.textContent = heading;
  count.textContent = `${items.length} ${items.length === 1 ? "tool" : "tools"}`;
  if (!items.length) {
    list.innerHTML = `<div class="empty-state">No exact matches in our starter directory.<br>Try relaxing one filter or use the web search below to discover more options.</div>`;
    return;
  }
  list.innerHTML = items.map(tool => `
    <article class="tool-card">
      <div class="tool-card-top"><h4>${tool.name}</h4><span class="tool-type">${tool.type}</span></div>
      <p>${tool.desc}</p>
      <div class="tool-meta">${tool.budget === "free" ? "Free access listed" : "Free plan / freemium"} · Usage limits may apply</div>
      <a href="${tool.url}" target="_blank" rel="noopener noreferrer">Visit official website ↗</a>
    </article>`).join("");
}

renderTools(tools, "Popular starting points");

form.addEventListener("submit", event => {
  event.preventDefault();
  const filters = {
    purpose: document.getElementById("purpose").value,
    budget: document.getElementById("budget").value,
    limits: document.getElementById("limits").value,
    account: document.getElementById("account").value,
    platform: document.getElementById("platform").value
  };
  const matches = tools.filter(tool => matchesTool(tool, filters));
  renderTools(matches, "Your matches");
});

document.getElementById("reset-filters").addEventListener("click", () => {
  setTimeout(() => renderTools(tools, "Popular starting points"), 0);
});

form.addEventListener("change", () => form.dispatchEvent(new Event("submit", { cancelable: true })));
}
if (document.getElementById("web-search-form")) {
  const sForm = document.getElementById("web-search-form"), sIn = document.getElementById("web-query"), box = document.getElementById("web-results");
  const DIR = (window.AIU_TOOLS || []).map(t => ({ name: t.name, desc: t.description, tag: (window.AIU_CATS || {})[t.category] || t.category, url: t.url }));
  tools.forEach(t => { if (!DIR.some(d => d.name.toLowerCase() === t.name.toLowerCase())) DIR.push({ name: t.name, desc: t.desc, tag: t.type, url: t.url }); });
  const SYN = { pdf: ["document"], pdfs: ["document"], summarizer: ["summar"], summarise: ["summar"], summarize: ["summar"], picture: ["image"], photo: ["image"], photos: ["image"], images: ["image"], code: ["coding"], programming: ["coding"], study: ["learning", "writing"], music: ["audio"], voice: ["audio"], slides: ["presentation"], ppt: ["presentation"] };
  const STOP = new Set("free best with for the and a an of to in on tools tool ai that no my me any get find new good".split(" "));
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const text = h => new DOMParser().parseFromString(h, "text/html").body.textContent;
  const card = (title, tag, desc, meta, url) => {
    const c = el("article", "tool-card"), top = el("div", "tool-card-top"), a = el("a", null, "Open ↗");
    top.append(el("h4", null, title), el("span", "tool-type", tag));
    a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
    c.append(top, el("p", null, desc || "No description provided."), el("div", "tool-meta", meta), a); return c;
  };
  const group = (title, sub) => {
    const s = el("section", "res-group"), h = el("h3", null, title), n = el("span", "res-count", "…"), g = el("div", "results-list");
    h.append(n); g.append(...[1, 2, 3].map(() => el("div", "tool-card skel")));
    s.append(h, el("p", "res-sub", sub), g); return { s, g, n };
  };
  const fill = (G, items, empty) => { G.g.replaceChildren(...(items.length ? items : [el("div", "empty-state", empty)])); G.n.textContent = items.length; };
  const get = async u => { const c = new AbortController(), t = setTimeout(() => c.abort(), 9000); try { const r = await fetch(u, { signal: c.signal }); if (!r.ok) throw new Error(r.status); return await r.json(); } finally { clearTimeout(t); } };
  const cache = new Map(); let run = 0;
  async function search(q) {
    q = q.trim(); if (!q) return; const id = ++run;
    const base = q.toLowerCase().split(/[^a-z0-9+#.]+/).filter(w => w && !STOP.has(w)), key = base.slice(0, 4).join(" ") || q, kw = base.flatMap(w => [w, ...(SYN[w] || [])]);
    const d = group("In our directory", "Instant matches from the " + DIR.length + " tools we list."), gh = group("New open-source projects", "Recently created, most-starred repositories on GitHub."),
      hn = group("Community discussions", "Latest stories on Hacker News."), wk = group("Background reading", "Articles from Wikipedia.");
    box.replaceChildren(d.s, gh.s, hn.s, wk.s); box.scrollIntoView({ behavior: "smooth", block: "start" });
    const scored = DIR.map(t => { const n = t.name.toLowerCase(), x = (t.desc + " " + t.tag).toLowerCase(); let s = 0; kw.forEach(w => { if (n.includes(w)) s += 3; if (x.includes(w)) s += 1; }); return [s, t]; })
      .filter(r => r[0] > 0).sort((p, q2) => q2[0] - p[0]).slice(0, 8);
    fill(d, scored.map(([, t]) => card(t.name, t.tag, t.desc, "Listed in AI Universe", t.url)), "Nothing in our directory matches yet. Check the live results below.");
    const since = new Date(Date.now() - 548 * 864e5).toISOString().slice(0, 10), bad = "Couldn't load this source right now. Check your connection and try again.";
    const load = (G, url, map, empty) => {
      const hit = cache.get(url);
      (hit ? Promise.resolve(hit) : get(url).then(j => (cache.set(url, j), j)))
        .then(j => { if (id === run) fill(G, map(j), empty); }).catch(() => { if (id === run) fill(G, [], bad); });
    };
    load(gh, "https://api.github.com/search/repositories?sort=stars&per_page=6&q=" + encodeURIComponent(key + " AI created:>" + since),
      j => j.items.map(r => card(r.full_name, r.language || "Project", r.description, "★ " + r.stargazers_count.toLocaleString() + " · updated " + r.pushed_at.slice(0, 10), r.html_url)), "No new projects found for this search.");
    load(hn, "https://hn.algolia.com/api/v1/search?tags=story&hitsPerPage=6&query=" + encodeURIComponent(key + " AI"),
      j => j.hits.filter(h => h.title).map(h => card(h.title, "Discussion", (h.points || 0) + " points · " + (h.num_comments || 0) + " comments", h.created_at.slice(0, 10), h.url || "https://news.ycombinator.com/item?id=" + h.objectID)), "No recent discussions found.");
    load(wk, "https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srlimit=3&srsearch=" + encodeURIComponent(key),
      j => j.query.search.map(r => card(r.title, "Wikipedia", text(r.snippet) + "…", "Encyclopedia article", "https://en.wikipedia.org/?curid=" + r.pageid)), "No articles found.");
  }
  sForm.addEventListener("submit", e => { e.preventDefault(); search(sIn.value); });
  document.querySelectorAll("[data-query]").forEach(b => b.addEventListener("click", () => { sIn.value = b.dataset.query; search(b.dataset.query); }));
}
if (document.getElementById("prompt-form")) {
const promptForm = document.getElementById("prompt-form");
const output = document.getElementById("generated-prompt");
const copyButton = document.getElementById("copy-prompt");
const promptStatus = document.getElementById("prompt-status");
promptForm.addEventListener("submit", event => {
  event.preventDefault();
  const goal = document.getElementById("prompt-goal").value.trim();
  const role = document.getElementById("prompt-role").value;
  const level = document.getElementById("prompt-level").value;
  const style = document.getElementById("prompt-style").value;
  const constraints = document.getElementById("prompt-constraints").value.trim();
  if (!goal) return;
  output.value = `Act as a ${role}.\n\nMY GOAL\n${goal}\n\nMY EXPERIENCE LEVEL\n${level}\n\nHOW TO RESPOND\n- Explain things in a ${style} way.\n- Organise the answer with clear headings and useful steps.\n- Define unfamiliar terms before using them.\n- Give practical examples relevant to my goal.\n- If my request is unclear, ask one focused clarification question instead of making assumptions.\n- Be accurate. Clearly identify uncertainty and do not invent facts, sources, or capabilities.\n\n${constraints ? `ADDITIONAL REQUIREMENTS\n${constraints}\n\n` : ""}Before finishing, check that your answer directly addresses my goal and follows all the requirements above.`;
  copyButton.disabled = false;
  copyButton.innerHTML = "Copy prompt <span>▣</span>";
  promptStatus.textContent = "Prompt generated";
});
copyButton.addEventListener("click", async () => {
  if (!output.value) return;
  try {
    await navigator.clipboard.writeText(output.value);
    promptStatus.textContent = "Copied to clipboard";
    copyButton.innerHTML = "Copied ✓";
  } catch {
    output.select();
    promptStatus.textContent = "Press Ctrl/Cmd + C to copy";
  }
});
document.getElementById("clear-prompt").addEventListener("click", () => {
  promptForm.reset();
  output.value = "";
  copyButton.disabled = true;
  copyButton.innerHTML = "Copy prompt <span>▣</span>";
  promptStatus.textContent = "Waiting for your idea";
});

}

document.querySelectorAll(".menu-toggle").forEach(btn => btn.addEventListener("click", () => {
  const nav = btn.parentElement.querySelector(".nav-links");
  const open = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", String(open));
  btn.textContent = open ? "✕" : "☰";
}));
document.querySelectorAll(".current-year").forEach(n => n.textContent = new Date().getFullYear());
})();

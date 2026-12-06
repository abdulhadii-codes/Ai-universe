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

const searchForm = document.getElementById("web-search-form");
const queryInput = document.getElementById("web-query");
function runWebSearch(query) {
  const clean = query.trim();
  if (!clean) return;
  const url = "https://www.google.com/search?q=" + encodeURIComponent(clean + " AI tools");
  window.location.href = url;
}
searchForm.addEventListener("submit", event => {
  event.preventDefault();
  runWebSearch(queryInput.value);
});
document.querySelectorAll("[data-query]").forEach(button => {
  button.addEventListener("click", () => {
    queryInput.value = button.dataset.query;
    runWebSearch(button.dataset.query);
  });
});

const promptForm = document.getElementById("prompt-form");
const output = document.getElementById("generated-prompt");
const copyButton = document.getElementById("copy-prompt");
const status = document.getElementById("prompt-status");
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
  status.textContent = "Prompt generated";
});
copyButton.addEventListener("click", async () => {
  if (!output.value) return;
  try {
    await navigator.clipboard.writeText(output.value);
    status.textContent = "Copied to clipboard";
    copyButton.innerHTML = "Copied ✓";
  } catch {
    output.select();
    document.execCommand("copy");
    status.textContent = "Select and copy if needed";
  }
});
document.getElementById("clear-prompt").addEventListener("click", () => {
  promptForm.reset();
  output.value = "";
  copyButton.disabled = true;
  copyButton.innerHTML = "Copy prompt <span>▣</span>";
  status.textContent = "Waiting for your idea";
});

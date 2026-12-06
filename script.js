
"use strict";

/* =========================================================
   AI UNIVERSE — MAIN JAVASCRIPT
   Directory, search, filters, comparison and navigation
   ========================================================= */

/* ---------------- AI TOOL DATABASE ---------------- */

const tools = [
  // CHAT & ASSISTANTS — 9
  { name: "ChatGPT", category: "chat", icon: "✦", pricing: "Free + Paid", description: "A versatile AI assistant for writing, reasoning, learning, coding and everyday tasks.", use: "General assistant", url: "https://chatgpt.com" },
  { name: "Claude", category: "chat", icon: "◈", pricing: "Free + Paid", description: "An AI assistant known for writing, analysis, coding and working with long documents.", use: "Writing & analysis", url: "https://claude.ai" },
  { name: "Gemini", category: "chat", icon: "✧", pricing: "Free + Paid", description: "Google's AI assistant for questions, research, creative tasks and connected services.", use: "Multimodal assistant", url: "https://gemini.google.com" },
  { name: "Microsoft Copilot", category: "chat", icon: "▦", pricing: "Free + Paid", description: "Microsoft's AI assistant for questions, productivity and supported Microsoft experiences.", use: "Productivity", url: "https://copilot.microsoft.com" },
  { name: "Perplexity", category: "chat", icon: "⌕", pricing: "Free + Paid", description: "An answer-focused search and research assistant that provides source references.", use: "Research", url: "https://www.perplexity.ai" },
  { name: "Poe", category: "chat", icon: "◉", pricing: "Free + Paid", description: "A platform for accessing a range of AI models and user-created bots.", use: "Multiple models", url: "https://poe.com" },
  { name: "DeepSeek", category: "chat", icon: "⌘", pricing: "Free + Paid options", description: "AI models and an assistant for reasoning, coding and general conversations.", use: "Reasoning & coding", url: "https://chat.deepseek.com" },
  { name: "Kimi", category: "chat", icon: "☾", pricing: "Free + Paid options", description: "An AI assistant with capabilities for research, long-context tasks and productivity.", use: "Long documents", url: "https://www.kimi.com" },
  { name: "Mistral Le Chat", category: "chat", icon: "✳", pricing: "Free + Paid", description: "Mistral's conversational AI assistant for writing, research and problem solving.", use: "General assistant", url: "https://chat.mistral.ai" },

  // IMAGE — 6
  { name: "Midjourney", category: "image", icon: "✺", pricing: "Paid", description: "An image generation platform known for expressive artistic and visual creations.", use: "Creative imagery", url: "https://www.midjourney.com" },
  { name: "Leonardo AI", category: "image", icon: "◉", pricing: "Free + Paid", description: "A creative platform for generating and editing images and visual assets.", use: "Image creation", url: "https://leonardo.ai" },
  { name: "Ideogram", category: "image", icon: "▧", pricing: "Free + Paid", description: "An image generation tool with features for graphic design and text in images.", use: "Design & typography", url: "https://ideogram.ai" },
  { name: "Adobe Firefly", category: "image", icon: "✦", pricing: "Free + Paid", description: "Adobe's generative AI tools for creating and editing visual content.", use: "Creative editing", url: "https://firefly.adobe.com" },
  { name: "Microsoft Designer", category: "image", icon: "◇", pricing: "Free + Paid options", description: "A design tool that uses AI to help create graphics and visual content.", use: "Graphic design", url: "https://designer.microsoft.com" },
  { name: "Playground", category: "image", icon: "▣", pricing: "Free + Paid options", description: "A platform for exploring AI-generated images and creative visual workflows.", use: "Visual creation", url: "https://playground.com" },

  // VIDEO — 5
  { name: "Runway", category: "video", icon: "▶", pricing: "Free + Paid", description: "A creative AI platform for video generation and editing workflows.", use: "Video creation", url: "https://runwayml.com" },
  { name: "Kling AI", category: "video", icon: "▷", pricing: "Free + Paid options", description: "An AI video platform for generating clips from prompts and images.", use: "AI video", url: "https://klingai.com" },
  { name: "Pika", category: "video", icon: "◉", pricing: "Free + Paid", description: "A creative platform for generating and transforming video content.", use: "Video effects", url: "https://pika.art" },
  { name: "Luma AI", category: "video", icon: "✧", pricing: "Free + Paid options", description: "AI tools for visual generation, video and 3D-related creative workflows.", use: "Visual generation", url: "https://lumalabs.ai" },
  { name: "Synthesia", category: "video", icon: "▣", pricing: "Free + Paid", description: "A platform for creating AI presenter and avatar-based videos.", use: "Presenter videos", url: "https://www.synthesia.io" },

  // CODING — 6
  { name: "GitHub", category: "coding", icon: "⌘", pricing: "Free + Paid", description: "A platform for hosting code, version control and collaborating on software.", use: "Code collaboration", url: "https://github.com" },
  { name: "GitHub Copilot", category: "coding", icon: "✦", pricing: "Free + Paid", description: "An AI coding assistant integrated into supported development environments.", use: "Coding assistant", url: "https://github.com/features/copilot" },
  { name: "Cursor", category: "coding", icon: "⌁", pricing: "Free + Paid", description: "An AI-focused code editor designed to assist with software development.", use: "AI code editor", url: "https://cursor.com" },
  { name: "Replit", category: "coding", icon: "▤", pricing: "Free + Paid", description: "An online development environment with collaborative and AI-assisted features.", use: "Build applications", url: "https://replit.com" },
  { name: "Bolt", category: "coding", icon: "ϟ", pricing: "Free + Paid", description: "A browser-based platform for creating applications with AI assistance.", use: "App prototyping", url: "https://bolt.new" },
  { name: "v0", category: "coding", icon: "◫", pricing: "Free + Paid", description: "A tool for generating user interfaces and web application components.", use: "UI generation", url: "https://v0.app" },

  // PRODUCTIVITY — 4
  { name: "Notion AI", category: "productivity", icon: "▤", pricing: "Paid / plan dependent", description: "AI features for working with notes, documents and organized information.", use: "Organization", url: "https://www.notion.com/product/ai" },
  { name: "Gamma", category: "productivity", icon: "▧", pricing: "Free + Paid", description: "A platform for creating presentations, documents and visual pages.", use: "Presentations", url: "https://gamma.app" },
  { name: "Canva", category: "productivity", icon: "◉", pricing: "Free + Paid", description: "A visual communication and design platform with AI-powered creative features.", use: "Design & content", url: "https://www.canva.com" },
  { name: "Zapier", category: "productivity", icon: "ϟ", pricing: "Free + Paid", description: "An automation platform for connecting apps and building workflows.", use: "Automation", url: "https://zapier.com" },

  // AUDIO — 4
  { name: "ElevenLabs", category: "audio", icon: "♫", pricing: "Free + Paid", description: "AI voice tools for speech generation and audio-related workflows.", use: "Voice generation", url: "https://elevenlabs.io" },
  { name: "Suno", category: "audio", icon: "♫", pricing: "Free + Paid", description: "A platform for generating music from text descriptions and creative ideas.", use: "Music generation", url: "https://suno.com" },
  { name: "Udio", category: "audio", icon: "♪", pricing: "Free + Paid options", description: "An AI music creation platform for exploring generated songs and sounds.", use: "Music creation", url: "https://www.udio.com" },
  { name: "Adobe Podcast", category: "audio", icon: "◖", pricing: "Free + Paid options", description: "Audio tools for improving speech recordings and podcast production.", use: "Audio enhancement", url: "https://podcast.adobe.com" },

  // LEARNING — 4
  { name: "NotebookLM", category: "learning", icon: "▤", pricing: "Free + plan options", description: "A research and learning assistant that works with sources you provide.", use: "Source-based learning", url: "https://notebooklm.google.com" },
  { name: "Khan Academy", category: "learning", icon: "⌂", pricing: "Free + Paid options", description: "An education platform with lessons and learning support, including AI features.", use: "Education", url: "https://www.khanacademy.org" },
  { name: "DeepLearning.AI", category: "learning", icon: "⌁", pricing: "Free + Paid options", description: "Courses and learning resources focused on artificial intelligence and machine learning.", use: "AI education", url: "https://www.deeplearning.ai" },
  { name: "Hugging Face", category: "learning", icon: "🤗", pricing: "Free + Paid options", description: "A community and platform for exploring machine learning models, datasets and tools.", use: "AI exploration", url: "https://huggingface.co" }
];

const categoryLabels = {
  chat: "AI Assistants",
  image: "Image Generation",
  video: "AI Video",
  coding: "Coding",
  productivity: "Productivity",
  audio: "Audio & Music",
  learning: "Learning"
};

/* ---------------- DIRECTORY COUNTERS ---------------- */

function updateCounters() {
  const totalTools = tools.length;
  const totalCategories = Object.keys(categoryLabels).length;

  const ids = {
    toolCount: totalTools,
    homeToolCount: totalTools,
    homeToolCountStats: totalTools,
    categoryCount: totalCategories,
    homeCategoryCount: totalCategories,
    homeCategoryCountStats: totalCategories
  };

  Object.entries(ids).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  });
}

/* ---------------- SAFE HTML OUTPUT ---------------- */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

/* ---------------- DIRECTORY RENDERING ---------------- */

function renderTools(list = tools) {
  const grid = document.getElementById("toolsGrid");
  const resultCount = document.getElementById("resultCount");
  const emptyMessage = document.getElementById("emptyMessage");

  if (!grid) return;

  grid.innerHTML = "";

  list.forEach(tool => {
    const card = document.createElement("article");
    card.className = "tool-card";

    const safeName = escapeHTML(tool.name);
    const safeCategory = escapeHTML(categoryLabels[tool.category] || tool.category);
    const safeIcon = escapeHTML(tool.icon);
    const safeDescription = escapeHTML(tool.description);
    const safePricing = escapeHTML(tool.pricing);
    const safeUse = escapeHTML(tool.use);

    card.innerHTML = `
      <div class="card-top">
        <span class="tool-icon">${safeIcon}</span>
        <span class="category-label">${safeCategory}</span>
      </div>
      <h3>${safeName}</h3>
      <p>${safeDescription}</p>
      <div class="tool-meta">
        <span class="pricing-badge">${safePricing}</span>
        <span class="use-tag">${safeUse}</span>
      </div>
      <a class="visit-link" href="${escapeHTML(tool.url)}" rel="noopener">
        Visit official website <span>↗</span>
      </a>
    `;

    grid.appendChild(card);
  });

  if (resultCount) {
    resultCount.textContent = `${list.length} ${list.length === 1 ? "tool" : "tools"}`;
  }

  if (emptyMessage) {
    emptyMessage.hidden = list.length !== 0;
  }
}

/* ---------------- SEARCH AND CATEGORY FILTERS ---------------- */

function setupDirectory() {
  const searchInput = document.getElementById("searchInput");
  const filters = document.getElementById("filters");
  const clearButton = document.getElementById("clearSearch");
  const resetButton = document.getElementById("resetFilters");

  if (!searchInput || !filters) return;

  let activeCategory = "all";

  function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();

    const filtered = tools.filter(tool => {
      const matchesCategory =
        activeCategory === "all" || tool.category === activeCategory;

      const searchableText = [
        tool.name,
        tool.category,
        categoryLabels[tool.category],
        tool.description,
        tool.use,
        tool.pricing
      ].join(" ").toLowerCase();

      return matchesCategory && searchableText.includes(query);
    });

    renderTools(filtered);
  }

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;

    activeCategory = button.dataset.category;

    filters.querySelectorAll(".filter").forEach(filter => {
      filter.classList.toggle("active", filter === button);
    });

    applyFilters();
  });

  searchInput.addEventListener("input", applyFilters);

  if (clearButton) {
    clearButton.addEventListener("click", () => {
      searchInput.value = "";
      searchInput.focus();
      applyFilters();
    });
  }

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      searchInput.value = "";
      activeCategory = "all";

      filters.querySelectorAll(".filter").forEach(filter => {
        filter.classList.toggle("active", filter.dataset.category === "all");
      });

      applyFilters();
    });
  }

  const requestedCategory = new URLSearchParams(window.location.search).get("category");

  if (requestedCategory && categoryLabels[requestedCategory]) {
    activeCategory = requestedCategory;

    filters.querySelectorAll(".filter").forEach(filter => {
      filter.classList.toggle("active", filter.dataset.category === requestedCategory);
    });
  }

  applyFilters();
}

/* ---------------- COMPARISON INFORMATION ---------------- */

const assistantProfiles = {
  "ChatGPT": {
    url: "https://chatgpt.com",
    strengths: {
      general: "A broad range of conversational, creative, analytical and multimodal tasks.",
      writing: "Drafting, rewriting, brainstorming and adapting content to different tones.",
      coding: "Explaining code, generating examples, debugging and assisting with development.",
      research: "Explaining topics and helping organize information; verify important claims with sources.",
      learning: "Step-by-step explanations, examples and interactive learning support.",
      reasoning: "Working through structured problems and explaining possible approaches."
    },
    limitations: "Capabilities vary by model and plan. It can make mistakes, so verify important outputs."
  },

  "Claude": {
    url: "https://claude.ai",
    strengths: {
      general: "Conversational assistance, document work, analysis and creative collaboration.",
      writing: "Long-form writing, editing, tone, structure and detailed document feedback.",
      coding: "Code explanation, code generation, debugging and working with larger code contexts.",
      research: "Synthesizing supplied information and helping analyze complex material.",
      learning: "Detailed explanations and working through concepts in a conversational way.",
      reasoning: "Structured analysis, comparing arguments and exploring complex questions."
    },
    limitations: "Availability and tools vary by region, model and subscription. Verify factual claims."
  },

  "Gemini": {
    url: "https://gemini.google.com",
    strengths: {
      general: "Google ecosystem integration and multimodal assistance across supported experiences.",
      writing: "Drafting, rewriting, brainstorming and working with supported Google services.",
      coding: "Code generation, explanation and assistance with programming problems.",
      research: "Working with information and supported Google search experiences.",
      learning: "Explaining concepts and helping with study and educational questions.",
      reasoning: "Analyzing questions and exploring different approaches to a problem."
    },
    limitations: "Features and integrations depend on region, account, model and subscription."
  },

  "DeepSeek": {
    url: "https://chat.deepseek.com",
    strengths: {
      general: "Conversational assistance and models designed for reasoning and coding tasks.",
      writing: "Drafting, rewriting and organizing text.",
      coding: "Programming explanations, code generation and debugging assistance.",
      research: "Reasoning through information and organizing findings.",
      learning: "Technical explanations and working through problem-solving examples.",
      reasoning: "Reasoning-focused model options for structured problems."
    },
    limitations: "Model versions and service availability change. Check privacy and data policies before sharing sensitive information."
  },

  "Kimi": {
    url: "https://www.kimi.com",
    strengths: {
      general: "Conversational assistance and working with longer information contexts.",
      writing: "Working with documents, drafting and organizing written material.",
      coding: "Code explanation, generation and technical assistance.",
      research: "Document analysis and research-oriented workflows.",
      learning: "Summarizing and explaining material from longer documents.",
      reasoning: "Working through complex prompts and information-heavy tasks."
    },
    limitations: "Features, context limits and availability depend on the current model and plan."
  },

  "Perplexity": {
    url: "https://www.perplexity.ai",
    strengths: {
      general: "Search-oriented answers and source-linked information discovery.",
      writing: "Gathering information and supporting research before writing.",
      coding: "Finding technical references and helping investigate programming questions.",
      research: "Web research, source discovery and concise synthesis of information.",
      learning: "Finding explanations and references for unfamiliar topics.",
      reasoning: "Comparing information from sources and exploring research questions."
    },
    limitations: "Source quality varies. Open and check original references, especially for important claims."
  },

  "Microsoft Copilot": {
    url: "https://copilot.microsoft.com",
    strengths: {
      general: "Conversational assistance and supported Microsoft ecosystem experiences.",
      writing: "Drafting, rewriting and helping organize written content.",
      coding: "Programming assistance and code-related explanations.",
      research: "Finding information and supporting research tasks.",
      learning: "Explaining topics and helping with everyday questions.",
      reasoning: "Exploring problems and organizing possible solutions."
    },
    limitations: "Capabilities and integrations depend on the Microsoft product, account and plan."
  },

  "Mistral Le Chat": {
    url: "https://chat.mistral.ai",
    strengths: {
      general: "Conversational assistance and access to Mistral's AI experiences.",
      writing: "Drafting, summarizing and editing written content.",
      coding: "Code explanation and programming assistance.",
      research: "Organizing information and helping investigate questions.",
      learning: "Explaining concepts and helping with technical topics.",
      reasoning: "Structured problem exploration and analytical assistance."
    },
    limitations: "Available features vary by model, product version and subscription."
  }
};

const taskLabels = {
  general: "General assistance",
  writing: "Writing and creativity",
  coding: "Programming and coding",
  research: "Research and information",
  learning: "Learning and explanations",
  reasoning: "Reasoning and problem solving"
};

/* ---------------- COMPARISON BUILDER ---------------- */

function setupComparison() {
  const builder = document.querySelector(".compare-builder");
  const results = document.querySelector(".comparison-results");

  if (!builder || !results) return;

  const submitButton = builder.querySelector(".compare-submit");
  const taskSelect = builder.querySelector(".task-select");
  const message = builder.querySelector(".form-message");

  if (!submitButton || !taskSelect) return;

  submitButton.addEventListener("click", () => {
    const selected = [...builder.querySelectorAll(".assistant-option input:checked")]
      .map(input => input.value);

    if (selected.length < 2) {
      message.textContent = "Please select at least two assistants.";
      message.style.color = "#ff9aab";
      return;
    }

    const task = taskSelect.value;
    const taskLabel = taskLabels[task] || taskLabels.general;

    message.textContent = `${selected.length} assistants selected. Comparison generated below.`;
    message.style.color = "#51e4ef";

    results.innerHTML = "";

    selected.forEach(name => {
      const profile = assistantProfiles[name];
      if (!profile) return;

      const card = document.createElement("article");
      card.className = "comparison-card";

      card.innerHTML = `
        <span class="task-label">${escapeHTML(taskLabel)}</span>
        <h3>${escapeHTML(name)}</h3>
        <h4>Relevant strengths</h4>
        <p>${escapeHTML(profile.strengths[task] || profile.strengths.general)}</p>
        <h4>Things to consider</h4>
        <p>${escapeHTML(profile.limitations)}</p>
        <a href="${escapeHTML(profile.url)}" rel="noopener">Visit official website ↗</a>
      `;

      results.appendChild(card);
    });

    const disclaimer = document.createElement("p");
    disclaimer.className = "comparison-disclaimer";
    disclaimer.textContent =
      "This is a qualitative guide, not a live benchmark or an objectively measured ranking. Features and performance can change with model versions, prompts, plans and availability. Try the tools yourself for a decision that matters.";
    results.appendChild(disclaimer);

    document.querySelector(".results-section")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
}

/* ---------------- MOBILE NAVIGATION ---------------- */

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav-links");

  if (!toggle || !navigation) return;

  function closeMenu() {
    navigation.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", event => {
    if (!navigation.contains(event.target) && !toggle.contains(event.target)) {
      closeMenu();
    }
  });
}

/* ---------------- FOOTER YEAR ---------------- */

function setFooterYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------------- KEYBOARD SHORTCUT ---------------- */

function setupKeyboardShortcut() {
  document.addEventListener("keydown", event => {
    const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(
      document.activeElement?.tagName
    );

    if (event.key === "/" && !isTyping) {
      const search = document.getElementById("searchInput");
      if (search) {
        event.preventDefault();
        search.focus();
      }
    }
  });
}

/* ---------------- INITIALIZE ---------------- */

document.addEventListener("DOMContentLoaded", () => {
  updateCounters();
  renderTools();
  setupDirectory();
  setupComparison();
  setupNavigation();
  setFooterYear();
  setupKeyboardShortcut();
});

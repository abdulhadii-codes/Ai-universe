
/* =========================================
   AI UNIVERSE — MAIN JAVASCRIPT
   Directory | Search | Filters | Compare
   Navigation | Dynamic Counters
========================================= */

/* 1. AI TOOL DIRECTORY */

const tools = [
    // CHAT AI
    { name: "ChatGPT", category: "chat", icon: "🤖", pricing: "Freemium", description: "An all-round AI assistant for writing, research, learning, coding and everyday tasks.", use: "General AI", url: "https://chatgpt.com" },
    { name: "Claude", category: "chat", icon: "🧠", pricing: "Freemium", description: "An AI assistant known for writing, reasoning, document analysis and coding.", use: "Writing & reasoning", url: "https://claude.ai" },
    { name: "Google Gemini", category: "chat", icon: "✨", pricing: "Freemium", description: "Google's AI assistant for research, writing, brainstorming and multimodal tasks.", use: "Research", url: "https://gemini.google.com" },
    { name: "Microsoft Copilot", category: "chat", icon: "Ⓜ️", pricing: "Freemium", description: "An AI assistant connected with Microsoft's ecosystem and productivity tools.", use: "Productivity", url: "https://copilot.microsoft.com" },
    { name: "Perplexity", category: "chat", icon: "🔎", pricing: "Freemium", description: "An AI-powered search and answer engine that provides sources for research.", use: "AI search", url: "https://www.perplexity.ai" },
    { name: "Poe", category: "chat", icon: "💬", pricing: "Freemium", description: "A platform for accessing and exploring different AI models and bots.", use: "Multiple models", url: "https://poe.com" },
    { name: "DeepSeek", category: "chat", icon: "🌊", pricing: "Free access", description: "An AI assistant offering reasoning, general chat and coding capabilities.", use: "Reasoning & coding", url: "https://www.deepseek.com" },
    { name: "Kimi", category: "chat", icon: "🌙", pricing: "Freemium", description: "An AI assistant designed for long-context conversations, research and document work.", use: "Long documents", url: "https://www.kimi.com" },
    { name: "Mistral Le Chat", category: "chat", icon: "🌀", pricing: "Freemium", description: "Mistral's AI assistant for everyday questions, writing and productivity.", use: "General AI", url: "https://chat.mistral.ai" },

    // IMAGE AI
    { name: "Midjourney", category: "image", icon: "🎨", pricing: "Paid plans", description: "An AI image generator known for artistic and visually detailed creations.", use: "Art & images", url: "https://www.midjourney.com" },
    { name: "Leonardo AI", category: "image", icon: "🖼️", pricing: "Freemium", description: "Creates AI images and visual assets with a range of creative controls.", use: "Image creation", url: "https://leonardo.ai" },
    { name: "Ideogram", category: "image", icon: "🔤", pricing: "Freemium", description: "An AI image generator useful for designs that include readable text.", use: "Text in images", url: "https://ideogram.ai" },
    { name: "Adobe Firefly", category: "image", icon: "🔥", pricing: "Freemium", description: "Adobe's generative AI tools for creating and editing visual content.", use: "Design & editing", url: "https://firefly.adobe.com" },
    { name: "Microsoft Designer", category: "image", icon: "💠", pricing: "Freemium", description: "AI-assisted graphic design and image creation from Microsoft.", use: "Graphic design", url: "https://designer.microsoft.com" },
    { name: "Playground", category: "image", icon: "🌈", pricing: "Freemium", description: "An AI image creation platform for experimenting with visual ideas.", use: "Creative images", url: "https://playground.com" },

    // VIDEO AI
    { name: "Runway", category: "video", icon: "🎬", pricing: "Freemium", description: "AI-powered video generation and editing tools for creative projects.", use: "Video generation", url: "https://runwayml.com" },
    { name: "Kling AI", category: "video", icon: "🎥", pricing: "Freemium", description: "An AI video generation platform for creating clips from prompts and images.", use: "AI video", url: "https://klingai.com" },
    { name: "Pika", category: "video", icon: "⚡", pricing: "Freemium", description: "Creates and transforms short videos using generative AI.", use: "Short videos", url: "https://pika.art" },
    { name: "Luma AI", category: "video", icon: "🌌", pricing: "Freemium", description: "AI tools for generating videos and working with visual media.", use: "Video & 3D", url: "https://lumalabs.ai" },
    { name: "Synthesia", category: "video", icon: "🗣️", pricing: "Paid plans", description: "Creates presenter-style videos using AI avatars and generated narration.", use: "Avatar videos", url: "https://www.synthesia.io" },

    // CODING AI
    { name: "GitHub", category: "coding", icon: "🐙", pricing: "Free & paid", description: "A platform for hosting code, managing repositories and collaborating on projects.", use: "Code hosting", url: "https://github.com" },
    { name: "GitHub Copilot", category: "coding", icon: "🤝", pricing: "Free & paid", description: "An AI coding assistant that helps explain, write and complete code.", use: "Coding assistant", url: "https://github.com/features/copilot" },
    { name: "Cursor", category: "coding", icon: "⌨️", pricing: "Free & paid", description: "An AI-powered code editor designed to help developers work with code.", use: "AI code editor", url: "https://cursor.com" },
    { name: "Replit", category: "coding", icon: "🧩", pricing: "Free & paid", description: "An online development environment for writing, running and sharing projects.", use: "Online coding", url: "https://replit.com" },
    { name: "Bolt", category: "coding", icon: "⚡", pricing: "Freemium", description: "Build and prototype web applications through natural-language instructions.", use: "Web apps", url: "https://bolt.new" },
    { name: "v0", category: "coding", icon: "▲", pricing: "Freemium", description: "An AI tool for generating user interfaces and frontend code.", use: "UI generation", url: "https://v0.app" },

    // PRODUCTIVITY AI
    { name: "Notion AI", category: "productivity", icon: "📓", pricing: "Paid options", description: "AI features for notes, documents, summaries and workspace productivity.", use: "Notes & planning", url: "https://www.notion.com/product/ai" },
    { name: "Gamma", category: "productivity", icon: "📊", pricing: "Freemium", description: "Creates presentations, documents and visual content with AI assistance.", use: "Presentations", url: "https://gamma.app" },
    { name: "Canva", category: "productivity", icon: "🪄", pricing: "Freemium", description: "A visual design platform with AI-assisted tools for creative work.", use: "Design", url: "https://www.canva.com" },
    { name: "Zapier", category: "productivity", icon: "🔗", pricing: "Free & paid", description: "Connects apps and automates workflows with little or no code.", use: "Automation", url: "https://zapier.com" },

    // AUDIO AI
    { name: "ElevenLabs", category: "audio", icon: "🎙️", pricing: "Freemium", description: "AI tools for voice generation, text-to-speech and audio production.", use: "AI voices", url: "https://elevenlabs.io" },
    { name: "Suno", category: "audio", icon: "🎵", pricing: "Freemium", description: "Generates songs and musical ideas from text prompts.", use: "Music creation", url: "https://suno.com" },
    { name: "Udio", category: "audio", icon: "🎧", pricing: "Freemium", description: "An AI music generation platform for creating original musical ideas.", use: "Music creation", url: "https://udio.com" },
    { name: "Adobe Podcast", category: "audio", icon: "🎚️", pricing: "Free & paid", description: "AI-assisted tools for improving speech recordings and podcasts.", use: "Audio cleanup", url: "https://podcast.adobe.com" },

    // LEARNING AI
    { name: "NotebookLM", category: "learning", icon: "📚", pricing: "Free access", description: "A research assistant that works with sources you provide.", use: "Study & research", url: "https://notebooklm.google.com" },
    { name: "Khan Academy", category: "learning", icon: "🎓", pricing: "Free access", description: "An educational platform offering lessons and learning resources.", use: "Education", url: "https://www.khanacademy.org" },
    { name: "DeepLearning.AI", category: "learning", icon: "🧑‍🏫", pricing: "Free & paid", description: "Courses and resources for learning artificial intelligence and machine learning.", use: "AI courses", url: "https://www.deeplearning.ai" },
    { name: "Hugging Face", category: "learning", icon: "🤗", pricing: "Free & paid", description: "A community and platform for exploring machine-learning models and datasets.", use: "AI models", url: "https://huggingface.co" }
];


/* 2. CATEGORY NAMES */

const categoryLabels = {
    chat: "Chat AI",
    image: "Image AI",
    video: "Video AI",
    coding: "Coding AI",
    productivity: "Productivity",
    audio: "Audio AI",
    learning: "Learning AI"
};


/* 3. DYNAMIC COUNTERS */

function updateCounters() {
    const count = tools.length;
    const categories = Object.keys(categoryLabels).length;

    const counterIds = [
        "toolCount",
        "homeToolCount",
        "homeToolCountStats"
    ];

    counterIds.forEach(id => {
        const element = document.getElementById(id);
        if (element) element.textContent = count;
    });

    const categoryIds = [
        "categoryCount",
        "homeCategoryCount",
        "homeCategoryCountStats"
    ];

    categoryIds.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = String(categories).padStart(2, "0");
        }
    });
}


/* 4. DIRECTORY ELEMENTS */

const toolsGrid = document.getElementById("toolsGrid");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("filters");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");

let selectedCategory = "all";


/* 5. CREATE TOOL CARD */

function createToolCard(tool) {
    const card = document.createElement("article");
    card.className = "tool-card";

    const top = document.createElement("div");
    top.className = "card-top";

    const icon = document.createElement("span");
    icon.className = "tool-icon";
    icon.textContent = tool.icon;

    const category = document.createElement("span");
    category.className = "category-label";
    category.textContent = categoryLabels[tool.category];

    top.append(icon, category);

    const title = document.createElement("h3");
    title.textContent = tool.name;

    const description = document.createElement("p");
    description.textContent = tool.description;

    const meta = document.createElement("div");
    meta.className = "tool-meta";

    const pricing = document.createElement("span");
    pricing.className = "pricing-badge";
    pricing.textContent = tool.pricing;

    const use = document.createElement("span");
    use.className = "use-tag";
    use.textContent = tool.use;

    meta.append(pricing, use);

    const link = document.createElement("a");
    link.className = "visit-link";
    link.href = tool.url;
    link.textContent = "Visit website →";
    link.setAttribute("aria-label", `Visit ${tool.name}`);

    // External websites open in the same tab.
    card.append(top, title, description, meta, link);

    return card;
}


/* 6. RENDER DIRECTORY */

function renderTools() {
    if (!toolsGrid) return;

    const query = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const filteredTools = tools.filter(tool => {
        const matchesCategory =
            selectedCategory === "all" ||
            tool.category === selectedCategory;

        const searchableText = [
            tool.name,
            tool.description,
            tool.category,
            categoryLabels[tool.category],
            tool.use,
            tool.pricing
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(query);

        return matchesCategory && matchesSearch;
    });

    toolsGrid.replaceChildren();

    filteredTools.forEach(tool => {
        toolsGrid.appendChild(createToolCard(tool));
    });

    if (resultCount) {
        resultCount.textContent = filteredTools.length;
    }

    if (emptyMessage) {
        emptyMessage.hidden = filteredTools.length !== 0;
    }

    const totalElement = document.getElementById("toolCount");
    if (totalElement) totalElement.textContent = tools.length;

    document.querySelectorAll("[data-category]").forEach(button => {
        const active = button.dataset.category === selectedCategory;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });
}


/* 7. SEARCH */

if (searchInput) {
    searchInput.addEventListener("input", renderTools);
}


/* 8. CATEGORY FILTERS */

if (filters) {
    filters.addEventListener("click", event => {
        const button = event.target.closest("[data-category]");

        if (!button) return;

        selectedCategory = button.dataset.category || "all";
        renderTools();
    });
}


/* 9. CLEAR SEARCH */

const clearSearch = document.getElementById("clearSearch");
const resetFilters = document.getElementById("resetFilters");

function resetDirectory() {
    selectedCategory = "all";

    if (searchInput) {
        searchInput.value = "";
    }

    renderTools();

    if (searchInput) {
        searchInput.focus();
    }
}

if (clearSearch) {
    clearSearch.addEventListener("click", resetDirectory);
}

if (resetFilters) {
    resetFilters.addEventListener("click", resetDirectory);
}


/* 10. CATEGORY FROM URL */

const params = new URLSearchParams(window.location.search);
const requestedCategory = params.get("category");

if (requestedCategory && (
    requestedCategory === "all" ||
    Object.prototype.hasOwnProperty.call(categoryLabels, requestedCategory)
)) {
    selectedCategory = requestedCategory;
}


/* 11. AI COMPARISON INFORMATION */

const comparisonData = {
    "ChatGPT": {
        icon: "🤖",
        best: "Versatile everyday assistance",
        strengths: "General questions, writing, learning, coding and a broad range of tasks.",
        limitation: "The quality of answers can vary by task and model version.",
        url: "https://chatgpt.com"
    },
    "Claude": {
        icon: "🧠",
        best: "Writing and detailed reasoning",
        strengths: "Long-form writing, document analysis, explanations and coding assistance.",
        limitation: "Features and availability depend on the plan and region.",
        url: "https://claude.ai"
    },
    "Gemini": {
        icon: "✨",
        best: "Google ecosystem and multimodal work",
        strengths: "Research, multimodal tasks and integration with supported Google services.",
        limitation: "Available features can differ across products and plans.",
        url: "https://gemini.google.com"
    },
    "DeepSeek": {
        icon: "🌊",
        best: "Reasoning and coding tasks",
        strengths: "Reasoning-focused conversations, problem solving and programming help.",
        limitation: "Check important answers independently, as with any AI assistant.",
        url: "https://www.deepseek.com"
    },
    "Kimi": {
        icon: "🌙",
        best: "Long-context and document tasks",
        strengths: "Working with long documents, research and extended conversations.",
        limitation: "Language support and features may vary by task.",
        url: "https://www.kimi.com"
    },
    "Perplexity": {
        icon: "🔎",
        best: "Source-based web research",
        strengths: "Finding information online and presenting answers with source links.",
        limitation: "Always open and verify the original sources for important research.",
        url: "https://www.perplexity.ai"
    },
    "Microsoft Copilot": {
        icon: "Ⓜ️",
        best: "Microsoft ecosystem",
        strengths: "Assistance with everyday tasks and supported Microsoft services.",
        limitation: "Some integrations and features require eligible plans.",
        url: "https://copilot.microsoft.com"
    },
    "Mistral Le Chat": {
        icon: "🌀",
        best: "General AI assistance",
        strengths: "Writing, questions, reasoning and productivity tasks.",
        limitation: "Available tools and model choices can change.",
        url: "https://chat.mistral.ai"
    }
};


/* 12. COMPARISON BUILDER */

const compareForm = document.querySelector(".compare-builder");
const compareResults = document.querySelector(".comparison-results");
const compareMessage = document.querySelector(".form-message");
const taskSelect = document.querySelector(".task-select");

function getSelectedAssistants() {
    return Array.from(
        document.querySelectorAll(
            '.assistant-option input:checked'
        )
    ).map(input => input.value);
}

function getTaskGuidance(task, assistants) {
    const taskNames = {
        writing: "Writing",
        coding: "Coding",
        research: "Research",
        learning: "Learning",
        reasoning: "Reasoning",
        general: "General assistance"
    };

    const descriptions = {
        writing: "For writing, compare clarity, tone, editing quality and how well each assistant follows your instructions.",
        coding: "For coding, compare correctness, explanations, debugging ability and whether the code works in your environment.",
        research: "For research, compare source quality, accuracy, citations and how easy it is to verify the information.",
        learning: "For learning, compare how clearly each assistant explains concepts and adapts to your level.",
        reasoning: "For reasoning, compare the logic, accuracy and consistency of the answers.",
        general: "For general use, compare answer quality, usefulness, speed and ease of use."
    };

    return {
        title: taskNames[task] || "General assistance",
        description: descriptions[task] || descriptions.general
    };
}

function createComparisonCard(name) {
    const data = comparisonData[name];
    if (!data) return null;

    const card = document.createElement("article");
    card.className = "comparison-card";

    const heading = document.createElement("h3");
    heading.textContent = `${data.icon} ${name}`;

    const bestHeading = document.createElement("h4");
    bestHeading.textContent = "Best suited for";

    const bestText = document.createElement("p");
    bestText.textContent = data.best;

    const strengthsHeading = document.createElement("h4");
    strengthsHeading.textContent = "Strengths";

    const strengthsText = document.createElement("p");
    strengthsText.textContent = data.strengths;

    const limitsHeading = document.createElement("h4");
    limitsHeading.textContent = "Things to consider";

    const limitsText = document.createElement("p");
    limitsText.textContent = data.limitation;

    const link = document.createElement("a");
    link.className = "visit-link";
    link.href = data.url;
    link.textContent = "Visit website →";

    card.append(
        heading,
        bestHeading,
        bestText,
        strengthsHeading,
        strengthsText,
        limitsHeading,
        limitsText,
        link
    );

    return card;
}

function runComparison() {
    if (!compareResults) return;

    const selected = getSelectedAssistants();
    const task = taskSelect ? taskSelect.value : "general";

    if (selected.length < 2) {
        if (compareMessage) {
            compareMessage.textContent = "Please select at least 2 AI assistants.";
        }
        return;
    }

    if (selected.length > 3) {
        if (compareMessage) {
            compareMessage.textContent = "Please select no more than 3 assistants.";
        }
        return;
    }

    if (compareMessage) {
        compareMessage.textContent = "";
    }

    compareResults.replaceChildren();

    const guidance = getTaskGuidance(task, selected);

    const guidanceCard = document.createElement("div");
    guidanceCard.className = "compare-guidance";

    const guidanceTitle = document.createElement("h3");
    guidanceTitle.textContent = `Comparing for: ${guidance.title}`;

    const guidanceText = document.createElement("p");
    guidanceText.textContent = guidance.description;

    guidanceCard.append(guidanceTitle, guidanceText);
    compareResults.appendChild(guidanceCard);

    selected.forEach(name => {
        const card = createComparisonCard(name);
        if (card) compareResults.appendChild(card);
    });

    const note = document.createElement("p");
    note.className = "comparison-note";
    note.textContent =
        "There is no universal winner. The best assistant depends on your task, the model version, your instructions and your own results. Try the same prompt in each tool before choosing.";

    compareResults.appendChild(note);

    const resultsSection = document.querySelector(".results-section");
    if (resultsSection) {
        resultsSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

if (compareForm) {
    const submitButton = compareForm.querySelector(".compare-submit");

    if (submitButton) {
        submitButton.addEventListener("click", runComparison);
    }
}


/* 13. LIMIT COMPARISON SELECTION TO THREE */

document.querySelectorAll(".assistant-option input").forEach(input => {
    input.addEventListener("change", () => {
        const selected = getSelectedAssistants();

        if (selected.length > 3) {
            input.checked = false;

            if (compareMessage) {
                compareMessage.textContent = "You can compare up to 3 assistants at a time.";
            }
        } else if (compareMessage) {
            compareMessage.textContent = "";
        }
    });
});


/* 14. MOBILE NAVIGATION */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function closeNavigation() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeNavigation);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeNavigation();
        }
    });

    document.addEventListener("click", event => {
        const clickedInsideNav =
            navLinks.contains(event.target) ||
            menuToggle.contains(event.target);

        if (!clickedInsideNav) {
            closeNavigation();
        }
    });
}


/* 15. KEYBOARD SHORTCUT */

document.addEventListener("keydown", event => {
    const target = event.target;

    const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target.isContentEditable;

    if (
        event.key === "/" &&
        !isTyping &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        searchInput
    ) {
        event.preventDefault();
        searchInput.focus();
    }
});


/* 16. FOOTER YEAR */

document.querySelectorAll("#year").forEach(element => {
    element.textContent = new Date().getFullYear();
});


/* 17. START WEBSITE */

updateCounters();
renderTools();

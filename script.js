
// AI tools directory. Add more tools by adding objects to this list.
const tools = [
    // Chatbots
    { name: "ChatGPT", category: "chat", icon: "✳", description: "Ask questions, write, learn, and brainstorm.", url: "https://chatgpt.com/" },
    { name: "Claude", category: "chat", icon: "✴", description: "An AI assistant for writing, analysis, and ideas.", url: "https://claude.ai/" },
    { name: "Google Gemini", category: "chat", icon: "✦", description: "Google's AI assistant for everyday tasks.", url: "https://gemini.google.com/" },
    { name: "Microsoft Copilot", category: "chat", icon: "◈", description: "An AI assistant from Microsoft.", url: "https://copilot.microsoft.com/" },
    { name: "Perplexity", category: "chat", icon: "⌕", description: "AI-powered answers with web sources.", url: "https://www.perplexity.ai/" },
    { name: "Poe", category: "chat", icon: "☷", description: "Explore different AI bots in one place.", url: "https://poe.com/" },
    { name: "DeepSeek", category: "chat", icon: "◉", description: "Chat with DeepSeek AI models.", url: "https://chat.deepseek.com/" },
    { name: "Kimi", category: "chat", icon: "🌙", description: "AI assistant for research, questions, and long documents.", url: "https://www.kimi.com/" },
    { name: "Mistral Le Chat", category: "chat", icon: "✺", description: "Chat with Mistral's AI assistant.", url: "https://chat.mistral.ai/" },

    // Image generation
    { name: "Midjourney", category: "image", icon: "🎨", description: "Create artistic images from text prompts.", url: "https://www.midjourney.com/" },
    { name: "Leonardo AI", category: "image", icon: "🖼", description: "Generate images and creative visual assets.", url: "https://leonardo.ai/" },
    { name: "Ideogram", category: "image", icon: "✍", description: "Generate images, including designs with text.", url: "https://ideogram.ai/" },
    { name: "Adobe Firefly", category: "image", icon: "🔥", description: "Adobe's generative AI creative tools.", url: "https://firefly.adobe.com/" },
    { name: "Microsoft Designer", category: "image", icon: "💠", description: "Create designs and images with AI.", url: "https://designer.microsoft.com/" },
    { name: "Playground", category: "image", icon: "🌈", description: "AI image creation and editing workspace.", url: "https://playground.com/" },

    // Video
    { name: "Runway", category: "video", icon: "🎬", description: "AI tools for video generation and editing.", url: "https://runwayml.com/" },
    { name: "Kling AI", category: "video", icon: "🎞", description: "Generate videos from text and images.", url: "https://klingai.com/" },
    { name: "Pika", category: "video", icon: "📽", description: "Create and transform videos with AI.", url: "https://pika.art/" },
    { name: "Luma AI", category: "video", icon: "🌌", description: "Explore AI video and 3D creation tools.", url: "https://lumalabs.ai/" },
    { name: "Synthesia", category: "video", icon: "🗣", description: "Create videos with AI presenters.", url: "https://www.synthesia.io/" },

    // Coding
    { name: "GitHub", category: "coding", icon: "🐙", description: "Host code and collaborate on projects.", url: "https://github.com/" },
    { name: "GitHub Copilot", category: "coding", icon: "🤖", description: "AI coding assistance in your editor.", url: "https://github.com/features/copilot" },
    { name: "Cursor", category: "coding", icon: "⌘", description: "A code editor with built-in AI features.", url: "https://cursor.com/" },
    { name: "Replit", category: "coding", icon: "🧩", description: "Code, build, and deploy projects online.", url: "https://replit.com/" },
    { name: "Bolt", category: "coding", icon: "⚡", description: "Build web apps from natural-language prompts.", url: "https://bolt.new/" },
    { name: "v0", category: "coding", icon: "▲", description: "Generate user interfaces with AI.", url: "https://v0.dev/" },

    // Productivity
    { name: "Notion AI", category: "productivity", icon: "▤", description: "Organize notes, docs, and team work.", url: "https://www.notion.so/product/ai" },
    { name: "Gamma", category: "productivity", icon: "▧", description: "Create presentations and documents with AI.", url: "https://gamma.app/" },
    { name: "Canva", category: "productivity", icon: "🪄", description: "Design presentations, graphics, and more.", url: "https://www.canva.com/" },
    { name: "Zapier", category: "productivity", icon: "🔗", description: "Connect apps and automate workflows.", url: "https://zapier.com/" },

    // Audio
    { name: "ElevenLabs", category: "audio", icon: "🎙", description: "AI voice generation and text-to-speech.", url: "https://elevenlabs.io/" },
    { name: "Suno", category: "audio", icon: "🎵", description: "Create music with AI.", url: "https://suno.com/" },
    { name: "Udio", category: "audio", icon: "🎧", description: "Explore AI music creation.", url: "https://www.udio.com/" },
    { name: "Adobe Podcast", category: "audio", icon: "🎚", description: "AI tools for spoken-audio enhancement.", url: "https://podcast.adobe.com/" },

    // Learning
    { name: "NotebookLM", category: "learning", icon: "📓", description: "Research and learn from your own sources.", url: "https://notebooklm.google.com/" },
    { name: "Khan Academy", category: "learning", icon: "📚", description: "Free learning resources and lessons.", url: "https://www.khanacademy.org/" },
    { name: "DeepLearning.AI", category: "learning", icon: "🧠", description: "Learn about AI and machine learning.", url: "https://www.deeplearning.ai/" },
    { name: "Hugging Face", category: "learning", icon: "🤗", description: "Explore AI models, datasets, and demos.", url: "https://huggingface.co/" }
];

const toolsGrid = document.getElementById("toolsGrid");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("filters");
const toolCount = document.getElementById("toolCount");
const emptyMessage = document.getElementById("emptyMessage");

let selectedCategory = "all";

// Turn a category key into a readable label.
function categoryName(category) {
    const names = {
        chat: "Chatbot",
        image: "Image",
        video: "Video",
        coding: "Coding",
        productivity: "Productivity",
        audio: "Audio",
        learning: "Learning"
    };

    return names[category] || category;
}

// Create one website card.
function createToolCard(tool) {
    const card = document.createElement("article");
    card.className = "tool-card";

    const top = document.createElement("div");
    top.className = "card-top";

    const icon = document.createElement("div");
    icon.className = "tool-icon";
    icon.textContent = tool.icon;

    const category = document.createElement("span");
    category.className = "category-label";
    category.textContent = categoryName(tool.category);

    top.append(icon, category);

    const title = document.createElement("h3");
    title.textContent = tool.name;

    const description = document.createElement("p");
    description.textContent = tool.description;

    const link = document.createElement("a");
    link.className = "visit-link";
    link.href = tool.url;

    // Links now open in the same tab.
    link.append(document.createTextNode("Visit website "));

    const arrow = document.createElement("span");
    arrow.textContent = "↗";

    link.append(arrow);

    card.append(top, title, description, link);

    return card;
}

// Filter by category and search text.
function renderTools() {
    const searchText = searchInput.value.trim().toLowerCase();

    const filteredTools = tools.filter(function (tool) {
        const matchesCategory =
            selectedCategory === "all" || tool.category === selectedCategory;

        const searchableText =
            (tool.name + " " + tool.description + " " + tool.category).toLowerCase();

        return matchesCategory && searchableText.includes(searchText);
    });

    toolsGrid.replaceChildren();

    filteredTools.forEach(function (tool) {
        toolsGrid.appendChild(createToolCard(tool));
    });

    toolCount.textContent = filteredTools.length;
    emptyMessage.hidden = filteredTools.length !== 0;
}

// Handle category button clicks.
filters.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-category]");

    if (!button) return;

    selectedCategory = button.dataset.category;

    filters.querySelectorAll(".filter").forEach(function (filterButton) {
        filterButton.classList.toggle("active", filterButton === button);
    });

    renderTools();
});

// Update results as the user types.
searchInput.addEventListener("input", renderTools);

// Show all tools when the page first loads.
renderTools();

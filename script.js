
// ==========================================
// AI UNIVERSE — MAIN JAVASCRIPT
// ==========================================


// 1. AI TOOLS DIRECTORY

const tools = [

    // CHATBOTS
    { name: "ChatGPT", category: "chat", icon: "✳", description: "Ask questions, write, learn, and brainstorm.", url: "https://chatgpt.com/" },
    { name: "Claude", category: "chat", icon: "✴", description: "An AI assistant for writing, analysis, and ideas.", url: "https://claude.ai/" },
    { name: "Google Gemini", category: "chat", icon: "✦", description: "Google's AI assistant for everyday tasks.", url: "https://gemini.google.com/" },
    { name: "Microsoft Copilot", category: "chat", icon: "◈", description: "An AI assistant from Microsoft.", url: "https://copilot.microsoft.com/" },
    { name: "Perplexity", category: "chat", icon: "⌕", description: "AI-powered answers with web sources.", url: "https://www.perplexity.ai/" },
    { name: "Poe", category: "chat", icon: "☷", description: "Explore different AI bots in one place.", url: "https://poe.com/" },
    { name: "DeepSeek", category: "chat", icon: "◉", description: "Chat with DeepSeek AI models.", url: "https://chat.deepseek.com/" },
    { name: "Kimi", category: "chat", icon: "🌙", description: "AI assistant for research, questions, and long documents.", url: "https://www.kimi.com/" },
    { name: "Mistral Le Chat", category: "chat", icon: "✺", description: "Chat with Mistral's AI assistant.", url: "https://chat.mistral.ai/" },

    // IMAGE GENERATION
    { name: "Midjourney", category: "image", icon: "🎨", description: "Create artistic images from text prompts.", url: "https://www.midjourney.com/" },
    { name: "Leonardo AI", category: "image", icon: "🖼", description: "Generate images and creative visual assets.", url: "https://leonardo.ai/" },
    { name: "Ideogram", category: "image", icon: "✍", description: "Generate images, including designs with text.", url: "https://ideogram.ai/" },
    { name: "Adobe Firefly", category: "image", icon: "🔥", description: "Adobe's generative AI creative tools.", url: "https://firefly.adobe.com/" },
    { name: "Microsoft Designer", category: "image", icon: "💠", description: "Create designs and images with AI.", url: "https://designer.microsoft.com/" },
    { name: "Playground", category: "image", icon: "🌈", description: "AI image creation and editing workspace.", url: "https://playground.com/" },

    // VIDEO
    { name: "Runway", category: "video", icon: "🎬", description: "AI tools for video generation and editing.", url: "https://runwayml.com/" },
    { name: "Kling AI", category: "video", icon: "🎞", description: "Generate videos from text and images.", url: "https://klingai.com/" },
    { name: "Pika", category: "video", icon: "📽", description: "Create and transform videos with AI.", url: "https://pika.art/" },
    { name: "Luma AI", category: "video", icon: "🌌", description: "Explore AI video and 3D creation tools.", url: "https://lumalabs.ai/" },
    { name: "Synthesia", category: "video", icon: "🗣", description: "Create videos with AI presenters.", url: "https://www.synthesia.io/" },

    // CODING
    { name: "GitHub", category: "coding", icon: "🐙", description: "Host code and collaborate on projects.", url: "https://github.com/" },
    { name: "GitHub Copilot", category: "coding", icon: "🤖", description: "AI coding assistance in your editor.", url: "https://github.com/features/copilot" },
    { name: "Cursor", category: "coding", icon: "⌘", description: "A code editor with built-in AI features.", url: "https://cursor.com/" },
    { name: "Replit", category: "coding", icon: "🧩", description: "Code, build, and deploy projects online.", url: "https://replit.com/" },
    { name: "Bolt", category: "coding", icon: "⚡", description: "Build web apps from natural-language prompts.", url: "https://bolt.new/" },
    { name: "v0", category: "coding", icon: "▲", description: "Generate user interfaces with AI.", url: "https://v0.dev/" },

    // PRODUCTIVITY
    { name: "Notion AI", category: "productivity", icon: "▤", description: "Organize notes, docs, and team work.", url: "https://www.notion.so/product/ai" },
    { name: "Gamma", category: "productivity", icon: "▧", description: "Create presentations and documents with AI.", url: "https://gamma.app/" },
    { name: "Canva", category: "productivity", icon: "🪄", description: "Design presentations, graphics, and more.", url: "https://www.canva.com/" },
    { name: "Zapier", category: "productivity", icon: "🔗", description: "Connect apps and automate workflows.", url: "https://zapier.com/" },

    // AUDIO
    { name: "ElevenLabs", category: "audio", icon: "🎙", description: "AI voice generation and text-to-speech.", url: "https://elevenlabs.io/" },
    { name: "Suno", category: "audio", icon: "🎵", description: "Create music with AI.", url: "https://suno.com/" },
    { name: "Udio", category: "audio", icon: "🎧", description: "Explore AI music creation.", url: "https://www.udio.com/" },
    { name: "Adobe Podcast", category: "audio", icon: "🎚", description: "AI tools for spoken-audio enhancement.", url: "https://podcast.adobe.com/" },

    // LEARNING
    { name: "NotebookLM", category: "learning", icon: "📓", description: "Research and learn from your own sources.", url: "https://notebooklm.google.com/" },
    { name: "Khan Academy", category: "learning", icon: "📚", description: "Free learning resources and lessons.", url: "https://www.khanacademy.org/" },
    { name: "DeepLearning.AI", category: "learning", icon: "🧠", description: "Learn about AI and machine learning.", url: "https://www.deeplearning.ai/" },
    { name: "Hugging Face", category: "learning", icon: "🤗", description: "Explore AI models, datasets, and demos.", url: "https://huggingface.co/" }

];


// 2. MAIN DIRECTORY ELEMENTS

const toolsGrid = document.getElementById("toolsGrid");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("filters");
const toolCount = document.getElementById("toolCount");
const emptyMessage = document.getElementById("emptyMessage");

let selectedCategory = "all";


// 3. CATEGORY NAMES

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


// 4. CREATE TOOL CARDS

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

    // No target="_blank": websites open in the current tab.
    link.append(document.createTextNode("Visit website "));

    const arrow = document.createElement("span");
    arrow.textContent = "↗";

    link.append(arrow);

    card.append(top, title, description, link);

    return card;
}


// 5. RENDER AND FILTER TOOLS

function renderTools() {

    if (!toolsGrid || !searchInput) return;

    const searchText = searchInput.value.trim().toLowerCase();

    const filteredTools = tools.filter(function (tool) {

        const matchesCategory =
            selectedCategory === "all" ||
            tool.category === selectedCategory;

        const searchableText =
            (tool.name + " " + tool.description + " " + tool.category).toLowerCase();

        return matchesCategory && searchableText.includes(searchText);

    });

    toolsGrid.replaceChildren();

    filteredTools.forEach(function (tool) {
        toolsGrid.appendChild(createToolCard(tool));
    });

    if (toolCount) {
        toolCount.textContent = filteredTools.length;
    }

    if (emptyMessage) {
        emptyMessage.hidden = filteredTools.length !== 0;
    }
}


// 6. CATEGORY FILTER BUTTONS

if (filters) {

    filters.addEventListener("click", function (event) {

        const button = event.target.closest("button[data-category]");

        if (!button) return;

        selectedCategory = button.dataset.category;

        filters.querySelectorAll(".filter").forEach(function (filterButton) {

            filterButton.classList.toggle(
                "active",
                filterButton === button
            );

        });

        renderTools();

    });

}


// 7. SEARCH

if (searchInput) {
    searchInput.addEventListener("input", renderTools);
}


// 8. EXPLORE SECTION

const exploreCards = document.querySelectorAll(".explore-card");

exploreCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const category = card.dataset.explore;

        if (!category) return;

        selectedCategory = category;

        // Update the active directory filter.
        if (filters) {

            filters.querySelectorAll(".filter").forEach(function (button) {

                button.classList.toggle(
                    "active",
                    button.dataset.category === category
                );

            });

        }

        // Clear previous search.
        if (searchInput) {
            searchInput.value = "";
        }

        renderTools();

        // Move the user to the directory.
        const directory = document.getElementById("tools");

        if (directory) {
            directory.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});


// 9. AI ASSISTANT COMPARISON INFORMATION

const assistantInfo = {

    chatgpt: {
        name: "ChatGPT",
        url: "https://chatgpt.com/",
        icon: "✳",
        bestFor: "General assistance, learning, brainstorming and a wide range of tasks.",
        strengths: "Versatile assistant with tools for writing, explanations, analysis and creative work.",
        limitations: "The quality of answers depends on the model, prompt and available features."
    },

    claude: {
        name: "Claude",
        url: "https://claude.ai/",
        icon: "✴",
        bestFor: "Writing, document analysis and detailed explanations.",
        strengths: "Often useful for long-form writing, careful analysis and working with lengthy text.",
        limitations: "Available features and usage limits depend on the plan."
    },

    gemini: {
        name: "Google Gemini",
        url: "https://gemini.google.com/",
        icon: "✦",
        bestFor: "General assistance and tasks connected to Google's ecosystem.",
        strengths: "Useful for multimodal tasks and integration with supported Google services.",
        limitations: "Some features depend on account, region and subscription."
    },

    deepseek: {
        name: "DeepSeek",
        url: "https://chat.deepseek.com/",
        icon: "◉",
        bestFor: "Reasoning, mathematics and programming-related questions.",
        strengths: "Offers models designed for reasoning and coding tasks.",
        limitations: "Model performance and available features can change between versions."
    },

    kimi: {
        name: "Kimi",
        url: "https://www.kimi.com/",
        icon: "🌙",
        bestFor: "Working with long documents, research and information.",
        strengths: "Useful for processing substantial amounts of text and research material.",
        limitations: "Features and access may vary by region and account."
    },

    perplexity: {
        name: "Perplexity",
        url: "https://www.perplexity.ai/",
        icon: "⌕",
        bestFor: "Web research and finding answers with sources.",
        strengths: "Designed around searching the web and presenting source links.",
        limitations: "Always check the original sources, especially for important information."
    },

    copilot: {
        name: "Microsoft Copilot",
        url: "https://copilot.microsoft.com/",
        icon: "◈",
        bestFor: "General assistance and supported Microsoft-related workflows.",
        strengths: "Connects with Microsoft's ecosystem and offers general AI assistance.",
        limitations: "Available integrations depend on the account and subscription."
    },

    mistral: {
        name: "Mistral Le Chat",
        url: "https://chat.mistral.ai/",
        icon: "✺",
        bestFor: "General AI assistance, writing and technical questions.",
        strengths: "Provides access to Mistral AI assistants and models.",
        limitations: "Capabilities vary depending on the selected model."
    }

};


// 10. TASK-BASED GUIDANCE

const taskGuidance = {

    general: {
        title: "General tasks",
        description: "For everyday questions, explanations and brainstorming, compare the assistants' answer quality and ease of use."
    },

    study: {
        title: "Studying and learning",
        description: "Look for clear explanations, step-by-step teaching, useful examples and the ability to work with study material."
    },

    research: {
        title: "Research",
        description: "Prioritise source links, document handling, accurate summaries and the ability to verify information."
    },

    writing: {
        title: "Writing",
        description: "Compare clarity, organisation, tone control, editing ability and how well each assistant follows instructions."
    },

    coding: {
        title: "Coding and programming",
        description: "Compare code explanations, debugging help, language support and the quality of suggested solutions."
    },

    creative: {
        title: "Creative work",
        description: "Compare idea generation, originality, flexibility and how well each assistant follows your creative direction."
    }

};


// 11. COMPARISON ELEMENTS

const compareTask = document.getElementById("compareTask");
const compareButton = document.getElementById("compareButton");
const compareMessage = document.getElementById("compareMessage");
const comparisonResults = document.getElementById("comparisonResults");
const assistantOptions = document.getElementById("assistantOptions");


// 12. NORMALISE ASSISTANT NAMES

function normaliseAssistant(value) {

    return value
        .toLowerCase()
        .replace(/google|microsoft/g, "")
        .replace(/[^a-z]/g, "");

}


// 13. LIMIT SELECTION TO THREE ASSISTANTS

if (assistantOptions) {

    assistantOptions.addEventListener("change", function (event) {

        if (!event.target.matches('input[type="checkbox"]')) return;

        const selected = assistantOptions.querySelectorAll(
            'input[type="checkbox"]:checked'
        );

        if (selected.length > 3) {

            event.target.checked = false;

            if (compareMessage) {
                compareMessage.textContent =
                    "You can compare a maximum of three assistants at a time.";
            }

        } else {

            if (compareMessage) {
                compareMessage.textContent = "";
            }

        }

    });

}


// 14. CREATE COMPARISON CARDS

function createComparisonCard(assistant) {

    const card = document.createElement("article");
    card.className = "comparison-card";

    const heading = document.createElement("h3");
    heading.textContent = assistant.icon + " " + assistant.name;

    const bestTitle = document.createElement("h4");
    bestTitle.textContent = "Best for";

    const bestText = document.createElement("p");
    bestText.textContent = assistant.bestFor;

    const strengthsTitle = document.createElement("h4");
    strengthsTitle.textContent = "Strengths";

    const strengthsText = document.createElement("p");
    strengthsText.textContent = assistant.strengths;

    const limitationsTitle = document.createElement("h4");
    limitationsTitle.textContent = "Limitations";

    const limitationsText = document.createElement("p");
    limitationsText.textContent = assistant.limitations;

    const link = document.createElement("a");
    link.href = assistant.url;
    link.className = "visit-link";
    link.textContent = "Visit website ↗";

    card.append(
        heading,
        bestTitle,
        bestText,
        strengthsTitle,
        strengthsText,
        limitationsTitle,
        limitationsText,
        link
    );

    return card;

}


// 15. RUN COMPARISON

if (compareButton) {

    compareButton.addEventListener("click", function () {

        if (!assistantOptions || !comparisonResults) return;

        const selectedCheckboxes = assistantOptions.querySelectorAll(
            'input[type="checkbox"]:checked'
        );

        const selectedAssistants = Array.from(selectedCheckboxes)
            .map(function (checkbox) {

                const key = normaliseAssistant(
                    checkbox.dataset.assistant ||
                    checkbox.value ||
                    checkbox.parentElement.textContent
                );

                return assistantInfo[key];

            })
            .filter(Boolean);

        comparisonResults.replaceChildren();

        if (selectedAssistants.length < 2) {

            if (compareMessage) {
                compareMessage.textContent =
                    "Please select at least two assistants to compare.";
            }

            return;

        }

        if (selectedAssistants.length > 3) {

            if (compareMessage) {
                compareMessage.textContent =
                    "Please select no more than three assistants.";
            }

            return;

        }

        if (compareMessage) {
            compareMessage.textContent = "";
        }

        // Show task guidance.
        const taskKey = compareTask ? compareTask.value : "general";
        const guidance = taskGuidance[taskKey] || taskGuidance.general;

        const guidanceBox = document.createElement("div");
        guidanceBox.className = "compare-guidance";

        const guidanceTitle = document.createElement("h3");
        guidanceTitle.textContent = "Your selected task: " + guidance.title;

        const guidanceText = document.createElement("p");
        guidanceText.textContent = guidance.description;

        guidanceBox.append(guidanceTitle, guidanceText);

        comparisonResults.appendChild(guidanceBox);

        // Display selected assistants.
        selectedAssistants.forEach(function (assistant) {

            comparisonResults.appendChild(
                createComparisonCard(assistant)
            );

        });

        // Add an honest comparison note.
        const note = document.createElement("p");
        note.className = "comparison-note";
        note.textContent =
            "This comparison provides general feature guidance. It is not a live performance test or a guaranteed ranking. Features can change over time.";

        comparisonResults.appendChild(note);

        comparisonResults.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });

}


// 16. INITIAL PAGE LOAD

renderTools();


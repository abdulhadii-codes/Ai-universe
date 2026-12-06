// AI UNIVERSE — shared interactions and directory data

const tools = [
  {name:"ChatGPT",category:"chat",icon:"✳",description:"Ask questions, write, learn, and brainstorm.",url:"https://chatgpt.com/"},
  {name:"Claude",category:"chat",icon:"✴",description:"An AI assistant for writing, analysis, and ideas.",url:"https://claude.ai/"},
  {name:"Google Gemini",category:"chat",icon:"✦",description:"Google's AI assistant for everyday tasks.",url:"https://gemini.google.com/"},
  {name:"Microsoft Copilot",category:"chat",icon:"◈",description:"An AI assistant from Microsoft.",url:"https://copilot.microsoft.com/"},
  {name:"Perplexity",category:"chat",icon:"⌕",description:"AI-powered answers with web sources.",url:"https://www.perplexity.ai/"},
  {name:"Poe",category:"chat",icon:"☷",description:"Explore different AI bots in one place.",url:"https://poe.com/"},
  {name:"DeepSeek",category:"chat",icon:"◉",description:"Chat with DeepSeek AI models.",url:"https://chat.deepseek.com/"},
  {name:"Kimi",category:"chat",icon:"🌙",description:"AI assistant for research, questions, and long documents.",url:"https://www.kimi.com/"},
  {name:"Mistral Le Chat",category:"chat",icon:"✺",description:"Chat with Mistral's AI assistant.",url:"https://chat.mistral.ai/"},
  {name:"Midjourney",category:"image",icon:"🎨",description:"Create artistic images from text prompts.",url:"https://www.midjourney.com/"},
  {name:"Leonardo AI",category:"image",icon:"🖼",description:"Generate images and creative visual assets.",url:"https://leonardo.ai/"},
  {name:"Ideogram",category:"image",icon:"✍",description:"Generate images, including designs with text.",url:"https://ideogram.ai/"},
  {name:"Adobe Firefly",category:"image",icon:"🔥",description:"Adobe's generative AI creative tools.",url:"https://firefly.adobe.com/"},
  {name:"Microsoft Designer",category:"image",icon:"💠",description:"Create designs and images with AI.",url:"https://designer.microsoft.com/"},
  {name:"Playground",category:"image",icon:"🌈",description:"AI image creation and editing workspace.",url:"https://playground.com/"},
  {name:"Runway",category:"video",icon:"🎬",description:"AI tools for video generation and editing.",url:"https://runwayml.com/"},
  {name:"Kling AI",category:"video",icon:"🎞",description:"Generate videos from text and images.",url:"https://klingai.com/"},
  {name:"Pika",category:"video",icon:"📽",description:"Create and transform videos with AI.",url:"https://pika.art/"},
  {name:"Luma AI",category:"video",icon:"🌌",description:"Explore AI video and 3D creation tools.",url:"https://lumalabs.ai/"},
  {name:"Synthesia",category:"video",icon:"🗣",description:"Create videos with AI presenters.",url:"https://www.synthesia.io/"},
  {name:"GitHub",category:"coding",icon:"🐙",description:"Host code and collaborate on projects.",url:"https://github.com/"},
  {name:"GitHub Copilot",category:"coding",icon:"🤖",description:"AI coding assistance in your editor.",url:"https://github.com/features/copilot"},
  {name:"Cursor",category:"coding",icon:"⌘",description:"A code editor with built-in AI features.",url:"https://cursor.com/"},
  {name:"Replit",category:"coding",icon:"🧩",description:"Code, build, and deploy projects online.",url:"https://replit.com/"},
  {name:"Bolt",category:"coding",icon:"⚡",description:"Build web apps from natural-language prompts.",url:"https://bolt.new/"},
  {name:"v0",category:"coding",icon:"▲",description:"Generate user interfaces with AI.",url:"https://v0.dev/"},
  {name:"Notion AI",category:"productivity",icon:"▤",description:"Organize notes, docs, and team work.",url:"https://www.notion.so/product/ai"},
  {name:"Gamma",category:"productivity",icon:"▧",description:"Create presentations and documents with AI.",url:"https://gamma.app/"},
  {name:"Canva",category:"productivity",icon:"🪄",description:"Design presentations, graphics, and more.",url:"https://www.canva.com/"},
  {name:"Zapier",category:"productivity",icon:"🔗",description:"Connect apps and automate workflows.",url:"https://zapier.com/"},
  {name:"ElevenLabs",category:"audio",icon:"🎙",description:"AI voice generation and text-to-speech.",url:"https://elevenlabs.io/"},
  {name:"Suno",category:"audio",icon:"🎵",description:"Create music with AI.",url:"https://suno.com/"},
  {name:"Udio",category:"audio",icon:"🎧",description:"Explore AI music creation.",url:"https://www.udio.com/"},
  {name:"Adobe Podcast",category:"audio",icon:"🎚",description:"AI tools for spoken-audio enhancement.",url:"https://podcast.adobe.com/"},
  {name:"NotebookLM",category:"learning",icon:"📓",description:"Research and learn from your own sources.",url:"https://notebooklm.google.com/"},
  {name:"Khan Academy",category:"learning",icon:"📚",description:"Free learning resources and lessons.",url:"https://www.khanacademy.org/"},
  {name:"DeepLearning.AI",category:"learning",icon:"🧠",description:"Learn about AI and machine learning.",url:"https://www.deeplearning.ai/"},
  {name:"Hugging Face",category:"learning",icon:"🤗",description:"Explore AI models, datasets, and demos.",url:"https://huggingface.co/"}
];

const categoryLabels = {chat:"Chatbot",image:"Image",video:"Video",coding:"Coding",productivity:"Productivity",audio:"Audio",learning:"Learning"};
const toolsGrid = document.getElementById("toolsGrid");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("filters");
const toolCount = document.getElementById("toolCount");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");
let selectedCategory = "all";

function createToolCard(tool){
  const card=document.createElement("article"); card.className="tool-card";
  const top=document.createElement("div"); top.className="card-top";
  const icon=document.createElement("div"); icon.className="tool-icon"; icon.textContent=tool.icon;
  const category=document.createElement("span"); category.className="category-label"; category.textContent=categoryLabels[tool.category]||tool.category;
  top.append(icon,category);
  const title=document.createElement("h3"); title.textContent=tool.name;
  const description=document.createElement("p"); description.textContent=tool.description;
  const link=document.createElement("a"); link.className="visit-link"; link.href=tool.url; link.textContent="Visit website ↗";
  card.append(top,title,description,link); return card;
}

function renderTools(){
  if(!toolsGrid || !searchInput) return;
  const query=searchInput.value.trim().toLowerCase();
  const filtered=tools.filter(tool=>{
    const categoryMatch=selectedCategory==="all" || tool.category===selectedCategory;
    const searchable=`${tool.name} ${tool.description} ${tool.category}`.toLowerCase();
    return categoryMatch && searchable.includes(query);
  });
  toolsGrid.replaceChildren();
  filtered.forEach(tool=>toolsGrid.appendChild(createToolCard(tool)));
  if(toolCount) toolCount.textContent=tools.length;
  if(resultCount) resultCount.textContent=filtered.length;
  if(emptyMessage) emptyMessage.hidden=filtered.length!==0;
}

if(filters){
  filters.addEventListener("click",event=>{
    const button=event.target.closest("button[data-category]");
    if(!button) return;
    selectedCategory=button.dataset.category;
    filters.querySelectorAll(".filter").forEach(item=>item.classList.toggle("active",item===button));
    renderTools();
  });
}
if(searchInput) searchInput.addEventListener("input",renderTools);

const resetFilters=document.getElementById("resetFilters");
if(resetFilters){
  resetFilters.addEventListener("click",()=>{
    selectedCategory="all";
    if(searchInput) searchInput.value="";
    if(filters) filters.querySelectorAll(".filter").forEach(item=>item.classList.toggle("active",item.dataset.category==="all"));
    renderTools();
  });
}

// Support direct category links, e.g. directory.html?category=coding
if(toolsGrid){
  const requestedCategory=new URLSearchParams(window.location.search).get("category");
  if(requestedCategory && categoryLabels[requestedCategory]){
    selectedCategory=requestedCategory;
    const activeFilter=filters?.querySelector(`[data-category="${requestedCategory}"]`);
    if(activeFilter){
      filters.querySelectorAll(".filter").forEach(item=>item.classList.toggle("active",item===activeFilter));
    }
  }
  renderTools();
}

// Comparison content: broad editorial guidance, not a live benchmark.
const assistantInfo={
  chatgpt:{name:"ChatGPT",url:"https://chatgpt.com/",icon:"✳",best:"General assistance, learning, brainstorming and a wide range of tasks.",strengths:"Versatile assistant with tools for writing, explanations, analysis and creative work.",limits:"Quality depends on the model, prompt and available features."},
  claude:{name:"Claude",url:"https://claude.ai/",icon:"✴",best:"Writing, document analysis and detailed explanations.",strengths:"Often useful for long-form writing, careful analysis and working with lengthy text.",limits:"Available features and usage limits depend on the plan."},
  gemini:{name:"Google Gemini",url:"https://gemini.google.com/",icon:"✦",best:"General assistance and tasks connected to Google's ecosystem.",strengths:"Useful for multimodal tasks and integration with supported Google services.",limits:"Some features depend on account, region and subscription."},
  deepseek:{name:"DeepSeek",url:"https://chat.deepseek.com/",icon:"◉",best:"Reasoning, mathematics and programming-related questions.",strengths:"Offers models designed for reasoning and coding tasks.",limits:"Model performance and available features can change between versions."},
  kimi:{name:"Kimi",url:"https://www.kimi.com/",icon:"🌙",best:"Working with long documents, research and information.",strengths:"Useful for processing substantial amounts of text and research material.",limits:"Features and access may vary by region and account."},
  perplexity:{name:"Perplexity",url:"https://www.perplexity.ai/",icon:"⌕",best:"Web research and finding answers with sources.",strengths:"Designed around searching the web and presenting source links.",limits:"Check original sources, especially for important information."},
  copilot:{name:"Microsoft Copilot",url:"https://copilot.microsoft.com/",icon:"◈",best:"General assistance and supported Microsoft-related workflows.",strengths:"Connects with Microsoft's ecosystem and offers general AI assistance.",limits:"Available integrations depend on the account and subscription."},
  mistral:{name:"Mistral Le Chat",url:"https://chat.mistral.ai/",icon:"✺",best:"General AI assistance, writing and technical questions.",strengths:"Provides access to Mistral AI assistants and models.",limits:"Capabilities vary depending on the selected model."}
};
const taskGuidance={
  general:["General tasks","For everyday questions, compare answer quality, usefulness and ease of use."],
  study:["Studying and learning","Look for clear explanations, step-by-step teaching, useful examples and the ability to work with study material."],
  research:["Research","Prioritise source links, document handling, accurate summaries and the ability to verify information."],
  writing:["Writing","Compare clarity, organisation, tone control, editing ability and how well each assistant follows instructions."],
  coding:["Coding and programming","Compare code explanations, debugging help, language support and the quality of suggested solutions."],
  creative:["Creative work","Compare idea generation, flexibility and how well each assistant follows your creative direction."]
};

const assistantOptions=document.getElementById("assistantOptions");
const compareMessage=document.getElementById("compareMessage");
const compareButton=document.getElementById("compareButton");
const comparisonResults=document.getElementById("comparisonResults");
const compareTask=document.getElementById("compareTask");

if(assistantOptions){
  assistantOptions.addEventListener("change",event=>{
    if(!event.target.matches('input[type="checkbox"]')) return;
    const checked=assistantOptions.querySelectorAll('input[type="checkbox"]:checked');
    if(checked.length>3){
      event.target.checked=false;
      if(compareMessage) compareMessage.textContent="You can select a maximum of three assistants.";
    }else if(compareMessage){compareMessage.textContent="";}
  });
}

function makeComparisonCard(item){
  const card=document.createElement("article"); card.className="comparison-card";
  const heading=document.createElement("h3"); heading.textContent=`${item.icon} ${item.name}`;
  card.appendChild(heading);
  [["Best for",item.best],["Strengths",item.strengths],["Limitations",item.limits]].forEach(([label,value])=>{
    const h=document.createElement("h4"); h.textContent=label;
    const p=document.createElement("p"); p.textContent=value;
    card.append(h,p);
  });
  const link=document.createElement("a"); link.className="visit-link"; link.href=item.url; link.textContent="Visit official website ↗";
  card.appendChild(link); return card;
}

if(compareButton){
  compareButton.addEventListener("click",()=>{
    if(!assistantOptions || !comparisonResults) return;
    const selected=[...assistantOptions.querySelectorAll('input[type="checkbox"]:checked')]
      .map(input=>assistantInfo[input.dataset.assistant || input.value]).filter(Boolean);
    comparisonResults.replaceChildren();
    if(selected.length<2){
      if(compareMessage) compareMessage.textContent="Please select at least two assistants.";
      return;
    }
    if(selected.length>3){
      if(compareMessage) compareMessage.textContent="Please select no more than three assistants.";
      return;
    }
    if(compareMessage) compareMessage.textContent="";
    const [taskTitle,taskDescription]=taskGuidance[compareTask?.value || "general"] || taskGuidance.general;
    const guidance=document.createElement("div"); guidance.className="compare-guidance";
    const gh=document.createElement("h3"); gh.textContent=`Your task: ${taskTitle}`;
    const gp=document.createElement("p"); gp.textContent=taskDescription;
    guidance.append(gh,gp); comparisonResults.appendChild(guidance);
    selected.forEach(item=>comparisonResults.appendChild(makeComparisonCard(item)));
    const note=document.createElement("p"); note.className="comparison-note";
    note.textContent="This is a general feature overview, not a live benchmark or guaranteed ranking. AI features and availability can change; check provider websites for current details.";
    comparisonResults.appendChild(note);
    document.getElementById("resultsSection")?.scrollIntoView({behavior:"smooth",block:"start"});
  });
}

// Mobile navigation
document.querySelectorAll(".menu-toggle").forEach(button=>{
  button.addEventListener("click",()=>{
    const nav=button.parentElement.querySelector(".nav-links");
    const open=nav.classList.toggle("open");
    button.setAttribute("aria-expanded",String(open));
    button.textContent=open?"✕":"☰";
  });
});

// Current year in all footers
document.querySelectorAll(".current-year").forEach(node=>node.textContent=new Date().getFullYear());

/* MOBILE NAVIGATION PRIORITY FIX */
@media (max-width: 900px) {

    .topbar .menu-toggle {
        display: block;
        margin-left: auto;
    }

    .topbar .nav-cta {
        display: none;
    }

    .topbar .nav-links {
        display: none;
        width: 100%;
        flex-direction: column;
        align-items: stretch;
        gap: 0;
        padding: 14px 0 8px;
    }

    .topbar .nav-links.open {
        display: flex;
    }

    .topbar .nav-links a {
        padding: 12px 8px;
        border-top: 1px solid var(--border);
    }
}

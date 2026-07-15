const Database = require('better-sqlite3');
const path = require('path');
const bcrypt = require('bcryptjs');

const DB_PATH = path.join(__dirname, 'data', 'aitools.db');

// 确保 data 目录存在
const fs = require('fs');
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// ─── 建表 ─────────────────────────────────────────
function initDB() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      email TEXT,
      role TEXT DEFAULT 'user' CHECK(role IN ('user','admin')),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      label TEXT NOT NULL,
      icon TEXT,
      color TEXT
    );

    CREATE TABLE IF NOT EXISTS tools (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      vendor TEXT,
      icon TEXT,
      category TEXT REFERENCES categories(id),
      difficulty TEXT CHECK(difficulty IN ('beginner','intermediate','advanced')),
      price_type TEXT CHECK(price_type IN ('free','freemium','paid')),
      short_desc TEXT,
      full_desc TEXT,
      website_url TEXT,
      docs_url TEXT,
      features TEXT,
      tags TEXT,
      pros_cons TEXT,
      featured INTEGER DEFAULT 0,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS resources (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tool_id TEXT REFERENCES tools(id) ON DELETE CASCADE,
      type TEXT CHECK(type IN ('video','doc','course','article')),
      title TEXT NOT NULL,
      url TEXT NOT NULL,
      platform TEXT,
      sort_order INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS learning_paths (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      icon TEXT,
      short_desc TEXT,
      full_desc TEXT,
      target_audience TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS path_stages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      path_id TEXT REFERENCES learning_paths(id) ON DELETE CASCADE,
      stage TEXT NOT NULL CHECK(stage IN ('beginner','intermediate','advanced')),
      title TEXT NOT NULL,
      subtitle TEXT,
      description TEXT,
      goals TEXT,
      tool_slugs TEXT,
      sort_order INTEGER DEFAULT 0
    );
  `);
}

// ─── 种子数据：类别 ────────────────────────────────
function seedCategories() {
  const cats = [
    { id: 'text-generation', label: '文本生成', icon: '📝', color: 'blue' },
    { id: 'image-processing', label: '图像处理', icon: '🎨', color: 'pink' },
    { id: 'code-assistant', label: '代码辅助', icon: '💻', color: 'green' },
    { id: 'audio-video', label: '音视频处理', icon: '🎬', color: 'orange' },
    { id: 'productivity', label: '效率工具', icon: '⚡', color: 'yellow' },
  ];
  const insert = db.prepare('INSERT OR IGNORE INTO categories (id, label, icon, color) VALUES (?, ?, ?, ?)');
  const tx = db.transaction(() => cats.forEach(c => insert.run(c.id, c.label, c.icon, c.color)));
  tx();
}

// ─── 种子数据：工具 ────────────────────────────────
function seedTools() {
  const tools = [
    { id: 'chatgpt', name: 'ChatGPT', vendor: 'OpenAI', icon: '🤖', category: 'text-generation', difficulty: 'beginner', price_type: 'freemium', short_desc: '全球最流行的AI对话助手，支持文本生成、翻译、代码编写等多种任务', full_desc: 'ChatGPT 是由 OpenAI 开发的大型语言模型对话工具。基于 GPT 架构，能够理解并生成自然语言文本，广泛应用于写作辅助、代码编写、翻译、学习辅导等场景。支持多轮对话，具备上下文理解能力。', website_url: 'https://chat.openai.com', docs_url: 'https://platform.openai.com/docs', features: '["多轮对话","代码生成","文本翻译","文档分析","图像理解","联网搜索"]', tags: '["大语言模型","OpenAI","对话AI"]', featured: 1 },
    { id: 'claude', name: 'Claude', vendor: 'Anthropic', icon: '🧠', category: 'text-generation', difficulty: 'beginner', price_type: 'freemium', short_desc: '强大的长文本理解和写作AI，擅长分析报告、研究文献', full_desc: 'Claude 是 Anthropic 公司开发的 AI 助手，以超长上下文窗口和精准的长文本理解能力著称。特别适合处理研究论文、法律文档、技术报告等需要深度分析的长文本任务。', website_url: 'https://claude.ai', docs_url: 'https://docs.anthropic.com', features: '["超长上下文","深度分析","安全对齐","文档处理","专业写作"]', tags: '["大语言模型","Anthropic","长文本"]', featured: 1 },
    { id: 'gemini', name: 'Gemini', vendor: 'Google', icon: '💎', category: 'text-generation', difficulty: 'beginner', price_type: 'freemium', short_desc: 'Google多模态AI，无缝集成Google生态', full_desc: 'Gemini 是 Google 推出的多模态 AI 模型，支持文本、图像、音频、视频等多种输入形式。与 Google 搜索、Gmail、Google Docs 等产品深度集成。', website_url: 'https://gemini.google.com', docs_url: 'https://ai.google.dev/docs', features: '["多模态理解","Google生态集成","搜索增强","代码辅助","创意生成"]', tags: '["多模态","Google","大语言模型"]', featured: 0 },
    { id: 'deepseek', name: 'DeepSeek', vendor: '深度求索', icon: '🔍', category: 'text-generation', difficulty: 'beginner', price_type: 'free', short_desc: '国产顶尖开源大模型，性能比肩GPT-4，完全免费', full_desc: 'DeepSeek 由深度求索公司开发，是国产大模型中的佼佼者。最新版本 DeepSeek-V3 在多项基准测试中表现优异，支持长文本对话、代码生成、数学推理等功能，且完全免费使用。', website_url: 'https://chat.deepseek.com', docs_url: 'https://platform.deepseek.com/docs', features: '["完全免费","开源模型","长文本","代码生成","数学推理"]', tags: '["国产大模型","开源","免费"]', featured: 1 },
    { id: 'kimi', name: 'Kimi', vendor: '月之暗面', icon: '🌙', category: 'text-generation', difficulty: 'beginner', price_type: 'freemium', short_desc: '超长上下文AI助手，支持200万字文档处理', full_desc: 'Kimi 由月之暗面（Moonshot AI）开发，以超长上下文处理能力著称。支持上传 PDF、Word、PPT 等文档进行分析，在长文本理解方面表现突出。', website_url: 'https://kimi.moonshot.cn', docs_url: 'https://platform.moonshot.cn/docs', features: '["超长上下文","文档分析","联网搜索","文件上传","多格式支持"]', tags: '["超长上下文","国产","文档处理"]', featured: 1 },
    { id: 'midjourney', name: 'Midjourney', vendor: 'Midjourney', icon: '🎨', category: 'image-processing', difficulty: 'intermediate', price_type: 'paid', short_desc: '艺术风格AI图像生成器，设计领域标杆工具', full_desc: 'Midjourney 是最受欢迎的 AI 图像生成工具之一，以其独特的艺术风格和高质量输出闻名。通过文本描述即可生成精美的图像，广泛应用于概念设计、插画创作、品牌视觉等领域。', website_url: 'https://www.midjourney.com', docs_url: 'https://docs.midjourney.com', features: '["文本生成图像","艺术风格","高分辨率","图像变体","风格参考"]', tags: '["图像生成","艺术设计","AI绘画"]', featured: 1 },
    { id: 'stable-diffusion', name: 'Stable Diffusion', vendor: 'Stability AI', icon: '🖼️', category: 'image-processing', difficulty: 'advanced', price_type: 'free', short_desc: '开源AI图像生成模型，支持本地部署和深度定制', full_desc: 'Stable Diffusion 是 Stability AI 发布的开源图像生成模型，支持本地部署，用户可以完全自定义模型参数。通过 ComfyUI 或 WebUI 等工具可以构建复杂的工作流。', website_url: 'https://stability.ai', docs_url: 'https://platform.stability.ai/docs', features: '["开源","本地部署","完全可定制","图生图","ControlNet"]', tags: '["开源","图像生成","本地部署"]', featured: 0 },
    { id: 'dalle3', name: 'DALL-E 3', vendor: 'OpenAI', icon: '🎯', category: 'image-processing', difficulty: 'beginner', price_type: 'paid', short_desc: '对话式AI绘图，文字理解精准，操作简单', full_desc: 'DALL-E 3 集成在 ChatGPT 中，通过自然语言对话即可生成高质量图像。文字理解能力强，能精确把握用户意图，适合非专业用户快速创作视觉内容。', website_url: 'https://openai.com/dall-e-3', docs_url: 'https://platform.openai.com/docs/guides/images', features: '["对话式绘图","文字精准","ChatGPT集成","安全可控","风格多样"]', tags: '["图像生成","OpenAI","对话式"]', featured: 1 },
    { id: 'comfyui', name: 'ComfyUI', vendor: '开源社区', icon: '🔧', category: 'image-processing', difficulty: 'advanced', price_type: 'free', short_desc: '节点式AI图像工作流工具，灵活强大的自定义管线', full_desc: 'ComfyUI 是基于节点的 Stable Diffusion 图形化界面，允许用户通过拖拽节点构建复杂的图像生成管线。支持 ControlNet、LoRA、IP-Adapter 等高级功能。', website_url: 'https://github.com/comfyanonymous/ComfyUI', docs_url: 'https://docs.comfy.org', features: '["节点式工作流","高度可定制","ControlNet","LoRA","批量处理"]', tags: '["工作流","开源","高级工具"]', featured: 0 },
    { id: 'flux', name: 'FLUX', vendor: 'Black Forest Labs', icon: '🌌', category: 'image-processing', difficulty: 'intermediate', price_type: 'freemium', short_desc: '新一代开源图像生成模型，效果卓越', full_desc: 'FLUX 由前 Stable Diffusion 核心团队开发，在图像质量、文字渲染、构图等方面有显著提升。支持多种版本从快速生成到专业级质量。', website_url: 'https://blackforestlabs.ai', docs_url: 'https://docs.bfl.ml', features: '["高质量图像","文字渲染","构图精准","多版本","开源"]', tags: '["开源","图像生成","新一代"]', featured: 0 },
    { id: 'github-copilot', name: 'GitHub Copilot', vendor: 'GitHub/Microsoft', icon: '🤖', category: 'code-assistant', difficulty: 'beginner', price_type: 'paid', short_desc: '最流行的AI编程助手，深度集成IDE', full_desc: 'GitHub Copilot 是 GitHub 和 OpenAI 联合推出的 AI 编程助手，支持 VS Code、JetBrains 等主流 IDE。能够根据上下文自动补全代码、生成函数、解释代码逻辑。', website_url: 'https://github.com/features/copilot', docs_url: 'https://docs.github.com/copilot', features: '["代码补全","上下文理解","多语言支持","IDE集成","代码解释"]', tags: '["编程助手","IDE","代码生成"]', featured: 1 },
    { id: 'cursor', name: 'Cursor', vendor: 'Anysphere', icon: '🖱️', category: 'code-assistant', difficulty: 'intermediate', price_type: 'freemium', short_desc: 'AI原生代码编辑器，重塑编程体验', full_desc: 'Cursor 是基于 VS Code 深度改造的 AI 编程编辑器，支持整个代码库级别的上下文理解。特有的 Composer 功能可以一次性修改多个文件。', website_url: 'https://cursor.sh', docs_url: 'https://docs.cursor.com', features: '["代码库理解","多文件编辑","Composer","代码审查","终端AI"]', tags: '["AI编辑器","编程工具","代码辅助"]', featured: 1 },
    { id: 'codebuddy', name: 'CodeBuddy', vendor: '腾讯', icon: '🤝', category: 'code-assistant', difficulty: 'beginner', price_type: 'free', short_desc: '腾讯AI编程助手，懂中文场景的智能开发伙伴', full_desc: 'CodeBuddy 是腾讯推出的 AI 编程助手，深度理解中文开发场景，支持代码生成、智能问答、Bug修复、自动测试等功能。与腾讯云生态无缝集成。', website_url: 'https://copilot.tencent.com', docs_url: 'https://copilot.tencent.com/docs', features: '["中文优化","代码生成","智能问答","Bug修复","腾讯云集成"]', tags: '["国产","腾讯","编程助手"]', featured: 1 },
    { id: 'tongyi-lingma', name: '通义灵码', vendor: '阿里云', icon: '🧞', category: 'code-assistant', difficulty: 'beginner', price_type: 'free', short_desc: '阿里云AI编程助手，免费使用，功能全面', full_desc: '通义灵码是阿里云推出的免费 AI 编程助手，基于通义大模型，支持多种编程语言和 IDE。提供代码生成、注释、单测、优化等全方位编程辅助。', website_url: 'https://tongyi.aliyun.com/lingma', docs_url: 'https://help.aliyun.com/document_detail/2590615.html', features: '["免费","代码生成","注释生成","单元测试","代码优化"]', tags: '["免费","阿里","编程助手"]', featured: 0 },
    { id: 'runway', name: 'Runway', vendor: 'Runway', icon: '🎥', category: 'audio-video', difficulty: 'intermediate', price_type: 'paid', short_desc: '专业级AI视频生成和编辑平台', full_desc: 'Runway 是领先的 AI 视频创作平台，提供文本生成视频、视频编辑、特效添加等功能。Gen-3 Alpha 模型在视频质量和运动连贯性方面表现优异。', website_url: 'https://runwayml.com', docs_url: 'https://docs.runwayml.com', features: '["文本生成视频","视频编辑","运动笔刷","绿幕","视频扩展"]', tags: '["视频生成","AI视频","专业工具"]', featured: 1 },
    { id: 'suno', name: 'Suno', vendor: 'Suno', icon: '🎵', category: 'audio-video', difficulty: 'beginner', price_type: 'freemium', short_desc: 'AI音乐创作工具，输入歌词即可生成歌曲', full_desc: 'Suno 是 AI 音乐生成领域的开创者，用户只需要输入歌词或描述音乐风格，AI 就能生成完整的歌曲，包括人声演唱和伴奏。V4 版本大幅提升音质。', website_url: 'https://suno.com', docs_url: 'https://suno.com/docs', features: '["文本生成音乐","多种曲风","人声合成","歌词创作","完整歌曲"]', tags: '["音乐生成","AI作曲","创意"]', featured: 1 },
    { id: 'elevenlabs', name: 'ElevenLabs', vendor: 'ElevenLabs', icon: '🗣️', category: 'audio-video', difficulty: 'intermediate', price_type: 'freemium', short_desc: '最自然的AI语音合成，支持多语言和声音克隆', full_desc: 'ElevenLabs 提供业界领先的 AI 语音合成和声音克隆服务，支持 29+ 种语言。声音自然度极高，广泛应用于有声书、配音、播客等场景。', website_url: 'https://elevenlabs.io', docs_url: 'https://elevenlabs.io/docs', features: '["语音合成","声音克隆","多语言","有声书","实时合成"]', tags: '["语音合成","AI声音","多语言"]', featured: 0 },
    { id: 'perplexity', name: 'Perplexity', vendor: 'Perplexity', icon: '🔎', category: 'productivity', difficulty: 'beginner', price_type: 'freemium', short_desc: 'AI搜索引擎，实时联网，答案带来源引用', full_desc: 'Perplexity 是新一代 AI 搜索引擎，结合了搜索引擎的实时性和 AI 的理解能力。每个回答都附带信息来源，支持深度研究模式和文件分析。', website_url: 'https://www.perplexity.ai', docs_url: 'https://docs.perplexity.ai', features: '["实时搜索","来源引用","深度研究","文件分析","多模型"]', tags: '["搜索引擎","AI搜索","实时信息"]', featured: 1 },
    { id: 'notion-ai', name: 'Notion AI', vendor: 'Notion', icon: '📝', category: 'productivity', difficulty: 'beginner', price_type: 'paid', short_desc: '智能文档AI助手，写作、总结、翻译一键完成', full_desc: 'Notion AI 集成在 Notion 文档中，提供写作辅助、文档摘要、翻译、头脑风暴等功能。让文档协作和知识管理更加智能化。', website_url: 'https://www.notion.so/product/ai', docs_url: 'https://www.notion.so/help/notion-ai', features: '["写作辅助","文档摘要","翻译","头脑风暴","知识管理"]', tags: '["文档","知识管理","写作"]', featured: 1 },
    { id: 'gamma', name: 'Gamma', vendor: 'Gamma', icon: '📊', category: 'productivity', difficulty: 'beginner', price_type: 'freemium', short_desc: 'AI一键生成精美PPT和演示文档', full_desc: 'Gamma 是 AI 驱动的演示文稿创建工具，只需输入主题或大纲，AI 即可自动生成排版精美、设计专业的演示文档、网页和文档。', website_url: 'https://gamma.app', docs_url: 'https://help.gamma.app', features: '["AI生成PPT","自动排版","模板丰富","协作编辑","多格式导出"]', tags: '["演示文稿","PPT","AI设计"]', featured: 0 },
  ];

  const insert = db.prepare(`
    INSERT OR IGNORE INTO tools (id, name, vendor, icon, category, difficulty, price_type, short_desc, full_desc, website_url, docs_url, features, tags, featured, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const tx = db.transaction(() => tools.forEach((t, i) => {
    insert.run(t.id, t.name, t.vendor, t.icon, t.category, t.difficulty, t.price_type, t.short_desc, t.full_desc, t.website_url, t.docs_url, JSON.stringify(t.features ? JSON.parse(t.features) : []), JSON.stringify(t.tags ? JSON.parse(t.tags) : []), t.featured, i);
  }));
  tx();
}

// ─── 种子数据：资源 ────────────────────────────────
function seedResources() {
  const resources = [
    { tool_id: 'chatgpt', type: 'video', title: 'ChatGPT从入门到精通', url: 'https://www.bilibili.com/video/BV1sM4y1y7EL', platform: 'B站' },
    { tool_id: 'chatgpt', type: 'video', title: 'ChatGPT提示词工程', url: 'https://www.bilibili.com/video/BV1No4y1t7iH', platform: 'B站' },
    { tool_id: 'claude', type: 'video', title: 'Claude使用教程', url: 'https://www.bilibili.com/video/BV1Fw41177oG', platform: 'B站' },
    { tool_id: 'deepseek', type: 'video', title: 'DeepSeek全面教程', url: 'https://www.bilibili.com/video/BV1HN4y1F7JL', platform: 'B站' },
    { tool_id: 'midjourney', type: 'video', title: 'Midjourney入门教程', url: 'https://www.bilibili.com/video/BV1W8411d7xn', platform: 'B站' },
    { tool_id: 'midjourney', type: 'video', title: 'Midjourney提示词进阶', url: 'https://www.bilibili.com/video/BV1aM4y1k7wB', platform: 'B站' },
    { tool_id: 'stable-diffusion', type: 'video', title: 'Stable Diffusion完整教程', url: 'https://www.bilibili.com/video/BV1As4y127YK', platform: 'B站' },
    { tool_id: 'github-copilot', type: 'video', title: 'GitHub Copilot高效编程', url: 'https://www.bilibili.com/video/BV16c41137cM', platform: 'B站' },
    { tool_id: 'cursor', type: 'video', title: 'Cursor AI编程实战', url: 'https://www.bilibili.com/video/BV1VH4y1E7GL', platform: 'B站' },
    { tool_id: 'runway', type: 'video', title: 'Runway AI视频制作', url: 'https://www.bilibili.com/video/BV1NN4y1f7a5', platform: 'B站' },
    { tool_id: 'suno', type: 'video', title: 'Suno AI音乐创作教程', url: 'https://www.bilibili.com/video/BV1KZ421e7qc', platform: 'B站' },
  ];

  const insert = db.prepare('INSERT INTO resources (tool_id, type, title, url, platform, sort_order) VALUES (?, ?, ?, ?, ?, ?)');
  const tx = db.transaction(() => resources.forEach((r, i) => {
    insert.run(r.tool_id, r.type, r.title, r.url, r.platform, i);
  }));
  tx();
}

// ─── 种子数据：学习路径 ────────────────────────────
function seedPaths() {
  const paths = [
    {
      id: 'ai-writing', name: 'AI写作学习路径', icon: '✍️',
      short_desc: '从AI辅助写作到专业内容创作', full_desc: '系统学习如何利用AI工具提升写作效率和质量',
      target_audience: '内容创作者、自媒体运营、文案策划',
      stages: [
        { stage: 'beginner', title: '基础入门', subtitle: '掌握AI对话和提示词', description: '学习与ChatGPT、Kimi等AI工具对话，掌握基础提示词技巧', goals: '["掌握基础提示词","学会与AI工具对话","了解主流文本生成工具"]', tool_slugs: '["chatgpt","kimi","deepseek"]' },
        { stage: 'intermediate', title: '进阶应用', subtitle: '专业内容创作', description: '使用AI进行文章写作、报告撰写、内容优化', goals: '["独立完成长文写作","掌握多种写作风格","利用Claude进行深度分析"]', tool_slugs: '["claude","gemini","notion-ai"]' },
        { stage: 'advanced', title: '高级创作', subtitle: 'AI写作工作流', description: '构建AI辅助内容生产流程，实现高效创作', goals: '["设计AI写作工作流","多工具协作","内容质量把控","商业化应用"]', tool_slugs: '["chatgpt","claude","perplexity"]' },
      ]
    },
    {
      id: 'ai-painting', name: 'AI绘画学习路径', icon: '🖌️',
      short_desc: '从AI绘画入门到专业级创作', full_desc: '学习使用各种AI工具进行图像创作和设计',
      target_audience: '设计师、插画师、艺术爱好者',
      stages: [
        { stage: 'beginner', title: '基础入门', subtitle: '了解AI绘画工具', description: '学习使用DALL-E 3、Midjourney等基础AI绘画工具', goals: '["掌握基础图像生成","学会写绘图提示词","了解不同工具特点"]', tool_slugs: '["dalle3","midjourney","flux"]' },
        { stage: 'intermediate', title: '进阶技巧', subtitle: '精细化图像控制', description: '学习Midjourney高级参数、风格控制和图像调优', goals: '["掌握高级提示词","控制图像风格","参数调优","风格迁移"]', tool_slugs: '["midjourney","flux","stable-diffusion"]' },
        { stage: 'advanced', title: '专业创作', subtitle: '工作流与本地部署', description: '使用ComfyUI构建专业工作流，实现本地化创作', goals: '["搭建ComfyUI工作流","ControlNet控制","LoRA微调","批量生产"]', tool_slugs: '["comfyui","stable-diffusion","midjourney"]' },
      ]
    },
    {
      id: 'ai-coding', name: 'AI编程学习路径', icon: '💻',
      short_desc: '从AI辅助编码到智能开发', full_desc: '学习如何使用AI工具提升编程效率和代码质量',
      target_audience: '开发者、编程学习者、技术团队',
      stages: [
        { stage: 'beginner', title: '基础入门', subtitle: 'AI编程助手上手', description: '学会使用GitHub Copilot和通义灵码等AI编程助手', goals: '["安装配置AI编程工具","掌握代码补全","学会Prompt调试"]', tool_slugs: '["github-copilot","tongyi-lingma","codebuddy"]' },
        { stage: 'intermediate', title: '进阶开发', subtitle: 'AI原生化开发', description: '使用Cursor进行全栈开发，掌握AI辅助调试和重构', goals: '["Cursor全栈开发","AI辅助调试","代码重构","自动化测试"]', tool_slugs: '["cursor","github-copilot","codebuddy"]' },
        { stage: 'advanced', title: '高级工程', subtitle: 'AI驱动的软件开发', description: '构建AI集成的开发环境，实现智能化开发流程', goals: '["AI驱动架构设计","智能化CI/CD","自定义AI工具链","团队协作"]', tool_slugs: '["cursor","github-copilot","claude"]' },
      ]
    },
    {
      id: 'ai-video', name: 'AI视频学习路径', icon: '🎬',
      short_desc: '从AI视频创作到专业制作', full_desc: '学习使用AI工具进行视频、音频创作',
      target_audience: '视频创作者、自媒体运营、音乐爱好者',
      stages: [
        { stage: 'beginner', title: '基础入门', subtitle: 'AI音视频工具概览', description: '了解AI视频生成、AI音乐创作等基础工具', goals: '["了解AI音视频工具","尝试基础视频生成","体验AI音乐创作"]', tool_slugs: '["suno","elevenlabs","runway"]' },
        { stage: 'intermediate', title: '进阶制作', subtitle: '精细化视频创作', description: '学习Runway高级功能，掌握AI视频编辑技巧', goals: '["掌握视频生成参数","AI视频编辑","声音合成","字幕生成"]', tool_slugs: '["runway","elevenlabs","suno"]' },
        { stage: 'advanced', title: '专业制作', subtitle: 'AI视频生产流程', description: '构建完整的AI音视频制作工作流', goals: '["音视频工作流设计","多工具协作","批量生产","商业化"]', tool_slugs: '["runway","elevenlabs","midjourney"]' },
      ]
    },
  ];

  const insertPath = db.prepare('INSERT OR IGNORE INTO learning_paths (id, name, icon, short_desc, full_desc, target_audience) VALUES (?, ?, ?, ?, ?, ?)');
  const insertStage = db.prepare('INSERT INTO path_stages (path_id, stage, title, subtitle, description, goals, tool_slugs, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');

  const tx = db.transaction(() => {
    paths.forEach(p => {
      insertPath.run(p.id, p.name, p.icon, p.short_desc, p.full_desc, p.target_audience);
      p.stages.forEach((s, i) => {
        insertStage.run(p.id, s.stage, s.title, s.subtitle, s.description, JSON.stringify(s.goals), JSON.stringify(s.tool_slugs), i);
      });
    });
  });
  tx();
}

// ─── 种子数据：管理员账号 ──────────────────────────
function seedAdmin() {
  const existing = db.prepare('SELECT id FROM users WHERE username = ?').get('admin');
  if (!existing) {
    const hash = bcrypt.hashSync('admin123', 10);
    db.prepare('INSERT INTO users (username, password_hash, email, role) VALUES (?, ?, ?, ?)').run('admin', hash, 'admin@ai-school.com', 'admin');
  }
}

function runAllSeeds() {
  seedCategories();
  seedTools();
  seedResources();
  seedPaths();
  seedAdmin();
  console.log('✅ 种子数据初始化完成');
}

initDB();
runAllSeeds();

module.exports = db;

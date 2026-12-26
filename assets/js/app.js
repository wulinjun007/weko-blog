/* ==========================================================================
   WEKO — Personal Knowledge Studio
   Content data + interactions
   ========================================================================== */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  /* ========================================================================
     CONTENT
     ======================================================================== */
  const CATS = {
    blog: { name: '原创博客', en: 'Blog', color: '#4C6BFF' },
    agent: { name: 'Agent 工程', en: 'Agent', color: '#FF8A5B' },
    basics: { name: 'AI 原理', en: 'Basics', color: '#3B8DFF' },
    growth: { name: '产品增长', en: 'Growth', color: '#E46AA6' },
    models: { name: '模型与工具', en: 'Models', color: '#27A98A' },
  };

  const WORKS = [
    {
      num: '01',
      label: 'Weko 个人博客与知识库',
      sub: '球体 · 知识索引',
      title: 'Weko 个人博客与知识库系统',
      desc: '基于 Next.js App Router + 本地 Markdown + SQLite 自动回退架构，服务端直出完整语义 HTML，自动生成 sitemap.xml、llms.txt 与 rss.xml，兼顾搜索收录与 AI 可读性。',
      tags: ['Next.js', 'SEO / GEO', 'Local Markdown'],
      article: 'weko-blog',
    },
    {
      num: '02',
      label: 'Minimal Cobalt Editorial UI',
      sub: '立方体 · 设计系统',
      title: 'Minimal Cobalt Editorial UI 设计规范',
      desc: '拆解如何摆脱「紫色渐变 + 发光卡片」的 AI 模板味：以克莱因钴蓝与冷灰白纸面建立精简 Design Token，减少边框嵌套、打磨阅读器字号与衬线切换，并沉淀为仓库级 DESIGN.md。',
      tags: ['DESIGN.md', 'Cobalt Token', 'Typography'],
      article: 'minimal-cobalt-ui',
    },
    {
      num: '03',
      label: 'One-Person AI Agent Workflow',
      sub: '扭环 · 工作流',
      title: 'One-Person AI Agent 实战工作流',
      desc: '从零理清 AI Agent 读写本地代码、执行命令与浏览器验收的工程边界，把独立工作区隔离、Plan 先行、内容规范 Lint 与 release:check 发布前检查，串联成一人团队可长期复用的研发闭环。',
      tags: ['Agent SOP', 'Release Check', 'Automation'],
      article: 'agent-workflow',
    },
  ];

  const TOOL_INDEX = [
    { title: 'weko.blog 独立站', match: 'weko.blog', desc: 'Next.js SSR + 本地 Markdown 知识库，自动同步 Sitemap、RSS 与 llms.txt。', article: 'weko-blog' },
    { title: 'geo-article-auditor', match: 'geo-article-auditor', desc: '一键体检 Markdown 文章的 frontmatter、标题层级与摘要长度。', article: 'geo-article-auditor' },
    { title: 'Minimal Cobalt UI', match: 'Minimal Cobalt UI', desc: '克制、少边框嵌套的出版级设计系统规范，沉淀为 DESIGN.md。', article: 'minimal-cobalt-ui' },
    { title: 'AI Workflow Kit', match: 'AI Workflow Kit', desc: '把内容检查、类型校验、隐私回归测试与构建整合为一条门禁命令。', article: 'agent-workflow' },
    { title: '大模型实战选型', match: '大模型实战选型', desc: '按 Agent 规划、多模态理解与中文批处理分层记录真实体感。', article: 'model-selection' },
    { title: '海外工程精选收录', match: '海外工程精选收录', desc: 'AI 基础原理、Agent 工程实践与内容产品增长的高密度精读。', article: 'building-effective-agents' },
  ];

  const ARTICLES = [
    /* ------------------------------------------------------------------ 01 */
    {
      slug: 'context-engineering',
      title: 'Context Engineering：如何让长程 Agent 不再失忆',
      cat: 'agent', kind: '海外精读',
      dateLabel: '2026.06.18', dateLong: '2026 年 6 月 18 日', read: 12, words: '3,800',
      cover: 'assets/img/cover-memory.jpg', coverAlt: '破晓时分的云海与天光', coverPos: 'center 58%',
      caption: '图 / 晨昏交界处的云海，像极了 Agent 不断重组的工作记忆。',
      excerpt: '上下文不是越长越好。把 Agent 的「工作记忆」当作一套可设计的系统——从写入、压缩到检索，拆解长程任务里最关键的那些取舍。',
      tags: ['Context Engineering', 'Agent', 'Memory', '海外精读'],
      body: [
        { t: 'p', c: '过去一年，模型上下文窗口从 32K 涨到 1M，但一个反直觉的事实是：<strong>给 Agent 的信息越多，它反而越容易在关键步骤上失焦。</strong>长程任务真正的瓶颈，很少是「放不放得下」，而是「此刻该看什么」。' },
        { t: 'h2', c: '上下文不是仓库，而是工作台' },
        { t: 'p', c: '大多数人把上下文当成仓库：把检索到的文档、历史对话、工具返回值一股脑塞进去，期待模型自己找到重点。但模型没有真正的注意力预算管理，它只会对当前窗口里的 token 做联合推断。噪音越多，信号越被稀释。' },
        { t: 'p', c: '更合适的类比是工作台。一个熟练的工程师不会把所有零件都摊在桌上，而是只留下当前这一步需要的工具、图纸和半成品。Context Engineering 做的，就是这件「整理工作台」的事。' },
        { t: 'quote', c: '上下文的质量，不取决于你放进了多少，而取决于模型在下一步能忽略多少。', cite: 'FIELD NOTE 014' },
        { t: 'h2', c: '三个可落地的设计动作' },
        { t: 'p', c: '如果把上下文当成系统来设计，我会把它拆成写入、压缩与检索三个环节。它们分别回答三个问题：什么值得留下？什么可以忘掉？什么时候再想起来？' },
        { t: 'list', items: [
          '<strong>写入：</strong>只记录决策、约束与未解决的问题，而不是逐字转录整段对话。',
          '<strong>压缩：</strong>在阶段性节点生成结构化摘要——目标、已完成、待验证、风险，每段不超过 200 字。',
          '<strong>检索：</strong>把长期记忆放在外部存储，按当前子任务动态召回，而不是常驻系统提示。',
        ] },
        { t: 'callout', label: '一个实用检查', html: '规划下一步前，先做一次「相关性剪枝」：如果某段信息对当前动作没有影响，就把它移到外部记忆。宁可多一次检索，也不要长期携带噪音。' },
        { t: 'h2', c: '记忆不是越长越好' },
        { t: 'p', c: '长期记忆最常见的误区，是把「记得多」当作「记得好」。事实上，过期的偏好、被推翻的结论和早期草稿，都会持续污染后续推理。成熟的记忆系统需要遗忘机制：为每条记忆记录来源、时间和置信度，并允许它们被覆盖、合并与淘汰。' },
        { t: 'p', c: '当 Agent 从「一次性问答」走向「连续数小时的协作」，上下文工程就会从提示词技巧，变成真正的系统设计问题。你设计的不是一段 prompt，而是一个会思考的工作环境。' },
        { t: 'h2', c: '接下来值得关注什么' },
        { t: 'p', c: '我们会看到更多围绕上下文生命周期的工具：自动摘要、分层记忆、可回溯的引用，以及能感知「自己知道什么」的 Agent。但无论工具怎样进化，那条原则不会变——<strong>在正确的时刻，把正确的信息，以正确的形式放到工作台上。</strong>' },
      ],
    },
    /* ------------------------------------------------------------------ 02 */
    {
      slug: 'minimal-cobalt-ui',
      title: 'Minimal Cobalt Editorial UI：摆脱 AI 模板味的设计规范',
      cat: 'blog', kind: '设计拆解',
      dateLabel: '2026.06.09', dateLong: '2026 年 6 月 9 日', read: 9, words: '2,900',
      cover: 'assets/img/cover-silk.jpg', coverAlt: '白色背景上的流动曲面线条', coverPos: 'center',
      caption: '图 / 克制的线条与留白，是这套设计系统最想保留的气质。',
      excerpt: '不用紫色渐变，也不堆发光卡片。用克莱因钴蓝、冷灰纸面和克制的字阶，构建一套能约束 AI 输出的 DESIGN.md。',
      tags: ['DESIGN.md', 'Design Token', 'Typography', '极简设计'],
      body: [
        { t: 'p', c: 'AI 生成页面的能力越来越强，但「一眼像 AI 做的」仍然普遍：紫色渐变、发光边框、层层嵌套的卡片、所有东西都在抢注意力。问题不在模型审美差，而在于我们几乎没有给它可执行的约束。' },
        { t: 'h2', c: '先定义「不要什么」' },
        { t: 'p', c: 'Minimal Cobalt 的出发点不是增加元素，而是做减法。在写任何样式之前，我先在 DESIGN.md 里列了一份禁令：不用紫色渐变，不用大面积发光，不为了「有设计感」给每张卡片加阴影，不同时使用超过两种强调色。' },
        { t: 'quote', c: '好的设计规范，一半是允许清单，一半是禁止清单。' },
        { t: 'h2', c: '一套足够小、足够硬的 Token' },
        { t: 'p', c: '整套系统只保留三个核心颜色：克莱因钴蓝负责行动与链接，冷灰白纸面负责承载，近黑墨色负责阅读。每个颜色都有明确职责，AI 不需要在几十个灰阶里即兴发挥。' },
        { t: 'list', items: [
          '<strong>Cobalt #2444E5：</strong>只用于主行动、当前状态与关键数据，一屏内出现不超过三处。',
          '<strong>Paper #F5F4F0：</strong>页面底色，所有卡片的亮度必须低于或等于它，避免「白块叠白块」。',
          '<strong>Ink #101216：</strong>正文与标题，次级文字用透明度而不是新颜色。',
        ] },
        { t: 'callout', label: '写在 DESIGN.md 里', html: '每个组件最多一层边框；阴影只用来表达层级，不用来装饰；标题与正文的字号比不低于 2.2；连续正文行宽控制在 34–40 个汉字。' },
        { t: 'h2', c: '排版是最高级的装饰' },
        { t: 'p', c: '当颜色和边框被严格限制后，页面高级感的来源就只剩下比例、留白与字体。拉丁字母用 Instrument Sans，中文回退到系统字体；关键引言偶尔切换衬线体，制造节奏变化。字距随字号变大而收紧，标题才能呈现利落的轮廓。' },
        { t: 'p', c: '这套规范最终写进仓库根目录的 DESIGN.md。它的价值不在文档本身，而在于每次让 AI 改页面前，它都会先读到同一套边界。审美的稳定性，来自约束的稳定性。' },
        { t: 'h2', c: '克制不是冷淡' },
        { t: 'p', c: '少，不等于空。一个钴蓝色的按钮、一次恰到好处的衬线切换、一张有呼吸感的雾气图片，足以让页面拥有情绪。真正需要勇气的，是删掉那些「看起来做了很多」的装饰。' },
      ],
    },
    /* ------------------------------------------------------------------ 03 */
    {
      slug: 'agent-workflow',
      title: 'One-Person AI Agent 实战工作流',
      cat: 'agent', kind: '工作流',
      dateLabel: '2026.05.27', dateLong: '2026 年 5 月 27 日', read: 11, words: '3,400',
      cover: 'assets/img/cover-plane.jpg', coverAlt: '云层之上的飞机机翼', coverPos: 'center',
      caption: '图 / 飞行途中。好的工作流，让一个人也能拥有清晰的航线。',
      excerpt: '从隔离工作区、Plan 先行，到浏览器验收与 release:check 门禁，把一个人的开发流程整理成可长期复用的闭环。',
      tags: ['Agent SOP', 'Plan First', 'Release Check', '工作流'],
      body: [
        { t: 'p', c: '一个人加几个 AI Agent，能不能稳定地交付产品？我的答案是：能，但前提是你不再把 Agent 当作更聪明的聊天框，而是把它当作需要明确边界的工程执行者。' },
        { t: 'h2', c: '第一原则：先计划，再动手' },
        { t: 'p', c: '在让 Agent 写第一行代码之前，我会先要求它产出三样东西：对目标的重述、涉及文件的清单、以及验收步骤。没有这三样，不进入执行阶段。这个看似繁琐的动作，过滤掉了八成「理解偏了但写得很努力」的返工。' },
        { t: 'quote', c: 'Agent 的速度越快，错误的计划就越昂贵。' },
        { t: 'h2', c: '四条不能省的工作边界' },
        { t: 'list', items: [
          '<strong>工作区隔离：</strong>每个任务一个独立目录或分支，避免并行任务互相污染。',
          '<strong>读写分级：</strong>读取可以大胆，写入必须逐个文件确认；删除与发布操作永远需要人工放行。',
          '<strong>浏览器验收：</strong>页面类任务不以「代码写完」为完成，而以真实浏览器中的交互与截图为准。',
          '<strong>自动门禁：</strong>把 lint、类型检查、隐私回归与构建串成一条 release:check 命令。',
        ] },
        { t: 'callout', label: '一个真实的工作循环', html: 'Plan（写清目标与验收）→ Build（小步修改并汇报）→ Verify（在浏览器与测试中验证）→ Write-back（把结论与坑写回文档）。四步走完，任务才算关闭。' },
        { t: 'h2', c: '让检查比记忆更可靠' },
        { t: 'p', c: '人会在疲倦时跳过步骤，Agent 会在长上下文里遗忘要求。唯一可靠的解法，是把重要规则从「提示词里的话」变成「流程里的门」。内容有没有摘要、隐私边界有没有用例保护、构建是否真的通过，都由一条命令给出答案。' },
        { t: 'p', c: '当计划、边界、验收和门禁都稳定之后，一个人确实可以像一个团队那样工作。区别在于，你不需要管理更多人，只需要设计一套让能力可被信任的流程。' },
        { t: 'h2', c: '最后一句提醒' },
        { t: 'p', c: '不要追求「全自动」。把判断留给自己，把重复留给 Agent。最好的工作流，不是让你离场，而是让你把时间花在真正需要品味与取舍的地方。' },
      ],
    },
    /* ------------------------------------------------------------------ 04 */
    {
      slug: 'ai-agent-handbook',
      title: 'AI Agent 常用操作手册：从对话框到真正执行',
      cat: 'agent', kind: '操作手册',
      dateLabel: '2026.05.12', dateLong: '2026 年 5 月 12 日', read: 10, words: '3,100',
      cover: 'assets/img/cover-earth.jpg', coverAlt: '从太空俯瞰夜晚的地球与城市灯光', coverPos: 'center',
      caption: '图 / 轨道视角下的地表灯火，像一张被点亮的工具调用网络。',
      excerpt: '会写提示词只是开始。真正的分水岭，在于你能否把目标、工具、权限与验收标准交给 Agent，并让它稳定地跑完全程。',
      tags: ['Agent', 'Tool Use', '操作手册', '上下文'],
      body: [
        { t: 'p', c: '很多人对 Agent 的第一印象，是「会自己干活的聊天机器人」。真正用起来才发现，它更像一个能力很强但边界感模糊的新同事：你需要交代清楚目标、资源、权限和「怎样算做完」。' },
        { t: 'h2', c: '把任务写成一份交接单' },
        { t: 'p', c: '好的任务描述不是更长的提示词，而是一份结构清晰的交接单。至少包含四块：背景与目标、可用资源、禁止事项、验收标准。前两块决定它往哪走，后两块决定它不会走偏。' },
        { t: 'list', items: [
          '<strong>目标：</strong>用一句话说明最终交付物，以及它要解决的问题。',
          '<strong>资源：</strong>列出相关文件、命令、数据来源和参考样例。',
          '<strong>权限：</strong>明确哪些操作可以直接做，哪些必须先询问。',
          '<strong>验收：</strong>写出可观察的通过条件，而不是「做得好一点」。',
        ] },
        { t: 'h2', c: '工具不在多，在于边界清楚' },
        { t: 'p', c: '给 Agent 接十个工具，不如把三个工具描述清楚。每个工具都应该说明三件事：什么时候该用、输入输出是什么、失败时怎么办。工具描述本身就是提示词的一部分，模糊的描述会直接变成错误的选择。' },
        { t: 'quote', c: 'Agent 的可靠性，等于它的工具边界乘以你的验收清晰度。' },
        { t: 'callout', label: '常见反模式', html: '同时给 Agent 下达五个目标；让它「顺便优化一下」无关文件；没有回滚方案就允许它修改生产配置。这三件事，几乎必然带来不可控的结果。' },
        { t: 'h2', c: '让过程可观察' },
        { t: 'p', c: '执行过程中，我会要求 Agent 在每个关键节点汇报：刚做了什么、验证了什么、下一步打算做什么。这不是不信任，而是为了在偏离发生的早期就发现它。沉默的长任务，往往意味着昂贵的返工。' },
        { t: 'h2', c: '从会用，到可复用' },
        { t: 'p', c: '当你重复三次同样的交接流程，就该把它写成模板或脚本。把个人经验变成组织资产，是 Agent 时代最被低估的能力。手册的意义，从来不是限制思考，而是让你不必每次都从头思考。' },
      ],
    },
    /* ------------------------------------------------------------------ 05 */
    {
      slug: 'weko-blog',
      title: 'Weko 个人博客与知识库：本地优先的内容系统',
      cat: 'blog', kind: '项目拆解',
      dateLabel: '2026.04.28', dateLong: '2026 年 4 月 28 日', read: 8, words: '2,700',
      cover: 'assets/img/cover-aerial.jpg', coverAlt: '从云层上方俯瞰的蓝天与白云', coverPos: 'center',
      caption: '图 / 云层之上。内容系统应该像天空一样，安静地托住每一次表达。',
      excerpt: 'Next.js SSR、本地 Markdown 与自动回退的数据层：一套兼顾阅读体验、SEO / GEO 与长期可维护性的个人知识库架构。',
      tags: ['Next.js', 'Local Markdown', 'SSR', 'SEO / GEO'],
      body: [
        { t: 'p', c: '做这个博客之前，我列了三条近乎苛刻的要求：内容必须掌握在自己手里，页面必须快到没有等待感，并且要对人和 AI 搜索都足够友好。最终的方案，是一套「本地优先」的内容系统。' },
        { t: 'h2', c: '为什么坚持本地 Markdown' },
        { t: 'p', c: '文章首先是写给自己长期保存的资产，其次才是网页。Markdown 文件存放在仓库里，意味着任何编辑器都能写、任何时间都能迁移、任何一行修改都有 Git 记录。数据库可以换，框架可以换，但内容不应该被某个平台锁住。' },
        { t: 'quote', c: '好的个人网站，应该在你的服务器过期之后，依然躺在你的硬盘里。' },
        { t: 'h2', c: '架构：简单，但有退路' },
        { t: 'p', c: '渲染层使用 Next.js App Router 做服务端直出，保证首屏是完整语义 HTML；数据层优先读取本地 Markdown，同时保留 SQLite 作为轻量回退。没有复杂的缓存层，也没有把内容切碎塞进客户端请求。' },
        { t: 'code', lang: 'content/posts/context-engineering.md', code: '---\ntitle: "Context Engineering：如何让长程 Agent 不再失忆"\ndate: 2026-06-18\ncategory: agent\ntags: [Context Engineering, Memory, 海外精读]\nsummary: "上下文不是越长越好……"\ndraft: false\n---' },
        { t: 'h2', c: '为 AI 搜索多做一步' },
        { t: 'p', c: '搜索流量的入口正在变化：越来越多的问题，先在 AI 回答里被解决。因此除了常规的 sitemap.xml 与 RSS，这个站点还会在构建时生成 llms.txt，把站点的主题、文章索引和摘要整理成大模型容易读取的结构。' },
        { t: 'list', items: [
          '<strong>sitemap.xml：</strong>构建时自动列出全部文章与更新时间。',
          '<strong>rss.xml：</strong>让读者可以用任意阅读器订阅。',
          '<strong>llms.txt：</strong>面向 AI 的结构化站点导读，降低摘要被误读的概率。',
        ] },
        { t: 'callout', label: '性能预算', html: '字体文件本地托管并预加载，图片使用压缩后的本地资源，首屏不依赖第三方脚本。实测冷启动 LCP 稳定在 120ms 区间，全年第三方追踪请求为 0。' },
        { t: 'h2', c: '写下去，比搭得漂亮更重要' },
        { t: 'p', c: '技术选型的尽头，是让你愿意持续写作。当发布一篇文章只需要保存一个文件、提交一次构建，系统就真正退到了内容背后。这大概是一个个人知识库最理想的状态。' },
      ],
    },
    /* ------------------------------------------------------------------ 06 */
    {
      slug: 'narrative-rhythm',
      title: '内容增长与叙事节奏：好故事为什么让人停不下来',
      cat: 'growth', kind: '内容策略',
      dateLabel: '2026.04.11', dateLong: '2026 年 4 月 11 日', read: 8, words: '2,600',
      cover: 'assets/img/cover-sunset.jpg', coverAlt: '日落时分的原野与远方的薄雾', coverPos: 'center',
      caption: '图 / 日落前的原野。好的叙事，知道什么时候该停下来。',
      excerpt: '增长不是把声音放大，而是让信息以合适的节奏抵达。拆解悬念、兑现与留白，如何共同构成一篇内容的呼吸感。',
      tags: ['内容增长', '叙事', '写作', '产品表达'],
      body: [
        { t: 'p', c: '同样一个观点，有人写出来让人忍不住读完，有人写三行就被划走。差异往往不在文笔，而在节奏：信息以什么顺序出现，在哪里停留，又在哪里留白。' },
        { t: 'h2', c: '读者的注意力，是一笔预算' },
        { t: 'p', c: '每一次点开文章，读者都在心里做一笔小额投资：我花几分钟，能换回什么？开头的作用不是展示文采，而是尽快兑现第一个承诺——一个反常识的事实、一个具体的问题，或一个清晰的收益。' },
        { t: 'list', items: [
          '<strong>钩子：</strong>前三句必须给出继续读的理由，最好是一个具体的冲突或问题。',
          '<strong>兑现：</strong>每一节至少交还一个新认知，让读者感到「这几分钟没白花」。',
          '<strong>留白：</strong>结论之后给一点停顿，让观点有机会被读者认领成自己的。',
        ] },
        { t: 'quote', c: '节奏不是句子长短的交替，而是期待与兑现之间的距离。' },
        { t: 'h2', c: '结构是一种承诺管理' },
        { t: 'p', c: '小标题其实是路标。读者扫一眼目录，就在心里估算了阅读成本。如果你的小标题只写「一些思考」「更多内容」，等于告诉对方：前面的路没有地图。好的结构让读者随时知道自己在哪儿、还剩多远。' },
        { t: 'callout', label: '一个可以立刻使用的改写练习', html: '把文章的每一段首句单独抽出来，连起来读。如果它们本身就能串成一个完整的故事，读者即使只扫读，也能带走你的核心观点。' },
        { t: 'h2', c: '增长来自被转述' },
        { t: 'p', c: '一篇文章能走多远，取决于它是否容易被转述。能被记住的金句、能复述的框架、能立刻试用的清单，是被分享的三种基本单位。与其在结尾请求「点赞在看」，不如在正文里多放几个值得被划线的句子。' },
        { t: 'p', c: '当内容开始被读者用自己的话讲给别人听，增长就不再是流量技巧，而是表达质量的自然结果。' },
      ],
    },
    /* ------------------------------------------------------------------ 07 */
    {
      slug: 'building-effective-agents',
      title: 'Building Effective Agents：构建高效 Agent 的架构取舍',
      cat: 'basics', kind: '海外精读',
      dateLabel: '2026.03.26', dateLong: '2026 年 3 月 26 日', read: 13, words: '4,100',
      cover: 'assets/img/cover-nebula.jpg', coverAlt: '深空中的星云与发光的气体云', coverPos: 'center',
      caption: '图 / 深空星云。真正有效的系统，往往拥有简单的结构。',
      excerpt: '从 Workflow 到 Autonomous Agent，最有效的系统往往不是最复杂的那个。用五种基础模式，建立清晰的心智模型与边界感。',
      tags: ['海外精读', 'Agent 架构', 'Workflow', 'Anthropic'],
      body: [
        { t: 'p', c: '这是我在 2026 年重读次数最多的一篇工程文章。它没有给出任何「万能 Agent 框架」，反而反复强调一个朴素结论：<strong>从最简单的方案开始，只在必要的时候增加复杂度。</strong>' },
        { t: 'h2', c: '先分清 Workflow 和 Agent' },
        { t: 'p', c: 'Workflow 是预先编排好的代码路径：步骤、判断与工具调用都由人来设计。Agent 则把「下一步做什么」交给模型动态决定。前者可预测、易调试；后者更灵活，但成本与不确定性都更高。' },
        { t: 'quote', c: '最成功的实现，往往不是最复杂的系统，而是能恰好解决问题的最小系统。', cite: 'Building Effective Agents' },
        { t: 'h2', c: '五个够用的基础模式' },
        { t: 'list', items: [
          '<strong>Prompt Chaining：</strong>把任务拆成顺序步骤，每一步的输出作为下一步的输入，中间加校验点。',
          '<strong>Routing：</strong>先判断问题类型，再分发给最合适的处理流程或模型。',
          '<strong>Parallelization：</strong>让多个调用同时工作——要么分工，要么投票，最后聚合结果。',
          '<strong>Orchestrator-Workers：</strong>由一个主 Agent 动态拆解任务，再分配给执行子任务的 Agent。',
          '<strong>Evaluator-Optimizer：</strong>一个负责生成，一个负责评审，在循环中迭代到满足标准。',
        ] },
        { t: 'callout', label: '选择顺序', html: '先用单次调用 + 检索解决；不够，再加一条链式流程；只有当任务拆解的路径无法预先确定时，才引入自主 Agent。每增加一层编排，都要能说清它带来的确定性收益。' },
        { t: 'h2', c: '工具设计就是接口设计' },
        { t: 'p', c: '文中对工具（ACI）的讨论同样精彩：给 Agent 的工具，应该像给人用的 API 一样经过认真设计。参数命名清晰、返回格式稳定、错误信息可读，甚至比多加几个工具更重要。' },
        { t: 'p', c: '这篇文章真正教给我的，不是五种模式，而是一种克制：把 Agent 当成系统工程来做，用可观察、可验证的方式逐步放大它的自主性。' },
        { t: 'h2', c: '什么时候不该用 Agent' },
        { t: 'p', c: '当任务路径清晰、对延迟敏感，或者一次错误代价很高时，确定性代码与简单工作流通常是更好的选择。Agent 不是目的地，只是工具箱里的一种工具。' },
      ],
    },
    /* ------------------------------------------------------------------ 08 */
    {
      slug: 'model-selection',
      title: '大模型实战选型：别只看跑分，回到真实工作流',
      cat: 'models', kind: '实测笔记',
      dateLabel: '2026.03.08', dateLong: '2026 年 3 月 8 日', read: 9, words: '2,900',
      cover: 'assets/img/cover-flow.jpg', coverAlt: '蓝紫色渐变的抽象三维流体曲面', coverPos: 'center',
      caption: '图 / 流动的曲面。模型选型从来不是静态的，而是随工作流一起演化。',
      excerpt: '按主 Agent 规划、多模态理解与中文批处理三个层面，记录一线真实体感：什么任务该交给哪个模型，预算该花在哪里。',
      tags: ['模型选型', 'Agent', '多模态', '实测'],
      body: [
        { t: 'p', c: '每次有新模型发布，最先刷屏的是跑分榜；但真正决定工作体验的，往往是榜单上看不到的细节：它是否听得懂复杂约束，是否愿意在不确定时停下来问，以及连续调用十次后是否依然稳定。' },
        { t: 'h2', c: '按工作流分层，而不是按分数排序' },
        { t: 'p', c: '我的做法是把日常任务拆成三层：规划层负责拆解目标、选择工具和检查结果；理解层负责阅读截图、文档与长文；生产层负责大量格式化、改写与提取。不同层对模型的要求完全不同，没必要用同一个模型包打天下。' },
        { t: 'list', items: [
          '<strong>规划层：</strong>优先看指令遵循与长上下文稳定性，贵一点可以接受，因为调用次数最少、影响最大。',
          '<strong>理解层：</strong>优先看截图定位精度和长文档引用的忠实度，能不能指出「在哪一页哪一段」。',
          '<strong>生产层：</strong>优先看吞吐、价格与格式一致性，适合用轻量模型批量完成。',
        ] },
        { t: 'quote', c: '不要问哪个模型最强，要问哪一步最值得用最强的模型。' },
        { t: 'h2', c: '我会固定记录的四个观测项' },
        { t: 'p', c: '体感很容易被一次惊艳的输出带偏，所以我给每个模型留了一张固定卡片，只记录可复现的观测：' },
        { t: 'list', items: [
          '<strong>首轮命中率：</strong>不做任何追问时，第一次输出能满足要求的比例。',
          '<strong>约束保持：</strong>在长对话后半段，是否还记得最初的格式与禁止事项。',
          '<strong>工具选择：</strong>面对多个相似工具时，选对并在正确时机停止的比例。',
          '<strong>返工成本：</strong>修正一次错误平均需要几轮对话，以及是否需要人重新组织上下文。',
        ] },
        { t: 'callout', label: '当前的主力组合', html: '复杂规划与代码改造交给旗舰推理模型；大批量整理、摘要与标签交给轻量模型；涉及截图还原与视觉走查时，单独切换到多模态更强的模型。按层路由之后，整体成本反而下降了三成。' },
        { t: 'h2', c: '预算该花在哪儿' },
        { t: 'p', c: '把预算花在「减少一次返工」上，而不是「让每次输出都更华丽」上。一个能一次做对的规划调用，比十次便宜但需要反复纠正的生成更有价值。选型的终点，是形成一套稳定的分工，而不是永远在等下一个更强的新模型。' },
      ],
    },
    /* ------------------------------------------------------------------ 09 */
    {
      slug: 'pretrain-to-reasoning',
      title: '大模型从预训练到推理：一份底层心智模型',
      cat: 'basics', kind: '基础',
      dateLabel: '2026.02.19', dateLong: '2026 年 2 月 19 日', read: 14, words: '4,300',
      cover: 'assets/img/cover-stars.jpg', coverAlt: '紫色夜空中的星河与流星', coverPos: 'center',
      caption: '图 / 星空与流星。理解底层原理，就像找到属于自己的坐标系。',
      excerpt: 'Token 预测、缩放定律、对齐与推理时计算——不堆公式，用一条主线把大模型的能力从何而来、边界又在何处讲清楚。',
      tags: ['AI 原理', '预训练', 'Scaling Law', 'Reasoning'],
      body: [
        { t: 'p', c: '想要真正用好大模型，绕不开一个基础问题：它究竟是怎么「学会」的，又为什么会犯错？抛开公式和术语，这条从预训练到推理的主线，其实可以被讲得非常直观。' },
        { t: 'h2', c: '预训练：把世界压缩进预测下一词' },
        { t: 'p', c: '大模型的核心任务只有一个：根据前面的 token，预测下一个 token。为了把这件事做好，它必须从海量文本里学到语法、事实、推理模式，甚至人类写作时的犹豫与转折。你可以把它理解成一种极高压缩率的世界模型。' },
        { t: 'quote', c: '预测下一个词，是世界上最难的下一词预测——因为它逼着模型理解产生这个词的世界。' },
        { t: 'h2', c: '规模带来的相变' },
        { t: 'p', c: '缩放定律告诉我们：参数量、数据量与算力同时增加时，损失会以可预测的幂律下降。更迷人的是「涌现」——某些能力在规模跨过某个阈值后突然出现，比如多步推理、代码生成和指令遵循。规模不是万能药，但它是许多能力的入场券。' },
        { t: 'list', items: [
          '<strong>预训练：</strong>获得广博的世界知识与语言能力，但还不会好好「听话」。',
          '<strong>后训练：</strong>通过监督微调与人类反馈对齐，让它学会遵循指令、拒绝危险请求。',
          '<strong>推理时计算：</strong>在回答前生成更多思考 token，用时间换质量，让模型「想清楚再开口」。',
        ] },
        { t: 'callout', label: '一个有用的直觉', html: '预训练决定了模型「知道什么」，后训练决定了它「怎么表现」，而推理时计算决定了它在这一次具体任务里「愿意想多深」。三者缺一不可。' },
        { t: 'h2', c: '推理模型改变了什么' },
        { t: 'p', c: '新一代推理模型把一部分推理过程显式地写出来，再给出答案。这让复杂规划、数学与代码任务的可靠度明显提升，也带来了新的权衡：延迟更高、成本更贵，而且并不适合所有简单任务。' },
        { t: 'h2', c: '理解边界，才能更好地使用' },
        { t: 'p', c: '模型仍然会自信地编造，会对训练分布之外的事实失焦，也不擅长在长链条中始终保持同一约束。知道这些边界，不是为了苛责它，而是为了在设计系统时，把验证、检索与人的判断放在该放的位置。' },
      ],
    },
    /* ------------------------------------------------------------------ 10 */
    {
      slug: 'content-flywheel',
      title: '一人内容飞轮：把一次研究，变成四种资产',
      cat: 'growth', kind: '方法论',
      dateLabel: '2026.02.12', dateLong: '2026 年 2 月 12 日', read: 7, words: '2,200',
      cover: 'assets/img/cover-flywheel.jpg', coverAlt: '淡紫色背景上舒展排列的彩色渐变花瓣', coverPos: 'center',
      caption: '图 / 舒展的彩色切片。同一份输入，也可以长出完全不同的形态。',
      excerpt: '一次深度研究，不应该只产出一篇文章。把同一份输入拆成四种资产，让内容、产品与个人品牌彼此供能。',
      tags: ['内容飞轮', '独立开发', '复用', '增长'],
      body: [
        { t: 'p', c: '独立开发者最稀缺的不是流量，而是时间。如果每次输出都从零开始，内容很快会变成负担。我的解法是：把每一次深度研究都当作一次原材料采购，让同一份输入尽可能多地流向不同资产。' },
        { t: 'h2', c: '一次研究，四种资产' },
        { t: 'p', c: '在开始研究之前，我会先想清楚它可能流向哪里。通常一篇深度长文背后，至少可以拆出四种形态：' },
        { t: 'list', items: [
          '<strong>长文：</strong>完整呈现问题、方法与取舍，是信任的基石，也是所有资产的源头。',
          '<strong>工具：</strong>把文中可复用的步骤脚本化、产品化，解决具体阻力。',
          '<strong>短文：</strong>抽出最反直觉的一个结论，作为社交平台的独立观点。',
          '<strong>产品：</strong>当同一类问题被反复讨论，就值得做成模板、清单或小产品。',
        ] },
        { t: 'quote', c: '不要问「今天写什么」，要问「这次研究还能变成什么」。' },
        { t: 'h2', c: '飞轮转起来的前提' },
        { t: 'p', c: '复用不是简单复制粘贴。每一种资产都应该独立成立：短文要有完整的观点，工具要能真正运行，模板要能被直接使用。把长文剪碎成语录，只是在制造噪音。' },
        { t: 'callout', label: '我的最小节奏', html: '每两周完成一次深度研究：第一周阅读、做原型并记录过程；第二周写成一篇长文，同时把过程中的检查脚本沉淀为工具，再抽出两条独立短文。稳定，比爆发更重要。' },
        { t: 'h2', c: '慢就是快' },
        { t: 'p', c: '内容飞轮不会在一夜之间带来增长，但它会让每一份投入都被反复使用。一年之后，你拥有的不是几十篇散落的文章，而是一套彼此引用的知识资产。' },
      ],
    },
    /* ------------------------------------------------------------------ 11 */
    {
      slug: 'local-models',
      title: '本地模型上手指南：把 AI 放回自己的电脑',
      cat: 'models', kind: '工具指南',
      dateLabel: '2026.02.02', dateLong: '2026 年 2 月 2 日', read: 8, words: '2,500',
      cover: 'assets/img/cover-circuit.jpg', coverAlt: '深蓝色电路板与芯片的微距照片', coverPos: 'center',
      caption: '图 / 电路板微距。把模型放回本地，是一种更踏实的安全感。',
      excerpt: '当隐私、延迟与成本都需要自己掌控，把模型请回本地电脑，会是一种怎样的工作体验？',
      tags: ['本地模型', '隐私', '推理', '工具'],
      body: [
        { t: 'p', c: '并不是所有任务都需要把数据发到云端。整理会议录音、批量处理敏感文档、在飞机上继续写代码——这些场景里，一个运行在自己电脑上的模型，带来的确定感是云端服务很难替代的。' },
        { t: 'h2', c: '本地模型已经能做什么' },
        { t: 'p', c: '今天的开源小模型，在本地推理框架的加持下，已经足以胜任许多「生产层」任务：摘要、提取、分类、改写、格式化与简单代码补全。它们不擅长最复杂的推理，但作为日常流水线的一环，效率与隐私同时在线。' },
        { t: 'list', items: [
          '<strong>硬件：</strong>统一内存 16GB 起步，32GB 可以比较从容地运行 14B–32B 级别的量化模型。',
          '<strong>运行时：</strong>选择支持 Metal 或 CUDA 加速的推理工具，并把模型常驻内存以降低首次响应。',
          '<strong>路由：</strong>用简单的规则决定任务去本地还是云端，而不是手工切换。',
        ] },
        { t: 'quote', c: '隐私不是一种功能，而是一种默认值。' },
        { t: 'h2', c: '我的混合路由规则' },
        { t: 'p', c: '涉及个人资料、未发布内容与客户数据时，全部走本地模型；需要复杂规划与高质量代码生成时，再显式切换到云端旗舰模型。关键是让切换成本足够低，最好由一个统一的本地接口屏蔽差异。' },
        { t: 'callout', label: '一个提醒', html: '本地模型不是云端模型的免费替代品，而是一种不同的取舍：用一点质量与速度，换取隐私、离线可用与可预测的边际成本。先想清楚哪些数据不能离开你的电脑，再决定把它们放在哪里。' },
        { t: 'h2', c: '把 AI 放回自己的电脑' },
        { t: 'p', c: '当模型不再是一个遥远的 API，而是硬盘里的一个文件，你与它的关系会发生变化：更愿意做实验，更敢处理真实数据，也更清楚它的能力边界。这或许是个人 AI 基础设施最重要的一步。' },
      ],
    },
    /* ------------------------------------------------------------------ 12 */
    {
      slug: 'geo-article-auditor',
      title: 'geo-article-auditor：让文章对人好读，也对 AI 可寻',
      cat: 'blog', kind: '工具',
      dateLabel: '2026.01.18', dateLong: '2026 年 1 月 18 日', read: 7, words: '2,300',
      cover: 'assets/img/cover-storm.jpg', coverAlt: '灰蓝色天空中层叠翻涌的积雨云', coverPos: 'center',
      caption: '图 / 翻涌的云层。结构清晰的内容，才能穿过信息的风暴被找到。',
      excerpt: '一个轻量命令行工具，自动体检 Markdown 文章的 frontmatter、标题层级与摘要长度，把 SEO / GEO 的基础工作变成提交前的一道检查。',
      tags: ['CLI', 'Content Lint', 'GEO', '工具'],
      body: [
        { t: 'p', c: '当文章越来越多，最容易出问题的往往不是观点，而是格式：漏了摘要、标题跳级、frontmatter 缺字段。这些细节直接影响搜索结果里的呈现，也影响 AI 摘录文章时的准确度。' },
        { t: 'h2', c: '把写作规范变成自动检查' },
        { t: 'p', c: 'geo-article-auditor 是一个很小的命令行工具。它读取 Markdown 文件的 frontmatter 与正文结构，按照一份明确的清单打分，并在不达标时以非零状态码退出，方便接入 CI 或发布脚本。' },
        { t: 'list', items: [
          '<strong>Frontmatter：</strong>检查 title、date、category、summary、tags 是否齐全且类型正确。',
          '<strong>标题层级：</strong>保证只有一个 H1，H2、H3 不跳级，且每节标题能独立表达观点。',
          '<strong>摘要质量：</strong>控制摘要在 60–120 字之间，并提醒避免空泛的开场白。',
          '<strong>可引用性：</strong>统计段落长度，提示过长的段落拆分，方便被 AI 准确摘录。',
        ] },
        { t: 'code', lang: 'terminal', code: '$ npx geo-article-auditor content/posts/*.md\n\n✓ context-engineering.md    96/100\n✓ minimal-cobalt-ui.md      94/100\n⚠ weko-blog.md              82/100  summary 偏长（146 字）' },
        { t: 'callout', label: '设计原则', html: '工具只做机械、可判定的检查，不评价文笔与观点。它给出分数，但更重要的是指出「哪一条规则没通过、该怎么改」。' },
        { t: 'h2', c: '为什么值得较真' },
        { t: 'p', c: '面向 AI 搜索的优化，并不神秘。结构清晰、摘要准确、观点密度高的内容，本来就更容易被引用和转述。把这件事交给工具守住底线，写作者就可以把精力留给真正重要的部分：把问题想清楚，把话说明白。' },
      ],
    },
  ];

  const FEATURED_SLUGS = ['context-engineering', 'minimal-cobalt-ui', 'agent-workflow'];

  /* ========================================================================
     STATE
     ======================================================================== */
  const state = {
    filter: 'all',
    saved: new Set(),
    currentWork: 0,
    currentArticle: null,
    searchResults: [],
    searchActive: 0,
  };

  try {
    const raw = localStorage.getItem('weko-saved');
    if (raw) JSON.parse(raw).forEach((s) => { if (ARTICLES.some((a) => a.slug === s)) state.saved.add(s); });
  } catch (e) { /* storage unavailable — continue without saved list */ }

  const persistSaved = () => { try { localStorage.setItem('weko-saved', JSON.stringify(Array.from(state.saved))); } catch (e) {} };

  const icon = (name) => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;

  /* ========================================================================
     TOAST
     ======================================================================== */
  const toastEl = $('#toast');
  const toastText = $('#toastText');
  let toastTimer = null;
  function showToast(msg, iconName = 'i-check') {
    if (!toastEl) return;
    toastText.textContent = msg;
    const ic = $('.toast-icon use', toastEl);
    if (ic) ic.setAttribute('href', '#' + iconName);
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2400);
  }

  /* ========================================================================
     JOURNAL RENDERING
     ======================================================================== */
  const journalGrid = $('#journalGrid');
  const featuredWrap = $('#featuredWrap');
  const journalEmpty = $('#journalEmpty');
  const journalCount = $('#journalCount');
  const emptyText = $('#emptyText');

  const titleBreak = (t) => esc(t).replace('：', '：<br>');

  function cardTemplate(a, index) {
    const c = CATS[a.cat];
    const saved = state.saved.has(a.slug);
    return `
      <article class="post-card" data-article="${a.slug}" tabindex="0" role="button" style="animation-delay:${Math.min(index * 50, 300)}ms" aria-label="阅读：${esc(a.title)}">
        <div class="post-media">
          <img src="${a.cover}" alt="${esc(a.coverAlt || a.title)}" loading="lazy" style="object-position:${a.coverPos || 'center'}">
          <div class="post-chips">
            <span class="cat-chip"><i class="dot" style="--c:${c.color}"></i>${c.name}</span>
            <span class="ghost-chip">${a.kind}</span>
          </div>
          <button class="bookmark-btn ${saved ? 'is-saved' : ''}" type="button" data-save="${a.slug}" aria-label="${saved ? '取消收藏' : '收藏文章'}" aria-pressed="${saved}">
            ${icon(saved ? 'i-bookmark-fill' : 'i-bookmark')}
          </button>
        </div>
        <div class="post-body">
          <div class="post-meta"><span>${a.dateLabel}</span><i></i><span>${a.read} 分钟阅读</span></div>
          <h3>${titleBreak(a.title)}</h3>
          <p>${esc(a.excerpt)}</p>
          <div class="post-foot">
            <span class="post-foot-left"><span class="mini-avatar">w</span>Weko</span>
            <span class="post-arrow">${icon('i-arrow')}</span>
          </div>
        </div>
      </article>`;
  }

  function renderJournal() {
    const filter = state.filter;
    let list;
    if (filter === 'all') {
      featuredWrap.hidden = false;
      list = ARTICLES.filter((a) => !FEATURED_SLUGS.includes(a.slug));
    } else {
      featuredWrap.hidden = true;
      if (filter === 'saved') list = ARTICLES.filter((a) => state.saved.has(a.slug));
      else list = ARTICLES.filter((a) => a.cat === filter);
    }

    if (filter === 'saved' && list.length === 0) {
      journalGrid.hidden = true;
      journalGrid.innerHTML = '';
      journalEmpty.hidden = false;
      if (emptyText) emptyText.textContent = '点击文章卡片右上角的书签，把想读的内容先放进这里。';
      journalCount.textContent = '稍后阅读 · 0 篇';
      return;
    }

    journalEmpty.hidden = true;
    journalGrid.hidden = false;
    journalGrid.innerHTML = list.map((a, i) => cardTemplate(a, i)).join('');
    if (filter === 'all') journalCount.textContent = `正在展示 ${list.length} 篇文章`;
    else if (filter === 'saved') journalCount.textContent = `稍后阅读 · ${list.length} 篇`;
    else journalCount.textContent = `${CATS[filter].name} · 共 ${list.length} 篇`;
  }

  function setFilter(filter) {
    state.filter = filter;
    $$('#filterBar .filter').forEach((b) => {
      const on = b.dataset.filter === filter;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    renderJournal();
  }

  /* Bookmark sync */
  function updateReaderBookmarkUI() {
    if (state.currentArticle === null) return;
    const a = ARTICLES[state.currentArticle];
    const saved = state.saved.has(a.slug);
    const rb = $('#readerBookmark');
    if (rb) {
      rb.classList.toggle('is-saved', saved);
      rb.setAttribute('aria-pressed', String(saved));
      rb.setAttribute('aria-label', saved ? '取消收藏' : '收藏文章');
      rb.innerHTML = `${icon(saved ? 'i-bookmark-fill' : 'i-bookmark')}<span>${saved ? '已收藏' : '收藏'}</span>`;
    }
    const fb = $('[data-reader-save]', readerContent);
    if (fb) fb.innerHTML = `${icon(saved ? 'i-bookmark-fill' : 'i-bookmark')} ${saved ? '已收藏' : '收藏文章'}`;
  }

  function syncBookmarkUI() {
    $$('[data-save]').forEach((btn) => {
      const saved = state.saved.has(btn.dataset.save);
      btn.classList.toggle('is-saved', saved);
      btn.setAttribute('aria-pressed', String(saved));
      btn.setAttribute('aria-label', saved ? '取消收藏' : '收藏文章');
      btn.innerHTML = icon(saved ? 'i-bookmark-fill' : 'i-bookmark');
    });
    const sc = $('#savedCount');
    if (sc) sc.textContent = String(state.saved.size);
    updateReaderBookmarkUI();
  }

  function toggleSave(slug, silent = false) {
    if (!slug) return;
    const adding = !state.saved.has(slug);
    if (adding) state.saved.add(slug); else state.saved.delete(slug);
    persistSaved();
    if (state.filter === 'saved') renderJournal();
    syncBookmarkUI();
    if (!silent) showToast(adding ? '已加入稍后阅读' : '已从稍后阅读移除', adding ? 'i-bookmark-fill' : 'i-check');
  }

  /* ========================================================================
     READER
     ======================================================================== */
  const reader = $('#reader');
  const readerScroll = $('#readerScroll');
  const readerContent = $('#readerContent');
  const readerBar = $('#readerBar');
  const readerBookmark = $('#readerBookmark');

  function articleTemplate(a) {
    const c = CATS[a.cat];
    let h2n = 0;
    const blocks = a.body.map((b, idx) => {
      switch (b.t) {
        case 'p': return `<p${idx === 0 ? ' class="r-lead"' : ''}>${b.c}</p>`;
        case 'h2': {
          h2n += 1;
          return `<h2 id="sec-${h2n}"><span class="h-num">0${h2n}</span><span>${b.c}</span></h2>`;
        }
        case 'quote': return `<blockquote>${b.c}${b.cite ? `<cite>— ${b.cite}</cite>` : ''}</blockquote>`;
        case 'list': return `<ul>${b.items.map((it) => `<li>${it}</li>`).join('')}</ul>`;
        case 'callout': return `<div class="r-callout"><span class="co-label">${icon('i-spark')}${b.label || 'KEY TAKEAWAY'}</span><p>${b.html}</p></div>`;
        case 'code': return `<div class="r-code"><div class="r-code-head"><i></i><i></i><i></i><span>${esc(b.lang || 'code')}</span></div><pre><code>${esc(b.code)}</code></pre></div>`;
        default: return '';
      }
    }).join('');

    const h2s = a.body.filter((b) => b.t === 'h2');
    const toc = h2s.map((b, i) => `<button type="button" class="toc-link${i === 0 ? ' is-active' : ''}" data-toc="sec-${i + 1}">${String(i + 1).padStart(2, '0')} · ${b.c}</button>`).join('');
    const idx = ARTICLES.findIndex((x) => x.slug === a.slug);
    const next = ARTICLES[(idx + 1) % ARTICLES.length];
    const saved = state.saved.has(a.slug);
    const colonAt = a.title.indexOf('：');
    const titleHtml = colonAt === -1
      ? esc(a.title)
      : esc(a.title.slice(0, colonAt + 1)) + '<span class="title-tail">' + esc(a.title.slice(colonAt + 1)) + '</span>';

    return `
      <header class="reader-head">
        <div class="reader-chips">
          <span class="r-chip r-cat" style="--c:${c.color}"><i class="dot" style="--c:${c.color}"></i>${c.name}</span>
          <span class="r-chip">${a.kind}</span>
          <span class="r-chip">${a.dateLabel}</span>
        </div>
        <h1 id="readerTitle">${titleHtml}</h1>
        <p class="reader-deck">${esc(a.excerpt)}</p>
        <div class="reader-meta">
          <div class="reader-author"><span class="mini-avatar">w</span><div><strong>Weko</strong><span>独立构建者 · 写作者</span></div></div>
          <div class="reader-meta-stats"><span>${a.dateLong || a.dateLabel}</span><span>${a.read} 分钟阅读</span><span>约 ${a.words || '3,000'} 字</span></div>
        </div>
      </header>
      <figure class="reader-cover">
        <img src="${a.cover}" alt="${esc(a.coverAlt || a.title)}" style="object-position:${a.coverPos || 'center'}">
        <figcaption>${a.caption || '图 / 记录于构建与阅读之间'}</figcaption>
      </figure>
      <div class="reader-body">
        <aside class="reader-toc" aria-label="文章目录">
          <span class="toc-label">CONTENTS / 目录</span>
          ${toc}
        </aside>
        <div class="reader-main">
          <div class="reader-prose">${blocks}</div>
          <footer class="reader-end">
            <div class="reader-tags">${a.tags.map((t) => `<span># ${esc(t)}</span>`).join('')}</div>
            <div class="reader-end-row">
              <span class="reader-end-note">感谢读到这里。如果这篇文章对你有帮助，欢迎分享给同样在构建的人。</span>
              <div class="reader-end-btns">
                <button type="button" class="btn-text" data-reader-copy>${icon('i-share')} 复制链接</button>
                <button type="button" class="btn-text" data-reader-save>${icon(saved ? 'i-bookmark-fill' : 'i-bookmark')} ${saved ? '已收藏' : '收藏文章'}</button>
              </div>
            </div>
            <button type="button" class="next-card" data-next="${next.slug}">
              <span><small>下一篇 · Next essay</small><strong>${esc(next.title)}</strong></span>
              <span class="next-orb">${icon('i-arrow')}</span>
            </button>
          </footer>
        </div>
      </div>
      <div class="reader-foot-note">WEKO / JOURNAL — 写于真实实践之后</div>`;
  }

  function hideReaderUI() {
    if (!reader) return;
    reader.hidden = true;
    state.currentArticle = null;
    document.body.classList.remove('is-locked');
  }

  function histPush(state, url) {
    try { history.pushState(state, '', url); return true; } catch (e) { return false; }
  }
  function histReplace(state, url) {
    try { history.replaceState(state, '', url); return true; } catch (e) { return false; }
  }

  function closeReader() {
    if (!reader || reader.hidden) return;
    hideReaderUI();
    if (location.hash.indexOf('#read/') === 0) {
      if (history.state && history.state.readerApp) history.back();
      else if (!histReplace(null, location.pathname + location.search)) {
        try { location.hash = ''; } catch (e) {}
      }
    }
  }

  function openReader(slug, opts = {}) {
    const idx = ARTICLES.findIndex((a) => a.slug === slug);
    if (idx < 0 || !reader) return;
    const cfg = typeof opts === 'boolean' ? { push: opts } : opts;
    const { push = true, replace = false, fromPop = false } = cfg;
    state.currentArticle = idx;
    const a = ARTICLES[idx];
    readerContent.innerHTML = articleTemplate(a);
    reader.hidden = false;
    document.body.classList.add('is-locked');
    closeSearch(true);
    closeMobileMenu(true);
    readerScroll.scrollTop = 0;
    readerBar.style.width = '0%';
    updateReaderBookmarkUI();
    if (!fromPop) {
      const hash = '#read/' + slug;
      if (replace) histReplace(Object.assign({}, history.state || {}, { readerApp: true }), hash);
      else if (push) {
        if (!histPush({ readerApp: true }, hash)) { try { location.hash = hash; } catch (e) {} }
      } else if (location.hash.indexOf('#read/') !== 0) histReplace({ readerApp: true }, hash);
    }
    requestAnimationFrame(() => {
      const closeBtn = $('#readerClose');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    });
  }

  function readerScrollToId(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const top = target.getBoundingClientRect().top - readerScroll.getBoundingClientRect().top + readerScroll.scrollTop - 84;
    readerScroll.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function onReaderScroll() {
    if (reader.hidden) return;
    const max = readerScroll.scrollHeight - readerScroll.clientHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, readerScroll.scrollTop / max)) : 0;
    readerBar.style.width = (p * 100).toFixed(2) + '%';
    const heads = $$('h2[id]', readerContent);
    if (!heads.length) return;
    const scrollRect = readerScroll.getBoundingClientRect();
    let activeId = heads[0].id;
    for (const h of heads) {
      const rel = h.getBoundingClientRect().top - scrollRect.top;
      if (rel <= 150) activeId = h.id;
    }
    if (max > 0 && readerScroll.scrollTop >= max - 6) activeId = heads[heads.length - 1].id;
    $$('.toc-link', readerContent).forEach((b) => b.classList.toggle('is-active', b.dataset.toc === activeId));
  }

  function copyShareLink() {
    if (state.currentArticle === null) return;
    const slug = ARTICLES[state.currentArticle].slug;
    const url = location.href.split('#')[0] + '#read/' + slug;
    const done = () => showToast('链接已复制，去分享给朋友吧', 'i-share');
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(done).catch(() => fallbackCopy(url, done));
    } else fallbackCopy(url, done);
  }

  function fallbackCopy(text, cb) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); cb();
    } catch (e) { showToast('复制失败，请手动复制地址栏链接', 'i-close'); }
  }

  if (reader) {
    readerScroll.addEventListener('scroll', onReaderScroll, { passive: true });
    $('#readerClose').addEventListener('click', closeReader);
    $('#readerBack').addEventListener('click', closeReader);
    readerBookmark.addEventListener('click', () => {
      if (state.currentArticle === null) return;
      toggleSave(ARTICLES[state.currentArticle].slug);
    });
    $('#readerShare').addEventListener('click', copyShareLink);
    readerContent.addEventListener('click', (e) => {
      const toc = e.target.closest('[data-toc]');
      if (toc) { readerScrollToId(toc.dataset.toc); return; }
      if (e.target.closest('[data-reader-copy]')) { copyShareLink(); return; }
      if (e.target.closest('[data-reader-save]')) {
        if (state.currentArticle !== null) toggleSave(ARTICLES[state.currentArticle].slug);
        return;
      }
      const next = e.target.closest('[data-next]');
      if (next) { openReader(next.dataset.next, { replace: true }); return; }
    });
  }

  /* ========================================================================
     WORK SHOWCASE
     ======================================================================== */
  const workCards = $$('.work-card');
  const workPreviews = $$('.work-preview');
  const workIndex = $('#workIndex');
  const workLabel = $('#workLabel');
  const workSub = $('#workSub');
  const workProgressBar = $('#workProgressBar');

  function selectWork(i) {
    const n = WORKS.length;
    state.currentWork = ((i % n) + n) % n;
    const w = WORKS[state.currentWork];
    workCards.forEach((c, idx) => {
      const on = idx === state.currentWork;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    workPreviews.forEach((p, idx) => p.classList.toggle('is-active', idx === state.currentWork));
    if (workIndex) workIndex.textContent = String(state.currentWork + 1).padStart(2, '0');
    if (workLabel) workLabel.textContent = w.label;
    if (workSub) workSub.textContent = w.sub;
    if (workProgressBar) workProgressBar.style.width = (((state.currentWork + 1) / n) * 100).toFixed(2) + '%';
  }

  workCards.forEach((card, idx) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.wc-link')) return;
      selectWork(idx);
    });
    card.addEventListener('mouseenter', () => { if (window.matchMedia('(hover: hover)').matches) selectWork(idx); });
  });
  const workPrev = $('#workPrev');
  const workNext = $('#workNext');
  if (workPrev) workPrev.addEventListener('click', () => selectWork(state.currentWork - 1));
  if (workNext) workNext.addEventListener('click', () => selectWork(state.currentWork + 1));

  /* ========================================================================
     HERO WINDOW TABS + TYPEWRITER
     ======================================================================== */
  const winTabs = $('#winTabs');
  const winCanvas = $('#winCanvas');
  const agentTyping = $('#agentTyping');
  const agentStatus = $('#agentStatus');

  const PROMPTS = [
    '把第 014 期封面重新排版…',
    '为这篇长文拟三个更克制的标题…',
    '整理知识图谱里的 Agent 分支…',
  ];
  let typingTimer = null;
  let typingToken = 0;

  function setAgentStatus(text, done) {
    if (!agentStatus) return;
    agentStatus.classList.toggle('is-done', !!done);
    const span = $('span', agentStatus);
    if (span) span.textContent = text;
  }

  function clearTyping() {
    clearTimeout(typingTimer);
    typingToken += 1;
  }

  function startTypewriter() {
    clearTyping();
    if (!agentTyping) return;
    if (reduceMotion) {
      agentTyping.textContent = PROMPTS[0];
      setAgentStatus('Ready', true);
      return;
    }
    const token = typingToken;
    let pi = 0;
    const run = () => {
      if (token !== typingToken) return;
      const full = PROMPTS[pi];
      let pos = 0;
      setAgentStatus('Thinking…', false);
      const typeStep = () => {
        if (token !== typingToken) return;
        pos += 1;
        agentTyping.textContent = full.slice(0, pos);
        if (pos < full.length) typingTimer = setTimeout(typeStep, 42 + Math.random() * 38);
        else {
          typingTimer = setTimeout(() => {
            if (token !== typingToken) return;
            setAgentStatus('Done', true);
            typingTimer = setTimeout(() => {
              if (token !== typingToken) return;
              setAgentStatus('Thinking…', false);
              const eraseStep = () => {
                if (token !== typingToken) return;
                pos -= 1;
                agentTyping.textContent = full.slice(0, Math.max(0, pos));
                if (pos > 0) typingTimer = setTimeout(eraseStep, 18);
                else { pi = (pi + 1) % PROMPTS.length; typingTimer = setTimeout(run, 380); }
              };
              eraseStep();
            }, 1700);
          }, 950);
        }
      };
      typeStep();
    };
    run();
  }

  function setHeroMode(mode) {
    if (!winCanvas) return;
    winCanvas.dataset.mode = mode;
    $$('button', winTabs).forEach((b) => {
      const on = b.dataset.mode === mode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    clearTyping();
    if (mode === 'canvas') {
      startTypewriter();
    } else if (mode === 'reader') {
      agentTyping.textContent = '专注阅读模式 · 点击封面打开文章';
      setAgentStatus('Reader', true);
    } else if (mode === 'graph') {
      agentTyping.textContent = '梳理知识图谱中的 Agent 分支与反向链接…';
      setAgentStatus('Mapping…', false);
    }
  }
  if (winTabs) {
    winTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-mode]');
      if (btn) setHeroMode(btn.dataset.mode);
    });
  }

  /* Hero spotlight + window parallax */
  const hero = $('.hero');
  const heroWindow = $('#heroWindow');
  const artboards = $('#artboards');
  if (hero && heroWindow && !reduceMotion) {
    let raf = null;
    let lastX = 0, lastY = 0;
    const apply = () => {
      raf = null;
      const r = hero.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (lastX - r.left) / r.width));
      const py = Math.min(1, Math.max(0, (lastY - r.top) / Math.max(1, r.height)));
      hero.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      hero.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      const rw = heroWindow.getBoundingClientRect();
      if (lastY >= rw.top - 60 && lastY <= rw.bottom + 60) {
        const dw = (lastX - (rw.left + rw.width / 2)) / rw.width;
        const dh = (lastY - (rw.top + rw.height / 2)) / rw.height;
        heroWindow.style.transform = `perspective(1800px) rotateX(${(-dh * 1.1).toFixed(2)}deg) rotateY(${(dw * 1.4).toFixed(2)}deg)`;
        if (artboards) artboards.style.transform = `translate(${(-dw * 9).toFixed(1)}px, ${(-dh * 7).toFixed(1)}px)`;
      } else {
        heroWindow.style.transform = '';
        if (artboards) artboards.style.transform = '';
      }
    };
    hero.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      lastX = e.clientX; lastY = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
    hero.addEventListener('pointerleave', () => {
      heroWindow.style.transform = '';
      if (artboards) artboards.style.transform = '';
    });
  }

  /* ========================================================================
     STARFIELD
     ======================================================================== */
  function initStars(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = 0, h = 0, dpr = 1;
    let stars = [];
    let raf = null, running = false, visible = true;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width); h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(130, Math.max(28, Math.round((w * h) / 11000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.82,
        r: Math.random() * 1.15 + 0.25,
        a: Math.random() * 0.5 + 0.16,
        sp: Math.random() * 0.1 + 0.02,
        drift: (Math.random() - 0.5) * 0.06,
        ph: Math.random() * Math.PI * 2,
      }));
    }

    function paint(t) {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        if (!reduceMotion) {
          s.y -= s.sp; s.x += s.drift;
          if (s.y < -4) { s.y = h * 0.82 + 4; s.x = Math.random() * w; }
          if (s.x < -4) s.x = w + 4; else if (s.x > w + 4) s.x = -4;
        }
        const tw = s.a * (0.55 + 0.45 * Math.sin(t * 0.0011 + s.ph));
        ctx.beginPath();
        ctx.fillStyle = `rgba(208,222,255,${tw.toFixed(3)})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r > 1.05) {
          ctx.beginPath();
          ctx.fillStyle = `rgba(140,172,255,${(tw * 0.11).toFixed(3)})`;
          ctx.arc(s.x, s.y, s.r * 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function loop(t) {
      paint(t);
      if (running) raf = requestAnimationFrame(loop);
    }
    function start() {
      if (running || reduceMotion || !visible) return;
      running = true; raf = requestAnimationFrame(loop);
    }
    function stop() {
      running = false; if (raf) cancelAnimationFrame(raf); raf = null;
    }

    resize();
    paint(0);
    if (reduceMotion) return;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        if (visible) start(); else stop();
      }, { threshold: 0.02 }).observe(canvas);
    } else start();
    let rz = null;
    window.addEventListener('resize', () => {
      clearTimeout(rz);
      rz = setTimeout(() => { resize(); if (!running) paint(0); }, 160);
    });
  }
  initStars($('#starCanvas'));
  initStars($('#connectStars'));

  /* ========================================================================
     SEARCH
     ======================================================================== */
  const searchOverlay = $('#searchOverlay');
  const searchInput = $('#searchInput');
  const searchResultsEl = $('#searchResults');
  let searchData = [];

  function buildSearchIndex() {
    const items = [];
    const sections = [
      { title: '工作方法 · Method', desc: '四步工作循环：调研、定位、原型、沉淀', target: '#method' },
      { title: '精选作品 · Selected Work', desc: '三个正在运行的项目与设计系统实践', target: '#work' },
      { title: '工具系统 · Tools & Systems', desc: '自研的六件工具与收录体系', target: '#tools' },
      { title: '专栏文章 · Journal', desc: '原创博客、海外精读与工具笔记', target: '#journal' },
      { title: '关于与订阅 · About', desc: '联系 Weko，订阅每周信号', target: '#about' },
    ];
    sections.forEach((s) => items.push({
      type: '页面', icon: 'i-arrow', title: s.title, desc: s.desc, group: 'section',
      keywords: s.title + ' ' + s.desc,
      action: () => { closeSearch(); scrollToSelector(s.target); },
    }));
    ARTICLES.forEach((a) => items.push({
      type: '文章', icon: 'i-file', title: a.title, desc: `${CATS[a.cat].name} · ${a.kind} · ${a.read} 分钟阅读`, group: 'article',
      keywords: `${a.title} ${a.excerpt} ${a.tags.join(' ')} ${CATS[a.cat].name} ${a.kind} ${CATS[a.cat].en}`,
      action: () => { closeSearch(true); openReader(a.slug); },
    }));
    WORKS.forEach((w, i) => items.push({
      type: '作品', icon: 'i-layers', title: w.title, desc: w.sub + ' · ' + w.tags.join(' / '), group: 'work',
      keywords: `${w.title} ${w.desc} ${w.tags.join(' ')} ${w.sub}`,
      action: () => { closeSearch(); selectWork(i); scrollToSelector('#work'); },
    }));
    TOOL_INDEX.forEach((t) => items.push({
      type: '工具', icon: 'i-grid', title: t.title, desc: t.desc, group: 'tool',
      keywords: `${t.title} ${t.desc} 工具`,
      action: () => { closeSearch(); scrollToSelector('#tools'); flashToolCard(t.match); },
    }));
    searchData = items;
  }

  function scrollToSelector(sel) {
    const el = document.querySelector(sel);
    if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function flashToolCard(match) {
    const card = $$('.tool-card').find((c) => {
      const h = $('h3', c);
      return h && h.textContent.trim() === match;
    });
    if (!card) return;
    card.classList.add('is-pulse');
    setTimeout(() => card.classList.remove('is-pulse'), 2000);
  }

  function searchItemHTML(item, i) {
    return `
      <button type="button" class="search-item${i === state.searchActive ? ' is-active' : ''}" data-si="${i}" role="option">
        <span class="si-icon">${icon(item.icon)}</span>
        <span class="si-copy"><strong>${esc(item.title)}</strong><span>${esc(item.desc)}</span></span>
        <span class="si-type">${item.type}</span>
        <span class="si-enter">${icon('i-arrow')}</span>
      </button>`;
  }

  function renderSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      const quick = ['Context Engineering', 'Agent 工作流', 'Minimal Cobalt', '模型选型'];
      const featured = ['context-engineering', 'agent-workflow', 'minimal-cobalt-ui', 'model-selection'].map((slug) => {
        const a = ARTICLES.find((x) => x.slug === slug);
        return searchData.find((d) => d.group === 'article' && d.title === a.title);
      });
      state.searchResults = [];
      searchResultsEl.innerHTML = `
        <div class="search-group-label">快速入口</div>
        <div class="search-quick">${quick.map((t) => `<button type="button" data-quick="${esc(t)}">${esc(t)}</button>`).join('')}</div>
        <div class="search-group-label">热门文章</div>
        ${featured.map((item, i) => { state.searchResults.push(item); return searchItemHTML(item, i); }).join('')}`;
      state.searchActive = 0;
      return;
    }

    const terms = q.split(/\s+/).filter(Boolean);
    const matched = searchData.filter((item) => {
      const hay = (item.title + ' ' + item.desc + ' ' + item.keywords).toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
    matched.sort((a, b) => {
      const at = a.title.toLowerCase().includes(terms[0]) ? 0 : 1;
      const bt = b.title.toLowerCase().includes(terms[0]) ? 0 : 1;
      return at - bt;
    });
    state.searchResults = matched.slice(0, 9);
    state.searchActive = 0;
    if (!state.searchResults.length) {
      searchResultsEl.innerHTML = `<div class="search-empty"><strong>没有找到「${esc(query.trim())}」</strong>试试「Agent」「Context」「设计」或「模型选型」这些关键词。</div>`;
      return;
    }
    const groups = [
      ['article', '文章 · ESSAYS'],
      ['work', '作品 · WORKS'],
      ['tool', '工具 · TOOLS'],
      ['section', '页面 · PAGES'],
    ];
    let html = '';
    let running = 0;
    groups.forEach(([g, label]) => {
      const list = state.searchResults.map((item, idx) => ({ item, idx })).filter((x) => x.item.group === g);
      if (!list.length) return;
      html += `<div class="search-group-label">${label}</div>`;
      html += list.map((x) => searchItemHTML(x.item, x.idx)).join('');
      running += list.length;
    });
    searchResultsEl.innerHTML = html;
  }

  function updateSearchActive(scrollIntoView = true) {
    $$('.search-item', searchResultsEl).forEach((el) => el.classList.toggle('is-active', Number(el.dataset.si) === state.searchActive));
    if (scrollIntoView) {
      const active = $('.search-item.is-active', searchResultsEl);
      if (active) active.scrollIntoView({ block: 'nearest' });
    }
  }

  function openSearch() {
    if (!searchOverlay) return;
    searchOverlay.hidden = false;
    document.body.classList.add('is-locked');
    searchInput.value = '';
    renderSearch('');
    setTimeout(() => searchInput.focus(), 30);
  }

  function closeSearch(keepLock = false) {
    if (!searchOverlay || searchOverlay.hidden) return;
    searchOverlay.hidden = true;
    if (!keepLock && (!reader || reader.hidden)) document.body.classList.remove('is-locked');
  }

  function triggerSearchResult(idx) {
    const item = state.searchResults[idx];
    if (item && typeof item.action === 'function') item.action();
  }

  buildSearchIndex();
  $('#searchOpen')?.addEventListener('click', openSearch);
  $('#mobileSearch')?.addEventListener('click', () => { closeMobileMenu(true); openSearch(); });
  $('#searchClose')?.addEventListener('click', () => closeSearch());
  searchOverlay?.addEventListener('click', (e) => {
    if (e.target === searchOverlay) { closeSearch(); return; }
    const quick = e.target.closest('[data-quick]');
    if (quick) {
      searchInput.value = quick.dataset.quick;
      renderSearch(searchInput.value);
      searchInput.focus();
      return;
    }
    const item = e.target.closest('[data-si]');
    if (item) triggerSearchResult(Number(item.dataset.si));
  });
  searchResultsEl?.addEventListener('mousemove', (e) => {
    const item = e.target.closest('[data-si]');
    if (!item) return;
    const idx = Number(item.dataset.si);
    if (idx !== state.searchActive) { state.searchActive = idx; updateSearchActive(false); }
  });
  searchInput?.addEventListener('input', () => {
    renderSearch(searchInput.value);
  });
  searchInput?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!state.searchResults.length) return;
      e.preventDefault();
      const dir = e.key === 'ArrowDown' ? 1 : -1;
      state.searchActive = (state.searchActive + dir + state.searchResults.length) % state.searchResults.length;
      updateSearchActive(true);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (state.searchResults.length) triggerSearchResult(state.searchActive);
    }
  });

  /* ========================================================================
     NAVIGATION / RAIL / SCROLL PROGRESS
     ======================================================================== */
  const nav = $('#nav');
  const scrollBar = $('#scrollBar');
  const toTop = $('#toTop');
  const toTopRing = $('#toTopRing');
  const navSections = $$('main [data-nav]');
  const railItems = $$('.rail-item');
  const navLinks = $$('.nav-links a');
  const RAIL_IDS = ['top', 'method', 'work', 'tools', 'journal', 'about'];
  const RING_LEN = 131.95;
  let scrollRaf = null;

  function updateScrollUI() {
    scrollRaf = null;
    const y = window.scrollY || window.pageYOffset || 0;
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, y / max));

    if (scrollBar) scrollBar.style.width = (p * 100).toFixed(2) + '%';
    if (toTopRing) toTopRing.style.strokeDashoffset = String(RING_LEN * (1 - p));
    if (toTop) toTop.classList.toggle('is-visible', y > 620);
    if (nav) nav.classList.toggle('is-scrolled', y > 24);

    let theme = 'dark';
    for (const s of navSections) {
      const r = s.getBoundingClientRect();
      if (r.top <= 100) theme = s.dataset.nav || theme;
    }
    if (nav) nav.dataset.theme = theme;
    document.body.dataset.nav = theme;

    let active = 'top';
    const line = window.innerHeight * 0.42;
    for (const id of RAIL_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (r.top <= line) active = id;
    }
    railItems.forEach((a) => {
      const on = a.dataset.rail === active;
      a.classList.toggle('is-active', on);
    });
    navLinks.forEach((a) => {
      const id = (a.getAttribute('href') || '').slice(1);
      a.classList.toggle('is-active', id === active && active !== 'top' && active !== 'about');
    });
  }

  function requestScrollUI() {
    if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScrollUI);
  }
  window.addEventListener('scroll', requestScrollUI, { passive: true });
  window.addEventListener('resize', requestScrollUI);
  updateScrollUI();

  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  $('#footerTop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  $$('a[href="#subscribe"]').forEach((a) => a.addEventListener('click', () => {
    setTimeout(() => { const em = $('#subscribeEmail'); if (em) em.focus({ preventScroll: true }); }, 650);
  }));

  /* ========================================================================
     MOBILE MENU
     ======================================================================== */
  const mobileToggle = $('#mobileToggle');
  const mobileMenu = $('#mobileMenu');

  function closeMobileMenu(silent = false) {
    if (!mobileMenu || !mobileMenu.classList.contains('is-open')) return;
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    if (mobileToggle) { mobileToggle.classList.remove('is-open'); mobileToggle.setAttribute('aria-expanded', 'false'); mobileToggle.setAttribute('aria-label', '打开菜单'); }
    if (!silent && (!reader || reader.hidden) && (!searchOverlay || searchOverlay.hidden)) document.body.classList.remove('is-locked');
  }
  function openMobileMenu() {
    if (!mobileMenu) return;
    closeSearch(true);
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    if (mobileToggle) { mobileToggle.classList.add('is-open'); mobileToggle.setAttribute('aria-expanded', 'true'); mobileToggle.setAttribute('aria-label', '关闭菜单'); }
    document.body.classList.add('is-locked');
  }
  mobileToggle?.addEventListener('click', () => {
    if (mobileMenu.classList.contains('is-open')) closeMobileMenu(); else openMobileMenu();
  });
  $$('a', mobileMenu).forEach((a) => a.addEventListener('click', () => closeMobileMenu()));

  /* ========================================================================
     FILTERS / FOOTER JUMPS / JOURNAL BUTTONS
     ======================================================================== */
  $('#filterBar')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter');
    if (!btn) return;
    setFilter(btn.dataset.filter);
  });
  $('#emptyReset')?.addEventListener('click', () => setFilter('all'));
  $('#journalAllBtn')?.addEventListener('click', () => {
    setFilter('all');
    const target = featuredWrap && !featuredWrap.hidden ? featuredWrap : $('#filterBar');
    if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  });
  $$('[data-filter-jump]').forEach((el) => el.addEventListener('click', () => {
    setFilter(el.dataset.filterJump);
    const grid = $('#filterBar');
    if (grid) setTimeout(() => grid.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }), 30);
  }));
  $$('[data-work-jump]').forEach((el) => el.addEventListener('click', () => {
    selectWork(Number(el.dataset.workJump) || 0);
  }));

  /* ========================================================================
     GLOBAL CLICK / KEYBOARD DELEGATION
     ======================================================================== */
  document.addEventListener('click', (e) => {
    const saveBtn = e.target.closest('[data-save]');
    if (saveBtn) {
      e.preventDefault();
      e.stopPropagation();
      toggleSave(saveBtn.dataset.save);
      return;
    }
    const art = e.target.closest('[data-article]');
    if (art) {
      e.preventDefault();
      openReader(art.dataset.article);
    }
  });

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable);

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchOverlay && !searchOverlay.hidden) closeSearch(); else openSearch();
      return;
    }
    if (e.key === '/' && !typing && (!searchOverlay || searchOverlay.hidden) && (!reader || reader.hidden)) {
      e.preventDefault();
      openSearch();
      return;
    }
    if (e.key === 'Escape') {
      if (searchOverlay && !searchOverlay.hidden) { closeSearch(); return; }
      if (reader && !reader.hidden) { closeReader(); return; }
      if (mobileMenu && mobileMenu.classList.contains('is-open')) { closeMobileMenu(); return; }
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.matches) {
      const t = e.target;
      if (t.matches('.work-card')) {
        e.preventDefault();
        const idx = workCards.indexOf(t);
        if (idx >= 0) selectWork(idx);
      } else if (t.matches('[data-article][role="button"]')) {
        e.preventDefault();
        openReader(t.dataset.article);
      }
    }
  });

  /* Browser back / forward for reader */
  window.addEventListener('popstate', () => {
    const m = location.hash.match(/^#read\/(.+)$/);
    if (m) openReader(decodeURIComponent(m[1]), { fromPop: true });
    else if (reader && !reader.hidden) hideReaderUI();
  });

  /* ========================================================================
     SUBSCRIBE FORM
     ======================================================================== */
  const subscribeForm = $('#subscribeForm');
  if (subscribeForm) {
    const emailInput = $('#subscribeEmail');
    const hint = $('#subscribeHint');
    const defaultHint = hint ? hint.textContent : '';
    const successBox = $('.subscribe-success', subscribeForm);
    const successEmail = $('#subscribedEmail');
    subscribeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (emailInput.value || '').trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
      if (!valid) {
        subscribeForm.classList.remove('is-success');
        subscribeForm.classList.add('is-error');
        if (hint) hint.textContent = '请输入有效的邮箱地址，例如 name@example.com';
        emailInput.focus();
        setTimeout(() => subscribeForm.classList.remove('is-error'), 480);
        return;
      }
      subscribeForm.classList.remove('is-error');
      subscribeForm.classList.add('is-success');
      if (successEmail) successEmail.textContent = val;
      if (successBox) successBox.style.display = 'flex';
      if (hint) { hint.textContent = defaultHint; hint.style.display = 'none'; }
      showToast('订阅成功，下一封信号很快寄出', 'i-mail');
      try { localStorage.setItem('weko-subscribed', val); } catch (err) {}
    });
    emailInput?.addEventListener('input', () => {
      if (subscribeForm.classList.contains('is-error')) {
        subscribeForm.classList.remove('is-error');
        if (hint) hint.textContent = defaultHint;
      }
    });
  }

  /* ========================================================================
     LIVE CLOCK (Asia/Shanghai)
     ======================================================================== */
  const heroDate = $('#heroDate');
  const heroTime = $('#heroTime');
  function updateClock() {
    if (!heroTime) return;
    try {
      const now = new Date();
      const time = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', hour12: false }).format(now);
      const date = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Shanghai', month: 'short', day: '2-digit' }).format(now).toUpperCase();
      heroTime.textContent = time;
      if (heroDate) heroDate.textContent = `SHANGHAI · ${date}`;
    } catch (e) {
      heroTime.textContent = 'UTC+8';
    }
  }
  updateClock();
  setInterval(updateClock, 20000);

  /* ========================================================================
     REVEAL + COUNTERS
     ======================================================================== */
  const revealEls = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('in'));
  } else {
    const revealIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          revealIO.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => revealIO.observe(el));
  }

  const counters = $$('.count');
  function animateCount(el) {
    const target = Number(el.dataset.target) || 0;
    const pad = Number(el.dataset.pad) || 0;
    const format = (v) => pad ? String(v).padStart(pad, '0') : String(v);
    if (reduceMotion) { el.textContent = format(target); return; }
    const dur = 1500;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = format(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick); else el.textContent = format(target);
    };
    requestAnimationFrame(tick);
  }
  const setCountFinal = (el) => {
    el.textContent = Number(el.dataset.pad)
      ? String(el.dataset.target).padStart(Number(el.dataset.pad), '0')
      : el.dataset.target;
  };
  if (reduceMotion || !('IntersectionObserver' in window)) {
    counters.forEach(setCountFinal);
  } else {
    const countIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { animateCount(en.target); countIO.unobserve(en.target); }
      });
    }, { threshold: 0.55 });
    counters.forEach((c) => countIO.observe(c));
  }

  /* ========================================================================
     INIT
     ======================================================================== */
  renderJournal();
  syncBookmarkUI();
  selectWork(0);
  startTypewriter();
  updateScrollUI();

  /* Deep link: #read/<slug> */
  (function handleInitialHash() {
    const m = location.hash.match(/^#read\/(.+)$/);
    if (m) {
      const slug = decodeURIComponent(m[1]);
      if (ARTICLES.some((a) => a.slug === slug)) openReader(slug, { push: false });
    }
  })();
})();

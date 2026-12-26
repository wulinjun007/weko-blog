# WEKO — 把好奇心做成作品

一个融合 **Elyx 式暗色精密视觉** 与 **WEKO 个人知识库内容结构** 的博客网站。全站使用原生 HTML / CSS / JavaScript 构建，无任何运行时依赖，字体与图片均已本地化。

- **在线访问**：https://wulinjun007.github.io/weko-blog/
- **源码仓库**：https://github.com/wulinjun007/weko-blog
- **网站合集条目**：https://wulinjun007.github.io/wulinjun007/ （「AI 与工作流」分类）

## 快速开始

直接双击打开 `index.html` 即可（字体已内嵌，离线也能保持完整排版）；也可以在当前目录启动本地静态服务器：

```bash
python3 -m http.server 8765
# 打开 http://127.0.0.1:8765/
```

## 部署方式

仓库已开启 **GitHub Pages**（`main` 分支根目录 / Legacy 构建）。推送到 `main` 后 GitHub 会自动重新发布，通常 1–2 分钟内生效：

```bash
git add -A && git commit -m "Update content" && git push
```

`.nojekyll` 用于跳过 Jekyll 处理，保证静态资源原样发布。

## 目录结构

```
.
├── index.html              # 单页博客主文件（语义化结构 + 全部内联 SVG 插画 + SEO / OG / JSON-LD）
├── assets/
│   ├── css/style.css       # 完整视觉系统、动效、响应式与内嵌字体
│   ├── js/app.js           # 12 篇文章数据 + 全部交互逻辑
│   ├── fonts/              # 字体源文件（已同时以 Base64 内嵌进 style.css）
│   └── img/                # 本地化氛围图片与晨雾渐变层
├── rss.xml                 # RSS 2.0 订阅源
├── llms.txt                # 面向大模型 / AI 搜索的结构化站点索引
├── sitemap.xml             # 站点地图
├── robots.txt              # 爬虫规则
├── .nojekyll               # 跳过 GitHub Pages 的 Jekyll 处理
└── .gitignore
```

## 页面结构

1. **Hero** — 黑曜石点阵 + 星野 Canvas + 晨雾极光；大字号宣言；可交互的 `weko / knowledge-os` 产品窗口（Canvas / Reader / Graph 三种视图、AI 提示词打字机、协作光标、视差倾斜）
2. **Method / 工作方法** — 四步循环：调研 → 定位 → 原型 → 沉淀，配四幅原创 SVG 线稿插画
3. **Selected Work / 精选实践** — 三个项目卡片与实时切换的项目预览舞台（知识系统 / 设计规范 / Agent 工作流）
4. **Tools & Systems / 工具系统** — 6 件自研工具的 Bento 卡片，每张卡片可打开对应的拆解文章
5. **Journal / 专栏文章** — 头条 + 编辑精选 + 12 篇分类文章，支持分类筛选、稍后阅读与完整阅读器
6. **Stats / 一些数字** — 滚动触发的数字动画与信号波形
7. **Connect / 关于与订阅** — 地球夜景、轨道线与极光背景；邮箱订阅表单、GitHub / RSS / llms.txt 入口
8. **Footer** — 站点地图式导航与巨型 `weko` 水印

## 主要交互

- **沉浸式阅读器**：12 篇完整文章、自动目录、阅读进度、首字下沉、收藏、复制链接、下一篇；支持 `#read/<slug>` 深链与浏览器前进/后退
- **全站搜索**：点击「搜索」或按 `⌘K` / `Ctrl+K` / `/`，可检索文章、作品、工具与页面，支持 `↑` `↓` `↵` `esc`
- **稍后阅读**：文章书签存入 `localStorage`，筛选栏可查看收藏列表
- **作品 showcases**：悬停或点击右侧卡片切换左侧预览；`阅读拆解` 直接打开对应文章
- **订阅表单**：邮箱校验、错误提示与成功状态（纯前端演示，未接入邮件服务）
- **导航细节**：随明暗章节自动切换的玻璃导航、左侧章节刻度、顶部阅读进度、环形回到顶部
- **完整响应式**：从 320px 到 1920px+ 均无横向溢出；移动端配备全屏菜单
- **无障碍与动效**：键盘可操作、可见焦点样式、`prefers-reduced-motion` 降级

## 自定义指南

- **替换内容**：文章、作品与工具索引集中在 `assets/js/app.js` 顶部的 `ARTICLES` / `WORKS` / `TOOL_INDEX`；首页静态卡片（头条、精选、作品列表、工具卡片）需同步修改 `index.html`
- **更换域名**：当前 canonical / OG / JSON-LD 与 `rss.xml`、`llms.txt`、`sitemap.xml`、`robots.txt` 均指向 `https://wulinjun007.github.io/weko-blog/`。若绑定自定义域名，请全局替换这些位置的网址
- **接入真实订阅**：在 `assets/js/app.js` 的 `subscribeForm` 提交处理中替换为你的邮件服务 API
- **联系邮箱**：`index.html` 中的 `hello@weko.blog` 仍为占位邮箱，可替换为你的真实邮箱
- **配色**：全部 Design Token 位于 `assets/css/style.css` 顶部的 `:root`（核心：Cobalt `#2444E5`、Paper `#F6F5F1`、Ink `#0F1116`）
- **社交链接**：GitHub 链接已指向 `https://github.com/wulinjun007`

## 说明

- 字体通过 Google Fonts CSS 获取（均为 SIL Open Font License），原始 WOFF2 保存在 `assets/fonts/`，CSS 中以内嵌 Base64 形式加载，因此双击 `index.html` 离线打开也能保持完整排版；图片素材来自 Unsplash，已下载压缩并保存至 `assets/img/`
- `rss.xml`、`llms.txt`、`sitemap.xml`、`robots.txt` 均使用正式 GitHub Pages 地址；站点为纯静态站，订阅表单不收集或上传任何数据
- 参考站仅用于视觉与结构研究，页面内的视觉资产、插画、文案与文章均为本项目原创

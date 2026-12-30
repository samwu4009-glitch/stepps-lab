# STEPPS Engine · 传播文案实验室

一个用于分析社交文案传播特征，并将同一核心观点改写成五种平台语态的工具。

## 理论依据：STEPPS

网站依据 Jonah Berger 在《疯传》（*Contagious: Why Things Catch On*）中提出的 STEPPS 六项传播原则：

- **S — Social Currency（社交货币）**：内容是否让分享者显得有见识、有品味，或获得圈层认同。
- **T — Triggers（触发器）**：日常情境、事物或事件能否自然唤起对内容的联想。
- **E — Emotion（情绪）**：内容是否激发容易驱动分享的情绪。
- **P — Public（公开性）**：内容或行为是否容易被他人看见、模仿和传播。
- **P — Practical Value（实用价值）**：信息是否有明确、可用、值得转发的帮助。
- **S — Stories（故事）**：观点是否嵌入容易记忆和转述的叙事之中。

STEPPS 是分析和改写内容的参考框架，不是保证内容走红的公式。网站给出的分数和建议属于 AI 辅助判断，应结合实际受众与平台数据使用。

## 建立目的

帮助创作者、营销人员和产品团队更系统地检查文案为什么值得分享，发现表达中的亮点与传播阻力，并把同一主题调整为适合不同信息流的内容结构。工具覆盖小红书、抖音、X、Instagram 和 Facebook。

## 使用方法

1. 在**概览**页了解 STEPPS 原则和各平台常见的表达节奏。
2. 打开**分析器**，选择示例或输入自己的草稿，指定目标平台后运行分析。结果包含综合分数、六项动因诊断、文本亮点/摩擦点和改写后的开篇。
3. 打开**转译器**，输入核心观点并选择编辑质感、锐利短促或温润叙事语气，一次生成五个平台的标题、正文、钩子或互动提示；可分别复制结果。
4. 演示模式使用预设样例。自定义内容的实时分析和转译需要配置并部署 API 后端。

## 技术架构

- **前端**：React 19、TypeScript、Vite、Tailwind CSS 4、Framer Motion。
- **API 服务**：Node.js、Express；AI 请求由服务器转发，API 密钥不进入浏览器代码。
- **模型**：配置 DeepSeek Flash；代码也支持可选的 Gemini 提供方。
- **网站部署**：GitHub Actions 构建静态前端并发布到 GitHub Pages；Express API 单独部署到 Render。

## 本地运行

```sh
npm install
```

将 `.env.example` 复制为 `.env`，在本机 `.env` 中配置服务端 API 密钥，然后运行：

```sh
npm run dev
```

本地地址：`http://localhost:3000`。

## GitHub Pages 与 Render 部署

GitHub Pages 只能托管静态前端，不能运行 Express。实时 AI 功能需要独立 API 服务。

1. 使用仓库中的 `render.yaml` 在 Render 创建 Blueprint。为 API 服务设置 `DEEPSEEK_API_KEY`，并将 `ALLOWED_ORIGINS` 设为 `https://samwu4009-glitch.github.io`。不要把 API 密钥放入前端、GitHub Actions 变量或 Git 仓库。
2. 在 GitHub 仓库 **Settings → Pages** 中将部署来源设为 **GitHub Actions**。
3. 在 **Settings → Secrets and variables → Actions → Variables** 中添加 `VITE_API_BASE_URL`，值为 Render API 服务的根 URL，例如 `https://stepps-lab-api.onrender.com`。
4. 推送到 `main` 分支，或手动运行 **Deploy to GitHub Pages** 工作流。

网站地址为 `https://samwu4009-glitch.github.io/stepps-lab/`。如果未设置 `VITE_API_BASE_URL`，网站会停留在演示模式。API 对每个 IP 限制每分钟最多 10 次 AI 请求；Render 免费服务可能在空闲时休眠，模型调用也可能产生费用。

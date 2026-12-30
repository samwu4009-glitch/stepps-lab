# STEPPS Engine · 传播文案实验室

STEPPS Engine 是一个帮助创作者和团队分析社交文案传播动因，并将同一核心观点适配到不同平台的实验室。它把 STEPPS 理论、五个平台的表达参考、AI 分析与跨平台改写放在一个工作流中。

## 网站目的与理论

网站采用 Jonah Berger 在《疯传》（*Contagious: Why Things Catch On*）中提出的 STEPPS 六项原则，作为观察内容分享动机的分析框架：

| 原则 | 关注的问题 |
| --- | --- |
| **S — Social Currency（社交货币）** | 分享是否能体现见识、品味或圈层认同？ |
| **T — Triggers（诱因触发）** | 日常场景或线索能否让人自然想起内容？ |
| **E — Emotion（情绪）** | 内容是否引发有意义、足以推动行动的情绪？ |
| **P — Public（公开可见）** | 行为或观点是否容易被看见、模仿和讨论？ |
| **P — Practical Value（实用价值）** | 读者是否能获得具体、可信、可执行的帮助？ |
| **S — Stories（故事叙事）** | 观点是否放在容易记忆和复述的情境中？ |

网站的目标不是承诺内容走红，而是帮助用户有条理地发现文案优势、信息缺口和表达摩擦，再根据小红书、抖音、X、Instagram、Facebook 的常见内容结构调整表达。平台参考是编辑启发，不代表平台官方规则，也应结合目标受众和实际数据验证。

## 使用方式

1. 在**概览**页浏览 STEPPS 原则与各平台表达参考；下方的介绍区也说明工作流程、技术和数据处理方式。
2. 在**分析器**中选择示例或输入自己的草稿，选择目标平台后运行分析。实时结果包括综合分数、六维诊断、文本亮点/摩擦点和开篇建议。
3. 在**转译器**中输入核心观点，选择编辑质感、锐利短促或温润叙事语气，生成五个平台的标题、正文或互动提示，并分别复制。
4. 演示模式展示仓库内的精选样例。自定义分析和转译需要配置服务端 AI API；个人历史记录需要已配置 Supabase 并登录受邀账号。
5. 已登录用户可在工作台独立保存草稿；成功完成的实时分析和转译也会自动写入**个人历史**，可查看完整结果、重新打开草稿或删除记录。

## 项目资料与数据库

- `src/data/steppsData.ts`：前端随包提供的 STEPPS 六原则和平台资料，保证未配置数据库时概览仍可用。
- `src/data/workspaceData.ts`：三种语言的界面文案与示例输入、分析及转译结果。
- `supabase/migrations/20260714000000_initial_schema.sql`：创建公开只读的理论/平台参考表和个人历史表，并启用行级安全策略（RLS）。
- `supabase/seed.sql`：初始化六项 STEPPS 原则及五个平台的中英文参考资料。

参考资料允许匿名读取，客户端没有写入权限；资料更新由项目管理员在 Supabase SQL Editor 执行。用户历史按 `auth.uid()` 限制读取、写入和删除，每个账号不能读取其他账号的记录。前端只使用 Supabase URL 和公开 anon/publishable key，**不需要也不应把 service-role key 放入浏览器、GitHub Pages 或仓库**。

## 技术架构

- **前端**：React 19、TypeScript、Vite、Tailwind CSS 4、Framer Motion。
- **AI API**：Node.js、Express，部署在 Vercel；DeepSeek 密钥仅保存在服务端环境变量中。
- **身份认证与数据**：Supabase Auth、Postgres 和 RLS；账号由管理员邀请，不提供公开注册界面。
- **静态网站托管**：GitHub Actions 构建并发布到 GitHub Pages。

## 本地运行

需要 Node.js 22.6 或更新版本。

```sh
npm ci
```

将 `.env.example` 复制为 `.env`，只在本机 `.env` 中填写服务端 AI 密钥和（如已创建 Supabase 项目）Supabase 公共配置，再运行：

```sh
npm run dev
```

本地地址：`http://localhost:3000`。

## 配置 Supabase

当前仓库包含迁移和初始资料，但没有绑定任何 Supabase 项目。要启用登录和云端历史：

1. 创建 Supabase 项目，在 SQL Editor 中按顺序执行 `supabase/migrations/20260714000000_initial_schema.sql` 和 `supabase/seed.sql`。
2. 在 Authentication 设置中关闭公开用户注册。通过 Supabase Dashboard 的用户管理界面邀请账号；受邀用户可使用登录窗口的密码重设入口设定密码。
3. 在 Authentication URL Configuration 中将网站地址设为 `https://samwu4009-glitch.github.io/stepps-lab/`，并将该地址加入允许的重定向 URL。
4. 取得项目 URL 和公开 anon/publishable key，设置为 GitHub 仓库 **Settings → Secrets and variables → Actions → Variables** 中的 `VITE_SUPABASE_URL`、`VITE_SUPABASE_ANON_KEY`。设置 `VITE_SUPABASE_REDIRECT_URL` 为上面的 Pages 地址。
5. 重新运行 **Deploy to GitHub Pages**。未提供这些变量时，网站仍可浏览内置参考资料，但登录与云端历史不可用。

## GitHub Pages 与 Vercel

1. 在 Vercel 导入此仓库并部署 Express API；设置 `DEEPSEEK_API_KEY`，并将 `ALLOWED_ORIGINS` 设为 `https://samwu4009-glitch.github.io`。不要将 AI 密钥放入前端或 GitHub Actions 变量。
2. 在 GitHub 仓库 **Settings → Pages** 中选择 **GitHub Actions** 作为部署来源。
3. 在仓库 **Settings → Secrets and variables → Actions → Variables** 中设置 `VITE_API_BASE_URL` 为 Vercel API 根 URL；如需历史功能，也按上节添加 Supabase 变量。
4. 重新运行 Pages 工作流。网站地址为 `https://samwu4009-glitch.github.io/stepps-lab/`。

DeepSeek 调用可能产生费用。网站的传播分数和改写文本属于 AI 辅助建议，不保证传播效果；请勿输入不应发送给第三方 AI 服务的敏感内容。

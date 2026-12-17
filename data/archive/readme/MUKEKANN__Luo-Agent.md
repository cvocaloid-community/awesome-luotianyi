# Luo Agent

Luo Agent 是一个洛天依风格的桌面 AI Agent 实验项目，使用 Electron、React 和
TypeScript 构建。它提供角色人格、长期记忆、定时任务、联网工具、音乐播放、
GPT-SoVITS 语音和独立 Live2D 桌宠窗口。

> 这是非官方个人项目。角色名称、形象、Live2D 模型、语音模型及其他第三方素材
> 仍受原作者和对应许可约束，请在获得合法授权的范围内使用。

## 界面预览

### 对话工作台

![对话工作台](docs/images/chat-workbench.png)

### 工具中心

![工具中心](docs/images/tool-center.png)

### 中 V 音乐电台

![中 V 音乐电台](docs/images/music-radio.png)

## 当前能力

- OpenAI-compatible 模型接入与流式对话
- 可保存的角色人格、情绪与工具权限
- SQLite 本地聊天、记忆、任务和工具记录
- 网页搜索、网页读取、天气、汇率、时间和计算
- 本地目录浏览、UTF-8 文本读取、写入与检索
- 系统、内存和磁盘状态查看
- 中 V 音乐搜索、播放队列、进度与音量控制
- GPT-SoVITS 本地语音服务管理
- 独立 Live2D 桌宠窗口与多模型配置

## 本地运行

建议使用 Windows、Node.js 22 和项目指定的 pnpm 版本。

```powershell
corepack enable
corepack pnpm install
corepack pnpm dev
```

Windows 也可以直接运行根目录的 `启动 Luo Agent.cmd`。

## 构建检查

```powershell
corepack pnpm typecheck
corepack pnpm build
```

## 本地模型

GPT-SoVITS 运行时和语音权重体积较大，不包含在 Git 仓库中。默认目录为：

```text
apps/desktop/src/GPT-SoVITS-v2pro-20250604-nvidia50/
```

默认权重文件名集中维护在
`apps/desktop/src/shared/default-assets.ts`。也可以在应用设置页选择本机运行目录、
GPT 权重、SoVITS 权重和参考音频。

模型权重、API Key、数据库、缓存、构建输出和本地依赖均不应提交到 Git。

### Live2D

仓库可以在没有角色模型的情况下安装和构建。当前本机测试模型是
“梦境电台·乐正绫”，模型所属与策划为绫声电台_PsycheLing，相关制作署名和
使用限制以模型原始说明为准。

获得合法模型文件后，可在启动前指定模型目录：

```powershell
$env:LUO_AGENT_LIVE2D_SOURCE = "D:\path\to\authorized-model"
corepack pnpm dev
```

当前配置期望该目录内包含 `乐正绫10live2d.model3.json` 及其引用资源。

## 项目结构

```text
apps/desktop/       Electron 桌面应用
docs/               架构与迭代说明
resources/          角色配置和工作区模板
scripts/            本地辅助脚本
artifacts/          本地视觉生成与验证产物，不提交到 Git
PROJECT_PLAN.md     项目路线与技术规划
```

更详细的架构说明见 `docs/architecture.md` 和 `PROJECT_PLAN.md`。

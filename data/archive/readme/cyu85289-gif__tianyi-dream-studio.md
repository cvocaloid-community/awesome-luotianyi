# 天依绘梦所 · Tianyi Dream Studio

> 把心里的小世界，画给天依听。

一个洛天依主题的在线绘画工作台：在浏览器里用铅笔、针管笔、马克笔、水彩、喷枪、蜡笔等笔刷画草图，点击生成后由服务端调用图生图 API，把草稿变成一张完整插画。

在线体验：<https://draw.boluoye.top>

![首页](preview/home.png)

## 功能

- **专业画板**：铅笔、针管笔、马克笔、水彩、喷枪、蜡笔、直线、矩形、椭圆、贴纸、选择移动、橡皮。
- **笔刷控制**：笔触大小、不透明度、平滑、压感、对称、网格、吸色器。
- **图层系统**：多图层、显示 / 隐藏、图层不透明度、新建图层。
- **画布控制**：16:9 / 4:3 / 1:1 / 3:4 比例、50%–400% 缩放、适应窗口、全屏绘画模式。
- **历史操作**：撤销 / 重做（45 步）、清空、导出 PNG 草图。
- **参考图**：导入本地图片作为半透明参考层。
- **AI 图生图**：草图 + 画风 + 可选文字描述，生成二次元插画、水彩、Q 版、赛博霓虹等风格。
- **响应式**：桌面、平板、手机均可使用，移动端自动切换单栏布局。
- **本地模拟模式**：没有 API Key 时也能完整走通 UI 流程。

![画室](preview/studio.png)

![生成结果](preview/result.png)

## 技术栈

| 层 | 技术 |
| --- | --- |
| 前端 | 原生 HTML + CSS + JavaScript，单文件 `index.html`，无框架、无构建 |
| 画布 | Canvas 2D + Pointer Events + 离屏图层合成 |
| 后端 | Node.js 原生 `http` 模块，零第三方运行时依赖 |
| 生图 | xiaonbai 图生图 API（OpenAI 兼容的 `/v1/images/edits`） |
| 部署 | Node + PM2 / Docker / Nginx / Cloudflare Tunnel |

## 快速开始

需要 Node.js 18 或更新版本。

```bash
git clone https://github.com/cyu85289-gif/tianyi-dream-studio.git
cd tianyi-dream-studio
cp .env.example .env
# 编辑 .env，填入 XIAONBAI_API_KEY
npm start
```

打开 <http://127.0.0.1:4173>。

没有 API Key 时，用模拟模式查看完整界面：

```ini
XIAONBAI_MOCK=1
```

此时点击生成会返回本地示例图，不会请求外部 API。

### 环境变量

| 变量 | 默认 | 说明 |
| --- | --- | --- |
| `XIAONBAI_API_KEY` | 空 | 生图 API Key，只放在服务端 |
| `XIAONBAI_BASE_URL` | `https://api.xiaonbai.top` | 上游 API 地址 |
| `XIAONBAI_MOCK` | `0` | `1` 开启本地模拟模式 |
| `IMAGE_MODEL` | `gpt-image-2.6` | 生图模型 |
| `IMAGE_SIZE` | `1024x576` | 默认生成尺寸 |
| `HOST` | `0.0.0.0` | 监听地址 |
| `PORT` | `4173` | 监听端口 |

> `.env` 已被 `.gitignore` 忽略。不要把 Key 写进 `index.html` 或提交到仓库。

## 文档

| 文档 | 内容 |
| --- | --- |
| [docs/USAGE.md](docs/USAGE.md) | 完整使用手册：画板工具、快捷键、图层、AI 生成、移动端 |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | 本机、Docker、PM2 + Nginx、Cloudflare Tunnel 部署 |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | 前端画布引擎、渲染管线、后端代理、数据流与安全设计 |
| [docs/API.md](docs/API.md) | 服务端 API 参考 |
| [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) | 本地开发、调试、扩展与发布检查 |

## 项目结构

```
tianyi-dream-studio/
├─ index.html              单文件前端：页面结构 + 样式 + 画布逻辑
├─ server.mjs              Node 服务端：静态资源 + 生图 API 代理 + 模拟模式
├─ package.json
├─ .env.example
├─ Dockerfile
├─ docker-compose.yml
├─ ecosystem.config.cjs    PM2 配置
├─ assets/                 洛天依主题插画素材
├─ preview/                README 截图
├─ deploy/
│  ├─ DEPLOY.md            部署说明
│  ├─ install-ubuntu.sh     Ubuntu 一键安装脚本
│  └─ nginx.conf           Nginx 反向代理示例
└─ docs/                   使用、部署、架构、API、开发文档
```

## 常用命令

```bash
npm start          # 启动服务
node server.mjs    # 同上
docker compose up -d --build   # Docker 启动
```

## 设计说明

- **为什么是单文件前端**：整个画室是一个 `index.html`，无需构建工具，复制即可部署；适合个人项目和小型服务器。
- **为什么需要 Node 服务端**：生图 API Key 不能暴露给浏览器，`server.mjs` 负责代理请求并隐藏 Key。
- **坐标系统**：所有笔画点使用 0–1 归一化坐标存储，画布缩放、比例切换、导出时都不会失真。
- **图层渲染**：每个图层维护独立离屏 canvas，按图层不透明度合成到主画布；导出时按 1600px 长边重新渲染。
- **历史记录**：每次落笔前对图层数据做 JSON 快照，最多保留 45 步，撤销 / 重做无需服务端参与。

## 版权说明

- **代码**：以 [MIT License](LICENSE) 开源。
- **角色与插画素材**：洛天依角色版权归 Vsinger 及相关权利人所有；`assets/` 与 `preview/` 中的图片来自公开网络与 [Vsinger 官方页面](https://vsinger.com/vsinger)、[萌娘共享](https://commons.moegirl.org.cn/Category:%E6%B4%9B%E5%A4%A9%E4%BE%9D)，版权归原作者所有。
- 本项目是**非官方同人作品**，仅用于角色展示与绘画练习，不得用于商业用途。若权利人要求，请替换或删除相关素材。

## 致谢

- 洛天依与 Vsinger 官方
- 所有公开素材的原作者
- xiaonbai 图生图 API

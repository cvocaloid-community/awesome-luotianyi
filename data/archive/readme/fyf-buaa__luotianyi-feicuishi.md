# 洛天依「翡翠石」Live2D 模型

这是以洛天依「翡翠石」人设为主题的非官方同人 Live2D 模型仓库，包含可供运行时加载的模型文件，以及用于研究和编辑的工程文件。**本模型仅按 [LICENSE](LICENSE) 中的非营利同人用途条款授权，并非可商用或可任意再发布的开源素材。**

## 文件与兼容性

| 文件 | 用途 |
| --- | --- |
| `feicuishi.model3.json` | 模型入口，引用运行时需要的文件和动作 |
| `feicuishi.moc3`、`feicuishi.4096/texture_00.png`、`feicuishi.cdi3.json` | 模型数据、贴图与显示信息 |
| `feicuishi.*.motion3.json` | `Idle`（待机）、`Blink`（眨眼）、`Nod`（点头）、`Shake`（摇头）动作 |
| `feicuishi.cmo3` | Cubism 编辑工程 |
| `feicuishi.psd`、`feicuishi.psd2live`、`feicuishi.psd2live.json` | 原始分层文件及 psd2live 工程、生成信息 |

模型导出目标为 Cubism 5.0；运行时使用支持 Cubism 5.0 模型的 Live2D SDK 或其他兼容软件。需要编辑工程时，可选用支持相应格式的 Cubism Editor；仅加载模型无需安装编辑器。具体软件的导入方式及其 SDK 使用许可请以对应软件的说明为准。

## 使用方法

1. 克隆仓库，或下载并解压完整仓库；不要只下载 `feicuishi.model3.json`，应保留其引用文件及相对目录结构。
2. 在兼容的应用或 Live2D SDK 中选择 `feicuishi.model3.json` 作为模型入口，按应用提供的方式加载。模型提供待机、眨眼、点头、摇头动作，以及眼睛开合与口型同步参数组；是否自动播放动作由应用决定。
3. 使用前阅读下方用途限制和 [完整许可条款](LICENSE)；将模型内置到软件中时，还须随模型附上该许可证及来源说明。

## 版权与使用许可

洛天依及其服设权利归上海禾念等相应权利人所有。本项目是同人创作，不代表获得官方授权；仓库许可仅涉及模型创作者有权授权的部分，**不授予**洛天依角色、服设、名称或任何第三方技术的权利。使用者仍须遵守相关权利人的要求及适用法律。

依据 [LICENSE](LICENSE)，可以将模型用于与洛天依、虚拟歌手等主题相关的**非营利**场景，或在满足同样条件时随非营利开源软件（例如桌宠）一同分发；允许个人研究和私下修改，但**不得公开发布修改版**。不得用于工会或个人的营利性虚拟主播直播，也不得用于与上述主题无关的场合。

使用过程中应该同时遵守[Vsinger同人创作规约](https://vsinger.com/aboutus#%E7%89%88%E6%9D%83%E8%AF%B4%E6%98%8E)

## 创作方式

制作过程中使用了 AI 辅助工具，包括 [GPT-Image](https://openai.com)、[see-through](https://github.com/shitagaki-lab/see-through) 和 [psd2live](https://github.com/tsunehimatoi/psd2live)。
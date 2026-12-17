# 洛天依桌宠 · DeepSeek Harness

让洛天依住进桌面。她会骑木马、踢毽子、对着屏幕碎碎念，还会唱出带着音符的泡泡。这个非官方同人包配合 [dsh-pet](https://github.com/PC2005-cloud/dsh-pet) 插件使用。

**[下载高清完整包 v1.2.0 · 约 494 MiB](https://github.com/Oallay2/dsh-pet-luotianyi/releases/download/v1.2.0/dsh-pet-luotianyi-v1.2.0.zip)**　·　[发布页](https://github.com/Oallay2/dsh-pet-luotianyi/releases/latest)　·　[全部动作](ACTIONS.md)　·　[10 秒动画预览](https://github.com/Oallay2/dsh-pet-luotianyi/raw/refs/heads/main/docs/preview.mp4)

| 内容 | 包含的素材 |
| --- | --- |
| 106 段 720p 透明动画 | 待机、点击、拖拽、移动、工作状态、余额和随机表演 |
| 27 张 Q 版表情 | 聊天与碎碎念共用的透明配图，含倾听、鼓励、害羞、哼歌和分享点心等反应 |
| 洛天依人设 | 虚拟歌手的说话风格、显示名和表情描述，随包提供独立的初始配置 |

[![骑木马、荡秋千、重力压缩、写代码、悠闲哼歌及堆雪人六段动作同屏预览](docs/preview.jpg)](https://github.com/Oallay2/dsh-pet-luotianyi/raw/refs/heads/main/docs/preview.mp4)

### 放大看细节

106 段动作都直接从 1280 × 720 的三维透明原帧编码。下图对比了同一帧的局部放大效果，左侧为原始渲染，中间为 360p 版，右侧为本次的 720p 版。留意眼睛高光、刘海和发饰的轮廓。

![洛天依待机、哼歌和骑木马的清晰度对比](docs/clarity.png)

桌宠大小按整幅画面的宽度计算。可以先试试宽度 800，再按屏幕缩放调整。画面放大超过片源分辨率后，细节仍会逐渐变软。

### 聊天表情

![洛天依聊天和碎碎念的 27 张 Q 版表情](docs/expressions.png)

## Windows 安装

> 在 [Releases](https://github.com/Oallay2/dsh-pet-luotianyi/releases/latest) 里下载 **`dsh-pet-luotianyi-v1.2.0.zip`**。GitHub 自动生成的 `Source code` 和绿色 Code 按钮里的 ZIP 只有文档、预览和校验清单。

**已安装洛天依桌宠，只想修正镜像文字？** 打开[正向播放分类配置](config/categories.json)，无需重新下载完整包。退出应用并备份 `dsh-pet/main-config.jsonc`，在文本编辑器中只把 `animations.categories` 的数组替换为链接里的数组，保存后重新打开应用。保留其他字段。如果原来没有 `animations` 字段，请改用[完整的动画字段值](config/animations.json)，在配置最外层添加 `"animations"` 作为键，对应的值为该文件里的整个对象。两个文件都是配置片段，请勿直接覆盖整个主配置。若已有自定义动作分类，请只合并涉及的动作，保留自己的分类。

### 1. 启用插件

在 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 桌面应用里打开「插件管理」，搜索并安装 `dsh-pet`。启用后重启一次，确认原桌宠可以出现，再从系统托盘完全退出应用。如果已安装插件，直接退出应用即可。

### 2. 复制整个文件夹

解压完整包。在 Windows 文件资源管理器地址栏粘贴下面的路径并回车。自定义过 `DSH_HOME` 的用户，请打开它指向的目录。

```text
%USERPROFILE%\.dsh
```

如果里面已有 `dsh-pet`，先把它改名备份，例如 `dsh-pet-原备份`。请保留备份，原来的个人设置、对话历史和自定义素材都留在其中。完整包使用全新初始配置。

将解压得到的 **`dsh-pet` 文件夹整个复制到 `.dsh` 里**。不要只复制视频。最终结构如下。

```text
.dsh/
└── dsh-pet/
    ├── main-config.jsonc             ← 人设、名字和表情清单
    ├── memes/                        ← 27 张 PNG
    │   ├── 星光喝彩.png
    │   └── …
    └── main-animation/
        └── webm/                     ← 106 段 WebM
            ├── 骑木马.webm
            └── …
```

### 3. 打开并试用

重新启动 DeepSeek Harness。右键洛天依，选择 **动作 → 玩耍 → 骑木马**，她会坐上棕色木马、双手扶稳再摇起来。可以点击、拖动她，也可以试试「碎碎念」或「对话」。

- 默认在应用和桌面各显示一只。只想放在桌面，可以在桌宠设置里选「仅桌面」。
- 动画和表情素材保存在本地。对话、碎碎念和余额功能由原插件提供。生成文字需要可用的模型，可能消耗模型额度。包内不含账号和密钥。
- 27 张图都能参与碎碎念。聊天选图数量遵循插件的「对话配图张数上限」，回复可以只发文字。

## 带字动作的朝向

带字动作会自动保持字向。右键「动作 → 时节·文字」可选写福字和收红包，「动作 → 小动作·文字」可选轻快记录和写代码。写福字结尾特意将福纸转半圈，取“福到”的寓意。其他动作仍能随桌宠朝向正常翻转。

## 常见问题

| 现象 | 检查方法 |
| --- | --- |
| 动作变了，仍出现原角色的配图或台词 | 检查 `main-config.jsonc` 与 `memes` 是否都和 `main-animation` 同级。插件的「同步内置默认」会重置人设及配图清单。 |
| 还是原来的桌宠 | 确认文件在 `.dsh\dsh-pet\main-animation\webm\骑木马.webm`，路径里没有两个 `dsh-pet`。再从托盘退出并重开应用。 |
| 应用里有，桌面没有 | 检查显示位置，首次启用桌面模式请等待插件准备好 Electron 运行时。 |
| 菜单里还有旧动作名 | 少数名称用于匹配原插件事件，例如「鲸鱼吐泡泡特效」对应洛天依的音符泡泡。保留这些文件名才能正常触发。 |
| 想恢复原来的桌宠 | 退出应用，给现有 `dsh-pet` 文件夹改名留存，再把原备份改回 `dsh-pet`。原来没有备份时，重启即可使用插件内置配置。 |

## 兼容性和校验

本包按 Windows、DeepSeek Harness `0.2.1-rc.2`、dsh-pet `0.3.7` 的目录和配置读取逻辑核验。动画为 1280 × 720、24 帧/秒、VP9 透明 WebM，表情为 384 × 384 透明 PNG。无需安装 Blender。

下载后可在所在文件夹打开 PowerShell 计算安装包的 SHA-256，与发布页比对。包内另有 [134 个文件的校验值](SHA256SUMS.txt)。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\dsh-pet-luotianyi-v1.2.0.zip
```

## 制作与使用范围

- 原桌宠插件及动作设计参考来自 [PC2005-cloud / dsh-pet](https://github.com/PC2005-cloud/dsh-pet)。本项目沿用它的动作命名和交互事件，调整了部分分类的播放朝向。参阅[原项目 MIT 许可](docs/dsh-pet-LICENSE.txt)。
- [洛天依 V4 公式服模型 ver2.0](https://bowlroll.net/file/274910) 的版权所属为上海天矢禾念娱乐有限公司。建模和绑定由 Nanoda、Kinsama 完成。
- 动画使用 Blender 三维渲染，Q 版表情基于角色参考画面使用 AI 辅助绘制。对话文字由所用模型生成，具体措辞会变化。
- 本项目仅供个人非商业使用。请遵守原作者与权利方的使用说明，未经许可禁止用于盈利。包内不含模型、贴图、三维工程或插件程序。

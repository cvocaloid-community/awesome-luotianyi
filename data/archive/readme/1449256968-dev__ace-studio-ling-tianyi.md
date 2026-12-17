# ACE Studio 中文歌声调教 · 乐正绫与洛天依

一个面向 Codex 等支持 `SKILL.md` 的智能体的中文 Skill。以乐正绫主唱、洛天依和声的实际修订过程为例，从一个字的起音查到两个人声在伴奏里的位置。

> **先试一句**　“第二段不要一字一顿，但保留切分。副歌让天依在下方接住阿绫。先给我听同一段关、开和声的区别。”

| 你听到的问题 | 可以直接查阅 |
| --- | --- |
| 字与字之间不连贯，音高拐得太早 | [声母、元音与整句气息](skills/ace-studio-ling-tianyi/references/phrasing.md) |
| 有和声轨，放进伴奏就听不到 | [和声写法与排查顺序](skills/ace-studio-ling-tianyi/references/harmony.md) |
| 想知道一首歌具体改了哪些地方 | [40 句主唱、23 处和声的调教复盘](skills/ace-studio-ling-tianyi/references/case.md) |
| 想从工程读回实际音符、音素和曲线 | [ACE Studio CLI 操作](skills/ace-studio-ling-tianyi/references/ace-cli.md) |
| 想自己核对节拍、音量和开关试听 | [离线工具输入输出](skills/ace-studio-ling-tianyi/references/checks.md) |

## 安装

下载或克隆本仓库。将整个 [`skills/ace-studio-ling-tianyi`](skills/ace-studio-ling-tianyi) 目录复制到智能体的技能目录。入口为 [SKILL.md](skills/ace-studio-ling-tianyi/SKILL.md)，请同时保留 `references`、`scripts` 和 `agents`。

以 Windows 上的 Codex 为例，在解压后的仓库根目录打开 PowerShell。

```powershell
$homeDir = if ($env:CODEX_HOME) { $env:CODEX_HOME } else { Join-Path $HOME '.codex' }
$skillsDir = Join-Path $homeDir 'skills'
$dest = Join-Path $skillsDir 'ace-studio-ling-tianyi'
if (Test-Path -LiteralPath $dest) { throw '目标技能已存在，请先核对版本' }
New-Item -ItemType Directory -Path $skillsDir -Force | Out-Null
Copy-Item -LiteralPath './skills/ace-studio-ling-tianyi' -Destination $dest -Recurse
Test-Path -LiteralPath (Join-Path $dest 'SKILL.md')
```

输出 `True` 后重新打开 Codex 会话。可显式点名，也可以直接描述调教问题。

```text
用 $ace-studio-ling-tianyi 检查乐正绫的主歌。
只修连唱，不改原词和节奏。先给出一句修改前后的时间点和干声对比。
```

```text
用 $ace-studio-ling-tianyi 给副歌编洛天依和声。
主歌只在两处句尾回应，第二遍副歌换成下方声部。
伴奏和主唱保持同一增益，输出和声开关试听和两条独立人声。
```

## 运行条件

- 阅读方法与复盘只需要 Markdown 阅读器。两项离线检查使用 Python 3.10 或更高版本的标准库。
- 编辑与渲染需要本机 ACE Studio、可用的目标声库和可操作的 CLI 或 MCP。优先使用 CLI。命令示例对照本地 CLI 0.18.9 的帮助编写，其他版本请先读取相应帮助和参数层。
- 这是独立的社区调教指南。ACE 的基础连接与功能说明可查 [BeatMagic 官方插件](https://github.com/BeatMagic/acestudio_agent_plugin) 和 [ACE Studio 人声参数文档](https://docs.acestudio.ai/ai-vocal-synth/creating-ai-vocals/vocal-parameters.md)。两个 Python 工具均不启动 ACE，也不修改工程。实际调教由智能体按授权操作。

## 用一个乐句试跑

在仓库根目录执行。示例使用替换词“风吹纸鸢”，把“吹”最后的 81 ticks 分给延音。

```sh
python -X utf8 skills/ace-studio-ling-tianyi/scripts/audit_notes.py examples/after.json --before examples/before.json
```

预期读到 4 个带词音符、1 个延音、0 个结构问题。646t 处仍有一处大跳需要听。检查通过表明谱面起点保留，无法据此判断实际发音是否自然。

有自己的分轨时，把 [示例窗口](examples/windows.csv) 另存并改成真实演唱时间。以同一零点导出的三条 WAV 生成开关试听。

```sh
python -X utf8 skills/ace-studio-ling-tianyi/scripts/harmony_check.py lead.wav harmony.wav windows.csv --backing band.wav --ab compare.wav
```

先听关和声，间隔四分之一秒，再听同一段开和声。工具输出每段的双声道和折单电平差。用于检查的音频由使用者提供。

## 测试与分享边界

```sh
python -B -X utf8 -m unittest discover -s tests -v
```

测试在临时目录生成合成信号。仓库只包含方法、少量示范音符、测量统计和工具，不分发工程、歌词全文、声库、录音或第三方插件。复盘中的数字只描述一次修订，听感以自己的音源、语速、编曲和监听为准。

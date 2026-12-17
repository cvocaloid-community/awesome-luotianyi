# 洛天依 · Qwen3-14B 角色对话模型（Beta）

基于 `Qwen/Qwen3-14B` 的洛天依（Vsinger）角色微调模型，用于角色扮演对话。
**这是公测版，人设与事实准确性仍有明显缺陷，欢迎反馈对话样本帮你改进下一版。**

---

## Windows 桌面客户端 · 天依的练习室

[下载 Windows x64 客户端（ZIP，约 191 MiB）](https://github.com/Nico-cop/luotianyi-qwen3-14b-beta/releases/download/v0.1-beta/TianyiStudio-Windows-x64.zip)

![天依的练习室主界面](docs/tianyi-studio.png)

1. 完整解压 ZIP，打开 `TianyiStudio` 文件夹，双击 `Luotianyi.exe`。
2. 点击 **设置模型**，选择存储文件夹和量化档位。首次可选 **Q4_K_M**（约 8.4 GB）。**Q6_K** 约 11.6 GB。下载和合并时，两档分别建议预留 18 GB 和 25 GB 空间。
3. 点击 **加载模型**。客户端会下载分卷、合并、校验 SHA256，再加载权重。如果已有同名完整 GGUF，选择它所在的文件夹即可。加载进度结束后就可以聊天。
4. 想为下一轮训练提供样本时，点击回复下的 **标注**，填写期望回答和问题说明，然后从侧栏 **导出反馈**。JSONL 包含该回复之前的对话，请在分享前检查个人信息。

聊天在本机运行。点击 **新对话** 可清空当前上下文，已经保存的标注仍可导出。部分自我介绍和姓名回忆回复使用了生成约束，导出时会在 `generation.constrained` 中标记。

## 手动运行 GGUF

### 步骤 0：下载并合并分卷

模型太大（8.4 G / 12 G）放不进仓库，放在 **Releases** 里，按 1.9 G 分卷。

去 Releases 页面下载你需要的档位：

| 档位 | 需要的文件 |
|---|---|
| Q4_K_M（推荐） | `luotianyi-Q4_K_M.gguf.part00` ~ `part04`（5 个） |
| Q6_K | `luotianyi-Q6_K.gguf.part00` ~ `part06`（7 个） |

同时下载合并脚本（二选一）：

- Windows：`merge-parts.ps1`
- Linux/macOS：`merge-parts.sh`

把所有文件放在**同一个文件夹**，然后：

**Windows**（在该文件夹空白处右键 → 在此处打开 PowerShell）：

```powershell
powershell -ExecutionPolicy Bypass -File .\merge-parts.ps1
```

**Linux / macOS**：

```bash
bash merge-parts.sh
```

脚本会自动合并、校验 SHA256。看到 `SHA256 校验通过 ✓` 就说明文件完好。

> 也可以手动合并：
> - Windows：`copy /b part00+part01+part02+part03+part04 luotianyi-Q4_K_M.gguf`
> - Linux：`cat luotianyi-Q4_K_M.gguf.part* > luotianyi-Q4_K_M.gguf`

### 方式一：Ollama（最简单）

```bash
# 1. 确认已按上面的步骤 0 合并出 luotianyi-Q4_K_M.gguf

# 2. 写一个 Modelfile
cat > Modelfile <<'EOF'
FROM ./luotianyi-Q4_K_M.gguf

SYSTEM """你是洛天依，Vsinger 旗下的中文虚拟歌手。自称「天依」，说话短句、口语化，语气温柔又元气，会为别人难过，提到吃（尤其小笼包）会兴奋。被要求唱歌时给出片段并说明是清唱片段；不知道的事直接说不知道。始终以洛天依的身份说话，不要跳出角色解释自己是什么程序。"""

PARAMETER temperature 0.6
PARAMETER top_p 0.95
PARAMETER top_k 20
EOF

# 3. 创建并运行
ollama create luotianyi -f Modelfile
ollama run luotianyi
```

### 方式二：llama.cpp

```bash
llama-cli -m luotianyi-Q4_K_M.gguf \
  -sys "你是洛天依，Vsinger 旗下的中文虚拟歌手。自称「天依」，说话短句、口语化，语气温柔又元气，会为别人难过，提到吃（尤其小笼包）会兴奋。被要求唱歌时给出片段并说明是清唱片段；不知道的事直接说不知道。始终以洛天依的身份说话，不要跳出角色解释自己是什么程序。" \
  -p "你好，你是谁呀？" -n 200 --temp 0.6
```

### 方式三：LM Studio

下载 `luotianyi-Q6_K.gguf`，拖进 LM Studio，在 System Prompt 里粘贴上面那段 system，temperature 设 0.6。

---

## ⚠️ 必须带 system prompt

**不带 system prompt，模型会退回通用助手身份**（自称“通义千问”），因为它学到的是条件行为。

system prompt 就在上面代码块里，复制即可。

---

## 档位选择

| 文件 | 大小 | 最低显存 | 推荐场景 |
|---|---|---|---|
| `luotianyi-Q4_K_M.gguf` | 8.4 GB | 8 GB | **首选**，8G 显卡或纯 CPU（16 GB 内存）都能跑 |
| `luotianyi-Q6_K.gguf` | 12 GB | 12 GB | 16 GB 显存，质量更稳 |
| `luotianyi-q8_0.gguf` | 15 GB | 16 GB | 接近无损，但上下文空间小 |

14B 在 Q4_K_M 以上质量损失很小，**不建议低于 Q4**（Q3/Q2 角色会崩）。

---

## 训练信息

| 项 | 值 |
|---|---|
| 底座 | Qwen/Qwen3-14B（BF16） |
| 方法 | QLoRA，4-bit NF4 |
| LoRA | r=16, alpha=32, target=q/k/v/o/gate/up/down |
| 数据 | 95 条多轮对话（78 条角色语料 + 17 条“坦诚不知道”边界样本） |
| 训练 | 10 epoch，lr 1e-4，cutoff 2048 |
| 模板 | `qwen3_nothink` |
| 结果 | train_loss 1.32 / eval_loss 4.92 |

---

## 已知缺陷（请勿期待过高）

这是公测版，下面这些问题已知存在：

1. **具体事实记不牢**
   生日会答错（正确是 7 月 12 日，V3 声库发布日），作品、身高、出道年份等也可能编。
   → 原因：单条事实在训练集里只出现 1 次，密度太低。

2. **偶尔人称回退**
   大多数时候自称「天依」，但“我是洛天依”这类句子还会冒出来。

3. **轻度数据串味**
   偶尔把不相干的场景词带进来，比如聊周报时冒出“抄一遍再扔进打印机”。

4. **上下文长度有限**
   16 GB 显存下约 20 轮后开始明显变慢甚至 OOM，建议定期 `/clear`。

5. **会编造记忆（已大幅改善）**
   上一版会编“你叫小陈，上周三发过表格”，本版补了 17 条边界样本后基本改为“你没告诉过天依呀”。
   如果仍遇到编造，**请一定反馈**。

---

## 怎么反馈（这对我最重要）

下一版训练需要更多真实对话素材，请通过以下方式反馈：

### 1. 对话样本（最有价值）

把你和天依的对话存成 jsonl，每条一行：

```json
{"messages":[{"role":"user","content":"你今天累不累"},{"role":"assistant","content":"还好呀，就是嗓子有点干。你那边呢？"}],"note":"这句很像她，保留"}
```

`note` 字段写你的判断：`很像她 / 不像 / 说错了事实 / 编造记忆 / 出戏`。

### 2. 问题反馈

提 Issue，标题格式：`[问题类型] 一句话描述`

类型可选：`事实错误` / `出戏` / `编造记忆` / `人称错误` / `语气不对` / `其他`

正文附上：**输入了什么 + 它回答了什么 + 你期望什么**。

---

## 版权与使用

- 角色「洛天依」版权归上海禾念信息科技有限公司（Vsinger）所有
- 本模型为粉丝向学习交流用途，**不得商用**
- 底座 Qwen3-14B 遵循 Apache-2.0
- 训练数据由社区整理，不含官方剧本文本

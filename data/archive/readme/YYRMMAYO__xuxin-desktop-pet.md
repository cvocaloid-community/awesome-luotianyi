# 绪心桌宠（Xuxin Desktop Pet）

> 在安卓手机上运行的桌宠软件——像电脑桌宠一样悬浮在桌面最顶层，随时陪伴你。

基于 **Canvas 程序化建模 + 骨骼动画** 的轻量原生 Android 桌宠：不依赖 Live2D / 3D 模型，
所有角色均由代码逐像素绘制，APK 仅约 **3.6MB**（R8 混淆 + 资源收缩）。

![版本](https://img.shields.io/badge/version-1.4.0-blue) ![Android](https://img.shields.io/badge/Android-8.0%2B-green) ![Kotlin](https://img.shields.io/badge/Kotlin-1.9-orange) ![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ 功能特性（V1.4.0）

> V1.4.0 聚焦**流畅度 / 耗电 / 提醒可靠性**：陪伴统计首次真正落盘、动画在高刷与熄屏下自动降负载、
> 久坐喝水提醒改为独立高优先级通道并支持点击直达主界面。

### 🎨 三套程序化二次元角色（Canvas 像素级建模）
| 角色 | 形象亮点 |
| :--- | :--- |
| **初音未来** | 蛋形头 / 黑色品红耳机 / 渐变眼珠 / 腮红 / 大张嘴+舌 / 勺形蓬松双马尾（发束摆动动画），面部透明挖空直接透出桌面 |
| **洛天依** | 银灰双马尾（发圈 + 绿色蝴蝶结飘带）/ 绿瞳渐变 / 白色连衣裙（绿腰带/绿裙边）/ 乖巧微笑 |
| **乐正绫** | 红色双马尾（黑色发夹带高光）/ 红瞳渐变 / 红黑配色短裙 / 元气笑容 |

均支持 3 头身 Q 版、发丝高光、腮红、小手小鞋，动画三态完整（待机 / 行走 / 开心 / 拖拽 / 困倦）。

### 🦴 骨骼动画状态机
- **待机**：呼吸起伏 / 漂浮 / 眨眼 / 发束摆动
- **行走**：双腿交替迈步 + 膝盖弯曲、双臂反向摆动、朝向随移动翻转
- **拖拽**：被拎起悬垂摆动
- **开心 / 困倦**：表情与动画由心情 / 饱食度状态机驱动

### 💬 陪伴互动
- **语音互动（TTS）**：点击 / 投喂 / 双击 / 问候时宠物"开口说话"（系统离线 TTS，无引擎时静默降级为气泡）
- **双击互动**：爱心爆发 ×5 + 开心弹跳 + 气泡 / 语音
- **时段问候**：启动时按早 / 午 / 晚 / 深夜问候，每天一次
- **喂食反馈**：饥饿时点击自动投喂，气泡 / 语音反馈
- **心情 / 饱食度系统**：互动提升、闲置衰减，SharedPreferences 持久化
- **久坐 / 喝水提醒**：前台服务内调度，独立高优先级通知渠道（响铃 / 震动），点击通知直达主界面
- **陪伴统计**：今日陪伴时长（按分钟批量落盘）/ 互动次数 / 投喂次数，跨重启累计


### 🪟 系统能力
- 悬浮窗始终置顶，屏幕短边 32% 小窗、自动贴边
- 长按迷你菜单：隐藏 / 换形象 / 设置 / 退出陪伴
- 陪伴小窗：右上角独立悬浮显示陪伴时长与心情
- 桌面小组件：心情 / 饱食 / 今日陪伴时长，30min 刷新 + 数据变更即时同步
- 粒子特效：点击飘心 / 困倦 Zzz / 拖拽尾迹，可关闭
- **渲染省电**：动画出帧上限 60fps（高刷屏不再按 120Hz 全速重绘）；熄屏 / 窗口不可见时自动暂停自刷新，回到前台立即恢复
- **低写盘开销**：陪伴小窗每秒刷新只读内存态，心情衰减结果由低频路径合并落盘
- 数据 JSON 备份 / 恢复（带类型校验，防损坏备份崩溃）

## 📦 技术栈

- **语言**：Kotlin（JVM 1.8）+ ViewBinding
- **渲染**：自定义 View + Canvas 程序化建模，`PetCharacterView` / `AnimeGirlView` 骨骼层级
- **组件**：AndroidX（core-ktx / appcompat / constraintlayout）、Material、Glide、AppWidget、前台服务
- **构建**：Gradle Kotlin DSL，release 启用 R8 + 资源收缩 + 正式签名

## 🏗 项目结构

```
app/src/main/java/com/xuxin/desktoppet/
├── service/FloatingPetService.kt  # 前台服务：悬浮窗 / 保活 / 提醒调度 / 陪伴时长统计
├── service/BootReceiver.kt        # 开机 / 覆盖安装后自启
├── view/PetRootView.kt            # 悬浮窗根布局：拖拽 / 贴边 / 长按菜单 / 气泡
├── view/PetCharacterView.kt       # 初音未来精细建模（骨骼动画）
├── view/AnimeGirlView.kt         # 洛天依 / 乐正绫程序化角色
├── view/ParticleLayer.kt          # 粒子特效层
├── view/PetStatusWindow.kt        # 右上角陪伴小窗
├── data/PetStateMachine.kt        # 心情 / 饱食度状态机（纯 Kotlin，可单测）
├── data/PetDataManager.kt         # SharedPreferences 持久化 / 统计 / 设置
├── util/PetVoice.kt               # 系统离线 TTS 语音互动
├── widget/PetWidgetProvider.kt    # 桌面小组件
└── ...
```

## 🚀 构建

环境要求：JDK 17+ / Android SDK（compileSdk 34, minSdk 24, targetSdk 33）。

```powershell
# Debug
.\gradlew.bat assembleDebug

# Release（正式签名，需按 keystore/README.md 配置密钥，否则产出未签名包）
.\gradlew.bat assembleRelease

# 单元测试（10 项状态机用例）
.\gradlew.bat test

# Lint
.\gradlew.bat lint
```

Release APK 输出至 `dist/`。

> ⚠️ 正式签名密钥与口令不入库（`keystore/` 已被 .gitignore 排除）。密钥丢失将无法覆盖升级，请务必自行备份。

## 📄 文档

- [版本更新记录（CHANGELOG.md）](./CHANGELOG.md)
- [未来开发计划](./未来开发计划.md)
- [开发指引第一版本草案](./开发指引第一版本草案.md)

## ⚖️ 版权声明

- 初音未来 / 洛天依 / 乐正绫为**他人版权角色**（分别属 Crypton Future Media、VSINGER 等），
  本应用为**个人学习交流使用**；正式对外发布前需确认授权或替换为原创形象。
- 应用代码（不含上述版权角色形象）以 [MIT 协议](./LICENSE) 开源。

## 📌 已知限制

- 角色为程序化绘制的 2D 骨骼动画（非 3D / 非 Live2D）；后续提供序列帧或 Live2D 资源可平滑替换渲染器。
- 真机 QA 待完善：拖拽 / 贴边隐藏 / 召回 / 表情循环需在 2~3 台不同系统版本真机上人工验证（详见 CHANGELOG）。

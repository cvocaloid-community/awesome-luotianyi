# VsingerReversi

一个使用 Python 核心逻辑、Tkinter 桌面窗口、Nuitka 打包脚本和 Kotlin/Jetpack Compose Android 工程组织的 V 家主题翻转棋小游戏。用户可见名称为 `V家翻转棋`。

## 技术实现

- PC 桌面版：使用 Python 编写，`core.py` 提供独立核心规则，`tk_ui.py` 使用 Tkinter 实现窗口、棋盘渲染、窗口缩放和交互。
- 桌面资源：使用 Pillow 加载和处理 `pic/` 下的背景与棋子图片。
- 联机：使用 Python 标准库 TCP socket，`network_server.py` 提供房间中转服务，桌面端和 Android 端通过同一协议同步落子。
- Windows EXE 打包：使用 Nuitka，通过 `build_nuitka.ps1` 生成独立目录版或 onefile 单文件版 `VsingerReversi.exe`。
- Android 版：使用 Kotlin + Jetpack Compose 原生实现，位于 `android/`，规则和界面不运行 Python 代码。
- Android 构建：使用 Gradle、Android Gradle Plugin 和项目脚本 `build_android.ps1` 构建 Debug APK。
- 素材同步：`sync_android_assets.ps1` 将 PC 端 `pic/` 素材同步到 Android 资源目录。

## 功能

- 单人模式：玩家在开始前选择言和棋或天依棋，电脑执另一方。
- 联机模式：两名玩家连接同一服务器和房间，选择不同棋子后可同步落子和重新开始；一个人无法开始联机对局，同一房间最多两名玩家。
- 棋盘规格：6x6、8x8、10x10、12x12。
- Tk 窗口可放大缩小，棋盘保持正方形并自动居中缩放，且不会小于棋盘和顶部控制区所需的最小尺寸。
- 单人模式电脑难度：简单、中等、高难；联机模式不显示难度设置。
- 使用淡化后的 `pic/background.png` 作为棋盘背景。
- 使用 `pic/qizi0.png` 作为天依棋，`pic/qizi1.png` 作为言和棋，界面会用“棋子图标 = 棋子名称”的格式显示图例。
- 结算时按本地玩家视角显示胜利、失败或平局图片，资源位于 `assets/win.jpg`、`assets/lose.jpg`、`assets/draw.jpg`。
- 失败结算会随机显示一条简短下棋建议。
- 联机确认、连接提示和退出确认等弹窗使用 `assets/selected/` 中的图片作为淡化背景。
- 桌面端和 Android 端界面主色统一为 `#66ccff`。
- 言和棋使用更深底盘，天依棋使用更浅底盘，便于区分。
- 单人模式结束时会按本地视角提示“你赢了！”“你输了！”或“平局”，并同时显示双方棋子数量。
- Android 工程位于 `android/`，使用 Kotlin 原生实现，不运行 Python 代码。
- Android 端使用 `assets/app_icon_preview.png` 生成应用启动图标。
- Android 端按系统返回键时会弹出确认退出游戏的对话框。

## AI 难度

难度设置只用于单人模式，控制电脑落子策略。联机模式是两名玩家对战，不显示也不使用难度设置。

- 简单：主要看本步能翻多少子。
- 中等：优先占角，再考虑边线，并避免空角旁边的危险位置。
- 高难：在中等策略基础上加入棋盘位置权重、后续机动性、压制对手选择和避免送角。

## 目录结构

```text
VsingerReversi/
├── core.py
├── network_server.py
├── tk_ui.py
├── tk_run.py
├── reversi.py
├── build_nuitka.ps1
├── build_android.ps1
├── setup_android_tools.ps1
├── sync_android_assets.ps1
├── requirements.txt
├── assets/
├── android/
├── pic/
│   ├── background.png
│   ├── qizi0.png
│   └── qizi1.png
└── knowledge/
```

## 入口

- `core.py`：V 家翻转棋核心规则、AI 难度策略、联机客户端会话。
- `network_server.py`：桌面端和 Android 端共用的 TCP 房间中转服务器。
- `tk_ui.py`：Tkinter 桌面界面。
- `tk_run.py`：Tkinter 启动入口，也是 Nuitka 打包入口。
- `reversi.py`：兼容入口，内部转发到 `tk_run.py`。
- `build_nuitka.ps1`：Windows 下的 Nuitka 打包脚本。
- `android/`：Kotlin + Jetpack Compose Android 工程，规则和界面均为 Android 原生实现。
- `build_android.ps1`：Android 命令行构建入口，默认构建 debug APK。
- `setup_android_tools.ps1`：下载并配置项目本地 Android 构建工具链，输出到 `.android-tools/`。
- `sync_android_assets.ps1`：把根目录 `pic/` 素材同步到 Android 资源目录。
- `assets/win.jpg`、`assets/lose.jpg`、`assets/draw.jpg`：胜利、失败、平局结算图片。
- `assets/selected/iqoo_selected_01_soft_white.jpg`、`assets/selected/iqoo_selected_05_sky_motion.jpg`：确认/提示弹窗背景。

## 打包命令速查

Windows 桌面版目录模式：

```powershell
powershell -ExecutionPolicy Bypass -File .\build_nuitka.ps1 -LowMemory
```

Windows 桌面版 onefile 单文件模式：

```powershell
powershell -ExecutionPolicy Bypass -File .\build_nuitka.ps1 -LowMemory -OneFile
```

Android Debug APK：

```powershell
powershell -ExecutionPolicy Bypass -File .\build_android.ps1
```

## Android 工程

Android 工程与 Python 桌面版是双实现：

- Android 不运行 `core.py`，不依赖 Tkinter、Streamlit、Nuitka、Pillow 或 `requirements.txt`。
- Android 规则层参考 `core.py`，实现于 `android/app/src/main/java/com/vsinger/reversi/ReversiCore.kt`。
- Android 界面实现于 `android/app/src/main/java/com/vsinger/reversi/MainActivity.kt`。
- Android 端使用与桌面端相同的 TCP 中转协议，并在 `AndroidManifest.xml` 中声明 `INTERNET` 权限。
- Android 应用图标资源位于 `android/app/src/main/res/mipmap-*/ic_launcher*.png`，由 `assets/app_icon_preview.png` 生成。
- 修改 `core.py`、AI 策略、棋盘规格、模式语义或棋子名称时，需要同步检查 Android Kotlin 实现。
- 修改 `pic/`、结算图片或提示弹窗背景后，需要执行素材同步并重新构建 Android APK。

首次开发建议使用 Android Studio 打开 `android/`。

配置项目本地 Android 构建工具：

```powershell
powershell -ExecutionPolicy Bypass -File .\setup_android_tools.ps1
```

该脚本会在 `.android-tools/` 下准备 JDK 17、Gradle 8.14.3、Android SDK commandline tools、Platform 36 和 Build-Tools 36，不修改 `envs2`。

命令行构建：

```powershell
powershell -ExecutionPolicy Bypass -File .\build_android.ps1
```

`build_android.ps1` 会优先使用项目本地 `.android-tools/`，也会自动识别 `G:\Android\Sdk` 和本机 Gradle wrapper 缓存。

如果提示缺少 Android 构建工具，处理方式：

- 先运行 `setup_android_tools.ps1`。
- 用 Android Studio 打开 `android/` 并完成 Gradle Sync。
- 或安装 Gradle，并确认 `gradle -v` 可以运行。
- `envs2` 是 Python 环境，只影响 Tkinter/Nuitka 桌面版，不提供 Android 构建工具。

同步 Android 素材：

```powershell
powershell -ExecutionPolicy Bypass -File .\sync_android_assets.ps1
```

APK 默认输出目录：

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

安装到当前 ADB 设备：

```powershell
& "G:\Android\Sdk\platform-tools\adb.exe" install -r .\android\app\build\outputs\apk\debug\app-debug.apk
```

Android 不使用 Nuitka 的 onefile 概念；Android 交付物本身是单个 APK 安装包。

## 安装依赖

当前统一使用 `envs2` 环境：

```powershell
& "C:\Users\admin\.conda\envs\envs2\python.exe" -m pip install -r .\requirements.txt
```

## 运行 Tkinter 桌面版

```powershell
& "C:\Users\admin\.conda\envs\envs2\python.exe" .\tk_run.py
```

兼容旧入口：

```powershell
& "C:\Users\admin\.conda\envs\envs2\python.exe" .\reversi.py
```

## 联机服务器

联机服务只使用 Python 标准库，不需要新增依赖。先在服务器上启动中转服务：

```powershell
& "C:\Users\admin\.conda\envs\envs2\python.exe" .\network_server.py --host 0.0.0.0 --port 8765
```

客户端“服务器”默认填入当前阿里云 ECS 地址 `121.43.176.152:8765`。如果只在本机测试，也可以手动改为 `127.0.0.1:8765`。部署到阿里云 ECS 时：

- 在阿里云安全组入方向放行 TCP `8765`。
- Windows Server 还需要在系统防火墙允许 TCP `8765` 入站。
- 把 `core.py` 和 `network_server.py` 放到服务器同一目录，安装 Python 后执行上面的启动命令。
- 两台客户端都选择“联机模式”，服务器填 `公网IP:8765`，房间号保持一致，并选择不同棋子；加入同一房间时服务器会校验棋盘规格一致，不一致会拒绝连接并提示调整。
- 同一服务器同一房间最多两名玩家；第三个连接请求会被拒绝，客户端会弹窗提示换一个房间号。
- 对手加入房间时，双方会按房间棋盘规格重置为同一盘新棋局，确保刚配对成功时棋盘状态一致。
- 桌面端和 Android 端都只在“联机模式”下显示服务器和房间输入；单人模式不显示联网控件，联机模式不显示难度设置。
- 联机中修改棋盘大小或点击重新开始，会先向对手发起确认请求；对手同意后双方才同步棋盘规格并重开，拒绝则保持当前棋局。
- 联机中切回单人模式、更换棋子、手动断开或关闭游戏，不需要对手确认，会直接把原因通知对手；对手端会暂停当前联机对局并隐藏可落子提示。

中转服务器只负责房间和消息转发，不保存账号、棋谱或数据库状态。棋盘合法性仍由两端本地规则校验。

联机结算按本地玩家视角显示：获胜方显示“你赢了！”，失败方显示“你输了！”并附带随机建议，平局双方都显示“平局”。

## Nuitka 打包

```powershell
powershell -ExecutionPolicy Bypass -File .\build_nuitka.ps1 -LowMemory
```

生成 onefile 单文件：

```powershell
powershell -ExecutionPolicy Bypass -File .\build_nuitka.ps1 -LowMemory -OneFile
```

打包脚本默认使用 `C:\Users\admin\.conda\envs\envs2\python.exe`，输出文件名为 `VsingerReversi.exe`。

Nuitka 打包要求项目名称和项目路径使用英文/ASCII，不要放在包含中文的目录下。例如使用 `C:\Users\admin\Desktop\VsingerReversi`，不要使用 `C:\Users\admin\Desktop\黑白翻转棋`。脚本会在发现非 ASCII 路径时直接失败并提示改名或移动目录。

桌面版正式交付优先使用 onefile 模式，便于用户拿到单个 `VsingerReversi.exe` 直接运行。普通目录模式主要用于调试打包问题。

## 验证

```powershell
& "C:\Users\admin\.conda\envs\envs2\python.exe" -m py_compile .\core.py .\tk_ui.py .\tk_run.py .\reversi.py .\network_server.py
& "C:\Users\admin\.conda\envs\envs2\python.exe" .\tk_run.py --self-check-imports
$null = [scriptblock]::Create((Get-Content -Raw .\build_nuitka.ps1 -Encoding utf8))
$null = [scriptblock]::Create((Get-Content -Raw .\setup_android_tools.ps1 -Encoding utf8))
$null = [scriptblock]::Create((Get-Content -Raw .\build_android.ps1 -Encoding utf8))
$null = [scriptblock]::Create((Get-Content -Raw .\sync_android_assets.ps1 -Encoding utf8))
```

未明确要求时，不主动执行 Nuitka 打包。
Android APK 构建可使用 `G:\Android\Sdk`、本机 Gradle wrapper 缓存或项目本地 `.android-tools/` 工具链；未明确要求时，不主动执行发布签名构建。

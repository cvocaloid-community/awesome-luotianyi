# 洛天依 MIDI 钢琴

[中文](#洛天依-midi-钢琴) | [English](#luo-tianyi-midi-piano)

这是基于 [jj880305 的洛天依钢琴](https://github.com/jj880305/luo-tianyi-piano) 修改的网页版本，新增实体 MIDI 键盘输入与力度控制。

## 在线体验

[https://mcxianyujun.github.io/luo-tianyi-piano/](https://mcxianyujun.github.io/luo-tianyi-piano/)

## 功能

- 鼠标、触摸屏和电脑键盘演奏
- Web MIDI 键盘输入，支持 MIDI Note On / Note Off
- MIDI velocity 力度控制与多音同时演奏
- MIDI 设备连接、热插拔与重新连接处理
- 主音量控制、停止全部声音、音名 / 唱名显示

## MIDI 使用方法

1. 使用支持 Web MIDI 的浏览器打开页面。
2. 连接 USB MIDI 键盘。
3. 点击「啟用 MIDI」。
4. 在浏览器请求权限时允许 MIDI 访问。
5. 开始演奏。

网页只会播放已有采样对应的琴键。

## 当前 MIDI 音域

| 音符 | MIDI |
| --- | ---: |
| C4 | 60 |
| D4 | 62 |
| E4 | 64 |
| F4 | 65 |
| G4 | 67 |
| A4 | 69 |
| B4 | 71 |
| C5 | 72 |
| D5 | 74 |
| E5 | 76 |
| F5 | 77 |
| G5 | 79 |

目前只有这 12 个白键有采样；黑键和其他 MIDI 音符会被忽略。

## 已测试环境

### 已实机测试

- Windows + Google Chrome + USB MIDI keyboard ✅
- Android + Google Chrome + USB MIDI keyboard ✅

其他支持 Web MIDI 的 Chromium 浏览器环境可能可以正常工作，但尚未全部实机验证。

## Apple / Safari 说明

本项目目前不针对 Apple 平台进行专项兼容或测试。iOS、iPadOS 与 Safari 不在当前支持范围内。项目不会通过 User-Agent 主动禁止其他平台；某个平台若原生支持 Web MIDI，代码可能自然可用，但不代表已经测试。

## MIDI 力度

每次 MIDI 按键产生的声音各自保留力度。第一版使用简单线性映射，后续可能依据实际演奏手感调整。

## 已知限制

- 仅支持 C4–G5 的 12 个白键，没有黑键采样
- 不支持 Sustain Pedal / CC64、Pitch Bend 或其他 MIDI CC
- 不支持 MIDI 文件播放或 MIDI 录制
- 不自动 pitch shift
- 采样不会无限循环
- Apple / Safari 未专项支持

## 本地运行

这是纯静态网页。请通过本地 HTTP 服务器运行，例如：

```powershell
py -m http.server 8000
```

或：

```powershell
python -m http.server 8000
```

然后打开 <http://localhost:8000>。不要把 `file://` 作为 Web MIDI 的正式测试方式。

## 项目来源

本项目基于 [jj880305 / luo-tianyi-piano](https://github.com/jj880305/luo-tianyi-piano)，原项目作者为 jj880305。

本修改版由 mcxianyujun（mc咸鱼君）维护，主要新增 Web MIDI keyboard support、MIDI velocity、MIDI device lifecycle handling 及相关 UI 改进。

## License

源代码采用 GNU Affero General Public License v3.0 only，SPDX: `AGPL-3.0-only`。详情见 [LICENSE](LICENSE)。

洛天依相关音频采样、角色素材、图片及其他第三方资源不会因源代码许可证自动受到 AGPL-3.0 授权；这些素材仍受各自权利人和适用条款约束。

# Luo Tianyi MIDI Piano

[中文](#洛天依-midi-钢琴) | [English](#luo-tianyi-midi-piano)

This is a modified version of [jj880305's Luo Tianyi Piano](https://github.com/jj880305/luo-tianyi-piano), adding Web MIDI keyboard input and MIDI velocity support.

## Live Demo

[https://mcxianyujun.github.io/luo-tianyi-piano/](https://mcxianyujun.github.io/luo-tianyi-piano/)

## Features

- Mouse, touch-screen, and computer-keyboard performance
- Web MIDI keyboard input with MIDI Note On / Note Off
- MIDI velocity and polyphony
- MIDI device connection, hot-plug, and reconnect handling
- Master volume, stop-all control, and note / solfege labels

## MIDI Usage

1. Open the page in a browser that supports Web MIDI.
2. Connect a USB MIDI keyboard.
3. Click `啟用 MIDI`.
4. Allow MIDI access when the browser requests permission.
5. Play.

Only notes with existing samples produce sound.

## Supported MIDI Notes

C4 (60), D4 (62), E4 (64), F4 (65), G4 (67), A4 (69), B4 (71), C5 (72), D5 (74), E5 (76), F5 (77), and G5 (79).

Only these 12 white keys have samples. Black keys and all other MIDI notes are ignored.

## Tested Environments

### Tested with physical hardware

- Windows + Google Chrome + USB MIDI keyboard ✅
- Android + Google Chrome + USB MIDI keyboard ✅

Other Chromium environments with Web MIDI support may work, but have not all been tested with physical hardware.

## Apple / Safari Notes

Apple platforms are not specially supported or tested. iOS, iPadOS, and Safari are outside the current support scope. The project does not block platforms through User-Agent detection; native Web MIDI support may allow it to work, but that is not a test claim.

## MIDI Velocity

MIDI velocity independently controls the level of each MIDI voice. This first version uses a simple linear mapping and may be tuned after further playing tests.

## Known Limitations

- Only 12 white keys from C4 to G5; no black-key samples
- No Sustain Pedal / CC64, Pitch Bend, or MIDI CC support
- No MIDI-file playback or MIDI recording
- No automatic pitch shifting
- Samples do not loop indefinitely
- No dedicated Apple / Safari support

## Running Locally

This is a static website. Serve it over local HTTP:

```powershell
py -m http.server 8000
```

Or:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>. Do not use `file://` for formal Web MIDI testing.

## Credits

Based on [jj880305 / luo-tianyi-piano](https://github.com/jj880305/luo-tianyi-piano) by jj880305.

This modified version is maintained by mcxianyujun (mc咸鱼君). Major additions include Web MIDI keyboard input, MIDI velocity, MIDI device lifecycle handling, and related UI improvements.

## License

Source code is licensed under GNU Affero General Public License v3.0 only, SPDX: `AGPL-3.0-only`. See [LICENSE](LICENSE).

Audio samples, Luo Tianyi related assets, character assets, images, and other third-party materials are not automatically covered by the AGPL-3.0 license. They remain subject to their respective rights holders and applicable terms.

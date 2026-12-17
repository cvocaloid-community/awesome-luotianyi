<p align="right">
  <a href="README.zh_CN.md">简体中文</a> · <strong>English</strong>
</p>

# Tianyi Player for FoloToy AI Passport

A standalone Luo Tianyi-themed music player for the ESP32-C3 FoloToy AI
Passport. It keeps a curated list of Bilibili source pages on the device and
streams matching MP3 audio plus tiny-MV frames from a small relay.

The project does not extract or download Bilibili media. Add only local media
that you are authorized to use. BV identifiers are source-page references and
attribution metadata.

## Features

- Simplified Chinese 240 x 320 player with a `#66CCFF` pixel theme, an animated
  transparent Luo Tianyi sprite, track/source metadata, progress, volume, network state,
  and battery status.
- Two-track catalog: Xia Chong and Hu Die, with automatic next-track playback.
- Bounded HTTP/HTTPS MP3 streaming with Helix decoding and stereo-to-mono output
  through the ES8311 codec.
- Synchronized 112 x 64, 10 FPS RGB565 mini-MV streaming with frame prefetch,
  designed for the ESP32-C3's internal-RAM budget.
- Previous/next, play/pause, stop, and volume controls on the three hardware
  buttons.
- Captive Wi-Fi setup: an on-device network-settings page controls a temporary
  open hotspot, scans nearby 2.4 GHz networks in a phone-friendly page, and
  stores the selected network in on-device NVS. The setup hotspot defaults to
  off and automatically closes after three minutes.
- Dynamic power policy: modem sleep while idle, full Wi-Fi performance only
  while streaming, lower idle backlight, and reduced mascot refresh frequency.
- A dependency-free Node.js relay with range-request support and tests.

## Quick start

1. Put authorized MP3 files in `relay/media/` using the names in
   `relay/tracks.json`. Generate matching tiny-MV files from authorized local
   videos:

   ```bash
   python3 relay/generate_mv.py /path/to/input.mp4 relay/media/<slug>.tymv
   ```
2. Start the relay:

   ```bash
   cd relay
   npm test
   npm start
   ```

3. Copy `main/luotianyi_config.example.h` to
   `main/luotianyi_config.local.h`, then set only the relay URL. The local file
   is ignored by Git; Wi-Fi credentials are configured on the device.
4. Activate ESP-IDF 5.5.3 and build:

   ```bash
   ./tools/validate.sh --firmware
   ```

5. Flash the verified `build/FoloToy-AI-Passport-full.bin` using the normal AI
   Passport recovery/install workflow.

On the first boot, double-click OK to enter Network Settings and click OK again
to enable the open `LuoTianyi-xxxx` hotspot. The captive page normally opens
automatically; otherwise visit `http://192.168.4.1`. Select or enter a 2.4 GHz
Wi-Fi network and its password. The device saves it locally and restarts. The
ESP32-C3 cannot see 5 GHz networks. When configuring the hotspot of the same
phone, enter its SSID manually, submit, and then turn that phone hotspot back on.

The relay health endpoint is `http://<computer-ip>:8080/health`. Keep the relay
and device on the same trusted LAN, and allow inbound TCP port 8080 in the host
firewall if necessary.

## Controls

| Input | Behavior |
| --- | --- |
| UP / DOWN click | Adjust volume by 5%, with an on-screen volume panel |
| UP / DOWN hold | Continuously adjust volume after a short delay |
| OK click | Play, pause, or resume |
| OK hold | Stop |
| UP / DOWN double-click | Select the previous or next track; switch immediately while active |
| OK double-click | Open the on-device Network Settings page |
| OK click in Network Settings | Turn the temporary open setup hotspot on/off |
| OK hold in Network Settings | Return to the player |

## Catalog sources

- [Xia Chong](https://www.bilibili.com/video/BV1Hf4y1L7MF/)
- [Hu Die](https://www.bilibili.com/video/BV1c2Lb6bEmq/)

## Current MVP limits

- The relay URL remains a compile-time local setting; Wi-Fi credentials are
  provisioned dynamically and stored in device NVS.
- Mini MV intentionally uses low-resolution RGB565 streams;
  direct MP4/H.264 decoding is outside this no-PSRAM board's resource budget.
- The relay deliberately does not resolve Bilibili playback URLs or transcode
  protected media.

The firmware remains subject to the upstream 3 MB application limit, protected
device identity partition, permanent Recovery partition, and five-second UP-key
Recovery boot hook.

The bounded network-audio design was informed by the MIT-licensed
[FoloToy-wyy-musicplayer](https://github.com/PhoenixZHC/FoloToy-wyy-musicplayer)
implementation and the upstream AI Passport streaming experience notes.

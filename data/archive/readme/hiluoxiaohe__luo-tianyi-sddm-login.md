[English](README.md) | [简体中文](Documents/README.zh.md)

# Luo Tianyi theme for SDDM (Qt6)

A VOCALOID Luo Tianyi themed login screen for SDDM, forked from
[arona-sddm-login](https://github.com/Machillka/arona-sddm-login), which in turn
is based on [Sugar Candy login](https://github.com/Kangie/sddm-sugar-candy).

This fork targets `sddm-greeter-qt6` and fixes several Qt6 issues:

- The virtual keyboard can be displayed again — `Qt.inputMethod.visible` is
  always false under Qt6, so visibility is driven by `activated` instead.
- The keyboard state is reset when the keyboard is hidden.
- Key navigation no longer indexes out of bounds on the first system button.
- The user-select icon no longer paints a black square.
- `Qt5Compat.GraphicalEffects` imports are versioned (`1.0`); importing the
  module without a version fails with "Library import requires a version".

![Preview](/Previews/PartialBlur.png "Preview")

> Note: the preview image still comes from the upstream Arona theme. It will be
> replaced with a screenshot of this theme.

# Usage

## Manual Installation

Download the archive from the release page, then extract it into your SDDM
theme directory (usually `/usr/share/sddm/themes`):

```bash
sudo tar -xzvf ~/luo-tianyi-sddm-login.tar -C /usr/share/sddm/themes
```

Then point SDDM to the theme in `/etc/sddm.conf` (create it if necessary; the
default configuration can be found at `/usr/lib/sddm/sddm.conf.d/sddm.conf`):

```ini
[Theme]
Current=luo-tianyi-sddm-login
```

## Automatic Installation (Recommended)

`install.sh` adapts `ScreenWidth` / `ScreenHeight` in `theme.conf` to your
current resolution before copying the theme:

```bash
git clone https://github.com/hiluoxiaohe/luo-tianyi-sddm-login.git
cd luo-tianyi-sddm-login
bash install.sh
```

## Dependencies

This theme requires the Qt6 greeter and Qt6 QML modules. On Arch based systems:

```bash
sudo pacman -S sddm qt6-5compat qt6-declarative qt6-svg qt6-virtualkeyboard
```

On Debian based systems the equivalent packages are provided by
`qml6-module-qt5compat-graphicaleffects`, `qml6-module-qtquick-controls`,
`qml6-module-qtquick-layouts`, `qml6-module-qtquick-virtualkeyboard` and
`libqt6svg6`. Other distributions should install the corresponding Qt6 QML
modules.

> The default `Font` in `theme.conf` is `RuiLongXingKai` (锐龙行楷). The greeter
> runs as the `sddm` user, so the font must be installed system-wide. Change or
> clear `Font` in `theme.conf` if the font is not available on your system.

## Local settings

`theme.conf.user` is generated locally by SDDM (for example when it stores the
detected resolution). It is intentionally ignored by git.

# Common Problems

- **Theme cannot be loaded**: make sure `QtVersion=6` is present in
  `metadata.desktop` and that `sddm-greeter-qt6` is installed.
- **Virtual keyboard does not appear**: verify `qt6-virtualkeyboard` is
  installed and that `InputMethod=qtvirtualkeyboard` is set in the SDDM
  configuration.

# Thanks to

- [Sugar Candy login](https://github.com/Kangie/sddm-sugar-candy)
- [arona-sddm-login](https://github.com/Machillka/arona-sddm-login)

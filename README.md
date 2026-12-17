<div align="center">

# void-repo

[![Void Linux](https://img.shields.io/badge/Void_Linux-478061?logo=voidlinux&logoColor=white)](https://voidlinux.org)
[![x86_64-glibc](https://img.shields.io/badge/x86__64-glibc-478061)](#)
[![Build](https://github.com/gluow3377/void-repo/actions/workflows/repository.yml/badge.svg)](https://github.com/gluow3377/void-repo/actions/workflows/repository.yml)

Unofficial XBPS repository for [Void Linux](https://voidlinux.org) with packages
that are not available in the official repositories.

</div>

## Installation

Add the repository (run as root):

```sh
echo 'repository=https://github.com/gluow3377/void-repo/releases/download/current' | tee /etc/xbps.d/20-gluow3377.conf
```

Repository key:

```
Fingerprint: 8c:63:18:e4:c1:ea:71:a2:92:71:98:92:7c:25:43:13
```

## Packages

| Package | Description |
| --- | --- |
| [adw-gtk3](https://github.com/lassekongo83/adw-gtk3) | Unofficial GTK3 port of the libadwaita theme |
| [ayugram-desktop](https://github.com/AyuGram/AyuGramDesktop) | Desktop Telegram client with good customisation |
| [brave](https://brave.com) | Web browser that blocks ads and trackers by default |
| [font-iosevka-nerd](https://www.nerdfonts.com) | Iosevka typeface patched with Nerd Fonts glyphs |
| [font-jetbrains-mono-nerd](https://www.nerdfonts.com) | JetBrains Mono typeface patched with Nerd Fonts glyphs |
| [helium-bin](https://helium.computer) | Private, fast, and honest Chromium-based web browser |
| [lavat](https://github.com/AngelJumbo/lavat) | Little program that simulates a lava lamp in the terminal |
| [librewolf](https://librewolf.net) | Community-maintained fork of Firefox, focused on privacy, security and freedom |
| [luciole](https://github.com/noctalia-dev/luciole) | Native Wayland file manager using Noctalia rendering and controls |
| [ly](https://codeberg.org/fairyglade/ly) | Lightweight TUI display manager |
| [mission-center](https://missioncenter.io) | System monitor for CPU, memory, disk, network and GPU usage |
| [noctalia](https://github.com/noctalia-dev/noctalia) | Sleek, customizable desktop shell crafted for Wayland |
| [noctalia-greeter](https://github.com/noctalia-dev/noctalia-greeter) | Minimal greetd greeter matching the look and feel of Noctalia Shell |
| [opencode](https://opencode.ai) | Open source AI coding agent (CLI/TUI) |
| [opencode-desktop](https://opencode.ai) | Open source AI coding agent (desktop application) |
| [pokemon-colorscripts](https://gitlab.com/phoneybadger/pokemon-colorscripts) | CLI utility that prints unicode sprites of pokemon to the terminal |
| [prboom-plus-um](https://github.com/coelckers/prboom-plus) | Doom source port developed from the original PrBoom |
| [runkit](https://github.com/Letdown2491/runkit) | Graphical manager for runit services |
| [throne](https://throneproj.github.io) | Cross-platform GUI proxy utility powered by sing-box |
| [tlottie](https://github.com/dkaraush/tlottie) | Rust library for drawing Lottie animations (build dependency of ayugram-desktop) |
| [ueberzugpp](https://github.com/jstkdng/ueberzugpp) | Drop-in replacement for ueberzug written in C++ |
| [ventoy](https://www.ventoy.net) | Tool to create bootable USB drives from ISO images |
| [zen-browser](https://zen-browser.app) | Privacy-focused web browser based on Firefox |
| [zen-browser-i18n-ru](https://zen-browser.app) | Russian language pack for Zen Browser |
| [zig17](https://ziglang.org) | Zig 0.17 compiler and standard library, replaces the official zig package |

### Templates only

These templates live in [srcpkgs/](srcpkgs/) but are not published:

| Package | Why it is not published |
| --- | --- |
| [discord](https://discord.com) | Restricted license: proprietary software, binaries can't be redistributed |
| [font-times-new-roman](https://corefonts.sourceforge.net) | Restricted license: fonts can't be redistributed |
| [google-chrome](https://www.google.com/chrome/) | Restricted license: proprietary software, binaries can't be redistributed |
| [max-messenger](https://max.ru) | Restricted license: proprietary software, binaries can't be redistributed |
| [obsidian](https://obsidian.md) | Restricted license: binaries can't be redistributed |
| [packettracer](https://www.netacad.com/courses/packet-tracer) | Restricted license: Cisco EULA, the .deb must be downloaded from Cisco manually |
| [PrismLauncher-offline](https://prismlauncher.org) | Prism Launcher patched to allow offline accounts, built locally only |
| [rar](https://www.rarlab.com) | Restricted license: proprietary trial binaries can't be redistributed |

## License

Released under the [MIT License](LICENSE).

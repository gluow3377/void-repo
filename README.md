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

[List of all packages](https://gluow3377.github.io/void-repo/)

## License

Released under the [MIT License](LICENSE).

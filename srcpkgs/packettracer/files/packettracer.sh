#!/bin/sh
# Cisco's AppRun starts an interactive EULA/activation TUI. When the app is
# started from the desktop (no controlling terminal) that TUI would block, so
# use the non-interactive code path in that case. Installing the package
# implies accepting the Cisco EULA.
if [ ! -t 0 ]; then
	DEBIAN_FRONTEND=noninteractive
	export DEBIAN_FRONTEND
fi
exec /opt/pt/packettracer.AppImage "$@"

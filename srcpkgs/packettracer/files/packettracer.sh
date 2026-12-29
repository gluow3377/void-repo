#!/bin/sh
if [ ! -t 0 ]; then
	DEBIAN_FRONTEND=noninteractive
	export DEBIAN_FRONTEND
fi
exec /opt/pt/packettracer.AppImage "$@"

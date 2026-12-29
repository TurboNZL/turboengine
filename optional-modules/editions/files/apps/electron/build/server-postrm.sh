#!/bin/sh
# during an update the new package puts both back
if [ "$(readlink /usr/bin/turbomusic-server)" = '/opt/TurboMusic Server/turbomusic-server' ]; then rm -f /usr/bin/turbomusic-server; fi
rm -f /lib/systemd/system/turbomusic-server.service
[ -d /run/systemd/system ] && systemctl daemon-reload >/dev/null 2>&1 || true
exit 0

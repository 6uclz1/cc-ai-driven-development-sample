#!/usr/bin/env bash
set -euo pipefail

USERNAME="${USERNAME:-claude}"
USER_HOME="/home/${USERNAME}"

mkdir -p "${USER_HOME}/.npm" "${USER_HOME}/.claude"
chown -R "${USERNAME}:${USERNAME}" "${USER_HOME}/.npm" "${USER_HOME}/.claude"

bash .devcontainer/init-firewall.sh

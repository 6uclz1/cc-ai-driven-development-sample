#!/usr/bin/env bash
set -euo pipefail

WORKSPACE_DIR="$(pwd)"
USER_ID="$(id -u)"
GROUP_ID="$(id -g)"

echo "[post-create] preparing writable mount points"
sudo mkdir -p "${WORKSPACE_DIR}/node_modules" "/home/claude/.npm" "/home/claude/.claude"
sudo chown -R "${USER_ID}:${GROUP_ID}" "${WORKSPACE_DIR}/node_modules" "/home/claude/.npm" "/home/claude/.claude"

echo "[post-create] installing project dependencies"
npm ci

echo "[post-create] completed"

#!/usr/bin/env bash
set -euo pipefail

CHAIN_NAME="CC_TUTORIAL_EGRESS"
IPTABLES_BIN=""

resolve_command() {
  local command_name="$1"

  if command -v "${command_name}" >/dev/null 2>&1; then
    command -v "${command_name}"
    return 0
  fi

  for candidate in "/usr/sbin/${command_name}" "/sbin/${command_name}"; do
    if [[ -x "${candidate}" ]]; then
      echo "${candidate}"
      return 0
    fi
  done

  return 1
}

require_command() {
  local command_name="$1"

  if ! resolve_command "${command_name}" >/dev/null 2>&1; then
    echo "missing required command: ${command_name}. Run this script inside the Debian-based devcontainer." >&2
    exit 1
  fi
}

expect_https_allowed() {
  local url="$1"

  echo "[verify] expecting allowed HTTPS access: ${url}"
  curl --fail --silent --show-error --location --max-time 10 --head "${url}" >/dev/null
}

expect_https_blocked() {
  local url="$1"

  echo "[verify] expecting blocked HTTPS access: ${url}"

  if curl --silent --show-error --location --max-time 10 --head "${url}" >/dev/null 2>&1; then
    echo "unexpectedly reached blocked URL: ${url}" >&2
    exit 1
  fi
}

expect_dns() {
  local domain="$1"

  echo "[verify] expecting DNS resolution: ${domain}"
  getent ahostsv4 "${domain}" >/dev/null
}

expect_ssh_port() {
  local host="$1"
  local port="$2"

  echo "[verify] expecting TCP connectivity: ${host}:${port}"
  timeout 5 bash -lc "exec 3<>/dev/tcp/${host}/${port}"
}

require_command node
require_command npm
require_command curl
require_command getent
require_command iptables
IPTABLES_BIN="$(resolve_command iptables)"

echo "[verify] node version"
node -v | grep -E '^v24\.' >/dev/null

echo "[verify] firewall chain"
sudo "${IPTABLES_BIN}" -S OUTPUT | grep -- "-j ${CHAIN_NAME}" >/dev/null

expect_dns "registry.npmjs.org"
expect_ssh_port "github.com" "22"
expect_https_allowed "https://docs.anthropic.com"
expect_https_allowed "https://registry.npmjs.org"
expect_https_blocked "https://example.com"

echo "[verify] harness checks passed"

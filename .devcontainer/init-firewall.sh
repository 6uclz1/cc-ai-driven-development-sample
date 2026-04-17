#!/usr/bin/env bash
set -euo pipefail

if [[ "${EUID}" -ne 0 ]]; then
  echo "init-firewall.sh must run as root" >&2
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ALLOWLIST_FILE="${SCRIPT_DIR}/allowlist.domains"
CHAIN_NAME="CC_TUTORIAL_EGRESS"
STATE_FILE="/tmp/cc-tutorial-firewall-active"

if [[ ! -f "${ALLOWLIST_FILE}" ]]; then
  echo "allowlist file not found: ${ALLOWLIST_FILE}" >&2
  exit 1
fi

iptables -N "${CHAIN_NAME}" 2>/dev/null || true
iptables -F "${CHAIN_NAME}"
iptables -D OUTPUT -j "${CHAIN_NAME}" 2>/dev/null || true
iptables -I OUTPUT 1 -j "${CHAIN_NAME}"

iptables -A "${CHAIN_NAME}" -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
iptables -A "${CHAIN_NAME}" -o lo -j ACCEPT
iptables -A "${CHAIN_NAME}" -p udp --dport 53 -j ACCEPT
iptables -A "${CHAIN_NAME}" -p tcp --dport 53 -j ACCEPT
iptables -A "${CHAIN_NAME}" -p tcp --dport 22 -j ACCEPT

while IFS= read -r domain; do
  [[ -z "${domain}" ]] && continue

  while IFS= read -r ip; do
    [[ -z "${ip}" ]] && continue
    iptables -A "${CHAIN_NAME}" -p tcp -d "${ip}" --dport 443 -j ACCEPT
    iptables -A "${CHAIN_NAME}" -p tcp -d "${ip}" --dport 80 -j ACCEPT
  done < <(getent ahostsv4 "${domain}" | awk '{print $1}' | sort -u)
done < "${ALLOWLIST_FILE}"

iptables -A "${CHAIN_NAME}" -j REJECT

echo "${CHAIN_NAME}" > "${STATE_FILE}"
echo "firewall initialized with chain ${CHAIN_NAME}"


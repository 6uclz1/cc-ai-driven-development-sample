FROM node:24-bookworm

ARG USERNAME=claude
ARG USER_UID=1000
ARG USER_GID=1000

RUN apt-get update \
  && apt-get install -y --no-install-recommends \
    ca-certificates \
    curl \
    dnsutils \
    git \
    gh \
    iproute2 \
    iptables \
    jq \
    openssh-client \
    procps \
    ripgrep \
    sudo \
    zsh \
  && rm -rf /var/lib/apt/lists/*

RUN existing_group="$(getent group "${USER_GID}" | cut -d: -f1 || true)" \
  && if [ -n "${existing_group}" ] && [ "${existing_group}" != "${USERNAME}" ]; then \
       groupmod -n "${USERNAME}" "${existing_group}"; \
     elif ! getent group "${USERNAME}" >/dev/null; then \
       groupadd --gid "${USER_GID}" "${USERNAME}"; \
     fi \
  && existing_user="$(getent passwd "${USER_UID}" | cut -d: -f1 || true)" \
  && if [ -n "${existing_user}" ] && [ "${existing_user}" != "${USERNAME}" ]; then \
       usermod -l "${USERNAME}" -d "/home/${USERNAME}" -m -s /bin/zsh "${existing_user}"; \
     elif ! id -u "${USERNAME}" >/dev/null 2>&1; then \
       useradd --uid "${USER_UID}" --gid "${USERNAME}" -m -s /bin/zsh "${USERNAME}"; \
     else \
       usermod -u "${USER_UID}" -g "${USERNAME}" -d "/home/${USERNAME}" -m -s /bin/zsh "${USERNAME}"; \
     fi \
  && mkdir -p "/home/${USERNAME}" \
  && touch "/home/${USERNAME}/.zshrc" \
  && chown -R "${USERNAME}:${USERNAME}" "/home/${USERNAME}" \
  && echo "${USERNAME} ALL=(ALL) NOPASSWD:ALL" > "/etc/sudoers.d/${USERNAME}" \
  && chmod 0440 "/etc/sudoers.d/${USERNAME}"

RUN npm install -g @anthropic-ai/claude-code

USER ${USERNAME}
WORKDIR /workspace

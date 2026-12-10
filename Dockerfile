FROM node:24.24.0-bookworm-slim@sha256:115c0283a4266dd3efe6c0cd3841738842d8fd66fb8b4fd2eebbaee2ff7d27b8 AS toolchain

ARG LOCAL_UID=1000
ARG LOCAL_GID=1000
WORKDIR /workspace
ENV HOME=/home/node NPM_CONFIG_UPDATE_NOTIFIER=false
RUN set -eu; \
    test "$(node --version)" = v24.24.0; \
    test "$(npm --version)" = 11.21.3; \
    test "$LOCAL_UID" -gt 0; \
    if ! getent group "$LOCAL_GID" >/dev/null; then groupmod -g "$LOCAL_GID" node; fi; \
    usermod -u "$LOCAL_UID" -g "$LOCAL_GID" node; \
    chown -R node:"$LOCAL_GID" /workspace /home/node
USER node

FROM toolchain AS resolver
COPY --chown=node package*.json ./

FROM toolchain AS dependencies
COPY --chown=node package.json package-lock.json ./
RUN npm ci --strict-peer-deps --no-audit --no-fund

# workerd initializes its system trust store even in the offline test container.
USER root
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates \
    && test -s /etc/ssl/certs/ca-certificates.crt \
    && rm -rf /var/lib/apt/lists/*
USER node

RUN mkdir -p .wrangler

FROM dependencies AS project
COPY --chown=node . .

FROM dependencies AS browser
USER root
ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright
RUN HOME=/root npm exec --no -- playwright install --with-deps --only-shell chromium \
    && chmod -R a+rX /ms-playwright \
    && rm -rf /var/lib/apt/lists/*
USER node
COPY --chown=node . .

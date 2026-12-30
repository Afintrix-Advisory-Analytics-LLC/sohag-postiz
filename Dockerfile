# Afintrix Social Media Management and Publishing.
# Builds the pages, the server and the scheduler from this folder.
# The build needs about 5 GB of memory and 20 GB of disk.
FROM node:22.24.0-bookworm-slim

ARG NEXT_PUBLIC_VERSION=v2.30.0
ENV NEXT_PUBLIC_VERSION=$NEXT_PUBLIC_VERSION

RUN apt-get update && apt-get install -y --no-install-recommends \
    g++ \
    make \
    python3-pip \
    bash \
    nginx

RUN addgroup --system www \
  && adduser --system --ingroup www --home /www --shell /usr/sbin/nologin www \
  && mkdir -p /www \
  && chown -R www:www /www /var/lib/nginx

RUN npm --no-update-notifier --no-fund --global install pnpm@10.6.1 pm2

WORKDIR /app

COPY . /app
COPY var/docker/nginx.conf /etc/nginx/nginx.conf

RUN pnpm install --frozen-lockfile

# One part after the other: together they need more memory.
RUN set -e; \
  export NODE_OPTIONS=--max-old-space-size=4096 NEXT_TELEMETRY_DISABLED=1; \
  pnpm --filter ./apps/frontend run build; \
  rm -rf apps/frontend/.next/cache; \
  find apps/frontend/.next -name '*.map' -delete; \
  pnpm --filter ./apps/backend run build; \
  pnpm --filter ./apps/orchestrator run build

CMD ["sh", "-c", "nginx && pnpm run pm2"]

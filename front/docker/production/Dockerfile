# ==================================================
# FRONTEND BUILD
# ==================================================
FROM node:20-bookworm-slim AS build

WORKDIR /src

# Dependencies installation
COPY package*.json .
RUN npm ci --ignore-scripts

# Copy project
COPY angular.json ./
COPY tsconfig*.json ./
COPY src ./src

RUN ./node_modules/.bin/ng build --configuration production


# ==================================================
# FRONTEND RUNTIME
# ==================================================
FROM caddy:2-alpine

RUN addgroup -S caddy-user \
    && adduser -S -G caddy-user caddy-user \
    && mkdir -p /data /config \
    && chown -R caddy-user:caddy-user /data /config \

# Compiled Angular compiled files
COPY --from=build /src/dist/microcrm/browser /usr/share/caddy

# Caddy Config
COPY docker/caddy/Caddyfile /etc/caddy/Caddyfile

ENV XDG_DATA_HOME=/data
ENV XDG_CONFIG_HOME=/config

USER caddy-user

EXPOSE 80

CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
